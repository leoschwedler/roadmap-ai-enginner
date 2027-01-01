/**
 * Rastreamento defensivo da landing.
 * - PageView continua no index.html (pixel existente).
 * - ViewContent: uma vez por plano, quando o card do plano entra na tela.
 * - InitiateCheckout: no clique de compra, com trava contra clique
 *   repetido rápido no mesmo plano.
 * - Purchase NUNCA é disparado na landing (fica no checkout/Kiwify).
 * Se `fbq` não existir (bloqueador, falha de rede, QA local), nada quebra.
 */

const TRACKED_PARAMS = ["fbclid", "src", "sck"];

function isTrackedParam(key) {
  return key.startsWith("utm_") || TRACKED_PARAMS.includes(key);
}

/**
 * Acrescenta utm_*, fbclid, src e sck da URL atual ao destino, sem
 * sobrescrever parâmetros que o destino já tenha.
 * Funciona com URL absoluta (checkout), caminho local (amostra) e âncora.
 */
export function buildTrackedUrl(base, search) {
  const query =
    search ?? (typeof window !== "undefined" ? window.location.search : "");
  const current = new URLSearchParams(query);
  const preserved = new URLSearchParams();
  current.forEach((value, key) => {
    if (isTrackedParam(key)) preserved.set(key, value);
  });
  if ([...preserved.keys()].length === 0) return base;

  if (base.startsWith("#")) {
    const [anchor, existing = ""] = base.slice(1).split("?", 2);
    const merged = new URLSearchParams(existing);
    preserved.forEach((value, key) => {
      if (!merged.has(key)) merged.set(key, value);
    });
    return `#${anchor}?${merged.toString()}`;
  }

  try {
    const isAbsolute = /^[a-z][a-z0-9+.-]*:/i.test(base);
    const target = new URL(base, "https://landing.local");
    preserved.forEach((value, key) => {
      if (!target.searchParams.has(key)) target.searchParams.set(key, value);
    });
    return isAbsolute
      ? target.toString()
      : `${target.pathname}${target.search}${target.hash}`;
  } catch {
    return base;
  }
}

function fbqTrack(event, params) {
  try {
    if (typeof window !== "undefined" && typeof window.fbq === "function") {
      window.fbq("track", event, params);
    }
  } catch {
    // Pixel é acessório: nunca pode quebrar a navegação/compra.
  }
}

function planParams(plan) {
  return {
    content_ids: [plan.contentId],
    content_name: `AI Engineer 2027 — Kit Prático de Campo (${plan.name})`,
    content_type: "product",
    value: plan.price,
    currency: "BRL",
  };
}

const viewedPlans = new Set();

/** Dispara ViewContent no máximo uma vez por plano por carregamento. */
export function trackViewContentOnce(plan) {
  if (viewedPlans.has(plan.id)) return;
  viewedPlans.add(plan.id);
  fbqTrack("ViewContent", planParams(plan));
}

const lastCheckoutClick = new Map();
const CHECKOUT_DEDUPE_MS = 1500;

/** Dispara InitiateCheckout, ignorando cliques repetidos em < 1,5s. */
export function trackInitiateCheckout(plan) {
  const now = Date.now();
  const last = lastCheckoutClick.get(plan.id) ?? 0;
  if (now - last < CHECKOUT_DEDUPE_MS) return false;
  lastCheckoutClick.set(plan.id, now);
  fbqTrack("InitiateCheckout", {
    ...planParams(plan),
    num_items: 1,
  });
  return true;
}
