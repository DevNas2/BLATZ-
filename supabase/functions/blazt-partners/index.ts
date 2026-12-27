import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

function b64url(bytes: Uint8Array): string {
  let binary = "";
  bytes.forEach((b) => binary += String.fromCharCode(b));
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromB64url(value: string): Uint8Array {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - value.length % 4) % 4);
  return Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
}

async function hmac(data: string, secret: string): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  return new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(data)));
}

async function createToken(secret: string): Promise<string> {
  const header = b64url(new TextEncoder().encode(JSON.stringify({ alg: "HS256", typ: "JWT" })));
  const payload = b64url(new TextEncoder().encode(JSON.stringify({
    role: "blazt_admin",
    exp: Math.floor(Date.now() / 1000) + 60 * 60 * 8,
  })));
  const input = `${header}.${payload}`;
  return `${input}.${b64url(await hmac(input, secret))}`;
}

async function verifyToken(token: string, secret: string): Promise<boolean> {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return false;
    const expected = await hmac(`${parts[0]}.${parts[1]}`, secret);
    const actual = fromB64url(parts[2]);
    if (actual.length !== expected.length) return false;
    let diff = 0;
    for (let i = 0; i < actual.length; i++) diff |= actual[i] ^ expected[i];
    const payload = JSON.parse(new TextDecoder().decode(fromB64url(parts[1])));
    return diff === 0 && payload.role === "blazt_admin" && payload.exp > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

function validUrl(value: unknown, optional = false): boolean {
  if (optional && (value === null || value === "" || value === undefined)) return true;
  if (typeof value !== "string" || value.length > 2048) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

function validGallery(value: unknown): value is string[] {
  return Array.isArray(value) && value.length <= 5 && value.every((url) => validUrl(url));
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Méthode non autorisée." }, 405);

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const adminPin = Deno.env.get("BLAZT_ADMIN_PIN");
  const tokenSecret = Deno.env.get("BLAZT_ADMIN_TOKEN_SECRET");

  if (!supabaseUrl || !serviceKey || !adminPin || !tokenSecret) {
    return json({ error: "Configuration serveur incomplète. Vérifie les secrets de la fonction." }, 500);
  }

  let body: Record<string, unknown>;
  try {
    const parsed = await req.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return json({ error: "Corps JSON invalide." }, 400);
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return json({ error: "Corps JSON invalide." }, 400);
  }

  const action = body.action;
  const db = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false } });

  // Candidature publique : aucune session administrateur n'est nécessaire.
  // Le statut est toujours forcé à pending côté serveur.
  if (action === "submit") {
    const p = (body.partner && typeof body.partner === "object"
      ? body.partner
      : body) as Record<string, unknown>;
    if (!p || typeof p !== "object" || Array.isArray(p)) {
      return json({ error: "Données de candidature manquantes." }, 400);
    }

    const name = typeof p.name === "string" ? p.name.trim() : "";
    const description = typeof p.description === "string" ? p.description.trim() : "";
    const contentType = typeof p.content_type === "string" ? p.content_type.trim() : "";
    const appUrl = typeof p.app_url === "string" ? p.app_url.trim() : "";
    const logoUrl = typeof p.logo_url === "string" ? p.logo_url.trim() : "";
    const gallery = p.gallery_urls === undefined ? [] : p.gallery_urls;

    if (!name || name.length > 90) return json({ error: "Nom du projet invalide (90 caractères maximum)." }, 400);
    if (!contentType || contentType.length > 50) return json({ error: "Type de contenu invalide." }, 400);
    if (description.length > 400) return json({ error: "Description trop longue (400 caractères maximum)." }, 400);
    if (!validUrl(appUrl)) return json({ error: "Lien du projet invalide." }, 400);
    if (!validUrl(logoUrl, true)) return json({ error: "Lien du logo invalide." }, 400);
    if (!validGallery(gallery)) return json({ error: "Galerie invalide : 5 images maximum avec des liens valides." }, 400);

    const { data, error } = await db.from("partners").insert({
      name,
      description,
      content_type: contentType,
      app_url: appUrl,
      logo_url: logoUrl || null,
      gallery_urls: gallery,
      status: "pending",
    }).select().single();

    if (error) return json({ error: "Impossible d'enregistrer la candidature." }, 400);
    return json({ success: true, application: data }, 201);
  }

  if (action === "login") {
    const supplied = String(body.pin ?? "");
    const forwarded = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const ipHashBytes = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(forwarded + tokenSecret),
    );
    const ipHash = b64url(new Uint8Array(ipHashBytes));
    const { data: attempt } = await db.from("partners_login_attempts")
      .select("*").eq("ip_hash", ipHash).maybeSingle();

    if (attempt?.locked_until && new Date(attempt.locked_until).getTime() > Date.now()) {
      return json({ error: "Trop de tentatives. Réessaie dans 15 minutes." }, 429);
    }

    if (supplied.length !== adminPin.length || supplied !== adminPin) {
      const count = Number(attempt?.failed_count || 0) + 1;
      await db.from("partners_login_attempts").upsert({
        ip_hash: ipHash,
        failed_count: count >= 5 ? 0 : count,
        locked_until: count >= 5 ? new Date(Date.now() + 15 * 60 * 1000).toISOString() : null,
        updated_at: new Date().toISOString(),
      });
      return json({ error: count >= 5 ? "Trop de tentatives. Réessaie dans 15 minutes." : "PIN incorrect." }, 401);
    }

    await db.from("partners_login_attempts").delete().eq("ip_hash", ipHash);
    return json({ token: await createToken(tokenSecret) });
  }

  // Toutes les autres actions sont réservées à l'administrateur.
  const auth = req.headers.get("Authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  if (!(await verifyToken(token, tokenSecret))) {
    return json({ error: "Session expirée. Reconnecte-toi." }, 401);
  }

  if (action === "list") {
    const { data, error } = await db.from("partners").select("*").order("created_at", { ascending: false });
    if (error) return json({ error: error.message }, 400);
    return json({ partners: data || [] });
  }

  if (action === "save") {
    const p = body.partner as Record<string, unknown> | undefined;
    if (!p || typeof p !== "object" || Array.isArray(p)) return json({ error: "Partenaire manquant." }, 400);

    const name = typeof p.name === "string" ? p.name.trim() : "";
    const description = typeof p.description === "string" ? p.description.trim() : "";
    const appUrl = typeof p.app_url === "string" ? p.app_url.trim() : "";
    const status = String(p.status || "");
    const allowed = ["approved", "pending", "suspended", "rejected"];

    if (!name || name.length > 90) return json({ error: "Nom invalide." }, 400);
    if (description.length > 400) return json({ error: "Description trop longue." }, 400);
    if (!validUrl(appUrl)) return json({ error: "Lien d'application invalide." }, 400);
    if (!allowed.includes(status)) return json({ error: "Statut invalide." }, 400);

    let existing: Record<string, unknown> | null = null;
    if (p.id) {
      const { data, error } = await db.from("partners").select("content_type,gallery_urls,logo_url")
        .eq("id", String(p.id)).maybeSingle();
      if (error) return json({ error: error.message }, 400);
      if (!data) return json({ error: "Partenaire introuvable." }, 404);
      existing = data as Record<string, unknown>;
    }

    const contentType = Object.prototype.hasOwnProperty.call(p, "content_type")
      ? (typeof p.content_type === "string" ? p.content_type.trim() : "")
      : String(existing?.content_type || "Application");
    const gallery = Object.prototype.hasOwnProperty.call(p, "gallery_urls")
      ? p.gallery_urls
      : (existing?.gallery_urls ?? []);
    const logoUrl = Object.prototype.hasOwnProperty.call(p, "logo_url")
      ? (typeof p.logo_url === "string" ? p.logo_url.trim() : "")
      : String(existing?.logo_url || "");

    if (!contentType || contentType.length > 50) return json({ error: "Type de contenu invalide." }, 400);
    if (!validGallery(gallery)) return json({ error: "Galerie invalide." }, 400);
    if (!validUrl(logoUrl, true)) return json({ error: "Lien du logo invalide." }, 400);

    const record = {
      name,
      description,
      content_type: contentType,
      app_url: appUrl,
      logo_url: logoUrl || null,
      gallery_urls: gallery,
      status,
    };

    const query = p.id
      ? db.from("partners").update(record).eq("id", String(p.id)).select().single()
      : db.from("partners").insert(record).select().single();
    const { data, error } = await query;
    if (error) return json({ error: error.message }, 400);
    return json({ partner: data });
  }

  if (action === "delete") {
    if (!body.id || typeof body.id !== "string") return json({ error: "Identifiant manquant." }, 400);
    const { error } = await db.from("partners").delete().eq("id", body.id);
    if (error) return json({ error: error.message }, 400);
    return json({ success: true });
  }

  return json({ error: "Action inconnue." }, 400);
});
