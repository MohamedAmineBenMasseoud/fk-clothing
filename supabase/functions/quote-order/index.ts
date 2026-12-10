import { createClient } from "npm:@supabase/supabase-js@2";

const ALLOWED_ORIGINS = [
  "https://mohamedaminebenmasseoud.github.io",
  "http://localhost:5500",
  "http://127.0.0.1:5500",
];

function corsFor(req: Request) {
  const origin = req.headers.get("origin") ?? "";
  const allowed = ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    "Access-Control-Allow-Origin": allowed,
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
}

// Keep these in sync with what the site promises customers
const SHIPPING_FEE = 8;          // DT
const FREE_SHIPPING_FROM = 200;  // DT, measured on subtotal after discount
const PROMOS: Record<string, number> = { FK10: 0.10 };

Deno.serve(async (req) => {
  const corsHeaders = corsFor(req);
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), {
      status,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  try {
    if (req.method !== "POST") return json({ error: "Méthode non autorisée" }, 405);

    let body: { items?: unknown; promo?: unknown; method?: unknown };
    try {
      body = await req.json();
    } catch {
      return json({ error: "Requête invalide" }, 400);
    }

    // Validate the cart shape
    if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > 50) {
      return json({ error: "Panier invalide" }, 400);
    }

    const qtyById = new Map<string, number>();
    for (const item of body.items as Array<{ id: unknown; qty: unknown }>) {
      const id = String(item.id ?? "").trim();
      const qty = Number(item.qty);
      if (!id || !Number.isInteger(qty) || qty < 1 || qty > 20) {
        return json({ error: "Article ou quantité invalide" }, 400);
      }
      qtyById.set(id, (qtyById.get(id) ?? 0) + qty);
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    const ids = [...qtyById.keys()];
    const { data: products, error } = await supabase
      .from("products")
      .select("id, title, price, active")
      .in("id", ids);

    if (error) return json({ error: "Erreur serveur" }, 500);

    // Every requested product must exist and be active
    const byId = new Map(products.map((p) => [p.id, p]));
    const lines = [];
    let subtotal = 0;
    for (const id of ids) {
      const p = byId.get(id);
      if (!p || !p.active) {
        return json({ error: "Un article n'est plus disponible", productId: id }, 409);
      }
      const qty = qtyById.get(id)!;
      const lineTotal = Number(p.price) * qty;
      subtotal += lineTotal;
      lines.push({ id: p.id, title: p.title, unitPrice: Number(p.price), qty, lineTotal });
    }

    // Promo: unknown codes are ignored, not errors, so the customer just sees no discount
    const code = typeof body.promo === "string" ? body.promo.trim().toUpperCase() : "";
    const rate = PROMOS[code] ?? 0;
    const discount = Math.round(subtotal * rate * 100) / 100;

    const afterDiscount = subtotal - discount;
    const isPickup = body.method === "pickup";
    const shipping = isPickup || afterDiscount >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
    const total = Math.round((afterDiscount + shipping) * 100) / 100;

    return json({
      lines,
      subtotal,
      promo: rate > 0 ? code : null,
      discount,
      shipping,
      total,
      currency: "DT",
    });
  } catch (err) {
    console.error("quote-order failed:", err);
    return new Response(JSON.stringify({ error: "Erreur serveur" }), {
      status: 500,
      headers: { ...corsFor(req), "Content-Type": "application/json" },
    });
  }
});
