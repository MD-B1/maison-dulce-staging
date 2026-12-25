/* Maison Dulce — Refer & Earn customer component (portal-ready, corrected).
   This file is not wired into the public website by itself.
   Mount it only with a signed-in customer Supabase client whose verified identity is available.
   It uses only the additive referral RPCs. It never writes tables or trusts browser totals. */
(function (root) {
  "use strict";
  var ORIGIN = (function () {
    try {
      if (!root.location || !root.location.origin) return "";
      var path = String(root.location.pathname || "/").replace(/[^/]*$/, "").replace(/\/$/, "");
      return root.location.origin + path;
    } catch (e) { return ""; }
  })();
  var CODE_RE = /^[A-Z0-9]{6,20}$/;
  var T = {
    en: {
      title: "Refer & Earn", subtitle: "Share Maison Dulce with friends. Your friend gets a welcome reward after approval, and you earn rewards as your qualified referrals grow.",
      yourCode: "Your referral code", yourLink: "Your personal referral link", copyCode: "Copy code", copyLink: "Copy link", share: "Share",
      codeCopied: "Referral code copied.", linkCopied: "Referral link copied.", copyFailed: "Could not copy automatically. Select and copy the text.",
      shareSuccess: "Thank you for sharing.", shareCancelled: "Sharing was cancelled. Nothing was sent.", shareCopiedFallback: "Native sharing is not available. The link was copied instead.", shareCopyFailed: "Sharing is not available and the link could not be copied. Select and copy the link.", shareText: "Join me at Maison Dulce",
      invited: "Invited", pending: "Pending", qualified: "Qualified", notEligible: "Not eligible", rewarded: "Rewarded",
      rewardsEarned: "Rewards earned", rewardsAvailable: "Available to redeem", rewardsRedeemed: "Redeemed",
      progress: "Progress to next reward milestone", progressText: "{n} of {t} qualified referrals", allMilestones: "All current milestones reached.", noMilestones: "No referral milestones are configured yet.",
      history: "Referral history", noHistory: "You have not referred anyone yet.", date: "Date", status: "Status", referral: "Referral", reward: "Reward earned",
      rewards: "Your referral rewards", noRewards: "No referral rewards yet.", expires: "Expires", reservedFor: "Reserved for order", redeemedOn: "Redeemed",
      available: "Available", reserved: "Reserved for order", redeemed: "Redeemed", expired: "Expired", cancelled: "Cancelled",
      applyCode: "Have a referral code?", applyHint: "Enter your friend's code. A referral starts as pending. No reward is issued until Maison Dulce approves it.", apply: "Apply referral code",
      applied: "Referral code applied. It is pending review.", invalidCode: "That referral code is not valid.", selfCode: "You cannot use your own referral code.", alreadyReferred: "A referral code was already used for this account.", memberRequired: "Please create or connect your Maison Dulce Rewards account first.",
      emptyCode: "Your referral code is not available yet.", loadError: "Could not load Refer & Earn right now. Try again later.", sessionExpired: "Your session ended or your email is not verified. Sign in again.", notAvailable: "Refer & Earn is not configured on this site yet.", ordersUnavailable: "Open orders could not be loaded right now. Refresh before applying a reward.",
      useReward: "Use this reward on an order", chooseOrder: "Choose an open order", noOrders: "You have no open order that can use a reward right now. Rewards can only be applied before the order is Completed, Declined or Cancelled.", applyReward: "Apply reward to this order",
      checking: "Checking this order...", discountPreview: "Reward discount: {d}. New order total: {t}.", discountPreviewNoTotal: "Reward discount: {d}. Maison Dulce will confirm the final total after review.", manualPreview: "This reward has no automatic order-total discount. Maison Dulce will fulfill it after the order reaches Completed status. The reward is reserved for this order now.",
      rewardApplied: "Reward reserved for order {o}. Discount applied: {d}. Maison Dulce confirms the reward after the order is Completed.", rewardAppliedManual: "Reward reserved for order {o}. Maison Dulce will fulfill it after the order is Completed.",
      orderRequired: "Choose an order first.", applyFailed: "The reward could not be applied to that order: {r}", claimFailed: "The referral code could not be applied. Try again.",
      requiresAdmin: "Maison Dulce confirms this reward after the order is Completed.",
      r_reward_unavailable: "This reward is not available.", r_reward_expired: "This reward has expired.", r_order_required: "Choose an order first.", r_order_not_found: "That order was not found.", r_order_not_member: "That order does not belong to your verified account.", r_order_not_eligible: "That order is no longer eligible. Rewards can only be applied before the order is Completed, Declined or Cancelled.", r_order_before_reward: "That order was placed before this reward was issued.", r_order_minimum_not_met: "That order does not meet the minimum order total for this reward.", r_promotion_conflict: "That order already uses a discount or promotion code that cannot be combined with this reward.", r_order_already_has_referral_reward: "That order already has a referral reward applied.", r_order_quote_required: "That order needs a quote, so the discount cannot be calculated automatically.", r_order_has_payments: "A discount cannot be applied after a payment was recorded on the order.", r_order_not_completed: "The order must be Completed before Maison Dulce confirms the reward.", r_reward_already_reserved: "This reward is already reserved on an order.", r_reward_already_redeemed: "This reward was already redeemed.", r_generic: "Please check the order and try again."
    },
    es: {
      title: "Recomienda y gana", subtitle: "Comparte Maison Dulce con tus amistades. Tu amistad recibe una recompensa de bienvenida tras la aprobación y tú ganas recompensas a medida que crecen tus referidos calificados.",
      yourCode: "Tu código de referido", yourLink: "Tu enlace personal de referido", copyCode: "Copiar código", copyLink: "Copiar enlace", share: "Compartir",
      codeCopied: "Código de referido copiado.", linkCopied: "Enlace de referido copiado.", copyFailed: "No se pudo copiar automáticamente. Selecciona y copia el texto.",
      shareSuccess: "Gracias por compartir.", shareCancelled: "Se canceló el compartir. No se envió nada.", shareCopiedFallback: "Compartir no está disponible. Se copió el enlace.", shareCopyFailed: "Compartir no está disponible y no se pudo copiar el enlace. Selecciona y copia el enlace.", shareText: "Acompáñame en Maison Dulce",
      invited: "Invitados", pending: "Pendientes", qualified: "Calificados", notEligible: "No elegibles", rewarded: "Recompensados",
      rewardsEarned: "Recompensas ganadas", rewardsAvailable: "Disponibles para canjear", rewardsRedeemed: "Canjeadas",
      progress: "Progreso para la próxima recompensa", progressText: "{n} de {t} referidos calificados", allMilestones: "Ya alcanzaste todos los niveles actuales.", noMilestones: "Aún no hay niveles de referidos configurados.",
      history: "Historial de referidos", noHistory: "Aún no has referido a nadie.", date: "Fecha", status: "Estado", referral: "Referido", reward: "Recompensa ganada",
      rewards: "Tus recompensas de referidos", noRewards: "Aún no tienes recompensas de referidos.", expires: "Vence", reservedFor: "Reservada para el pedido", redeemedOn: "Canjeada",
      available: "Disponible", reserved: "Reservada para pedido", redeemed: "Canjeada", expired: "Vencida", cancelled: "Cancelada",
      applyCode: "¿Tienes un código de referido?", applyHint: "Escribe el código de tu amistad. El referido empieza como pendiente. No se emite ninguna recompensa hasta que Maison Dulce lo apruebe.", apply: "Aplicar código de referido",
      applied: "Código de referido aplicado. Está pendiente de revisión.", invalidCode: "Ese código de referido no es válido.", selfCode: "No puedes usar tu propio código de referido.", alreadyReferred: "Ya se usó un código de referido para esta cuenta.", memberRequired: "Primero crea o conecta tu cuenta de Maison Dulce Rewards.",
      emptyCode: "Tu código de referido aún no está disponible.", loadError: "No se pudo cargar Recomienda y gana ahora. Inténtalo más tarde.", sessionExpired: "Tu sesión terminó o tu correo no está verificado. Inicia sesión de nuevo.", notAvailable: "Recomienda y gana aún no está configurado en este sitio.", ordersUnavailable: "No se pudieron cargar los pedidos abiertos ahora. Actualiza antes de aplicar una recompensa.",
      useReward: "Usar esta recompensa en un pedido", chooseOrder: "Elige un pedido abierto", noOrders: "No tienes un pedido abierto que pueda usar una recompensa ahora. Las recompensas solo se aplican antes de que el pedido esté Completado, Rechazado o Cancelado.", applyReward: "Aplicar recompensa a este pedido",
      checking: "Revisando este pedido...", discountPreview: "Descuento de recompensa: {d}. Nuevo total del pedido: {t}.", discountPreviewNoTotal: "Descuento de recompensa: {d}. Maison Dulce confirmará el total final tras la revisión.", manualPreview: "Esta recompensa no tiene descuento automático en el total. Maison Dulce la cumplirá cuando el pedido esté Completado. La recompensa queda reservada para este pedido ahora.",
      rewardApplied: "Recompensa reservada para el pedido {o}. Descuento aplicado: {d}. Maison Dulce confirma la recompensa cuando el pedido esté Completado.", rewardAppliedManual: "Recompensa reservada para el pedido {o}. Maison Dulce la cumplirá cuando el pedido esté Completado.",
      orderRequired: "Elige un pedido primero.", applyFailed: "No se pudo aplicar la recompensa a ese pedido: {r}", claimFailed: "No se pudo aplicar el código de referido. Inténtalo de nuevo.",
      requiresAdmin: "Maison Dulce confirma esta recompensa cuando el pedido esté Completado.",
      r_reward_unavailable: "Esta recompensa no está disponible.", r_reward_expired: "Esta recompensa venció.", r_order_required: "Elige un pedido primero.", r_order_not_found: "No se encontró ese pedido.", r_order_not_member: "Ese pedido no pertenece a tu cuenta verificada.", r_order_not_eligible: "Ese pedido ya no es elegible. Las recompensas solo se aplican antes de que el pedido esté Completado, Rechazado o Cancelado.", r_order_before_reward: "Ese pedido se hizo antes de emitir esta recompensa.", r_order_minimum_not_met: "Ese pedido no cumple el mínimo para esta recompensa.", r_promotion_conflict: "Ese pedido ya usa un descuento o código de promoción que no se puede combinar con esta recompensa.", r_order_already_has_referral_reward: "Ese pedido ya tiene una recompensa de referido aplicada.", r_order_quote_required: "Ese pedido requiere cotización, así que el descuento no se puede calcular automáticamente.", r_order_has_payments: "No se puede aplicar un descuento después de registrar un pago en el pedido.", r_order_not_completed: "El pedido debe estar Completado antes de que Maison Dulce confirme la recompensa.", r_reward_already_reserved: "Esta recompensa ya está reservada en un pedido.", r_reward_already_redeemed: "Esta recompensa ya fue canjeada.", r_generic: "Revisa el pedido e inténtalo de nuevo."
    }
  };
  function langCode(v) { return String(v || "").toLowerCase().indexOf("es") === 0 ? "es" : "en"; }
  function pick(o, lang) { var L = T[langCode(lang)]; return L[o] || T.en[o] || o; }
  function esc(v) { return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"); }
  function linkFor(code) { var c = String(code || "").trim().toUpperCase(); return c ? ORIGIN + "/?ref=" + encodeURIComponent(c) + "#/rewards" : ""; }
  function maskEmail(v) { var s = String(v || ""), p = s.split("@"); if (p.length !== 2) return s ? "***" : ""; return p[0].slice(0, 1) + "***@" + p[1]; }
  function money(c) { return "$" + ((Number(c) || 0) / 100).toFixed(2); }
  function statusLabel(status, lang) {
    var map = { pending: "pending", qualified: "qualified", rewarded: "rewarded", rejected: "notEligible", available: "available", reserved: "reserved", redeemed: "redeemed", expired: "expired", cancelled: "cancelled" };
    return pick(map[String(status || "")] || status, lang);
  }
  function formatDate(v, lang) { if (!v) return ""; try { return new Date(v).toLocaleDateString(langCode(lang) === "es" ? "es" : "en"); } catch (e) { return String(v); } }
  function progressText(data, lang) {
    var st = data.stats || {}, q = Number(data.qualified_count || st.qualified || 0), ms = Array.isArray(data.milestones) ? data.milestones : [];
    if (!ms.length) return pick("noMilestones", lang);
    var next = ms.find(function (m) { return Number(m.threshold) > q; });
    if (!next && data.next_milestone) next = data.next_milestone;
    if (!next) return pick("allMilestones", lang);
    return pick("progressText", lang).replace("{n}", String(q)).replace("{t}", String(next.threshold));
  }
  function reasonText(reason, lang) { var key = "r_" + String(reason || "").toLowerCase(); return T[langCode(lang)][key] || T.en[key] || pick("r_generic", lang); }
  function knownCode(err) {
    var m = String(err && err.message || err || "");
    var known = ["reward_unavailable", "reward_expired", "order_required", "order_not_found", "order_not_member", "order_not_eligible", "order_before_reward", "order_minimum_not_met", "promotion_conflict", "order_already_has_referral_reward", "order_quote_required", "order_has_payments", "order_not_completed", "reward_already_reserved", "reward_already_redeemed", "use_apply_reward_rpc", "use_fulfillment_rpc", "confirmation_required", "payment_review_required"];
    for (var i = 0; i < known.length; i++) if (m.indexOf(known[i]) !== -1) return known[i];
    if (/self_referral/.test(m)) return "self_referral";
    if (/already_referred/.test(m)) return "already_referred";
    if (/member_not_found/.test(m)) return "member_not_found";
    if (/invalid_referral|legacy_referral_code_invalid/.test(m)) return "invalid_referral";
    if (/not_signed_in|email_not_verified|auth_required|JWT|session/i.test(m)) return "session";
    if (/Could not find the function|schema cache|does not exist/i.test(m)) return "not_available";
    return "generic";
  }
  function errReason(err) { var c = knownCode(err); return (c === "generic" || c === "session" || c === "not_available") ? "generic" : c; }
  function previewText(p, lang) {
    if (!p || p.eligible === false) return reasonText(p && p.reason || "generic", lang);
    if (p.fulfillment_mode === "automatic_discount") {
      var d = money(p.discount_cents || 0);
      if (p.adjusted_total_cents != null) return pick("discountPreview", lang).replace("{d}", d).replace("{t}", money(p.adjusted_total_cents));
      return pick("discountPreviewNoTotal", lang).replace("{d}", d);
    }
    return pick("manualPreview", lang);
  }
  function rewardApplyForm(r, orders, lang, ordersError) {
    if (r.status !== "available") return "";
    if (ordersError) return '<p class="mda-refer-order-note" role="status">' + esc(pick("ordersUnavailable", lang)) + '</p>';
    if (!orders || !orders.length) return '<p class="mda-refer-order-note">' + esc(pick("noOrders", lang)) + '</p>';
    var options = '<option value="">' + esc(pick("chooseOrder", lang)) + '</option>' + orders.map(function (o) {
      var total = o.total_cents != null ? money(o.total_cents) : (o.estimated_subtotal_cents != null ? money(o.estimated_subtotal_cents) : "");
      return '<option value="' + esc(o.order_number) + '">' + esc(o.order_number) + ' · ' + esc(o.status) + (total ? ' · ' + esc(total) : '') + '</option>';
    }).join("");
    return '<form class="mda-refer-apply-reward" data-refer-apply="' + esc(r.id) + '" novalidate>' +
      '<label>' + esc(pick("useReward", lang)) + '<select name="order">' + options + '</select></label>' +
      '<p class="mda-refer-preview" role="status" aria-live="polite"></p>' +
      '<button type="submit" class="mda-btn mda-btn-o">' + esc(pick("applyReward", lang)) + '</button>' +
      '<p class="mda-refer-feedback" role="status" aria-live="polite"></p></form>';
  }
  function render(data, lang, orders, flash, meta) {
    lang = langCode(lang); data = data || {}; orders = Array.isArray(orders) ? orders : []; meta = meta || {};
    var code = String(data.code || ""), link = code ? linkFor(code) : "";
    var st = data.stats || {}, history = Array.isArray(data.history) ? data.history : [], rewards = Array.isArray(data.rewards) ? data.rewards : [], milestones = Array.isArray(data.milestones) ? data.milestones : [];
    var q = Number(data.qualified_count || st.qualified || 0);
    function stat(label, value, key) { return '<div class="mda-refer-stat" data-stat="' + esc(key) + '"><b>' + esc(value) + '</b><span>' + esc(label) + '</span></div>'; }
    var milestoneHtml = milestones.length ? '<div class="mda-refer-milestones"><strong>' + esc(pick("progress", lang)) + '</strong><p class="mda-refer-progress-text">' + esc(progressText(data, lang)) + '</p><ul>' + milestones.map(function (m) {
      var label = lang === "es" && m.reward_label_es ? m.reward_label_es : (m.reward_label_en || m.name || "");
      return '<li class="' + (q >= Number(m.threshold) ? "done" : "") + '"><span>' + esc(m.threshold) + ' · ' + esc(label) + '</span></li>';
    }).join("") + '</ul></div>' : '<div class="mda-refer-milestones"><p class="mda-refer-progress-text">' + esc(progressText(data, lang)) + '</p></div>';
    var rewardHtml = rewards.length ? rewards.map(function (r) {
      var label = lang === "es" && r.label_es ? r.label_es : (r.label_en || r.name || ""), metaLines = [];
      if (r.expires_on && r.status !== "redeemed" && r.status !== "expired") metaLines.push(pick("expires", lang) + ": " + formatDate(r.expires_on, lang));
      if (r.order_number && (r.status === "reserved" || r.status === "redeemed")) metaLines.push(pick("reservedFor", lang) + ": " + r.order_number);
      if (r.redeemed_at) metaLines.push(pick("redeemedOn", lang) + ": " + formatDate(r.redeemed_at, lang));
      return '<li class="mda-refer-reward"><div><b>' + esc(label) + '</b><span class="mda-refer-badge" data-status="' + esc(r.status) + '">' + esc(statusLabel(r.status, lang)) + '</span></div>' + (r.details ? '<p>' + esc(r.details) + '</p>' : '') + (metaLines.length ? '<small>' + esc(metaLines.join(" · ")) + '</small>' : '') + rewardApplyForm(r, orders, lang, !!meta.ordersError) + '</li>';
    }).join("") : '<li class="mda-refer-empty">' + esc(pick("noRewards", lang)) + '</li>';
    var historyHtml = history.length ? history.map(function (h) {
      var rl = lang === "es" && h.reward_label_es ? h.reward_label_es : (h.reward_label_en || "");
      return '<li class="mda-refer-history-row"><span>' + esc(maskEmail(h.referee)) + '</span><span>' + esc(formatDate(h.created_at, lang)) + '</span><span class="mda-refer-badge" data-status="' + esc(h.status) + '">' + esc(statusLabel(h.status, lang)) + '</span><span>' + esc(h.reward_earned ? (rl || statusLabel("rewarded", lang)) : "—") + '</span></li>';
    }).join("") : '<li class="mda-refer-empty">' + esc(pick("noHistory", lang)) + '</li>';
    return '<section class="mda-refer" data-lang="' + lang + '">' +
      '<header class="mda-refer-head"><h2>' + esc(pick("title", lang)) + '</h2><p>' + esc(pick("subtitle", lang)) + '</p></header>' +
      (flash ? '<p class="mda-refer-feedback" role="status" data-refer-flash="1" data-error="' + (meta.flashError ? "1" : "0") + '">' + esc(flash) + '</p>' : '') +
      '<div class="mda-refer-code-card">' + (code ? '<p class="mda-refer-label">' + esc(pick("yourCode", lang)) + '</p><p class="mda-refer-code" data-referral-code="' + esc(code) + '">' + esc(code) + '</p>' +
        '<p class="mda-refer-label">' + esc(pick("yourLink", lang)) + '</p><p class="mda-refer-link" data-referral-link="' + esc(link) + '"><a href="' + esc(link) + '" target="_blank" rel="noopener">' + esc(link) + '</a></p>' +
        '<div class="mda-refer-actions"><button type="button" class="mda-btn mda-btn-o" data-refer-act="copy-code">' + esc(pick("copyCode", lang)) + '</button><button type="button" class="mda-btn mda-btn-o" data-refer-act="copy-link">' + esc(pick("copyLink", lang)) + '</button><button type="button" class="mda-btn" data-refer-act="share">' + esc(pick("share", lang)) + '</button></div>' :
        '<p class="mda-refer-empty">' + esc(pick("emptyCode", lang)) + '</p>') + '<p class="mda-refer-feedback" role="status" aria-live="polite"></p></div>' +
      '<div class="mda-refer-stats">' + stat(pick("invited", lang), Number(st.invited || 0), "invited") + stat(pick("pending", lang), Number(st.pending || 0), "pending") + stat(pick("qualified", lang), Number(st.qualified || 0), "qualified") + stat(pick("notEligible", lang), Number(st.not_eligible || 0), "not_eligible") + stat(pick("rewarded", lang), Number(st.rewarded || 0), "rewarded") + stat(pick("rewardsEarned", lang), Number(st.rewards_earned || 0), "rewards_earned") + stat(pick("rewardsAvailable", lang), Number(st.rewards_available || 0), "rewards_available") + stat(pick("rewardsRedeemed", lang), Number(st.rewards_redeemed || 0), "rewards_redeemed") + '</div>' +
      milestoneHtml +
      '<div class="mda-refer-section"><h3>' + esc(pick("rewards", lang)) + '</h3><ul class="mda-refer-rewards">' + rewardHtml + '</ul></div>' +
      '<div class="mda-refer-section"><h3>' + esc(pick("history", lang)) + '</h3><div class="mda-refer-history-head"><span>' + esc(pick("referral", lang)) + '</span><span>' + esc(pick("date", lang)) + '</span><span>' + esc(pick("status", lang)) + '</span><span>' + esc(pick("reward", lang)) + '</span></div><ul class="mda-refer-history">' + historyHtml + '</ul></div>' +
      '<form class="mda-refer-apply" data-refer-form="claim" novalidate><h3>' + esc(pick("applyCode", lang)) + '</h3><p>' + esc(pick("applyHint", lang)) + '</p><div class="mda-refer-apply-row"><label for="mdaReferCode">' + esc(pick("applyCode", lang)) + '</label><input id="mdaReferCode" name="code" maxlength="20" autocomplete="off" placeholder="ABCD1234" pattern="[A-Za-z0-9]{6,20}"><button type="submit" class="mda-btn">' + esc(pick("apply", lang)) + '</button></div><p class="mda-refer-feedback" role="status" aria-live="polite"></p></form>' +
      '</section>';
  }
  function renderFailure(key, lang) {
    var msg = pick(key === "session" ? "sessionExpired" : key === "not_available" ? "notAvailable" : "loadError", lang);
    return '<section class="mda-refer" data-lang="' + lang + '"><header class="mda-refer-head"><h2>' + esc(pick("title", lang)) + '</h2></header><p class="mda-refer-feedback" role="alert" data-error="1">' + esc(msg) + '</p></section>';
  }
  function claimMessage(key, lang) {
    if (key === "self_referral") return pick("selfCode", lang);
    if (key === "already_referred") return pick("alreadyReferred", lang);
    if (key === "member_not_found") return pick("memberRequired", lang);
    if (key === "invalid_referral") return pick("invalidCode", lang);
    if (key === "session") return pick("sessionExpired", lang);
    if (key === "not_available") return pick("notAvailable", lang);
    return pick("claimFailed", lang);
  }
  async function copyText(text) {
    try {
      if (root.navigator && root.navigator.clipboard && root.navigator.clipboard.writeText) {
        await root.navigator.clipboard.writeText(text);
        return true;
      }
      if (!root.document) return false;
      var ta = root.document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      root.document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = root.document.execCommand("copy") === true; } catch (e) { ok = false; }
      ta.remove();
      return ok;
    } catch (e) { return false; }
  }
  function readSavedRef() { try { return String(root.localStorage.getItem("md_ref") || "").trim().toUpperCase(); } catch (e) { return ""; } }
  function clearSavedRef(code) { try { if (readSavedRef() === String(code || "").toUpperCase()) root.localStorage.removeItem("md_ref"); } catch (e) {} }

  async function mount(el, opts) {
    opts = opts || {};
    var client = opts.client;
    var getLang = typeof opts.getLang === "function" ? opts.getLang : function () { return opts.getLang || (root.document && root.document.documentElement && root.document.documentElement.lang) || "en"; };
    if (!el || !client || typeof client.rpc !== "function") throw new Error("Refer & Earn needs a container and a signed-in Supabase client.");
    if (el.__mdRefInstance && typeof el.__mdRefInstance.destroy === "function") el.__mdRefInstance.destroy();

    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var fallbackListeners = [];
    function on(type, fn) {
      if (ctrl) el.addEventListener(type, fn, { signal: ctrl.signal });
      else { el.addEventListener(type, fn); fallbackListeners.push([type, fn]); }
    }
    var state = { data: {}, orders: [], lang: langCode(getLang()), flash: "", flashError: false, ordersError: false, claimBusy: false, applyBusy: {}, previewSeq: 0, autoClaimChecked: false, destroyed: false, fatal: "" };

    async function fetchAll() {
      var r = await client.rpc("md_referral_my_profile");
      if (r && r.error) throw r.error;
      var data = (r && r.data) || {}, orders = [], ordersError = false;
      try {
        var o = await client.rpc("md_referral_eligible_orders");
        if (o && o.error) ordersError = true; else if (Array.isArray(o && o.data)) orders = o.data;
      } catch (e) { ordersError = true; }
      return { data: data, orders: orders, ordersError: ordersError };
    }
    async function paint() {
      if (state.destroyed) return;
      state.lang = langCode(getLang());
      try {
        var all = await fetchAll();
        if (state.destroyed) return;
        state.data = all.data; state.orders = all.orders; state.ordersError = all.ordersError; state.fatal = "";
        var flash = state.flash, flashError = state.flashError;
        state.flash = ""; state.flashError = false;
        el.innerHTML = render(all.data, state.lang, all.orders, flash, { flashError: flashError, ordersError: all.ordersError });
      } catch (e) {
        if (state.destroyed) return;
        var key = knownCode(e);
        state.fatal = key === "session" || key === "not_available" ? key : "generic";
        el.innerHTML = renderFailure(state.fatal, state.lang);
      }
    }
    async function applyClaim(code, fromForm, input, out) {
      var lang = state.lang;
      if (state.claimBusy) return false;
      var val = String(code || "").trim().toUpperCase();
      if (!CODE_RE.test(val)) {
        if (fromForm && out) { out.textContent = pick("invalidCode", lang); out.setAttribute("data-error", "1"); }
        return false;
      }
      state.claimBusy = true;
      var btn = fromForm && el.querySelector('[data-refer-form="claim"] button[type="submit"]');
      if (btn) btn.disabled = true;
      if (input) input.disabled = true;
      try {
        var cr = await client.rpc("md_referral_claim", { p_code: val });
        if (cr && cr.error) throw cr.error;
        if (cr && cr.data && cr.data.ok === false) throw new Error(String(cr.data.error || "claim_failed"));
        var status = cr && cr.data && cr.data.status ? String(cr.data.status) : "pending";
        clearSavedRef(val);
        try { root.sessionStorage.removeItem("md_ref_auto_" + val); } catch (e) {}
        state.flash = pick("applied", state.lang) + (status !== "pending" ? " (" + statusLabel(status, state.lang) + ")" : "");
        state.flashError = false;
        await paint();
        return true;
      } catch (e) {
        var key = knownCode(e), msg = claimMessage(key, state.lang);
        if (key === "session" || key === "not_available") { state.flash = msg; state.flashError = true; await paint(); }
        else if (fromForm && out) { out.textContent = msg; out.setAttribute("data-error", "1"); if (btn) btn.disabled = false; if (input) input.disabled = false; }
        else { state.flash = msg; state.flashError = true; await paint(); }
        return false;
      } finally {
        state.claimBusy = false;
        if (state.destroyed) return false;
        var cur = el.querySelector('[data-refer-form="claim"] button[type="submit"]');
        if (cur) cur.disabled = false;
        var curInput = el.querySelector('[data-refer-form="claim"] input[name="code"]');
        if (curInput) curInput.disabled = false;
      }
    }
    async function maybeAutoClaim() {
      if (state.autoClaimChecked || state.fatal || state.claimBusy) return;
      state.autoClaimChecked = true;
      var saved = readSavedRef();
      if (!saved || !CODE_RE.test(saved)) return;
      var tried = false;
      try { tried = root.sessionStorage.getItem("md_ref_auto_" + saved) === "1"; } catch (e) {}
      if (tried) return; // Do not submit again on remount, navigation, or sign-in.
      try { root.sessionStorage.setItem("md_ref_auto_" + saved, "1"); } catch (e) {}
      var ok = await applyClaim(saved, false, null, null);
      if (ok) {
        // Applied once; keep a flash while clearing md_ref only after success.
        state.flash = pick("applied", state.lang); state.flashError = false;
        await paint();
      }
    }

    on("click", async function (ev) {
      var b = ev.target && ev.target.closest ? ev.target.closest("[data-refer-act]") : null;
      if (!b) return;
      var lang = state.lang, code = String(state.data.code || "").toUpperCase(), link = code ? linkFor(code) : "";
      function setFeedback(msg, isErr) { var f = el.querySelector(".mda-refer-code-card .mda-refer-feedback"); if (f) { f.textContent = msg; f.setAttribute("data-error", isErr ? "1" : "0"); } }
      var act = b.dataset.referAct;
      if (act === "copy-code") { var ok1 = await copyText(code); setFeedback(ok1 ? pick("codeCopied", lang) : pick("copyFailed", lang), !ok1); }
      else if (act === "copy-link") { var ok2 = await copyText(link); setFeedback(ok2 ? pick("linkCopied", lang) : pick("copyFailed", lang), !ok2); }
      else if (act === "share") {
        var text = pick("shareText", lang);
        if (root.navigator && typeof root.navigator.share === "function") {
          try { await root.navigator.share({ title: "Maison Dulce", text: text + ": " + link, url: link }); setFeedback(pick("shareSuccess", lang), false); }
          catch (e) {
            if (e && e.name === "AbortError") { setFeedback(pick("shareCancelled", lang), false); }
            else { var ok3 = await copyText(link); setFeedback(ok3 ? pick("shareCopiedFallback", lang) : pick("shareCopyFailed", lang), !ok3); }
          }
        } else { var ok4 = await copyText(link); setFeedback(ok4 ? pick("shareCopiedFallback", lang) : pick("shareCopyFailed", lang), !ok4); }
      }
    });
    on("change", async function (ev) {
      var sel = ev.target && ev.target.closest ? ev.target.closest('select[name="order"]') : null;
      if (!sel) return;
      var form = sel.closest("[data-refer-apply]");
      if (!form) return;
      var out = form.querySelector(".mda-refer-preview"), lang = state.lang, value = sel.value, seq = ++state.previewSeq;
      if (out) { out.textContent = ""; out.setAttribute("data-error", "0"); }
      if (!value) return;
      if (out) out.textContent = pick("checking", lang);
      try {
        var pr = await client.rpc("md_referral_reward_preview", { p_reward_id: form.dataset.referApply, p_order_number: value });
        if (pr && pr.error) throw pr.error;
        if (state.destroyed || seq !== state.previewSeq || !form.isConnected || sel.value !== value) return; // stale response
        var p = (pr && pr.data) || {};
        if (out) { out.textContent = previewText(p, lang); out.setAttribute("data-error", p && p.eligible === false ? "1" : "0"); }
      } catch (e) {
        if (state.destroyed || seq !== state.previewSeq || !form.isConnected || sel.value !== value) return;
        if (out) { out.textContent = reasonText("generic", lang); out.setAttribute("data-error", "1"); }
      }
    });
    on("submit", async function (ev) {
      var form = ev.target;
      if (!form || !form.matches) return;
      if (form.matches('[data-refer-form="claim"]')) {
        ev.preventDefault();
        if (state.claimBusy) return;
        var input = form.querySelector('input[name="code"]'), out = form.querySelector(".mda-refer-feedback");
        if (out) { out.textContent = ""; out.setAttribute("data-error", "0"); }
        await applyClaim(input && input.value, true, input, out);
        return;
      }
      if (form.matches("[data-refer-apply]")) {
        ev.preventDefault();
        var rewardId = form.dataset.referApply || "";
        if (state.applyBusy[rewardId]) return;
        var sel = form.querySelector('select[name="order"]'), fb = form.querySelector(".mda-refer-feedback"), lang2 = state.lang;
        var order = String(sel && sel.value || "").trim();
        if (!order) { if (fb) { fb.textContent = pick("orderRequired", lang2); fb.setAttribute("data-error", "1"); } return; }
        state.applyBusy[rewardId] = true;
        var btn = form.querySelector('button[type="submit"]');
        if (btn) btn.disabled = true; if (sel) sel.disabled = true;
        if (fb) { fb.textContent = ""; fb.setAttribute("data-error", "0"); }
        try {
          var ar = await client.rpc("md_referral_apply_reward", { p_reward_id: rewardId, p_order_number: order });
          if (ar && ar.error) throw ar.error;
          var d = (ar && ar.data) || {};
          if (d.ok === false) throw new Error(String(d.error || "apply_failed"));
          var shownOrder = String(d.order_number || order);
          if ((Number(d.discount_cents) || 0) > 0) state.flash = pick("rewardApplied", lang2).replace("{o}", shownOrder).replace("{d}", money(d.discount_cents));
          else state.flash = pick("rewardAppliedManual", lang2).replace("{o}", shownOrder);
          state.flashError = false;
          await paint();
        } catch (e) {
          if (fb) { fb.textContent = pick("applyFailed", lang2).replace("{r}", reasonText(errReason(e), lang2)); fb.setAttribute("data-error", "1"); }
          if (btn) btn.disabled = false; if (sel) sel.disabled = false;
        } finally { state.applyBusy[rewardId] = false; }
      }
    });

    async function destroy() {
      state.destroyed = true;
      if (ctrl) ctrl.abort();
      fallbackListeners.forEach(function (x) { try { el.removeEventListener(x[0], x[1]); } catch (e) {} });
      fallbackListeners = [];
      if (el.__mdRefInstance && el.__mdRefInstance.state === state) { try { delete el.__mdRefInstance; } catch (e) { el.__mdRefInstance = null; } }
    }
    el.__mdRefInstance = { state: state, destroy: destroy };
    await paint();
    await maybeAutoClaim();
    return el.__mdRefInstance && el.__mdRefInstance.state === state ? state.data : {};
  }
  function unmount(el) {
    if (!el) return;
    if (el.__mdRefInstance && typeof el.__mdRefInstance.destroy === "function") el.__mdRefInstance.destroy();
    if (el) el.innerHTML = "";
  }
  root.MDReferEarn = { ORIGIN: ORIGIN, linkFor: linkFor, render: render, mount: mount, unmount: unmount, statusLabel: statusLabel, maskEmail: maskEmail, progressText: progressText, reasonText: reasonText, previewText: previewText, translations: T };
})(typeof window !== "undefined" ? window : globalThis);
