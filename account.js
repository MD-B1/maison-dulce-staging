/* Maison Dulce customer account portal.
   Uses the existing public Supabase client and the existing six-digit email code flow.
   Customer data is loaded and changed only through secured Supabase RPCs. */
(function(){
"use strict";
const S={
  client:null,ctx:null,user:null,email:"",signedIn:false,
  data:null,loadedFor:null,loading:false,error:null,
  favoriteIds:new Set(),selectedOrderId:null,emailChange:null,
  flash:null,busy:false
};
let bound=false,mountSeq=0;
const TABS=[
  ["overview","Overview","Resumen"],
  ["profile","My Profile","Mi perfil"],
  ["orders","My Orders","Mis pedidos"],
  ["rewards","My Rewards","Mis recompensas"],
  ["favorites","My Favorites","Mis favoritos"],
  ["reviews","My Reviews","Mis reseñas"],
  ["settings","Account Settings","Configuración"]
];
const esc=v=>String(v==null?"":v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=(sel,root)=> (root||document).querySelector(sel);
const _=(en,es)=>((S.ctx&&S.ctx.getLang&&S.ctx.getLang())==="es"?es:en);
const lang=()=>((S.ctx&&S.ctx.getLang&&S.ctx.getLang())==="es"?"es":"en");
const txt=(v,l,en,es)=>v&&typeof v==="object"?(l==="es"?(v.es||v.en||""):(v.en||v.es||"")):(v||(l==="es"?es:en));
const money=c=>"$"+((+c||0)/100).toFixed(2);
const fmtDate=d=>{if(!d)return "—";try{const x=new Date(String(d).length<=10?String(d)+"T12:00:00Z":d);if(isNaN(x.getTime()))return esc(d);return x.toLocaleDateString(lang()==="es"?"es-US":"en-US",{timeZone:"America/New_York",year:"numeric",month:"short",day:"numeric"})}catch(e){return esc(d)}};
const fmtDateTime=d=>{if(!d)return "—";try{const x=new Date(d);if(isNaN(x.getTime()))return esc(d);return x.toLocaleString(lang()==="es"?"es-US":"en-US",{timeZone:"America/New_York",dateStyle:"medium",timeStyle:"short"})}catch(e){return esc(d)}};
const statusLabel=s=>{
  const m={
    "Pending Review":["Pending Review","Pendiente de revisión"],
    "Accepted":["Accepted","Aceptado"],
    "Awaiting Payment":["Awaiting Payment","Esperando pago"],
    "In Preparation":["In Preparation","En preparación"],
    "Ready for Pickup":["Ready for Pickup","Listo para recoger"],
    "Out for Delivery":["Out for Delivery","En camino"],
    "Completed":["Completed","Completado"],
    "Declined":["Declined","Rechazado"],
    "Cancelled":["Cancelled","Cancelado"]
  };
  return m[s]?_((m[s][0]),m[s][1]):esc(s||"—");
};
const rewardLabel=type=>type==="discount_10"?_("10% OFF","10% OFF"):type==="discount_20"?_("20% OFF","20% OFF"):_("FREE TREAT","FREE TREAT");
const rewardText=type=>type==="discount_10"?_("10% off your order","10 % de descuento en tu pedido"):type==="discount_20"?_("20% off your order","20 % de descuento en tu pedido"):_("One complimentary regular dessert cup","Una copa de postre regular de cortesía");
const rewardStatus=s=>s==="available"?_("Available","Disponible"):s==="redeemed"?_("Redeemed","Canjeada"):s==="void"?_("Void","Anulada"):esc(s||"");
const moderationLabel=s=>s==="approved"?_("Approved","Aprobada"):s==="rejected"?_("Rejected","Rechazada"):_("Pending","Pendiente");
const moderationClass=s=>s==="approved"?"good":s==="rejected"?"bad":"warn";
function authErr(m){
  m=String((m&&m.message)||m||"");
  if(/expired/i.test(m))return _("That code has expired. Request a new code and try again.","Ese código expiró. Solicita uno nuevo e inténtalo de nuevo.");
  if(/already|used/i.test(m))return _("That code was already used. Request a new code.","Ese código ya se usó. Solicita uno nuevo.");
  if(/invalid.*token|token.*invalid|invalid.*otp|otp.*invalid|incorrect/i.test(m))return _("That code is not correct. Check the 6 digits and try again.","Ese código no es correcto. Revisa los 6 dígitos e inténtalo de nuevo.");
  if(/rate|too many|over_email_send_rate_limit/i.test(m))return _("Too many requests. Wait a little before trying again.","Demasiadas solicitudes. Espera un poco antes de intentarlo de nuevo.");
  if(/failed to fetch|network|fetch/i.test(m))return _("Network error. Check your connection and try again.","Error de red. Revisa tu conexión e inténtalo de nuevo.");
  if(/session/i.test(m))return _("Your session ended. Sign in again.","Tu sesión terminó. Inicia sesión de nuevo.");
  if(/already.*registered|already.*exists/i.test(m))return _("That email address is already in use.","Ese correo electrónico ya está en uso.");
  if(/email/i.test(m))return _("We could not update the email. Check the address and try again.","No pudimos actualizar el correo. Revisa la dirección e inténtalo de nuevo.");
  return _("We could not sign you in. Try again.","No pudimos iniciar sesión. Inténtalo de nuevo.");
}
function accountErr(e){
  const m=String((e&&e.message)||e||"");
  if(/promotion_conflict/.test(m))return _("This order uses a promotion code. Rewards cannot be combined with other promotions.","Este pedido usa un código de promoción. Las recompensas no se pueden combinar con otras promociones.");
  if(/order_before_reward/.test(m))return _("That order was placed before this reward was issued. Choose a newer order.","Ese pedido se hizo antes de que se emitiera esta recompensa. Elige un pedido más nuevo.");
  if(/order_not_member/.test(m))return _("That order does not use your verified email address.","Ese pedido no usa tu correo verificado.");
  if(/order_not_found/.test(m))return _("We could not find that order number.","No encontramos ese número de pedido.");
  if(/order_not_eligible/.test(m))return _("That order is completed, cancelled, or declined. Choose an open future order.","Ese pedido está completado, cancelado o rechazado. Elige un pedido futuro abierto.");
  if(/reward_unavailable|reward_not_found/.test(m))return _("That reward is no longer available. Refresh the page.","Esa recompensa ya no está disponible. Actualiza la página.");
  if(/order_required/.test(m))return _("Enter a future order number.","Escribe un número de pedido futuro.");
  if(/invalid_birthday/.test(m))return _("Enter a valid birthday that is not in the future.","Escribe un cumpleaños válido que no esté en el futuro.");
  if(/invalid_phone/.test(m))return _("Enter a valid phone number.","Escribe un número de teléfono válido.");
  if(/invalid_name/.test(m))return _("Names must be 80 characters or fewer.","Los nombres deben tener 80 caracteres o menos.");
  if(/invalid_language/.test(m))return _("Choose English or Spanish.","Elige inglés o español.");
  if(/product_not_found/.test(m))return _("That dessert is no longer listed.","Ese postre ya no está en la lista.");
  if(/email_not_verified|auth_required/.test(m))return _("Verify your email and sign in again.","Verifica tu correo e inicia sesión de nuevo.");
  if(/account_conflict/.test(m))return _("This email is linked to another account. Contact us for help.","Este correo está vinculado a otra cuenta. Escríbenos para ayuda.");
  if(/Could not find the function|schema cache|does not exist/i.test(m))return _("The account database is not ready. Apply the account migration in Supabase, then try again.","La base de datos de cuentas no está lista. Aplica la migración de cuentas en Supabase y vuelve a intentarlo.");
  if(/Not signed in|JWT|session/i.test(m))return _("Your session ended. Sign in again.","Tu sesión terminó. Inicia sesión de nuevo.");
  return _("Something went wrong. Please try again.","Algo salió mal. Inténtalo de nuevo.");
}
async function rpc(name,args){
  if(!S.client)throw new Error("not_connected");
  const r=await S.client.rpc(name,args||{});
  if(r.error)throw r.error;
  return r.data;
}
function readSession(session){
  const prev=S.user&&S.user.id;
  S.user=session&&session.user?session.user:null;
  S.email=(S.user&&S.user.email)||"";
  S.signedIn=!!S.user;
  if(prev!==(S.user&&S.user.id)){
    S.data=null;S.loadedFor=null;S.selectedOrderId=null;S.emailChange=null;
    if(S.signedIn)S.favoriteIds=new Set();
  }
}
async function refreshSession(){
  if(!S.client)return null;
  try{const {data,error}=await S.client.auth.getSession();if(error)throw error;readSession(data&&data.session);updateNav();if(S.signedIn)loadFavoritesOnly();return data&&data.session}
  catch(e){return null}
}
function updateNav(){
  const el=$("#hrew");if(!el)return;
  el.textContent=S.signedIn?_("My Account","Mi cuenta"):_("Sign In / Sign Up","Iniciar sesión / Crear cuenta");
  el.setAttribute("href","#/account");
  el.classList.toggle("on",/^#\/account/.test(location.hash));
}
function headerLinkHtml(config,l,opts){
  const c=(config&&config.placements&&config.placements.header)||{};
  if(c.visible===false)return "";
  const label=S.signedIn?_("My Account","Mi cuenta"):_("Sign In / Sign Up","Iniciar sesión / Crear cuenta");
  const cls="hrew mdl-hlink"+(c.position==="left"?" hrew-left":"")+(opts&&opts.active?" on":"");
  const st=[
    `--mdl-h-bg:${esc(c.background||"#F4DDE3")}`,`--mdl-h-text:${esc(c.text_color||"#49383D")}`,`--mdl-h-border:${esc(c.border_color||"#D9C4A5")}`,
    `--mdl-h-bw:${(+c.border_width===0?0:+c.border_width||1)}px`,`--mdl-h-radius:${c.radius==null?999:+c.radius}px`,
    `--mdl-h-py:${c.padding_y==null?10:+c.padding_y}px`,`--mdl-h-px:${c.padding_x==null?18:+c.padding_x}px`,
    `--mdl-h-fs:${c.font_size==null?12:+c.font_size}px`,`--mdl-h-ls:${c.letter_spacing==null?0.12:+c.letter_spacing}em`,
    `margin-left:${c.margin_left==null?0:+c.margin_left}px`,`margin-right:${c.margin_right==null?0:+c.margin_right}px`
  ].join(";");
  return `<a class="${cls}"${opts&&opts.id?` id="${esc(opts.id)}"`:""} href="#/account" style="${st}">${esc(label)}</a>`;
}
function activeTab(){
  const h=location.hash.replace(/^#\/?/,"").split("/");
  if(h[0]!=="account")return "overview";
  return TABS.some(x=>x[0]===h[1])?h[1]:"overview";
}
function pageShell(){
  return `<section class="sec mda-section"><div class="w" style="max-width:1160px"><div id="acctroot" class="mda-root"><div class="mda-loading">${esc(_("Loading your account…","Cargando tu cuenta…"))}</div></div></div></section>`;
}
function authScreen(){
  const st=S.ctx&&S.ctx.getAuthState?S.ctx.getAuthState():{};
  const email=st.email||"";
  const sent=!!st.sent;
  const msg=st.msg||"";
  const wrap=document.createElement("div");
  wrap.innerHTML=`<div class="mda-shell"><div class="mda-auth">
    <p class="mda-eyebrow">Maison Dulce</p>
    <h2>${esc(_("Sign in or create your account","Inicia sesión o crea tu cuenta"))}</h2>
    <p class="mda-sub">${esc(_("Enter your email and we will send a 6-digit verification code. No password is needed. Guest ordering stays available.","Escribe tu correo y te enviaremos un código de verificación de 6 dígitos. No necesitas contraseña. Los pedidos como invitado siguen disponibles."))}</p>
    <div class="mda-card">
      <form id="loyform" novalidate>
        <div class="mda-field"><label for="loyemail">${esc(_("Email","Correo electrónico"))}</label><input id="loyemail" type="email" autocomplete="email" maxlength="200" value="${esc(email)}" required></div>
        <button class="mda-btn" type="submit">${esc(_("Email me a 6-digit code","Enviarme un código de 6 dígitos"))}</button>
      </form>
      <div class="mda-note${st.err?" err":""}" id="loymsg" role="status">${esc(msg)}</div>
      <div id="loycodewrap" ${sent?"":"hidden"} style="margin-top:18px;border-top:1px solid rgba(217,196,165,.6);padding-top:16px">
        <p class="mda-help">${esc(_("Enter the 6-digit code from your email. The code expires after a short time. Check your spam folder if needed.","Escribe el código de 6 dígitos de tu correo. El código vence pronto. Revisa la carpeta de spam si hace falta."))}</p>
        <form id="loycodeform" class="mda-redeem-form" novalidate>
          <div class="mda-field"><label for="loytoken">${esc(_("6-digit code","Código de 6 dígitos"))}</label><input id="loytoken" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000"></div>
          <button class="mda-btn mda-btn-o" type="submit">${esc(_("Verify code","Verificar código"))}</button>
          <button class="mda-btn mda-btn-o" type="button" id="loyresend" data-a="loyresend">${esc(_("Resend code","Reenviar código"))}</button>
        </form>
      </div>
    </div>
    <p class="mda-help" style="margin-top:14px">${esc(_("You can still browse and send an order request as a guest. Creating an account is optional.","Puedes seguir explorando y enviar una solicitud como invitado. Crear una cuenta es opcional."))}</p>
  </div></div>`;
  return wrap.innerHTML;
}
async function loadFavoritesOnly(){
  if(!S.client||!S.signedIn)return;
  try{
    const list=await rpc("md_account_favorites_list");
    S.favoriteIds=new Set((Array.isArray(list)?list:[]).map(x=>x.product_id));
    if(S.data)S.data.favorites=Array.isArray(list)?list:[];
    if(S.ctx&&S.ctx.refreshFavoritesUI)S.ctx.refreshFavoritesUI();
  }catch(e){}
}
async function loadData(force){
  S.loading=true;
  const safe=p=>p.then(data=>({data,error:null})).catch(error=>({error,data:null}));
  const [pr,dr,orr,fr,rr]=await Promise.all([
    safe(rpc("md_account_profile_get")),
    safe(rpc("md_loyalty_dashboard")),
    safe(rpc("md_account_my_orders")),
    safe(rpc("md_account_favorites_list")),
    safe(rpc("md_account_my_reviews"))
  ]);
  const data={
    profile:pr.data||null,
    dash:dr.data||{},
    orders:Array.isArray(orr.data)?orr.data:[],
    favorites:Array.isArray(fr.data)?fr.data:[],
    reviews:Array.isArray(rr.data)?rr.data:[],
    errors:{profile:pr.error||null,dashboard:dr.error||null,orders:orr.error||null,favorites:fr.error||null,reviews:rr.error||null}
  };
  S.favoriteIds=new Set(data.favorites.map(x=>x.product_id));
  const reviewPhotos=[];
  for(const rv of data.reviews){
    rv.photos=(rv.photos||[]).map(p=>{
      const copy={...p};
      if(p.status==="approved"&&p.storage_path&&S.client)reviewPhotos.push(copy);
      return copy;
    });
  }
  await Promise.all(reviewPhotos.map(async p=>{
    try{const r=await S.client.storage.from("review-photos").createSignedUrl(p.storage_path,3600);if(r.data&&r.data.signedUrl)p.signedUrl=r.data.signedUrl}catch(e){}
  }));
  S.data=data;S.loadedFor=S.user&&S.user.id;
  if(S.ctx&&S.ctx.refreshFavoritesUI)S.ctx.refreshFavoritesUI();
  const pref=data.profile&&data.profile.language;
  if(pref&&pref!==S.ctx.getLang()&&S.ctx.applyProfileLanguage&&S.ctx.applyProfileLanguage(pref)){
    try{delete S.data.errors.profile}catch(e){}
    setTimeout(()=>{if(S.ctx&&S.ctx.rerender)S.ctx.rerender(true)},0);
  }
  S.loading=false;
}
async function mount(force){
  const root=$("#acctroot");if(!root)return;
  const seq=++mountSeq;
  if(!S.client){root.innerHTML=`<div class="mda-note err">${esc(_("The account service is not connected yet.","El servicio de cuentas aún no está conectado."))}</div>`;return}
  try{
    const {data,error}=await S.client.auth.getSession();if(error)throw error;
    if(seq!==mountSeq)return;
    readSession(data&&data.session);updateNav();
    if(!S.signedIn){root.innerHTML=authScreen();return}
    if(!force&&S.loadedFor===S.user.id&&S.data){render(root);return}
    root.innerHTML=`<div class="mda-shell"><div class="mda-loading">${esc(_("Loading your account…","Cargando tu cuenta…"))}</div></div>`;
    await loadData();
    if(seq!==mountSeq)return;
    if(!$("#acctroot"))return;
    render(root,seq);
  }catch(e){
    if(seq!==mountSeq)return;
    root.innerHTML=`<div class="mda-note err" role="alert">${esc(accountErr(e))}</div><div class="mda-actions"><button type="button" class="mda-btn mda-btn-o" data-mda="retry">${esc(_("Try again","Intentar de nuevo"))}</button></div>`;
  }
}
function flashHtml(){
  if(!S.flash)return "";
  const f=S.flash;S.flash=null;
  return `<div class="mda-note${f.err?" err":" ok"}" role="status">${esc(f.text)}</div>`;
}
function render(root,seq){
  const tab=activeTab();
  const d=S.data||{profile:null,dash:{},orders:[],favorites:[],reviews:[],errors:{}};
  const profile=d.profile||{};
  const first=profile.first_name||"";
  const greeting=first?`${_("Welcome back","Bienvenida de nuevo")}, ${first}.`:_("Welcome to your Maison Dulce account.","Bienvenida a tu cuenta de Maison Dulce.");
  const needsSetup=Object.keys(d.errors||{}).some(k=>d.errors[k]&&/Could not find the function|schema cache|does not exist/i.test(String(d.errors[k].message||d.errors[k])));
  const tabsHtml=TABS.map(x=>`<a class="mda-tab${tab===x[0]?" on":""}" href="#/account/${x[0]}">${esc(_(x[1],x[2]))}</a>`).join("");
  const navLabel=tab==="overview"?_("Overview","Resumen"):_(TABS.find(x=>x[0]===tab)[1],TABS.find(x=>x[0]===tab)[2]);
  let body="";
  if(tab==="overview")body=renderOverview(d,profile);
  else if(tab==="profile")body=renderProfile(profile,d);
  else if(tab==="orders")body=renderOrders(d);
  else if(tab==="rewards")body=renderRewards(d);
  else if(tab==="favorites")body=renderFavorites(d);
  else if(tab==="reviews")body=renderReviews(d);
  else body=renderSettings(profile,d);
  root.innerHTML=`<div class="mda-shell">
    <div class="mda-head"><div><p class="mda-eyebrow">Maison Dulce</p><h1>${esc(_("My Account","Mi cuenta"))}</h1><p class="mda-sub">${esc(greeting)} ${esc(_("Manage your profile, orders, rewards, favorites and reviews in one place.","Gestiona tu perfil, pedidos, recompensas, favoritos y reseñas en un solo lugar."))}</p></div><div class="mda-user">${esc(S.email||"")}</div></div>
    ${needsSetup?`<div class="mda-note err">${esc(_("The account database setup is not complete. Apply the account migration in Supabase, then retry.","La configuración de la base de datos de cuentas está incompleta. Aplica la migración de cuentas en Supabase y vuelve a intentarlo."))}</div>`:""}
    ${flashHtml()}
    <nav class="mda-tabs" aria-label="${esc(_("Account sections","Secciones de la cuenta"))}">${tabsHtml}</nav>
    <div role="region" aria-label="${esc(navLabel)}">${body}</div>
  </div>`;
  if(seq&&seq!==mountSeq)return;
}
function statsGrid(d,profile){
  const dash=d.dash||{},rewards=dash.rewards||[];
  const avail=+dash.available_count||rewards.filter(r=>r.status==="available").length;
  const stamps=+dash.punch_count||0;
  const progress=+dash.progress||0;
  return `<div class="mda-overview-grid">
    <div class="mda-stat"><b>${stamps}</b><span>${esc(_("Active stamps","Sellos activos"))}</span></div>
    <div class="mda-stat"><b>${progress} / 8</b><span>${esc(_("Current card progress","Progreso de la tarjeta actual"))}</span></div>
    <div class="mda-stat"><b>${avail}</b><span>${esc(_("Available rewards","Recompensas disponibles"))}</span></div>
  </div>`;
}
function nextMilestone(progress){
  if(progress<3)return {need:3-progress,label:_("10% OFF","10% OFF"),at:3};
  if(progress<6)return {need:6-progress,label:_("20% OFF","20% OFF"),at:6};
  if(progress<8)return {need:8-progress,label:_("One complimentary reward treat","Un postre de cortesía"),at:8};
  return null;
}
function rewardCard(dash){
  const active=+dash.punch_count||0;
  const cardStart=active===0?0:Math.floor((active-1)/8)*8;
  const pos=active===0?0:active-cardStart;
  const labels={3:"10%<br>OFF",6:"20%<br>OFF",8:_("FREE<br>TREAT","POSTRE<br>GRATIS")};
  const stamps=[1,2,3,4,5,6,7,8].map(n=>{
    const filled=n<=pos,reward=n===3||n===6||n===8;
    const aria=(reward?String(n)+" ":"")+(filled?_("stamp collected","sello reunido"):_("empty stamp","sello vacío"));
    return `<div class="mda-stamp${filled?" filled":""}${reward?" reward":""}" role="img" aria-label="${esc(aria)}">${reward?`<span>${labels[n]}</span>`:""}${filled?(reward?`<b aria-hidden="true">✓</b>`:`<b aria-hidden="true">MD</b>`):""}</div>`;
  }).join("");
  return `<div class="mda-reward-card"><div class="mda-reward-outer"><div class="mda-reward-inner">
    <p class="mda-reward-tag">${esc(_("A LITTLE SWEETNESS GOES A LONG WAY","UN POCO DE DULZURA RECORRE UN LARGO CAMINO"))}</p>
    <h2 class="mda-reward-title">MAISON DULCE REWARDS</h2>
    <p class="mda-reward-copy">${esc(_("Collect stamps with your qualifying purchases and enjoy a sweet reward on us!","¡Reúne sellos con tus compras que califican y disfruta de una dulce recompensa!"))}</p>
    <div class="mda-stamps" role="img" aria-label="${esc(_("Rewards card","Tarjeta de recompensas"))}: ${pos} / 8">${stamps}</div>
    <p class="mda-reward-url">www.shopmaisondulce.com</p>
  </div></div></div>`;
}
function renderOverview(d,profile){
  const dash=d.dash||{},orders=d.orders||[],reviews=d.reviews||[],favs=d.favorites||[];
  const errs=d.errors||{};
  const next=nextMilestone(+dash.progress||0);
  const progress=Math.min(8,Math.max(0,+dash.progress||0));
  const name=profile.full_name||_("Maison Dulce customer","Cliente de Maison Dulce");
  const recentOrders=orders.slice(0,3),recentReviews=reviews.slice(0,3);
  const favoritesHtml=favs.length?`<ul class="mda-list">${favs.slice(0,4).map(f=>{
    const p=findProduct(f.product_id);return `<li><div class="mda-row"><b>${esc(p?productName(p):f.product_id)}</b>${p?`<a class="mda-link" href="#/p/${esc(p.id)}">${esc(_("View","Ver"))}</a>`:""}</div></li>`;
  }).join("")}</ul>`:`<div class="mda-empty">${esc(_("No favorite desserts yet. Tap the heart on a dessert to save it.","Aún no tienes postres favoritos. Toca el corazón en un postre para guardarlo."))}</div>`;
  const ordersHtml=recentOrders.length?`<ul class="mda-list">${recentOrders.map(o=>`<li><div class="mda-row"><b>${esc(o.order_number)}</b><span class="mda-pill">${esc(statusLabel(o.status))}</span></div><div class="mda-sub">${esc(fmtDate(o.created_at))}${o.total_cents!=null?" · "+esc(money(o.total_cents)):""}</div></li>`).join("")}</ul>`:`<div class="mda-empty">${esc(_("No orders are linked to your account yet. Guest ordering stays available.","Aún no hay pedidos vinculados a tu cuenta. Los pedidos como invitado siguen disponibles."))}</div>`;
  const reviewsHtml=recentReviews.length?`<ul class="mda-list">${recentReviews.map(rv=>`<li><div class="mda-row"><b>${esc(rv.dessert||_("Maison Dulce","Maison Dulce"))}</b><span class="mda-pill ${moderationClass(rv.status)}">${esc(moderationLabel(rv.status))}</span></div><div class="mda-sub">${esc(fmtDate(rv.created_at))}${rv.rating?` · ${"★".repeat(+rv.rating)}`:""}</div><div>${esc(String(rv.body||"").slice(0,110))}${String(rv.body||"").length>110?"…":""}</div></li>`).join("")}</ul>`:`<div class="mda-empty">${esc(_("No reviews submitted from your account yet.","Aún no has enviado reseñas desde tu cuenta."))}</div>`;
  return `<div class="mda-panel">
    <p class="mda-eyebrow">${esc(_("My Overview","Mi resumen"))}</p>
    <h2>${esc(name)}</h2>
    <p class="mda-sub">${esc(profile.email||S.email||"")}</p>
    ${statsGrid(d,profile)}
    <div class="mda-cols">
      <section class="mda-card">
        <h3>${esc(_("Rewards progress","Progreso de recompensas"))}</h3>
        <div class="mda-progress" aria-hidden="true"><span style="width:${(progress/8)*100}%"></span></div>
        <p class="mda-sub">${esc(_("Current card","Tarjeta actual"))}: ${progress} / 8. ${next?esc(_(`${next.need} more stamp${next.need===1?"":"s"} to ${next.label}.`,`${next.need} sello${next.need===1?"":"s"} más para ${next.label}.`)):esc(_("All rewards on this card are unlocked.","Todas las recompensas de esta tarjeta están desbloqueadas."))}</p>
        ${errs.dashboard?`<div class="mda-note err">${esc(_("Rewards are temporarily unavailable.","Las recompensas no están disponibles ahora."))}</div>`:""}
        <div class="mda-actions"><a class="mda-btn mda-btn-o mda-btn-sm" href="#/account/rewards">${esc(_("Open my rewards","Ver mis recompensas"))}</a></div>
      </section>
      <section class="mda-card">
        <h3>${esc(_("Helpful shortcuts","Atajos útiles"))}</h3>
        <div class="mda-actions">
          <a class="mda-btn mda-btn-o mda-btn-sm" href="#/account/profile">${esc(_("Edit profile","Editar perfil"))}</a>
          <a class="mda-btn mda-btn-o mda-btn-sm" href="#/account/orders">${esc(_("View orders","Ver pedidos"))}</a>
          <a class="mda-btn mda-btn-o mda-btn-sm" href="#/account/favorites">${esc(_("View favorites","Ver favoritos"))}</a>
          <a class="mda-btn mda-btn-o mda-btn-sm" href="#/account/reviews">${esc(_("View my reviews","Ver mis reseñas"))}</a>
          <a class="mda-btn mda-btn-o mda-btn-sm" href="#/menu">${esc(_("Browse the menu","Ver el menú"))}</a>
        </div>
      </section>
    </div>
    <div class="mda-cols">
      <section class="mda-card"><h3>${esc(_("Recent orders","Pedidos recientes"))}</h3>${errs.orders?`<div class="mda-note err">${esc(_("Orders could not be loaded right now.","No se pudieron cargar los pedidos ahora."))}</div>`:ordersHtml}<div class="mda-actions"><a class="mda-link" href="#/account/orders">${esc(_("See all orders","Ver todos los pedidos"))}</a></div></section>
      <section class="mda-card"><h3>${esc(_("Favorite desserts","Postres favoritos"))}</h3>${errs.favorites?`<div class="mda-note err">${esc(_("Favorites could not be loaded right now.","No se pudieron cargar los favoritos ahora."))}</div>`:favoritesHtml}<div class="mda-actions"><a class="mda-link" href="#/account/favorites">${esc(_("See all favorites","Ver todos los favoritos"))}</a></div></section>
    </div>
    <section class="mda-card" style="margin-top:16px"><h3>${esc(_("Recent reviews","Reseñas recientes"))}</h3>${errs.reviews?`<div class="mda-note err">${esc(_("Reviews could not be loaded right now.","No se pudieron cargar las reseñas ahora."))}</div>`:reviewsHtml}<div class="mda-actions"><a class="mda-link" href="#/account/reviews">${esc(_("See all my reviews","Ver todas mis reseñas"))}</a></div></section>
  </div>`;
}
function renderProfile(profile,d){
  const value=v=>esc(v==null?"":String(v));
  const language=profile.language||lang();
  const ec=S.emailChange||null;
  const emailChangeHtml=ec?`<div class="mda-note">${esc(_("We sent a verification message to","Enviamos un mensaje de verificación a"))} <b>${esc(ec.email)}</b>. ${esc(_("Enter the 6-digit code to finish changing your email.","Escribe el código de 6 dígitos para terminar el cambio de correo."))}</div>
    <form data-mda-form="email-verify" novalidate>
      <div class="mda-field"><label for="mdaEmailCode">${esc(_("6-digit verification code","Código de verificación de 6 dígitos"))}</label><input id="mdaEmailCode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000"></div>
      <div class="mda-actions"><button class="mda-btn" type="submit">${esc(_("Verify new email","Verificar correo nuevo"))}</button><button class="mda-btn mda-btn-o" type="button" data-mda="cancel-email-change">${esc(_("Cancel","Cancelar"))}</button></div>
      <div class="mda-note" data-msg></div>
    </form>`:`
    <form data-mda-form="email-change" novalidate>
      <div class="mda-field"><label for="mdaNewEmail">${esc(_("New email address","Nuevo correo electrónico"))}</label><input id="mdaNewEmail" type="email" autocomplete="email" maxlength="200" required></div>
      <label style="display:flex;gap:8px;align-items:flex-start;margin:10px 0;font-size:.88rem"><input id="mdaEmailAck" type="checkbox" required style="margin-top:3px"><span>${esc(_("I understand that my existing loyalty history, birthday benefits, and referrals may stay with my previous email.","Entiendo que mi historial de lealtad, beneficios de cumpleaños y referidos pueden quedar con mi correo anterior."))}</span></label>
      <div class="mda-actions"><button class="mda-btn mda-btn-o" type="submit">${esc(_("Send email verification code","Enviar código de verificación"))}</button></div>
      <div class="mda-note" data-msg></div>
    </form>`;
  return `<div class="mda-panel">
    <p class="mda-eyebrow">${esc(_("My Profile","Mi perfil"))}</p>
    <h2>${esc(_("Your details","Tus datos"))}</h2>
    <p class="mda-sub">${esc(_("Keep your profile up to date. Your email is changed only after you verify the new address.","Mantén tus datos al día. Tu correo cambia solo después de verificar la dirección nueva."))}</p>
    ${d.errors&&d.errors.profile?`<div class="mda-note err">${esc(accountErr(d.errors.profile))}</div>`:""}
    <form data-mda-form="profile" novalidate style="margin-top:18px">
      <div class="mda-form-grid">
        <div class="mda-field"><label for="mdaFirst">${esc(_("First name","Nombre"))}</label><input id="mdaFirst" maxlength="80" autocomplete="given-name" value="${value(profile.first_name)}"></div>
        <div class="mda-field"><label for="mdaLast">${esc(_("Last name","Apellido"))}</label><input id="mdaLast" maxlength="80" autocomplete="family-name" value="${value(profile.last_name)}"></div>
        <div class="mda-field"><label for="mdaBirthday">${esc(_("Birthday","Cumpleaños"))}</label><input id="mdaBirthday" type="date" value="${value(profile.birthday)}"><p class="mda-help">${esc(_("Optional. Used for your account profile.","Opcional. Se usa para tu perfil de cuenta."))}</p></div>
        <div class="mda-field"><label for="mdaPhone">${esc(_("Phone number","Número de teléfono"))}</label><input id="mdaPhone" type="tel" maxlength="40" autocomplete="tel" value="${value(profile.phone)}"></div>
        <div class="mda-field"><label for="mdaEmail">${esc(_("Account email","Correo de la cuenta"))}</label><input id="mdaEmail" type="email" value="${value(profile.email||S.email)}" readonly><p class="mda-help">${esc(_("Use the email change form below to change this address safely.","Usa el formulario de cambio de correo de abajo para cambiar esta dirección de forma segura."))}</p></div>
        <div class="mda-field"><label for="mdaLang">${esc(_("Preferred language","Idioma preferido"))}</label><select id="mdaLang"><option value="en" ${language==="en"?"selected":""}>English</option><option value="es" ${language==="es"?"selected":""}>Español</option></select></div>
      </div>
      <div class="mda-actions"><button class="mda-btn" type="submit">${esc(_("Save changes","Guardar cambios"))}</button></div>
      <div class="mda-note" data-msg role="status"></div>
    </form>
    <section class="mda-card" style="margin-top:20px">
      <h3>${esc(_("Change email address","Cambiar correo electrónico"))}</h3>
      <p class="mda-help" style="margin-bottom:12px">${esc(_("We will send a verification code to the new address. Your sign-in email changes only after verification.","Enviaremos un código de verificación a la dirección nueva. Tu correo de acceso cambia solo después de verificarlo."))}</p>
      <div class="mda-note" role="note"><b>${esc(_("Important:","Importante:"))}</b> ${esc(_("Changing your email does not move your existing Maison Dulce Rewards history, birthday benefits, or referral records. They may stay associated with your previous email. They are not transferred or merged automatically.","Cambiar tu correo no mueve tu historial existente de Maison Dulce Rewards, tus beneficios de cumpleaños ni tus referidos. Pueden quedar asociados con tu correo anterior. No se transfieren ni se combinan automáticamente."))}</div>
      ${emailChangeHtml}
    </section>
  </div>`;
}
function renderOrders(d){
  const orders=d.orders||[];
  const selected=S.selectedOrderId?orders.find(o=>String(o.id)===String(S.selectedOrderId)):null;
  const err=d.errors&&d.errors.orders;
  let detail="";
  if(selected){
    const items=selected.items||[];
    const paid=+selected.amount_paid_cents||0;
    const total=selected.total_cents;
    const balance=total!=null?Math.max(total-paid,0):null;
    const paymentTxt=selected.payment_status==="paid"?_("Paid","Pagado"):selected.payment_status==="partial"?_("Partially paid","Pago parcial"):selected.payment_status==="unpaid"?_("Unpaid","Sin pagar"):_("Pending confirmation","Pendiente de confirmar");
    const payClass=selected.payment_status==="paid"?"good":selected.payment_status==="unpaid"?"warn":"";
    detail=`<div class="mda-detail">
      <div class="mda-row" style="margin-bottom:12px"><h3 style="margin:0">${esc(selected.order_number)}</h3><button type="button" class="mda-btn mda-btn-o mda-btn-sm" data-mda="order-close">${esc(_("Back to orders","Volver a pedidos"))}</button></div>
      <div class="mda-row" style="margin-bottom:12px"><span class="mda-pill">${esc(statusLabel(selected.status))}</span><span class="mda-pill ${payClass}">${esc(paymentTxt)}</span></div>
      <dl class="mda-detail-grid">
        <div><dt>${esc(_("Order date","Fecha del pedido"))}</dt><dd>${esc(fmtDate(selected.created_at))}</dd></div>
        <div><dt>${esc(_("Requested date","Fecha solicitada"))}</dt><dd>${esc(fmtDate(selected.requested_date))}${selected.requested_window?" · "+esc(selected.requested_window):""}</dd></div>
        <div><dt>${esc(_("Fulfillment","Entrega o recogida"))}</dt><dd>${esc(selected.fulfillment==="delivery"?_("Delivery","Entrega"):_("Pickup","Recoger"))}</dd></div>
        <div><dt>${esc(_("Promotion","Promoción"))}</dt><dd>${esc(selected.promo_code||_("None","Ninguna"))}</dd></div>
      </dl>
      <h3>${esc(_("Requested products","Postres solicitados"))}</h3>
      <ul class="mda-list">${items.length?items.map(it=>`<li><b>${esc(it.quantity)} × ${esc(it.name)}</b>${it.size?" · "+esc(it.size):""}${(it.options||[]).map(op=>`<br><span class="mda-sub">${esc(Array.isArray(op)?op[0]:op)}: ${esc(Array.isArray(op)?op[1]:op)}</span>`).join("")}${(it.mix||[]).length?`<br><span class="mda-sub">${esc(_("Mix","Mezcla"))}: ${it.mix.map(m=>esc(m[0])+" ×"+esc(m[1])).join(", ")}</span>`:""}${it.item_note?`<br><span class="mda-sub">${esc(it.item_note)}</span>`:""}</li>`).join(""):`<li>${esc(_("No items listed.","No hay artículos listados."))}</li>`}</ul>
      <div style="margin-top:14px;max-width:420px">
        ${selected.estimated_subtotal_cents!=null?`<div class="mda-total-row"><span>${esc(_("Estimated subtotal","Subtotal estimado"))}</span><span>${esc(money(selected.estimated_subtotal_cents))}</span></div>`:""}
        ${selected.discount_cents?`<div class="mda-total-row"><span>${esc(_("Discount","Descuento"))}</span><span>−${esc(money(selected.discount_cents))}</span></div>`:""}
        <div class="mda-total-row"><span>${esc(_("Order total","Total del pedido"))}</span><b>${total!=null?esc(money(total)):esc(_("To be confirmed","Por confirmar"))}</b></div>
        <div class="mda-total-row"><span>${esc(_("Paid so far","Pagado hasta ahora"))}</span><span>${esc(money(paid))}</span></div>
        ${balance!=null?`<div class="mda-total-row"><span>${esc(_("Remaining balance","Saldo restante"))}</span><span>${esc(money(balance))}</span></div>`:""}
      </div>
      ${selected.fulfillment_details?`<p style="margin-top:12px"><b>${esc(_("Arrangements","Coordinación"))}:</b> ${esc(selected.fulfillment_details)}</p>`:""}
      ${selected.customer_note?`<div class="mda-note"><b>${esc(_("Message from Maison Dulce","Mensaje de Maison Dulce"))}:</b> ${esc(selected.customer_note)}</div>`:""}
      ${(selected.events||[]).length?`<h3 style="margin-top:16px">${esc(_("Order history","Historial del pedido"))}</h3><ul class="mda-list">${selected.events.map(e=>`<li><b>${esc(statusLabel(e.status))}</b>${e.note?" · "+esc(e.note):""}<br><span class="mda-sub">${esc(fmtDateTime(e.at))}</span></li>`).join("")}</ul>`:""}
    </div>`;
  }
  return `<div class="mda-panel">
    <div class="mda-toolbar"><div><p class="mda-eyebrow">${esc(_("My Orders","Mis pedidos"))}</p><h2>${esc(_("Order history","Historial de pedidos"))}</h2><p class="mda-sub">${esc(_("Only orders linked to your verified account appear here. Guest ordering stays available.","Aquí solo aparecen los pedidos vinculados a tu cuenta verificada. Los pedidos como invitado siguen disponibles."))}</p></div><button type="button" class="mda-btn mda-btn-o mda-btn-sm" data-mda="claim-orders">${esc(_("Link eligible guest orders","Vincular pedidos de invitado"))}</button></div>
    <div class="mda-note">${esc(_("Linking is optional. It only links unlinked orders that use your verified email address. Orders already linked to another account are never touched.","Vincular es opcional. Solo vincula pedidos sin cuenta que usan tu correo verificado. Los pedidos ya vinculados a otra cuenta nunca se tocan."))}</div>
    ${err?`<div class="mda-note err">${esc(accountErr(err))}</div>`:""}
    ${selected?detail:orders.length?`<div class="mda-order-list">${orders.map(o=>{
      const itemTxt=(o.items||[]).slice(0,4).map(it=>`${it.quantity} × ${esc(it.name)}`).join(" · ");
      const paid=+o.amount_paid_cents||0;
      return `<article class="mda-order"><div class="mda-order-top"><div><div class="mda-order-no">${esc(o.order_number)}</div><div class="mda-sub">${esc(fmtDate(o.created_at))} · ${esc(o.fulfillment==="delivery"?_("Delivery","Entrega"):_("Pickup","Recoger"))}${o.requested_date?" · "+esc(fmtDate(o.requested_date)):""}</div></div><div style="text-align:right"><span class="mda-pill">${esc(statusLabel(o.status))}</span><div class="mda-sub" style="margin-top:5px">${o.total_cents!=null?esc(money(o.total_cents)):esc(_("Quote pending","Cotización pendiente"))}${paid?` · ${esc(_("Paid","Pagado"))} ${esc(money(paid))}`:""}</div></div></div><div class="mda-order-items">${itemTxt||esc(_("No items listed.","No hay artículos listados."))}</div><div class="mda-actions"><button type="button" class="mda-btn mda-btn-o mda-btn-sm" data-mda="order-open" data-id="${esc(o.id)}">${esc(_("View order details","Ver detalles del pedido"))}</button></div></article>`;
    }).join("")}</div>`:`<div class="mda-empty">${esc(_("No orders are linked to your account yet.","Aún no hay pedidos vinculados a tu cuenta."))}<div class="mda-actions" style="justify-content:center"><a class="mda-btn mda-btn-o mda-btn-sm" href="#/menu">${esc(_("Browse the menu","Ver el menú"))}</a></div></div>`}
  </div>`;
}
function renderRewards(d){
  const dash=d.dash||{},rewards=dash.rewards||[],redemptions=dash.redemptions||[],events=dash.events||[];
  const progress=Math.min(8,Math.max(0,+dash.progress||0));
  const next=nextMilestone(progress);
  const available=rewards.filter(r=>r.status==="available");
  const err=d.errors&&d.errors.dashboard;
  const redByReward={};(redemptions||[]).forEach(rd=>{if(!redByReward[rd.reward_id])redByReward[rd.reward_id]=rd});
  const evMap={punch_earned:[_("Stamp earned","Sello ganado"),_("A qualifying order was completed and paid.","Se completó y pagó un pedido que califica.")],punch_manual:[_("Stamp added by Maison Dulce","Sello añadido por Maison Dulce"),""],punch_reversed:[_("Stamp adjusted","Sello ajustado"),""],punch_restored:[_("Stamp restored","Sello restaurado"),""],reward_issued:[_("Reward unlocked","Recompensa desbloqueada"),""],reward_redeemed:[_("Reward redeemed","Recompensa canjeada"),""],reward_returned:[_("Reward returned","Recompensa devuelta"),""],reward_voided:[_("Reward adjusted","Recompensa ajustada"),""],reward_restored:[_("Reward restored","Recompensa restaurada"),""]};
  const history=rewards.map(r=>{
    const rd=redByReward[r.id];
    return `<li><div class="mda-row"><b>${esc(rewardLabel(r.reward_type))}</b><span class="mda-pill ${r.status==="available"?"good":r.status==="void"?"bad":""}">${esc(rewardStatus(r.status))}</span></div><div class="mda-sub">${esc(_("Stamp","Sello"))} ${r.milestone} · ${esc(_("Card","Tarjeta"))} ${r.cycle_no} · ${esc(_("Earned","Ganada"))} ${esc(fmtDate(r.issued_at))}${rd?` · ${esc(_("Redeemed on","Canjeada en"))} ${esc(rd.order_number)} (${esc(fmtDate(rd.redeemed_at))})`:""}${r.void_reason?" · "+esc(r.void_reason):""}</div></li>`;
  }).join("");
  const activity=events.slice(0,20).map(e=>{
    const m=evMap[e.action]||[String(e.action||"").replace(/_/g," "),""];
    return `<li><div class="mda-row"><b>${esc(m[0])}${e.order_number?" · "+esc(e.order_number):""}</b><span class="mda-sub">${esc(fmtDateTime(e.created_at))}</span></div>${m[1]?`<div class="mda-sub">${esc(m[1])}</div>`:""}</li>`;
  }).join("");
  return `<div class="mda-panel">
    <p class="mda-eyebrow">${esc(_("My Rewards","Mis recompensas"))}</p>
    <h2>${esc(_("Maison Dulce Rewards","Maison Dulce Rewards"))}</h2>
    <p class="mda-sub">${esc(_("Your stamps and rewards are managed securely on our server. You cannot change your balance from this page.","Tus sellos y recompensas se gestionan de forma segura en nuestro servidor. No puedes cambiar tu saldo desde esta página."))}</p>
    ${err?`<div class="mda-note err">${esc(accountErr(err))}</div>`:""}
    ${rewardCard(dash)}
    <div class="mda-card">
      <div class="mda-row"><div><p class="mda-eyebrow">${esc(_("Current progress","Progreso actual"))}</p><h3 style="margin:0">${progress} / 8 ${esc(_("stamps on this card","sellos en esta tarjeta"))}</h3></div><span class="mda-pill">${esc(_("Active stamps","Sellos activos"))}: ${+dash.punch_count||0}</span></div>
      <div class="mda-progress" aria-hidden="true"><span style="width:${(progress/8)*100}%"></span></div>
      <p class="mda-sub">${next?esc(_(`${next.need} more stamp${next.need===1?"":"s"} to unlock ${next.label}.`,`${next.need} sello${next.need===1?"":"s"} más para desbloquear ${next.label}.`)):esc(_("All rewards on this card are unlocked.","Todas las recompensas de esta tarjeta están desbloqueadas."))}</p>
      <div class="mda-actions"><span class="mda-pill">${esc(_("3 stamps = 10% off","3 sellos = 10 % de descuento"))}</span><span class="mda-pill">${esc(_("6 stamps = 20% off","6 sellos = 20 % de descuento"))}</span><span class="mda-pill">${esc(_("8 stamps = one complimentary reward treat","8 sellos = un postre de cortesía"))}</span></div>
    </div>
    <section style="margin-top:20px"><h3>${esc(_("Available rewards","Recompensas disponibles"))}</h3>${available.length?available.map(r=>`<div class="mda-reward-item"><div class="mda-row"><h3 style="margin:0">${esc(rewardLabel(r.reward_type))}</h3><span class="mda-pill good">${esc(_("Ready to redeem","Lista para canjear"))}</span></div><p class="mda-sub">${esc(rewardText(r.reward_type))} · ${esc(_("Stamp","Sello"))} ${r.milestone} · ${esc(_("Card","Tarjeta"))} ${r.cycle_no} · ${esc(_("Earned","Ganada"))} ${esc(fmtDate(r.issued_at))}</p><form class="mda-redeem-form" data-mda-form="redeem" data-reward="${esc(r.id)}" novalidate><div class="mda-field"><label for="mdaOrder${esc(r.id)}">${esc(_("Future order number","Número de pedido futuro"))}</label><input id="mdaOrder${esc(r.id)}" name="order" placeholder="MD-XXXXXXXX" maxlength="60" autocomplete="off"></div><button class="mda-btn mda-btn-sm" type="submit">${esc(_("Redeem on this order","Canjear en este pedido"))}</button></form><div class="mda-note" data-redeem-msg role="status"></div></div>`).join(""):`<div class="mda-empty">${esc(_("No rewards are available right now. Keep collecting stamps!","No hay recompensas disponibles ahora. ¡Sigue reuniendo sellos!"))}</div>`}
      <div class="mda-note">${esc(_("A reward can be redeemed only on an open future order using your verified email, placed after the reward was issued, and with no promotion code. Each reward can be redeemed once.","Una recompensa solo se puede canjear en un pedido futuro abierto con tu correo verificado, hecho después de emitir la recompensa y sin código de promoción. Cada recompensa se canjea una sola vez."))}</div>
    </section>
    <div class="mda-cols" style="margin-top:20px">
      <section class="mda-card"><h3>${esc(_("Rewards history","Historial de recompensas"))}</h3>${history?`<ul class="mda-list">${history}</ul>`:`<div class="mda-empty">${esc(_("No rewards earned yet.","Aún no has ganado recompensas."))}</div>`}</section>
      <section class="mda-card"><h3>${esc(_("Recent activity","Actividad reciente"))}</h3>${activity?`<ul class="mda-list">${activity}</ul>`:`<div class="mda-empty">${esc(_("No rewards activity yet.","Aún no hay actividad de recompensas."))}</div>`}</section>
    </div>
    <section class="mda-card" style="margin-top:16px"><h3>${esc(_("How to earn stamps","Cómo ganar sellos"))}</h3><ul class="mda-list"><li>${esc(_("Earn one stamp for each completed, fully paid qualifying order of $25 or more.","Gana un sello por cada pedido completado y pagado en su totalidad de $25 o más."))}</li><li>${esc(_("Milestones: 3 stamps = 10% off, 6 stamps = 20% off, 8 stamps = one complimentary reward treat.","Niveles: 3 sellos = 10 % de descuento, 6 sellos = 20 % de descuento, 8 sellos = un postre de cortesía."))}</li><li>${esc(_("Redeem rewards on a future eligible order. Rewards have no cash value and do not expire.","Canjea recompensas en un pedido futuro que califique. Las recompensas no tienen valor en efectivo y no vencen."))}</li><li>${esc(_("Rewards cannot be combined with promotion codes or other discounts.","Las recompensas no se pueden combinar con códigos de promoción ni otros descuentos."))}</li></ul></section>
  </div>`;
}
function findProduct(id){
  const ps=S.ctx&&S.ctx.getProducts?S.ctx.getProducts():[];
  return ps.find(p=>p.id===id)||null;
}
function productName(p){
  const l=lang();return (p&&p.n&&(l==="es"?(p.n[1]||p.n[0]):(p.n[0]||p.n[1])))||((p&&p.id)||"");
}
function productDesc(p){
  const l=lang();return (p&&p.d&&(l==="es"?(p.d[1]||p.d[0]):(p.d[0]||p.d[1])))||"";
}
function renderFavorites(d){
  const favs=d.favorites||[],err=d.errors&&d.errors.favorites;
  const items=favs.map(f=>({fav:f,p:findProduct(f.product_id)})).filter(x=>x.p);
  const guest=S.ctx&&S.ctx.getGuestFavorites?S.ctx.getGuestFavorites():[];
  const guestCount=Array.isArray(guest)?guest.filter(id=>!S.favoriteIds.has(id)).length:0;
  return `<div class="mda-panel">
    <p class="mda-eyebrow">${esc(_("My Favorites","Mis favoritos"))}</p>
    <h2>${esc(_("Saved desserts","Postres guardados"))}</h2>
    <p class="mda-sub">${esc(_("Signed-in favorites are saved to your account and stay in sync across your devices.","Los favoritos con sesión iniciada se guardan en tu cuenta y se sincronizan entre tus dispositivos."))}</p>
    ${err?`<div class="mda-note err">${esc(accountErr(err))}</div>`:""}
    ${guestCount?`<div class="mda-note"><div class="mda-row"><span>${esc(_(`You have ${guestCount} browser favorite${guestCount===1?"":"s"} saved separately on this device.`,`Tienes ${guestCount} favorito${guestCount===1?"":"s"} guardado${guestCount===1?"":"s"} por separado en este navegador.`))}</span><button type="button" class="mda-btn mda-btn-o mda-btn-sm" data-mda="import-favs">${esc(_("Import browser favorites","Importar favoritos del navegador"))}</button></div></div>`:""}
    ${items.length?`<div class="mda-fav-grid">${items.map(({p})=>`<article class="mda-fav-card"><a class="mda-fav-media" href="#/p/${esc(p.id)}" aria-label="${esc(productName(p))}">${p.img?`<img src="${esc(p.img)}" alt="${esc(productName(p))}" loading="lazy" onerror="this.remove()">`:`<span>${esc(productName(p).split(/\s+/).map(w=>w[0]).join("").slice(0,2).toUpperCase())}</span>`}</a><div class="mda-fav-body"><h3><a href="#/p/${esc(p.id)}">${esc(productName(p))}</a></h3><p>${esc(productDesc(p))}</p><div class="mda-actions" style="margin-top:auto"><a class="mda-btn mda-btn-o mda-btn-sm" href="#/p/${esc(p.id)}">${esc(_("View dessert","Ver postre"))}</a><button type="button" class="mda-btn mda-btn-o mda-btn-sm" data-mda="remove-fav" data-id="${esc(p.id)}">${esc(_("Remove","Quitar"))}</button></div></div></article>`).join("")}</div>`:`<div class="mda-empty">${esc(_("No favorite desserts yet.","Aún no tienes postres favoritos."))}<div class="mda-actions" style="justify-content:center"><a class="mda-btn mda-btn-o mda-btn-sm" href="#/menu">${esc(_("Explore the menu","Explorar el menú"))}</a></div></div>`}
  </div>`;
}
function renderReviews(d){
  const reviews=d.reviews||[],err=d.errors&&d.errors.reviews;
  return `<div class="mda-panel">
    <div class="mda-toolbar"><div><p class="mda-eyebrow">${esc(_("My Reviews","Mis reseñas"))}</p><h2>${esc(_("Your submitted reviews","Tus reseñas enviadas"))}</h2><p class="mda-sub">${esc(_("You can see your own reviews and their moderation status. Maison Dulce checks every review before it appears publicly.","Puedes ver tus propias reseñas y su estado de moderación. Maison Dulce revisa cada reseña antes de mostrarla públicamente."))}</p></div><a class="mda-btn mda-btn-o mda-btn-sm" href="#/reviews">${esc(_("Write a review","Escribir una reseña"))}</a></div>
    ${err?`<div class="mda-note err">${esc(accountErr(err))}</div>`:""}
    ${reviews.length?reviews.map(rv=>{
      const photos=rv.photos||[];
      return `<article class="mda-review"><div class="mda-row"><div><b>${esc(rv.dessert||_("Maison Dulce","Maison Dulce"))}</b><div class="mda-sub">${esc(fmtDate(rv.created_at))}${rv.anonymous?" · "+esc(_("Anonymous","Anónimo")):""}</div></div><span class="mda-pill ${moderationClass(rv.status)}">${esc(moderationLabel(rv.status))}</span></div>${rv.rating?`<p class="mda-stars" aria-label="${rv.rating} / 5">${"★".repeat(+rv.rating)}${"☆".repeat(5-+rv.rating)}</p>`:""}<p class="mda-review-body">${esc(rv.body)}</p>${photos.length?`<div class="mda-review-photos">${photos.map(ph=>ph.signedUrl?`<img src="${esc(ph.signedUrl)}" alt="${esc(_("Review photo","Foto de reseña"))}" loading="lazy">`:`<span class="mda-pill ${moderationClass(ph.status)}">${esc(ph.status==="approved"?_("Photo","Foto"):_("Photo pending review","Foto pendiente de revisión"))}</span>`).join("")}</div>`:""}</article>`;
    }).join(""):`<div class="mda-empty">${esc(_("You have not submitted any reviews from this account yet.","Aún no has enviado reseñas desde esta cuenta."))}<div class="mda-actions" style="justify-content:center"><a class="mda-btn mda-btn-o mda-btn-sm" href="#/reviews">${esc(_("Share a review","Comparte una reseña"))}</a></div></div>`}
  </div>`;
}
function renderSettings(profile,d){
  return `<div class="mda-panel">
    <p class="mda-eyebrow">${esc(_("Account Settings","Configuración de la cuenta"))}</p>
    <h2>${esc(_("Account information","Información de la cuenta"))}</h2>
    <p class="mda-sub">${esc(_("Review your sign-in information and sign out when you choose. There is no arbitrary idle timeout on customer accounts.","Revisa tu información de acceso y cierra sesión cuando quieras. Las cuentas de clientes no tienen un cierre automático por inactividad."))}</p>
    <div class="mda-settings-box"><dl style="margin:0"><dt>${esc(_("Email address","Correo electrónico"))}</dt><dd>${esc(profile.email||S.email||"")}</dd><dt>${esc(_("Name","Nombre"))}</dt><dd>${esc(profile.full_name||_("Not set","Sin configurar"))}</dd><dt>${esc(_("Preferred language","Idioma preferido"))}</dt><dd>${(profile.language||lang())==="es"?"Español":"English"}</dd><dt>${esc(_("Sign-in method","Método de acceso"))}</dt><dd>${esc(_("Email verification code (6 digits)","Código de verificación por correo (6 dígitos)"))}</dd><dt>${esc(_("Session","Sesión"))}</dt><dd>${esc(_("Your session stays signed in on this browser while it remains valid. You can sign out at any time.","Tu sesión permanece iniciada en este navegador mientras sea válida. Puedes cerrar sesión cuando quieras."))}</dd></dl></div>
    <div class="mda-actions"><a class="mda-btn mda-btn-o mda-btn-sm" href="#/account/profile">${esc(_("Edit profile","Editar perfil"))}</a><button type="button" class="mda-btn mda-btn-o mda-btn-sm" data-mda="signout">${esc(_("Sign out","Cerrar sesión"))}</button></div>
    <div class="mda-note">${esc(_("For your security, your session can end if you sign out, clear browser storage, revoke the session, or authentication requires you to sign in again.","Por tu seguridad, la sesión puede terminar si cierras sesión, borras el almacenamiento del navegador, revocas la sesión o la autenticación requiere que vuelvas a iniciar sesión."))}</div>
  </div>`;
}
function setFormMsg(form,text,err){
  const m=form&&form.querySelector("[data-msg]");if(!m)return;
  m.className="mda-note"+(err?" err":" ok");m.textContent=text||"";
}
async function signOut(){
  if(!S.client)return;
  try{
    const {error}=await S.client.auth.signOut();if(error)throw error;
    readSession(null);S.favoriteIds=new Set();S.data=null;S.loadedFor=null;
    if(S.ctx&&S.ctx.refreshFavoritesUI)S.ctx.refreshFavoritesUI();
    updateNav();
    if(/^#\/account/.test(location.hash))await mount(true);
    else if(location.hash==="#/favorites")location.hash="#/";
  }catch(e){S.flash={text:accountErr(e),err:true};const r=$("#acctroot");if(r)render(r,0)}
}
async function toggleFavorite(productId){
  if(!S.client||!S.signedIn)return false;
  const add=!S.favoriteIds.has(productId);
  const res=await rpc("md_account_favorite_set",{p_product_id:productId,p_favorite:add});
  if(add)S.favoriteIds.add(productId);else S.favoriteIds.delete(productId);
  if(S.data){
    const list=Array.isArray(S.data.favorites)?S.data.favorites:[];
    if(add&&!list.some(x=>x.product_id===productId))list.push({product_id:productId,created_at:new Date().toISOString()});
    if(!add)S.data.favorites=list.filter(x=>x.product_id!==productId);
    else S.data.favorites=list;
  }
  if(S.ctx&&S.ctx.refreshFavoritesUI)S.ctx.refreshFavoritesUI();
  const root=$("#acctroot");
  if(root&&location.hash.indexOf("#/account")===0)render(root,0);
  return !!(res&&res.favorite);
}
function isFavorite(id){return S.favoriteIds.has(id)}
async function linkReview(reviewId,uploadKey){
  if(!S.client||!S.signedIn||!reviewId||!uploadKey)return null;
  return rpc("md_account_link_review",{p_review_id:reviewId,p_upload_key:uploadKey});
}
async function sendEmailCode(form){
  const emailInput=form&&form.querySelector("#mdaNewEmail");
  const email=(emailInput?emailInput.value:"").trim().toLowerCase();
  const ack=form&&form.querySelector("#mdaEmailAck");
  if(!ack||!ack.checked){setFormMsg(form,_("Please confirm that you understand how changing your email can affect your loyalty history, birthday benefits, and referrals.","Confirma que entiendes cómo el cambio de correo puede afectar tu historial de lealtad, beneficios de cumpleaños y referidos."),true);return}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){setFormMsg(form,_("Enter a valid new email address.","Escribe un nuevo correo válido."),true);return}
  if(email===String(S.email||"").toLowerCase()){setFormMsg(form,_("Enter a different email address.","Escribe un correo diferente al actual."),true);return}
  const btn=form.querySelector("button[type=submit]");if(btn)btn.disabled=true;
  try{
    const {error}=await S.client.auth.updateUser({email});
    if(error)throw error;
    S.emailChange={email,sent:true};
    S.flash={text:_("Check the new email address for the verification code.","Revisa el correo nuevo para encontrar el código de verificación."),err:false};
    const root=$("#acctroot");if(root)render(root,0);
  }catch(e){setFormMsg(form,authErr(e),true)}
  finally{if(btn)btn.disabled=false}
}
async function verifyEmailCode(form){
  const code=(form.querySelector("#mdaEmailCode")||{value:""}).value.replace(/\D/g,"").trim();
  if(!S.emailChange||!S.emailChange.email){setFormMsg(form,authErr("session"),true);return}
  if(!/^\d{6}$/.test(code)){setFormMsg(form,_("Enter the 6-digit code from your email.","Escribe el código de 6 dígitos de tu correo."),true);return}
  const btn=form.querySelector("button[type=submit]");if(btn)btn.disabled=true;setFormMsg(form,_("Verifying your code…","Verificando tu código…"),false);
  try{
    const {data,error}=await S.client.auth.verifyOtp({email:S.emailChange.email,token:code,type:"email_change"});
    if(error)throw error;
    S.emailChange=null;
    if(data&&data.session)readSession(data.session);
    else await refreshSession();
    updateNav();
    S.flash={text:_("Email address updated.","Correo electrónico actualizado."),err:false};
    await mount(true);
  }catch(e){setFormMsg(form,authErr(e),true)}
  finally{if(btn)btn.disabled=false}
}
async function saveProfile(form){
  const v=id=>{const el=form.querySelector("#"+id);return el?el.value.trim():""};
  const first=v("mdaFirst"),last=v("mdaLast"),birthday=v("mdaBirthday"),phone=v("mdaPhone"),language=v("mdaLang")==="es"?"es":"en";
  if(first.length>80||last.length>80){setFormMsg(form,_("Names must be 80 characters or fewer.","Los nombres deben tener 80 caracteres o menos."),true);return}
  if(birthday){const d=new Date(birthday+"T12:00:00");if(isNaN(d.getTime())||birthday<"1900-01-01"||d>new Date()){setFormMsg(form,_("Enter a valid birthday that is not in the future.","Escribe un cumpleaños válido que no esté en el futuro."),true);return}}
  if(phone&&(phone.length>40||!/^[0-9+().\s-]+$/.test(phone))){setFormMsg(form,_("Enter a valid phone number.","Escribe un número de teléfono válido."),true);return}
  const btn=form.querySelector("button[type=submit]");if(btn)btn.disabled=true;setFormMsg(form,_("Saving…","Guardando…"),false);
  try{
    const updated=await rpc("md_account_profile_save",{p_first_name:first,p_last_name:last,p_birthday:birthday||null,p_phone:phone||null,p_language:language});
    if(S.data)S.data.profile=updated||S.data.profile;
    const changed=language!==S.ctx.getLang();
    S.flash={text:_("Profile saved.","Perfil guardado."),err:false};
    if(changed){if(S.ctx.setLanguage)S.ctx.setLanguage(language);if(S.ctx.rerender)S.ctx.rerender(true);else {const root=$("#acctroot");if(root)render(root,0)}}
    else {const root=$("#acctroot");if(root)render(root,0)}
  }catch(e){setFormMsg(form,accountErr(e),true)}
  finally{if(btn)btn.disabled=false}
}
function onClick(e){
  const root=$("#acctroot");if(!root||!root.contains(e.target))return;
  const el=e.target.closest("[data-mda]");if(!el)return;
  const a=el.dataset.mda;
  if(a==="retry"){mount(true)}
  else if(a==="signout"){signOut()}
  else if(a==="order-open"){S.selectedOrderId=el.dataset.id;render(root,0)}
  else if(a==="order-close"){S.selectedOrderId=null;render(root,0)}
  else if(a==="cancel-email-change"){S.emailChange=null;render(root,0)}
  else if(a==="claim-orders"){
    if(!window.confirm(_("Link unlinked orders that use your verified email address?","¿Vincular pedidos sin cuenta que usan tu correo verificado?")))return;
    el.disabled=true;
    rpc("md_customer_claim_orders").then(async r=>{
      const n=(r&&r.claimed)||0;
      S.flash={text:_(`Linked ${n} order(s) to your account.`,`Se vincularon ${n} pedido(s) a tu cuenta.`),err:false};
      await mount(true);
    }).catch(err=>{S.flash={text:accountErr(err),err:true};render(root,0)}).finally(()=>{el.disabled=false});
  }
  else if(a==="remove-fav"){
    el.disabled=true;
    rpc("md_account_favorite_set",{p_product_id:el.dataset.id,p_favorite:false}).then(async()=>{
      S.favoriteIds.delete(el.dataset.id);
      if(S.data)S.data.favorites=(S.data.favorites||[]).filter(x=>x.product_id!==el.dataset.id);
      if(S.ctx&&S.ctx.refreshFavoritesUI)S.ctx.refreshFavoritesUI();
      S.flash={text:_("Removed from favorites.","Quitado de favoritos."),err:false};
      render(root,0);
    }).catch(err=>{S.flash={text:accountErr(err),err:true};render(root,0)}).finally(()=>{el.disabled=false});
  }
  else if(a==="import-favs"){
    const guest=S.ctx.getGuestFavorites?S.ctx.getGuestFavorites():[];
    const ids=(Array.isArray(guest)?guest:[]).filter(id=>id&&!S.favoriteIds.has(id));
    if(!ids.length)return;
    el.disabled=true;
    (async()=>{
      const ok=[];
      for(const id of ids){try{await rpc("md_account_favorite_set",{p_product_id:id,p_favorite:true});ok.push(id)}catch(err){}}
      if(ok.length&&S.ctx.clearGuestFavorites)S.ctx.clearGuestFavorites(ok);
      await loadFavoritesOnly();
      S.flash={text:_(`${ok.length} browser favorite(s) imported.`,`Se importaron ${ok.length} favorito(s) del navegador.`),err:false};
      await mount(true);
    })().finally(()=>{el.disabled=false});
  }
}
function onSubmit(e){
  const root=$("#acctroot");if(!root||!root.contains(e.target))return;
  const form=e.target;if(!form||!form.matches||!form.matches("form[data-mda-form]"))return;
  e.preventDefault();
  const kind=form.dataset.mdaForm;
  if(kind==="profile")saveProfile(form);
  else if(kind==="email-change")sendEmailCode(form);
  else if(kind==="email-verify")verifyEmailCode(form);
  else if(kind==="redeem"){
    const rewardId=form.dataset.reward;
    const input=form.querySelector('input[name="order"]');
    const msg=form.parentElement?form.parentElement.querySelector("[data-redeem-msg]"):null;
    const say=(text,err)=>{if(!msg)return;msg.className="mda-note"+(err?" err":" ok");msg.textContent=text||""};
    const order=(input&&input.value||"").trim();
    if(!order){say(_("Enter the future order number.","Escribe el número del pedido futuro."),true);return}
    const btn=form.querySelector("button[type=submit]");if(btn)btn.disabled=true;say(_("Redeeming your reward…","Canjeando tu recompensa…"),false);
    rpc("md_loyalty_redeem_reward",{p_reward_id:rewardId,p_order_number:order}).then(async()=>{
      S.flash={text:_("Reward redeemed on order","Recompensa canjeada en el pedido")+" "+order+".",err:false};
      await mount(true);
    }).catch(err=>{say(accountErr(err),true);if(btn)btn.disabled=false});
  }
}
function init(opts){
  S.client=opts&&opts.client||null;S.ctx=opts||{};
  if(!bound){
    document.addEventListener("click",onClick);
    document.addEventListener("submit",onSubmit);
    bound=true;
  }
  if(S.client){
    S.client.auth.onAuthStateChange((ev,session)=>{
      readSession(session);
      if(!S.signedIn){S.favoriteIds=new Set();S.data=null;S.loadedFor=null}
      updateNav();
      if(S.ctx&&S.ctx.refreshFavoritesUI)S.ctx.refreshFavoritesUI();
      setTimeout(()=>{
        accountLoad().catch(()=>{});
        if(ev==="SIGNED_IN"||ev==="INITIAL_SESSION"){
          if(S.signedIn){loadFavoritesOnly();if(location.hash==="#/favorites")location.hash="#/account/favorites"}
        }
      },0);
    });
    refreshSession();
  }
  updateNav();
  setTimeout(()=>{if(S.signedIn)loadFavoritesOnly()},0);
}
window.MDAccount={init,headerLinkHtml,updateNav,pageShell,mount,isSignedIn:()=>S.signedIn,isFavorite,toggleFavorite,linkReview,onAuthChange:()=>updateNav(),refreshAuth:refreshSession};
})();
