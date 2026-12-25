/* Maison Dulce Rewards page renderer shared by the storefront and the admin preview. */
(function(){
"use strict";
const T=(en,es)=>({en,es});
const clone=o=>JSON.parse(JSON.stringify(o));
const FONTS=["Cormorant Garamond","Playfair Display","Georgia","Lato","Montserrat","system-ui"];
const SECTION_TYPES=[
 {type:"intro",label:"Rewards introduction"},
 {type:"digital_card",label:"Digital loyalty card"},
 {type:"access",label:"Account access / sign in"},
 {type:"milestones",label:"Reward milestones"},
 {type:"how_it_works",label:"How it works"},
 {type:"available_rewards",label:"Available rewards"},
 {type:"redemption_instructions",label:"Redemption instructions"},
 {type:"reward_history",label:"Reward history, orders and activity"},
 {type:"terms",label:"Program terms and conditions"},
 {type:"faq",label:"Frequently asked questions"},
 {type:"banner",label:"Promotional banner"},
 {type:"custom",label:"Custom section"}
];
const ICONS=["check","heart","star","flower","dot","md","none"];
const baseSec={
 id:"",type:"custom",name:"",visible:true,
 background:"transparent",background_image:"",text_color:"",accent_color:"",
 align:"left",layout:"default",max_width:0,
 padding_top:0,padding_bottom:0,padding_x:0,margin_top:0,margin_bottom:0,
 border_width:0,border_color:"",border_style:"solid",border_radius:0,
 image:"",image_alt:T("",""),image_side:"right",image_radius:14,
 eyebrow:T("",""),title:T("",""),subtitle:T("",""),body:T("",""),
 button:{label:T("",""),url:"",style:"solid",background:"",text_color:""},
 items:[],columns:3,options:{}
};
function sec(type,id,name,extra){
 return Object.assign(clone(baseSec),{type,id,name},extra||{});
}
const DEFAULT_CONFIG={
 version:1,
 meta:{updated_at:null,published_at:null},
 page:{
  background:"#F7F1E8",text:"#49383D",muted:"#745F65",accent:"#C48D9A",accent2:"#C7A22B",surface:"#FCF6EF",
  max_width:1040,section_gap:26,padding_top:56,padding_bottom:72,padding_x:22,
  heading_font:"Cormorant Garamond",body_font:"Lato",heading_size:44,body_size:16,line_height:1.7,letter_spacing:0,
  radius:16,border_width:1,border_color:"rgba(217,196,165,.6)",border_style:"solid",
  divider:true,decorative:"none",bg_image:"",bg_overlay:0.2,
  button_bg:"#49383D",button_text:"#F7F1E8",button_bg_hover:"#D9C4A5",button_text_hover:"#49383D",
  button_radius:999,button_padding_y:14,button_padding_x:26,button_font_size:12,button_uppercase:true,
  desktop_columns:3,
  mobile:{padding_top:34,padding_bottom:48,padding_x:16,heading_scale:82,body_size:15,section_gap:18}
 },
 card:{
  background_stripes:true,stripe_color:"#E8C9CE",stripe_alt:"#FBF2E8",inner_bg:"#FCF6EF",
  border_color:"#D9C4A5",border_width:1,border_style:"solid",border_radius:18,
  outer_padding:36,inner_padding:28,shadow:14,
  show_tagline:true,tagline:T("A LITTLE SWEETNESS GOES A LONG WAY","UN POCO DE DULZURA RECORRE UN LARGO CAMINO"),
  show_title:true,title:T("MAISON DULCE REWARDS","MAISON DULCE REWARDS"),
  show_subtitle:true,subtitle:T("Collect stamps with your qualifying purchases and enjoy a sweet reward on us!","¡Reúne sellos con tus compras que califican y disfruta de una dulce recompensa!"),
  show_footer:true,footer_url:"www.shopmaisondulce.com",
  title_color:"#C48D9A",text_color:"#49383D",title_font:"Cormorant Garamond",title_size:64,title_spacing:2,
  subtitle_size:18,tagline_size:13,footer_size:16,
  stamp_columns:4,stamp_size:88,gap_x:34,gap_y:24,
  stamp_border_color:"#C7A22B",stamp_border_width:2,stamp_bg:"rgba(255,255,255,.28)",reward_bg:"rgba(244,221,227,.30)",
  earned_bg:"#F3DDE0",earned_border:"#C48D9A",earned_text_color:"#B57082",earned_icon:"check",unearned_icon:"blank",
  stamp_font:"Cormorant Garamond",stamp_font_size:22,stamp_text_color:"#C48D9A",
  label3:T("10%\nOFF","10%\nOFF"),label6:T("20%\nOFF","20%\nOFF"),label8:T("FREE\nTREAT","FREE\nTREAT"),
  bg_image:"",top_image:"",bottom_image:"",show_stats:true,
  mobile:{outer_padding:20,inner_padding:14,stamp_size:59,gap_x:8,gap_y:14,title_size:21,subtitle_size:13,tagline_size:11,footer_size:12,title_spacing:0.6,stamp_font_size:15}
 },
 placements:{
  header:{
   visible:true,show_desktop:true,show_mobile:true,
   text:T("Sign In / Sign Up","Iniciar sesión / Crear cuenta"),
   url:"#/rewards/access",position:"right",
   padding_y:10,padding_x:18,radius:999,font_size:12,letter_spacing:0.12,
   margin_left:0,margin_right:0,
   background:"#F4DDE3",text_color:"#49383D",border_color:"#D9C4A5",border_width:1,
   font:"Montserrat"
  },
  footer:{
   visible:true,show_desktop:true,show_mobile:true,position:"after_columns",
   heading:T("Maison Dulce Rewards","Recompensas Maison Dulce"),
   description:T("Join Maison Dulce Rewards and earn sweet rewards with qualifying orders.","Únete a Maison Dulce Rewards y obtén dulces recompensas con pedidos que cumplan los requisitos."),
   link_label:T("Sign In / Sign Up","Iniciar sesión / Crear cuenta"),
   url:"#/rewards/access",
   background:"rgba(247,241,232,.04)",text_color:"#F7F1E8",heading_color:"#D9C4A5",
   link_background:"#D9C4A5",link_text:"#49383D",link_border_color:"#D9C4A5",link_border_width:1,
   padding_top:22,padding_bottom:22,padding_x:24,margin_top:32,margin_bottom:0,
   border_width:1,border_color:"rgba(217,196,165,.3)",border_style:"solid",radius:14,align:"left",
   heading_font:"Montserrat",body_font:"Lato",heading_size:12,body_size:14,link_font_size:11,
   heading_spacing:0.14,link_radius:999,link_padding_y:11,link_padding_x:20
  },
  order_reminder:{
   visible:true,show_desktop:true,show_mobile:true,
   position:"before_submit",
   text:T("Have you joined Maison Dulce Rewards? Earn sweet rewards with qualifying orders.","¿Ya formas parte de Maison Dulce Rewards? Obtén recompensas con pedidos que cumplan los requisitos."),
   link_label:T("Sign In / Sign Up","Iniciar sesión / Crear cuenta"),
   url:"#/rewards/access",
   background:"#FCF6EF",text_color:"#49383D",
   link_background:"#49383D",link_text:"#F7F1E8",link_border_color:"#49383D",link_border_width:1,
   border_width:1,border_color:"rgba(217,196,165,.6)",border_style:"solid",radius:14,
   padding_top:18,padding_bottom:18,padding_x:20,margin_top:24,margin_bottom:18,
   align:"left",font:"Lato",text_size:15,link_font_size:11,link_radius:999,link_padding_y:11,link_padding_x:20
  }
 },
 sections:[
  sec("intro","intro","Rewards introduction",{
   eyebrow:T("Maison Dulce Rewards","Maison Dulce Rewards"),
   title:T("Rewards","Recompensas"),
   subtitle:T("Your Maison Dulce Rewards digital card. Ordering as a guest stays available.","Tu tarjeta digital de Maison Dulce Rewards. Hacer pedidos como invitado sigue disponible."),
   layout:"split",image_alt:T("Maison Dulce desserts","Postres de Maison Dulce"),
   button:{label:T("",""),url:"#/menu",style:"solid",background:"",text_color:""}
  }),
  sec("access","access","Account access",{
   title:T("Create Account / Sign In","Crear cuenta / Iniciar sesión"),
   subtitle:T("Enter your email to create your Maison Dulce Rewards account or sign in. We will send a secure sign-in link or code to your email. No password is needed, and guest ordering stays available.","Escribe tu correo para crear tu cuenta de Maison Dulce Rewards o iniciar sesión. Te enviaremos un enlace o código seguro a tu correo. No necesitas contraseña y los pedidos como invitado siguen disponibles."),
   body:T("",""),
   background:"#FCF6EF",border_width:1,border_color:"rgba(217,196,165,.6)",border_radius:16,padding_top:30,padding_bottom:30,padding_x:26,
   button:{label:T("Email me a 6-digit code","Enviarme un código de 6 dígitos"),url:"",style:"solid",background:"",text_color:""},
   options:{email_label:T("Email","Correo electrónico"),code_label:T("6-digit code","Código de 6 dígitos"),code_help:T("Enter the 6-digit code we sent to your email. The code expires after a short time.","Escribe el código de 6 dígitos que enviamos a tu correo. El código vence pronto."),code_button:T("Verify code","Verificar código"),sent_message:T("We sent a 6-digit code to your email. Enter it below to sign in or create your account. Check your spam folder if you do not see it.","Enviamos un código de 6 dígitos a tu correo. Escríbelo abajo para iniciar sesión o crear tu cuenta. Revisa la carpeta de spam si no lo ves."),signed_title:T("Your rewards account","Tu cuenta de recompensas"),signout_label:T("Sign out","Cerrar sesión")}
  }),
  sec("digital_card","digital_card","Digital loyalty card",{align:"center",show_stats:true}),
  sec("milestones","milestones","Reward milestones",{
   title:T("Reward milestones","Niveles de recompensa"),
   subtitle:T("Three sweet milestones on every card.","Tres dulces logros en cada tarjeta."),
   columns:3,
   items:[
    {stamp:3,body:T("Unlocked at stamp 3.","Se desbloquea con el sello 3.")},
    {stamp:6,body:T("Unlocked at stamp 6.","Se desbloquea con el sello 6.")},
    {stamp:8,body:T("One complimentary regular dessert cup at stamp 8.","Una copa de postre regular de cortesía con el sello 8.")}
   ]
  }),
  sec("how_it_works","how_it_works","How it works",{
   title:T("How it works","Cómo funciona"),
   subtitle:T("Collect stamps. Unlock sweet rewards.","Reúne sellos. Desbloquea dulces recompensas."),
   columns:4,
   items:[
    {icon:"1",title:T("Order","Haz tu pedido"),body:T("Complete a qualifying order of $25 or more.","Completa un pedido que califique de $25 o más.")},
    {icon:"2",title:T("Earn a stamp","Gana un sello"),body:T("When the order is completed and fully paid, one stamp is added automatically.","Cuando el pedido se completa y se paga en su totalidad, se añade un sello automáticamente.")},
    {icon:"3",title:T("Unlock rewards","Desbloquea recompensas"),body:T("Reach stamps 3, 6 and 8 to unlock 10% off, 20% off and a free treat.","Alcanza los sellos 3, 6 y 8 para desbloquear 10% OFF, 20% OFF y un postre gratis.")},
    {icon:"4",title:T("Redeem on a future order","Canjea en un pedido futuro"),body:T("Choose an eligible future order with no promotion code.","Elige un pedido futuro que califique y sin código de promoción.")}
   ]
  }),
  sec("available_rewards","available_rewards","Available rewards",{
   title:T("Available rewards","Recompensas disponibles"),
   subtitle:T("Your unlocked rewards, ready to use on a future order.","Tus recompensas desbloqueadas, listas para usar en un pedido futuro."),
   body:T("",""),
   options:{ready_label:T("ready","lista(s)"),empty_text:T("No rewards are available right now. Keep collecting stamps!","No hay recompensas disponibles ahora. ¡Sigue reuniendo sellos!"),login_text:T("Sign in with your verified email to see your available rewards.","Inicia sesión con tu correo verificado para ver tus recompensas disponibles.")}
  }),
  sec("redemption_instructions","redemption_instructions","Reward redemption instructions",{
   title:T("How to redeem a reward","Cómo canjear una recompensa"),
   body:T("When a reward is available, enter the order number of an eligible future order. The order must use your verified email, must be open, must be placed after the reward was issued, and must not use a promotion code.","Cuando una recompensa esté disponible, escribe el número de un pedido futuro que califique. El pedido debe usar tu correo verificado, estar abierto, haberse hecho después de emitir la recompensa y no usar un código de promoción."),
   columns:3,
   items:[
    {icon:"1",title:T("Pick a reward","Elige una recompensa"),body:T("Choose an available reward in the Available rewards section.","Elige una recompensa disponible en la sección de recompensas disponibles.")},
    {icon:"2",title:T("Enter a future order","Escribe un pedido futuro"),body:T("Use an open order placed with your verified email address.","Usa un pedido abierto hecho con tu correo verificado.")},
    {icon:"3",title:T("Keep promotions separate","No combines promociones"),body:T("The order must not use a promotion code or another discount.","El pedido no debe usar un código de promoción ni otro descuento.")}
   ]
  }),
  sec("reward_history","reward_history","Reward history and activity",{
   title:T("Reward history & activity","Historial de recompensas y actividad"),
   subtitle:T("See your redeemed rewards, qualifying orders and recent account activity.","Consulta tus recompensas canjeadas, pedidos que califican y actividad reciente."),
   options:{show_redemptions:true,show_orders:true,show_activity:true,login_text:T("Sign in to see your reward history and qualifying orders.","Inicia sesión para ver tu historial de recompensas y pedidos que califican.")}
  }),
  sec("terms","terms","Program terms and conditions",{
   title:T("Program rules","Reglas del programa"),
   items:[
    {text:T("One stamp for each completed, fully paid qualifying order of $25 or more.","Un sello por cada pedido completado y pagado en su totalidad de $25 o más.")},
    {text:T("Stamp 3: 10% OFF. Stamp 6: 20% OFF. Stamp 8: FREE TREAT (one complimentary regular dessert cup).","Sello 3: 10% OFF. Sello 6: 20% OFF. Sello 8: FREE TREAT (una copa de postre regular de cortesía).")},
    {text:T("Rewards are redeemed on a future eligible order.","Las recompensas se canjean en un pedido futuro que califique.")},
    {text:T("Rewards have no cash value and no expiration.","Las recompensas no tienen valor en efectivo y no vencen.")},
    {text:T("Rewards cannot be combined with other promotions.","Las recompensas no se pueden combinar con otras promociones.")},
    {text:T("Physical punch cards remain valid. This digital card supplements the physical program.","Las tarjetas físicas de sellos siguen siendo válidas. Esta tarjeta digital complementa el programa físico.")}
   ]
  }),
  sec("faq","faq","Frequently asked questions",{
   title:T("Rewards FAQ","Preguntas sobre recompensas"),
   columns:2,
   items:[
    {q:T("How do I earn a stamp?","¿Cómo gano un sello?"),a:T("Each completed, fully paid order of $25 or more earns one stamp automatically.","Cada pedido completado y pagado en su totalidad de $25 o más gana un sello automáticamente.")},
    {q:T("When can I use a reward?","¿Cuándo puedo usar una recompensa?"),a:T("Rewards are redeemed on a future eligible order and cannot be combined with other promotions.","Las recompensas se canjean en un pedido futuro que califique y no se pueden combinar con otras promociones.")},
    {q:T("Do I need an account?","¿Necesito una cuenta?"),a:T("You can create a rewards account or sign in with your email. No password is needed. We send a secure link or code to your email. Guest ordering stays available.","Puedes crear una cuenta de recompensas o iniciar sesión con tu correo. No necesitas contraseña. Te enviamos un enlace o código seguro a tu correo. Los pedidos como invitado siguen disponibles.")},
    {q:T("Are physical punch cards still valid?","¿Las tarjetas físicas siguen siendo válidas?"),a:T("Yes. The digital card supplements the physical program.","Sí. La tarjeta digital complementa el programa físico.")}
   ]
  }),
  sec("banner","banner","Promotional banner",{
   visible:false,background:"#49383D",text_color:"#F7F1E8",align:"center",padding_top:24,padding_bottom:24,padding_x:24,border_radius:16,
   eyebrow:T("",""),
   title:T("A sweet reward is waiting","Una dulce recompensa te espera"),
   subtitle:T("Collect stamps with your qualifying Maison Dulce orders.","Reúne sellos con tus pedidos que califican de Maison Dulce."),
   body:T("",""),
   button:{label:T("Order a treat","Pide un postre"),url:"#/menu",style:"solid",background:"#D9C4A5",text_color:"#49383D"}
  }),
  sec("custom","custom","Custom section",{
   visible:false,title:T("Custom section","Sección personalizada"),subtitle:T("",""),body:T("Add your own text, image and button here.","Añade aquí tu propio texto, imagen y botón."),
   layout:"split",image_side:"right",image_alt:T("",""),image_radius:14,columns:2
  })
 ]
};
function deepMerge(base,over){
 if(Array.isArray(base))return Array.isArray(over)?clone(over):clone(base);
 if(base&&typeof base==="object"){
  const out=(over&&typeof over==="object"&&!Array.isArray(over))?clone(over):{};
  for(const k of Object.keys(base)){
   if(over&&typeof over==="object"&&Object.prototype.hasOwnProperty.call(over,k))out[k]=deepMerge(base[k],over[k]);
   else out[k]=clone(base[k]);
  }
  return out;
 }
 return over===undefined?base:over;
}
function mergeConfig(cfg){
 const raw=(cfg&&typeof cfg==="object")?cfg:{};
 const out=deepMerge(DEFAULT_CONFIG,raw);
 const sourceSections=Array.isArray(raw.sections)?raw.sections:null;
 out.sections=(sourceSections||DEFAULT_CONFIG.sections).map((s,i)=>{
  const type=SECTION_TYPES.some(x=>x.type===(s&&s.type))?s.type:"custom";
  const base=DEFAULT_CONFIG.sections.find(x=>x.type===type)||DEFAULT_CONFIG.sections.find(x=>x.type==="custom");
  const m=deepMerge(base,s||{});
  m.type=type;m.id=(s&&s.id)||(base.id+"_"+(i+1));m.name=(s&&s.name)||base.name||"Section";
  if(typeof m.visible!=="boolean")m.visible=true;
  return m;
 });
 if(!out.page.mobile||typeof out.page.mobile!=="object")out.page.mobile=clone(DEFAULT_CONFIG.page.mobile);
 if(!out.card.mobile||typeof out.card.mobile!=="object")out.card.mobile=clone(DEFAULT_CONFIG.card.mobile);
 return out;
}
function uid(prefix){return (prefix||"sec")+"_"+Math.random().toString(36).slice(2,8)+Date.now().toString(36).slice(-3)}
function getText(v,lang){
 if(v&&typeof v==="object"){const l=lang==="es"?"es":"en",o=lang==="es"?"en":"es";return String(v[l]||v[o]||"")}
 return v==null?"":String(v);
}
function esc(v){return String(v==null?"":v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function nl2br(v){return esc(v).replace(/\n/g,"<br>")}
function money(c){return "$"+((+c||0)/100).toFixed(2)}
function fmtT(v,lang){
 if(!v)return "";
 const d=new Date(v);if(isNaN(d.getTime()))return esc(String(v));
 try{return d.toLocaleDateString(lang==="es"?"es-US":"en-US",{month:"short",day:"numeric",year:"numeric"})}catch(e){return d.toLocaleDateString()}
}
function tx(v,lang){return getText(v,lang)}
function iconMark(name){
 const n=String(name||"").toLowerCase();
 if(n==="check")return "✓";
 if(n==="heart")return "♥";
 if(n==="star")return "★";
 if(n==="flower")return "✿";
 if(n==="dot")return "•";
 if(n==="md")return "MD";
 if(n==="sparkles")return "✦";
 return "";
}
function iconHtml(name){
 const mk=iconMark(name);return mk?`<span class="mdr-stamp-mark">${esc(mk)}</span>`:"";
}
function cardLabel(card,stamp,lang){
 if(stamp===3)return getText(card.label3,lang);
 if(stamp===6)return getText(card.label6,lang);
 return getText(card.label8,lang);
}
function rewardLabel(type,card,lang){
 const stamp=type==="discount_10"?3:type==="discount_20"?6:8;
 return cardLabel(card,stamp,lang)||({discount_10:"10% OFF",discount_20:"20% OFF",free_treat:"FREE TREAT"}[type]||"Reward");
}
function rewardText(type,lang){
 if(type==="discount_10")return lang==="es"?"10 % de descuento en tu pedido":"10% off your order";
 if(type==="discount_20")return lang==="es"?"20 % de descuento en tu pedido":"20% off your order";
 return lang==="es"?"Una copa de postre regular de cortesía":"One complimentary regular dessert cup";
}
function fmtRewardLabel(v){return esc(v).replace(/\n/g,"<br>")}
function pageVars(cfg){
 const p=cfg.page,c=cfg.card;
 const overlay=Math.max(0,Math.min(1,+p.bg_overlay||0));
 const bgImage=p.bg_image?`linear-gradient(rgba(73,56,61,${overlay}),rgba(73,56,61,${overlay})),url("${String(p.bg_image).replace(/"/g,"%22")}")`:"none";
 return [
  `--mdr-bg:${esc(p.background)}`,`--mdr-text:${esc(p.text)}`,`--mdr-muted:${esc(p.muted)}`,`--mdr-accent:${esc(p.accent)}`,`--mdr-accent2:${esc(p.accent2)}`,`--mdr-surface:${esc(p.surface)}`,
  `--mdr-max:${Math.max(320,+p.max_width||1040)}px`,`--mdr-gap:${Math.max(0,+p.section_gap||0)}px`,
  `--mdr-pad-top:${Math.max(0,+p.padding_top||0)}px`,`--mdr-pad-bottom:${Math.max(0,+p.padding_bottom||0)}px`,`--mdr-pad-x:${Math.max(0,+p.padding_x||0)}px`,
  `--mdr-m-pad-top:${Math.max(0,+(p.mobile&&p.mobile.padding_top)||0)}px`,`--mdr-m-pad-bottom:${Math.max(0,+(p.mobile&&p.mobile.padding_bottom)||0)}px`,`--mdr-m-pad-x:${Math.max(0,+(p.mobile&&p.mobile.padding_x)||0)}px`,`--mdr-m-gap:${Math.max(0,+(p.mobile&&p.mobile.section_gap)||0)}px`,
  `--mdr-heading-font:'${String(p.heading_font||"Cormorant Garamond").replace(/'/g,"")}',Georgia,serif`,`--mdr-body-font:'${String(p.body_font||"Lato").replace(/'/g,"")}',system-ui,sans-serif`,
  `--mdr-heading-size:${+p.heading_size||44}px`,`--mdr-heading-spacing:${+p.letter_spacing||0}em`,`--mdr-m-heading-scale:${(+((p.mobile&&p.mobile.heading_scale)||82))/100}`,
  `--mdr-body-size:${+p.body_size||16}px`,`--mdr-m-body-size:${+((p.mobile&&p.mobile.body_size)||15)}px`,`--mdr-line-height:${+p.line_height||1.7}`,
  `--mdr-radius:${+p.radius||0}px`,`--mdr-border-width:${+p.border_width||0}px`,`--mdr-border-color:${esc(p.border_color)}`,`--mdr-border-style:${esc(p.border_style||"solid")}`,
  `--mdr-btn-bg:${esc(p.button_bg)}`,`--mdr-btn-text:${esc(p.button_text)}`,`--mdr-btn-bg-hover:${esc(p.button_bg_hover)}`,`--mdr-btn-text-hover:${esc(p.button_text_hover)}`,
  `--mdr-btn-radius:${+p.button_radius||0}px`,`--mdr-btn-py:${+p.button_padding_y||0}px`,`--mdr-btn-px:${+p.button_padding_x||0}px`,`--mdr-btn-fs:${+p.button_font_size||12}px`,`--mdr-btn-tt:${p.button_uppercase===false?"none":"uppercase"}`,
  `--mdr-bg-image:${bgImage}`,
  /* card variables */
  `--mdr-stripe:${esc(c.stripe_color)}`,`--mdr-stripe-alt:${esc(c.stripe_alt)}`,`--mdr-stripe-w:28px`,`--mdr-stripe-w-mobile:16px`,
  `--mdr-card-inner:${esc(c.inner_bg)}`,`--mdr-card-border:${esc(c.border_color)}`,`--mdr-card-border-width:${+c.border_width||0}px`,`--mdr-card-border-style:${esc(c.border_style||"solid")}`,
  `--mdr-card-radius:${+c.border_radius||0}px`,`--mdr-card-pad:${+c.outer_padding||0}px`,`--mdr-card-pad-mobile:${+((c.mobile&&c.mobile.outer_padding)??20)}px`,
  `--mdr-card-inner-pad:${+c.inner_padding||0}px`,`--mdr-card-inner-pad-mobile:${+((c.mobile&&c.mobile.inner_padding)??14)}px`,
  `--mdr-card-title-color:${esc(c.title_color)}`,`--mdr-card-text:${esc(c.text_color)}`,`--mdr-card-title-font:'${String(c.title_font||"Cormorant Garamond").replace(/'/g,"")}',Georgia,serif`,
  `--mdr-card-title-size:${+c.title_size||0}px`,`--mdr-card-title-spacing:${+c.title_spacing||0}px`,`--mdr-card-title-size-mobile:${+((c.mobile&&c.mobile.title_size)||21)}px`,`--mdr-card-title-spacing-mobile:${+((c.mobile&&c.mobile.title_spacing)??0.6)}px`,
  `--mdr-card-subtitle-size:${+c.subtitle_size||0}px`,`--mdr-card-subtitle-size-mobile:${+((c.mobile&&c.mobile.subtitle_size)||13)}px`,
  `--mdr-card-tagline-size:${+c.tagline_size||0}px`,`--mdr-card-tagline-size-mobile:${+((c.mobile&&c.mobile.tagline_size)||11)}px`,
  `--mdr-card-footer-size:${+c.footer_size||0}px`,`--mdr-card-footer-size-mobile:${+((c.mobile&&c.mobile.footer_size)||12)}px`,
  `--mdr-stamp-cols:${Math.max(1,+c.stamp_columns||4)}`,`--mdr-stamp-size:${+c.stamp_size||0}px`,`--mdr-stamp-size-mobile:${+((c.mobile&&c.mobile.stamp_size)||59)}px`,
  `--mdr-stamp-font-size:${+c.stamp_font_size||0}px`,`--mdr-stamp-font-size-mobile:${+((c.mobile&&c.mobile.stamp_font_size)||15)}px`,
  `--mdr-stamp-gap-x:${+c.gap_x||0}px`,`--mdr-stamp-gap-y:${+c.gap_y||0}px`,`--mdr-stamp-gap-x-mobile:${+((c.mobile&&c.mobile.gap_x)||8)}px`,`--mdr-stamp-gap-y-mobile:${+((c.mobile&&c.mobile.gap_y)||14)}px`,
  `--mdr-stamp-border:${esc(c.stamp_border_color)}`,`--mdr-stamp-border-w:${+c.stamp_border_width||0}px`,`--mdr-stamp-bg:${esc(c.stamp_bg)}`,`--mdr-reward-bg:${esc(c.reward_bg)}`,
  `--mdr-earned-bg:${esc(c.earned_bg)}`,`--mdr-earned-border:${esc(c.earned_border)}`,`--mdr-earned-text:${esc(c.earned_text_color)}`,
  `--mdr-stamp-font:'${String(c.stamp_font||"Cormorant Garamond").replace(/'/g,"")}',Georgia,serif`,`--mdr-stamp-text:${esc(c.stamp_text_color)}`
 ].join(";");
}
function sectionStyle(cfg,s){
 const p=cfg.page;
 const hasBg=s.background&&s.background!=="transparent"&&s.background!=="none";
 const hasBorder=+s.border_width>0;
 const hasCard=hasBg||hasBorder;
 const px=+s.padding_x>0?+s.padding_x:(hasCard?24:0);
 const style=[
  `--mdr-sec-pt:${Math.max(0,+s.padding_top||0)}px`,`--mdr-sec-pb:${Math.max(0,+s.padding_bottom||0)}px`,`--mdr-sec-px:${px}px`,
  `--mdr-sec-mt:${Math.max(0,+s.margin_top||0)}px`,`--mdr-sec-mb:${Math.max(0,+s.margin_bottom||0)}px`,
  `--mdr-sec-align:${esc(s.align||"left")}`,`--mdr-cols:${Math.max(1,+s.columns||p.desktop_columns||3)}`
 ];
 if(hasBg){style.push(`background:${esc(s.background)}`);if(s.background_image)style.push(`background-image:url("${String(s.background_image).replace(/"/g,"%22")}")`,`background-size:cover`,`background-position:center`);}
 if(s.text_color){style.push(`--mdr-text:${esc(s.text_color)}`,`--mdr-muted:${esc(s.text_color)}`,`color:${esc(s.text_color)}`);}
 if(s.accent_color)style.push(`--mdr-accent:${esc(s.accent_color)}`);
 if(+s.max_width>0)style.push(`max-width:${+s.max_width}px`,`margin-left:auto`,`margin-right:auto`);
 if(hasBorder)style.push(`border-width:${+s.border_width}px`,`border-style:${esc(s.border_style||"solid")}`,`border-color:${esc(s.border_color||p.border_color)}`);
 if(+s.border_radius>0)style.push(`border-radius:${+s.border_radius}px`);
 return `style="${style.join(";")}"`+(hasCard?' data-card="1"':"");
}
function btnHtml(cfg,s,lang,mode){
 const b=s.button||{},label=getText(b.label,lang);if(!label)return "";
 const style=b.style==="outline"?"mdr-btn mdr-btn-outline":"mdr-btn";
 const bg=b.background||cfg.page.button_bg,tc=b.text_color||(b.style==="outline"?bg:cfg.page.button_text);
 const inline=b.background||b.text_color?` style="background:${b.style==="outline"?"transparent":esc(bg)};border-color:${esc(bg)};color:${esc(tc)}"`:"";
 const href=esc(b.url||"#/menu");
 return `<div class="mdr-actions"><a class="${style}" href="${href}"${inline}>${esc(label)}</a></div>`;
}
function imageHtml(src,alt,radius,cls){
 if(!src)return "";
 return `<div class="mdr-media ${cls||""}" style="border-radius:${Math.max(0,+radius||0)}px"><img src="${esc(src)}" alt="${esc(alt||"")}" loading="lazy"></div>`;
}
function sectionHead(s,lang,center){
 const p={};
 const eb=getText(s.eyebrow,lang),title=getText(s.title,lang),sub=getText(s.subtitle,lang),body=getText(s.body,lang);
 let h="";
 if(eb)h+=`<p class="mdr-eyebrow" style="color:${esc(s.accent_color||"var(--mdr-accent)")}">${esc(eb)}</p>`;
 if(title)h+=`<h2 class="mdr-h2">${esc(title)}</h2>`;
 if(sub)h+=`<p class="mdr-lead">${nl2br(sub)}</p>`;
 if(body)h+=`<p class="mdr-body">${nl2br(body)}</p>`;
 return h?`<div class="mdr-head${center?" mdr-center":""}">${h}</div>`:"";
}
function wrapSectionMedia(s,inner,lang){
 if(!s.image)return inner;
 const img=imageHtml(s.image,getText(s.image_alt,lang),s.image_radius);
 if(s.layout==="split")return `<div class="mdr-split ${s.image_side==="left"?"mdr-img-left":""}"><div class="mdr-split-text">${inner}</div>${img}</div>`;
 if(s.image_side==="top")return img+inner;
 return inner+img;
}
function renderCard(cfg,lang,data,signedIn){
 const c=cfg.card,p=cfg.page;
 const active=signedIn&&data?(+data.punch_count||0):0;
 const cardStart=active===0?0:Math.floor((active-1)/8)*8;
 const cardPos=active===0?0:active-cardStart;
 const reduceMotion=typeof window!=="undefined"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const prev=data&&data.previous_punch_count!=null?+data.previous_punch_count:NaN;
 const fresh=[];
 if(signedIn&&isFinite(prev)&&active>prev)for(let pos=1;pos<=cardPos;pos++)if(cardStart+pos>prev)fresh.push(pos);
 const labels=[1,2,3,4,5,6,7,8].map(pos=>{
  const reward=pos===3||pos===6||pos===8,filled=pos<=cardPos;
  const label=reward?cardLabel(c,pos,lang):"";
  const mark=filled?iconHtml(c.earned_icon):(reward?"":iconHtml(c.unearned_icon));
  const badge=filled&&iconMark(c.earned_icon)?`<i class="mdr-stamp-check" aria-hidden="true">${esc(iconMark(c.earned_icon))}</i>`:"";
  const isNew=!reduceMotion&&fresh.includes(pos);
  return `<div class="mdr-stamp${filled?" mdr-filled":""}${reward?" mdr-reward":""}${isNew?" mdr-card-stamp-new":""}" aria-label="${esc((reward?label.replace(/\n/g," ")+" — ":"")+(filled?"stamp collected":"empty stamp"))}">${reward?`<span class="mdr-stamp-label">${fmtRewardLabel(label)}</span>`:""}${mark}${badge}</div>`;
 }).join("");
 const title=getText(c.title,lang),tagline=getText(c.tagline,lang),subtitle=getText(c.subtitle,lang);
 const innerBg=c.bg_image?`background-image:linear-gradient(rgba(252,246,239,.86),rgba(252,246,239,.86)),url("${esc(c.bg_image)}")`:"";
 const decoTop=c.top_image?`<img class="mdr-card-deco" src="${esc(c.top_image)}" alt="" loading="lazy">`:"";
 const decoBottom=c.bottom_image?`<img class="mdr-card-deco bottom" src="${esc(c.bottom_image)}" alt="" loading="lazy">`:"";
 return `<div class="mdr-card-wrap">
 <div class="mdr-card-outer${c.background_stripes?" striped":" plain-stripes"}" style="${c.shadow===0?"box-shadow:none;":""}">
  <div class="mdr-card-inner" style="${innerBg}">
   ${decoTop}
   ${c.show_tagline&&tagline?`<p class="mdr-card-tagline">${esc(tagline)}</p>`:""}
   ${c.show_title&&title?`<h2 class="mdr-card-title">${esc(title)}</h2>`:""}
   ${c.show_subtitle&&subtitle?`<p class="mdr-card-subtitle">${nl2br(subtitle)}</p>`:""}
   <div class="mdr-card-stamps" role="img" aria-label="Rewards card: ${cardPos} / 8">${labels}</div>
   ${c.show_footer&&c.footer_url?`<p class="mdr-card-url">${esc(c.footer_url)}</p>`:""}
   ${decoBottom}
  </div>
 </div>
 </div>`;
}
function statsHtml(cfg,lang,data){
 const d=data||{},rewards=d.rewards||[];
 const earned=+d.earned_count||rewards.filter(r=>r.status!=="void").length;
 const avail=+d.available_count||rewards.filter(r=>r.status==="available").length;
 const redeemed=+d.redeemed_count||rewards.filter(r=>r.status==="redeemed").length;
 return `<div class="mdr-stats"><div class="mdr-stat"><b>${earned}</b><span>${lang==="es"?"Recompensas ganadas":"Earned rewards"}</span></div><div class="mdr-stat"><b>${avail}</b><span>${lang==="es"?"Disponibles ahora":"Available now"}</span></div><div class="mdr-stat"><b>${redeemed}</b><span>${lang==="es"?"Recompensas canjeadas":"Redeemed rewards"}</span></div></div>`;
}
function renderAvailable(cfg,s,lang,data,signedIn,mode){
 const d=data||{},rewards=d.rewards||[],available=rewards.filter(r=>r.status==="available");
 const title=getText(s.title,lang),sub=getText(s.subtitle,lang),body=getText(s.body,lang);
 let h=sectionHead(s,lang,false);
 if(!signedIn){
  h+=`<p class="mdr-empty">${esc(getText(s.options&&s.options.login_text,lang)||"Sign in to see your available rewards.")}</p>`;
  return wrapSectionMedia(s,h,lang);
 }
 if(!available.length){
  h+=`<p class="mdr-empty">${esc(getText(s.options&&s.options.empty_text,lang)||"No rewards are available right now.")}</p>`;
  return wrapSectionMedia(s,h,lang);
 }
 const ready=getText(s.options&&s.options.ready_label,lang)||"ready";
 h+=`<div class="mdr-pills"><span class="mdr-pill">${available.length} ${esc(ready)}</span></div>`;
 h+=available.map(r=>{
  const label=rewardLabel(r.reward_type,cfg.card,lang);
  const meta=lang==="es"?`Sello ${r.milestone} · Tarjeta ${r.cycle_no||1} · Ganada ${fmtT(r.issued_at,lang)}`:`Stamp ${r.milestone} · Card ${r.cycle_no||1} · Earned ${fmtT(r.issued_at,lang)}`;
  return `<div class="mdr-reward-item" style="margin-top:16px">
   <h3>${fmtRewardLabel(label)}</h3>
   <p class="mdr-meta">${esc(rewardText(r.reward_type,lang))} · ${esc(meta)}</p>
   <form class="mdr-form loyredeemform mdr-redeem-form" data-r="${esc(r.id||"sample")}" novalidate>
    <div class="mdr-field"><label for="mdr_ord_${esc(r.id||"sample")}">${lang==="es"?"Número de pedido futuro":"Future order number"}</label><input id="mdr_ord_${esc(r.id||"sample")}" name="order" placeholder="MD-XXXXXXXX" maxlength="60" autocomplete="off"></div>
    <button class="mdr-btn" type="submit">${lang==="es"?"Canjear en este pedido":"Redeem on this order"}</button>
   </form>
   <div class="mdr-note mdr-redeem-msg" role="status"></div>
  </div>`;
 }).join("");
 return wrapSectionMedia(s,h,lang);
}
function renderHistory(cfg,s,lang,data,signedIn){
 const o=s.options||{},d=data||{},reds=d.redemptions||[],orders=d.orders||[],events=d.events||[];
 let h=sectionHead(s,lang,false);
 if(!signedIn){
  h+=`<p class="mdr-empty">${esc(getText(o.login_text,lang)||"Sign in to see your history.")}</p>`;
  return wrapSectionMedia(s,h,lang);
 }
 const redHtml=o.show_redemptions===false?"":`<div class="mdr-card"><h3 style="font-size:1.35rem;margin-bottom:8px">${lang==="es"?"Recompensas canjeadas":"Redeemed rewards"}</h3>${reds.length?`<ul class="mdr-list">${reds.map(r=>`<li><div class="mdr-row"><b>${fmtRewardLabel(rewardLabel(r.reward_type,cfg.card,lang))}</b><span class="mdr-meta">${esc(r.order_number||"")}</span></div><div class="mdr-meta">${esc(fmtT(r.redeemed_at||r.created_at,lang))}${r.status&&r.status!=="redeemed"?" · "+esc(r.status):""}</div></li>`).join("")}</ul>`:`<p class="mdr-empty">${lang==="es"?"Aún no has canjeado recompensas.":"No rewards redeemed yet."}</p>`}</div>`;
 const ordHtml=o.show_orders===false?"":`<div class="mdr-card"><h3 style="font-size:1.35rem;margin-bottom:8px">${lang==="es"?"Pedidos que califican":"Qualifying orders"}</h3>${orders.length?`<ul class="mdr-list">${orders.map(x=>`<li><div class="mdr-row"><b>${esc(x.order_number||"")}</b><span class="mdr-meta">${esc(x.status||"")}</span></div><div class="mdr-meta">${esc(x.requested_date?fmtT(x.requested_date,lang):"")} · ${money(x.total_cents)}</div></li>`).join("")}</ul>`:`<p class="mdr-empty">${lang==="es"?"Aún no hay pedidos elegibles.":"No qualifying orders yet."}</p>`}</div>`;
 const evMap={punch_earned:[lang==="es"?"Sello ganado":"Stamp earned",lang==="es"?"Se completó y pagó un pedido que califica.":"A qualifying order was completed and paid."],punch_manual:[lang==="es"?"Sello añadido por Maison Dulce":"Stamp added by Maison Dulce",""],punch_reversed:[lang==="es"?"Sello ajustado":"Stamp adjusted",""],punch_restored:[lang==="es"?"Sello restaurado":"Stamp restored",""],reward_issued:[lang==="es"?"Recompensa desbloqueada":"Reward unlocked",""],reward_redeemed:[lang==="es"?"Recompensa canjeada":"Reward redeemed",""],reward_returned:[lang==="es"?"Recompensa devuelta":"Reward returned",""],reward_voided:[lang==="es"?"Recompensa ajustada":"Reward adjusted",""],reward_restored:[lang==="es"?"Recompensa restaurada":"Reward restored",""]};
 const evHtml=o.show_activity===false?"":`<div class="mdr-card mdr-history-wide"><h3 style="font-size:1.35rem;margin-bottom:8px">${lang==="es"?"Actividad reciente":"Recent activity"}</h3>${events.length?`<ul class="mdr-list">${events.map(e=>{const m=evMap[e.action]||[String(e.action||"").replace(/_/g," "),""];return `<li><div class="mdr-row"><b>${esc(m[0])}${e.order_number?" · "+esc(e.order_number):""}</b><span class="mdr-meta">${esc(fmtT(e.created_at,lang))}</span></div>${m[1]?`<div class="mdr-meta">${esc(m[1])}</div>`:""}${e.reason&&e.action!=="punch_manual"?`<div class="mdr-meta">${esc(e.reason)}</div>`:""}</li>`}).join("")}</ul>`:`<p class="mdr-empty">${lang==="es"?"Aún no hay actividad.":"No activity yet."}</p>`}</div>`;
 const body=redHtml+ordHtml+evHtml;
 h+=body?`<div class="mdr-history-grid">${body}</div>`:"";
 return wrapSectionMedia(s,h,lang);
}
function renderAccess(cfg,s,lang,signedIn,data,authState,mode){
 const o=s.options||{},state=authState||{};
 const title=getText(s.title,lang),sub=getText(s.subtitle,lang),body=getText(s.body,lang);
 let h=`<div class="mdr-head"><p class="mdr-eyebrow" style="color:${esc(s.accent_color||"var(--mdr-accent)")}">${esc(lang==="es"?"Maison Dulce Rewards":"Maison Dulce Rewards")}</p><h2 class="mdr-h2">${esc(title||(lang==="es"?"Accede a tus recompensas":"Access your rewards"))}</h2>${sub?`<p class="mdr-lead">${nl2br(sub)}</p>`:""}${body?`<p class="mdr-body">${nl2br(body)}</p>`:""}</div>`;
 if(signedIn){
  const email=(data&&data.member&&data.member.email)||"";
  h+=`<div class="mdr-card mdr-account"><div><p class="mdr-eyebrow" style="color:var(--mdr-accent)">${esc(getText(o.signed_title,lang)||"Your rewards account")}</p><div class="mdr-account-email">${esc(email)}</div></div><div style="display:flex;gap:8px;flex-wrap:wrap"><a class="mdr-btn mdr-btn-outline sm" href="#/account">${lang==="es"?"Mi cuenta":"My account"}</a><button type="button" class="mdr-btn mdr-btn-outline sm" data-a="loyout">${esc(getText(o.signout_label,lang)||(lang==="es"?"Cerrar sesión":"Sign out"))}</button></div></div>`;
  return wrapSectionMedia(s,h,lang);
 }
 const em=state.email||"";
 const msg=state.msg||"";const err=!!state.err;
 const labelEmail=getText(o.email_label,lang)||(lang==="es"?"Correo electrónico":"Email");
 const labelCode=getText(o.code_label,lang)||(lang==="es"?"Código del correo":"Email code");
 const defHelp=lang==="es"?"Escribe el código de 6 dígitos que enviamos a tu correo. El código vence pronto.":"Enter the 6-digit code we sent to your email. The code expires after a short time.";
 const defSent=lang==="es"?"Enviamos un código de 6 dígitos a tu correo. Escríbelo abajo para iniciar sesión o crear tu cuenta. Revisa la carpeta de spam si no lo ves.":"We sent a 6-digit code to your email. Enter it below to sign in or create your account. Check your spam folder if you do not see it.";
 let codeHelp=getText(o.code_help,lang)||defHelp;if(/If your email shows a code instead|Si tu correo muestra un código/.test(codeHelp))codeHelp=defHelp;
 const codeBtn=getText(o.code_button,lang)||(lang==="es"?"Verificar código":"Verify code");
 let sent=getText(o.sent_message,lang)||defSent;if(/Check your email for a secure sign-in link|Revisa tu correo para ver el enlace seguro/.test(sent))sent=defSent;
 let btnLabel=getText(s.button&&s.button.label,lang)||(lang==="es"?"Enviarme un código de 6 dígitos":"Email me a 6-digit code");if(/Email me a secure link|Envíame un enlace seguro|Create Account \/ Sign In|Crear cuenta \/ Iniciar sesión/.test(btnLabel))btnLabel=lang==="es"?"Enviarme un código de 6 dígitos":"Email me a 6-digit code";
 h+=`<div class="mdr-card">
  <form id="loyform" class="mdr-form" novalidate>
   <div class="mdr-field"><label for="loyemail">${esc(labelEmail)}</label><input id="loyemail" type="email" autocomplete="email" maxlength="200" value="${esc(em)}" required></div>
   <button class="mdr-btn" type="submit">${esc(btnLabel)}</button>
  </form>
  <div class="mdr-note loynote${err?" mdr-err":""}" id="loymsg" role="status">${esc(msg||state.sentMessage&&sent||"")}</div>
  <div id="loycodewrap" ${state.sent||state.forceCode?"":"hidden"} style="margin-top:16px;border-top:1px solid var(--mdr-border-color,rgba(217,196,165,.6));padding-top:14px">
   <p class="mdr-sub" style="margin-bottom:10px">${esc(state.sent&&!msg?sent:codeHelp)}</p>
   <form id="loycodeform" class="mdr-form" novalidate>
    <div class="mdr-field"><label for="loytoken">${esc(labelCode)}</label><input id="loytoken" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000" required></div>
    <button class="mdr-btn mdr-btn-outline" type="submit">${esc(codeBtn)}</button>
    <button class="mdr-btn mdr-btn-outline" type="button" id="loyresend" data-a="loyresend">${lang==="es"?"Reenviar código":"Resend code"}</button>
   </form>
  </div>
 </div>`;
 return wrapSectionMedia(s,h,lang);
}
function renderSection(cfg,s,lang,data,signedIn,mode,authState,flash){
 if(!s||s.visible===false)return "";
 let inner="";
 if(s.type==="digital_card"){
  const head=sectionHead(s,lang,true);
  const stats=signedIn&&s.show_stats!==false&&cfg.card.show_stats!==false?statsHtml(cfg,lang,data):"";
  const prog=signedIn&&data?`<div class="mdr-progress-line"><div><b>${+data.punch_count||0}</b> ${lang==="es"?"sellos activos actuales":"current active stamps"}</div><div>${+data.progress||0} / 8</div></div>`:"";
  inner=head+renderCard(cfg,lang,data,signedIn)+prog+stats;
 }else if(s.type==="access"){
  inner=renderAccess(cfg,s,lang,signedIn,data,authState,mode);
 }else if(s.type==="intro"){
  const h=sectionHead(s,lang,s.align==="center")+btnHtml(cfg,s,lang,mode);
  inner=wrapSectionMedia(s,h,lang);
 }else if(s.type==="milestones"){
  const head=sectionHead(s,lang,s.align==="center");
  const items=(s.items||[]).map(it=>{
   const stamp=+it.stamp||3,label=cardLabel(cfg.card,stamp,lang);
   return `<div class="mdr-tile"><span class="mdr-tile-icon">${esc(String(stamp))}</span><h3>${fmtRewardLabel(label)}</h3><p>${nl2br(getText(it.body,lang))}</p></div>`;
  }).join("");
  inner=wrapSectionMedia(s,head+(items?`<div class="mdr-grid">${items}</div>`:""),lang);
 }else if(s.type==="how_it_works"||s.type==="redemption_instructions"){
  const head=sectionHead(s,lang,s.align==="center");
  const items=(s.items||[]).map(it=>`<div class="mdr-tile"><span class="mdr-tile-icon">${esc(getText(it.icon,lang)||iconMark(it.icon)||"✦")}</span><h3>${esc(getText(it.title,lang))}</h3><p>${nl2br(getText(it.body,lang))}</p></div>`).join("");
  const btn=btnHtml(cfg,s,lang,mode);
  inner=wrapSectionMedia(s,head+(items?`<div class="mdr-grid">${items}</div>`:"")+btn,lang);
 }else if(s.type==="available_rewards"){
  inner=renderAvailable(cfg,s,lang,data,signedIn,mode);
 }else if(s.type==="reward_history"){
  inner=renderHistory(cfg,s,lang,data,signedIn);
 }else if(s.type==="terms"){
  const head=sectionHead(s,lang,s.align==="center");
  const items=(s.items||[]).map(it=>`<li>${nl2br(getText(it.text,lang))}</li>`).join("");
  inner=wrapSectionMedia(s,head+(items?`<ul class="mdr-list mdr-rules">${items}</ul>`:""),lang);
 }else if(s.type==="faq"){
  const head=sectionHead(s,lang,s.align==="center");
  const items=(s.items||[]).map(it=>`<details class="mdr-faq"><summary>${esc(getText(it.q,lang))}</summary><p>${nl2br(getText(it.a,lang))}</p></details>`).join("");
  inner=wrapSectionMedia(s,head+items,lang);
 }else if(s.type==="banner"){
  const head=sectionHead(s,lang,s.align==="center")+btnHtml(cfg,s,lang,mode);
  inner=wrapSectionMedia(s,head,lang);
 }else{
  const head=sectionHead(s,lang,s.align==="center")+btnHtml(cfg,s,lang,mode);
  inner=wrapSectionMedia(s,head,lang);
 }
 if(s.type==="banner")return `<section class="mdr-section mdr-type-banner mdr-sec-card" ${sectionStyle(cfg,s)}><div class="mdr-banner">${inner}</div></section>`;
 const st=sectionStyle(cfg,s);
 const cls="mdr-section mdr-type-"+esc(s.type)+(st.includes('data-card="1"')?" mdr-sec-card":"");
 return `<section class="${cls}" ${st}>${inner}</section>`;
}
function decoHtml(cfg){
 const kind=cfg.page.decorative;
 if(!kind||kind==="none")return "";
 if(kind==="md")return `<div class="mdr-deco"><span class="mdr-deco-mark">MD</span></div>`;
 if(kind==="flourish")return `<div class="mdr-deco">✦ — ✦</div>`;
 if(kind==="dots")return `<div class="mdr-deco">● ● ●</div>`;
 return `<div class="mdr-deco">✦ ✦ ✦</div>`;
}
function render(opts){
 opts=opts||{};
 const cfg=mergeConfig(opts.config||{});
 const lang=opts.lang==="es"?"es":"en";
 const data=opts.data||null;
 const signedIn=!!opts.signedIn;
 const mode=opts.mode||"live";
 const sections=(cfg.sections||[]).map(s=>renderSection(cfg,s,lang,data,signedIn,mode,opts.authState||{},opts.flash)).join("");
 const flash=opts.flash?`<div class="mdr-note" role="status" style="margin-bottom:18px">${esc(opts.flash)}</div>`:"";
 return `<div class="mdr-page${mode==="preview"?" mdr-preview":""}" style="${pageVars(cfg)}" ${mode==="preview"?"inert":""}><div class="mdr-inner">${decoHtml(cfg)}${flash}<div class="mdr-sections">${sections}</div>${decoHtml(cfg)}</div></div>`;
}
function sampleData(){
 const now=Date.now(),iso=d=>new Date(now-d*86400000).toISOString(),day=d=>new Date(now+d*86400000).toISOString().slice(0,10);
 return {
  member:{email:"customer@example.com"},
  punch_count:7,progress:7,remaining:1,earned_count:2,available_count:1,redeemed_count:1,
  rewards:[
   {id:"sample_r2",cycle_no:1,milestone:6,reward_type:"discount_20",status:"available",issued_at:iso(5)},
   {id:"sample_r1",cycle_no:1,milestone:3,reward_type:"discount_10",status:"redeemed",issued_at:iso(12)}
  ],
  redemptions:[{id:"sample_rd1",reward_id:"sample_r1",reward_type:"discount_10",order_number:"MD-SAMPLE01",redeemed_at:iso(2)}],
  orders:[
   {order_number:"MD-SAMPLE02",status:"Completed",total_cents:4200,requested_date:day(-3),created_at:iso(3)},
   {order_number:"MD-SAMPLE03",status:"In Preparation",total_cents:3600,requested_date:day(1),created_at:iso(1)}
  ],
  events:[
   {action:"punch_earned",order_number:"MD-SAMPLE02",created_at:iso(3)},
   {action:"reward_issued",created_at:iso(5),reason:"Stamp 6: 20% OFF unlocked."},
   {action:"reward_redeemed",order_number:"MD-SAMPLE01",created_at:iso(2)}
  ]
 };
}
/* ---- Shared header, footer and Order Request placement components ---- */
function pTxt(v,lang,en,es){const t=getText(v,lang);return t||(lang==="es"?es:en)}
function pNum(v,d){const n=+v;return isFinite(n)?n:d}
function pFont(v,fb){return `'${String(v||fb||"Montserrat").replace(/'/g,"")}',${fb==="Lato"?"system-ui,sans-serif":"Georgia,serif"}`}
function pCfg(cfg,key){return (cfg&&cfg.placements&&cfg.placements[key])||{}}
function headerLinkHtml(config,lang,opts){
 const cfg=mergeConfig(config||{}),c=pCfg(cfg,"header");
 if(c.visible===false)return "";
 const label=pTxt(c.text,lang,"Sign In / Sign Up","Iniciar sesión / Crear cuenta");
 const cls="hrew mdl-hlink"+(c.position==="left"?" hrew-left":"")+(!(opts&&opts.noHide)&&c.show_desktop===false?" hrew-hide-d":"")+(!(opts&&opts.noHide)&&c.show_mobile===false?" hrew-hide-m":"")+(opts&&opts.active?" on":"");
 const st=[
  `--mdl-h-bg:${esc(c.background||"#F4DDE3")}`,`--mdl-h-text:${esc(c.text_color||"#49383D")}`,`--mdl-h-border:${esc(c.border_color||"#D9C4A5")}`,
  `--mdl-h-bw:${pNum(c.border_width,1)}px`,`--mdl-h-radius:${pNum(c.radius,999)}px`,`--mdl-h-py:${pNum(c.padding_y,10)}px`,`--mdl-h-px:${pNum(c.padding_x,18)}px`,
  `--mdl-h-fs:${pNum(c.font_size,12)}px`,`--mdl-h-ls:${pNum(c.letter_spacing,0.12)}em`,`--mdl-h-font:${esc(pFont(c.font,"Montserrat"))}`,
  `margin-left:${pNum(c.margin_left,0)}px`,`margin-right:${pNum(c.margin_right,0)}px`
 ].join(";");
 return `<a class="${cls}"${opts&&opts.id?` id="${esc(opts.id)}"`: ""} href="${esc(c.url||"#/rewards/access")}" style="${st}">${esc(label)}</a>`;
}
function footerRewardsHtml(config,lang,opts){
 const cfg=mergeConfig(config||{}),c=pCfg(cfg,"footer");
 if(c.visible===false)return "";
 const heading=pTxt(c.heading,lang,"Maison Dulce Rewards","Recompensas Maison Dulce");
 const desc=pTxt(c.description,lang,"Join Maison Dulce Rewards and earn sweet rewards with qualifying orders.","Únete a Maison Dulce Rewards y obtén dulces recompensas con pedidos que cumplan los requisitos.");
 const label=pTxt(c.link_label,lang,"Sign In / Sign Up","Iniciar sesión / Crear cuenta");
 if(!heading&&!desc&&!label)return "";
 const st=[
  `--mdl-f-bg:${esc(c.background||"rgba(247,241,232,.04)")}`,`--mdl-f-text:${esc(c.text_color||"#F7F1E8")}`,`--mdl-f-head:${esc(c.heading_color||"#D9C4A5")}`,
  `--mdl-f-lbg:${esc(c.link_background||"#D9C4A5")}`,`--mdl-f-ltext:${esc(c.link_text||"#49383D")}`,`--mdl-f-lbc:${esc(c.link_border_color||"#D9C4A5")}`,`--mdl-f-lbw:${pNum(c.link_border_width,1)}px`,
  `--mdl-f-pt:${pNum(c.padding_top,22)}px`,`--mdl-f-pb:${pNum(c.padding_bottom,22)}px`,`--mdl-f-px:${pNum(c.padding_x,24)}px`,`--mdl-f-mt:${pNum(c.margin_top,32)}px`,`--mdl-f-mb:${pNum(c.margin_bottom,0)}px`,
  `--mdl-f-bw:${pNum(c.border_width,1)}px`,`--mdl-f-bs:${esc(c.border_style||"solid")}`,`--mdl-f-bc:${esc(c.border_color||"rgba(217,196,165,.3)")}`,`--mdl-f-rad:${pNum(c.radius,14)}px`,
  `--mdl-f-hfont:${esc(pFont(c.heading_font,"Montserrat"))}`,`--mdl-f-bfont:${esc(pFont(c.body_font,"Lato"))}`,`--mdl-f-hfs:${pNum(c.heading_size,12)}px`,`--mdl-f-hls:${pNum(c.heading_spacing,0.14)}em`,`--mdl-f-bfs:${pNum(c.body_size,14)}px`,
  `--mdl-f-lfs:${pNum(c.link_font_size,11)}px`,`--mdl-f-lrad:${pNum(c.link_radius,999)}px`,`--mdl-f-lpy:${pNum(c.link_padding_y,11)}px`,`--mdl-f-lpx:${pNum(c.link_padding_x,20)}px`
 ].join(";");
 const fcls="mdl-ftrew mdl-ftrew-"+esc(c.align||"left")+(!(opts&&opts.noHide)&&c.show_desktop===false?" mdl-ftrew-hide-d":"")+(!(opts&&opts.noHide)&&c.show_mobile===false?" mdl-ftrew-hide-m":"");
 return `<div class="${fcls}" style="${st}"><div class="mdl-ftrew-copy">${heading?`<h4>${esc(heading)}</h4>`:""}${desc?`<p>${esc(desc)}</p>`:""}</div>${label?`<a class="mdl-ftrew-link" href="${esc(c.url||"#/rewards/access")}">${esc(label)}</a>`:""}</div>`;
}
function orderReminderHtml(config,lang,opts){
 const cfg=mergeConfig(config||{}),c=pCfg(cfg,"order_reminder");
 if(c.visible===false)return "";
 const text=pTxt(c.text,lang,"Have you joined Maison Dulce Rewards? Earn sweet rewards with qualifying orders.","¿Ya formas parte de Maison Dulce Rewards? Obtén recompensas con pedidos que cumplan los requisitos.");
 const label=pTxt(c.link_label,lang,"Sign In / Sign Up","Iniciar sesión / Crear cuenta");
 if(!text&&!label)return "";
 const cls="mdl-ordrem mdl-ordrem-"+esc(c.align||"left")+(!(opts&&opts.noHide)&&c.show_desktop===false?" mdl-ordrem-hide-desktop":"")+(!(opts&&opts.noHide)&&c.show_mobile===false?" mdl-ordrem-hide-mobile":"");
 const st=[
  `--mdl-o-bg:${esc(c.background||"#FCF6EF")}`,`--mdl-o-text:${esc(c.text_color||"#49383D")}`,`--mdl-o-lbg:${esc(c.link_background||"#49383D")}`,`--mdl-o-ltext:${esc(c.link_text||"#F7F1E8")}`,`--mdl-o-lbc:${esc(c.link_border_color||"#49383D")}`,`--mdl-o-lbw:${pNum(c.link_border_width,1)}px`,
  `--mdl-o-pt:${pNum(c.padding_top,18)}px`,`--mdl-o-pb:${pNum(c.padding_bottom,18)}px`,`--mdl-o-px:${pNum(c.padding_x,20)}px`,`--mdl-o-mt:${pNum(c.margin_top,24)}px`,`--mdl-o-mb:${pNum(c.margin_bottom,18)}px`,
  `--mdl-o-bw:${pNum(c.border_width,1)}px`,`--mdl-o-bs:${esc(c.border_style||"solid")}`,`--mdl-o-bc:${esc(c.border_color||"rgba(217,196,165,.6)")}`,`--mdl-o-rad:${pNum(c.radius,14)}px`,
  `--mdl-o-font:${esc(pFont(c.font,"Lato"))}`,`--mdl-o-fs:${pNum(c.text_size,15)}px`,`--mdl-o-lfs:${pNum(c.link_font_size,11)}px`,`--mdl-o-lrad:${pNum(c.link_radius,999)}px`,`--mdl-o-lpy:${pNum(c.link_padding_y,11)}px`,`--mdl-o-lpx:${pNum(c.link_padding_x,20)}px`
 ].join(";");
 return `<div class="${cls}" role="note" style="${st}"><p class="mdl-ordrem-text">${esc(text)}</p>${label?`<a class="mdl-ordrem-link" href="${esc(c.url||"#/rewards/access")}">${esc(label)}</a>`:""}</div>`;
}
function placementPreviewHtml(config,lang,viewport){
 const cfg=mergeConfig(config||{}),mobile=viewport==="mobile",hc=pCfg(cfg,"header"),oc=pCfg(cfg,"order_reminder"),fc=pCfg(cfg,"footer");
 const showH=hc.visible!==false&&(mobile?hc.show_mobile!==false:hc.show_desktop!==false);
 const showO=oc.visible!==false&&(mobile?oc.show_mobile!==false:oc.show_desktop!==false);
 const off=`<span class="mdl-prev-off">Hidden on this screen size</span>`;
 const posO={after_summary:"After the order summary",before_submit:"Before the final submission area",after_submit:"After the submit button"}[oc.position]||"Before the final submission area";
 const posF={before_columns:"Before footer columns",after_columns:"After footer columns",after_copyright:"After copyright"}[fc.position]||"After footer columns";
 const h=showH?headerLinkHtml(cfg,lang,{noHide:true}):off;
 const o=showO?orderReminderHtml(cfg,lang,{noHide:true}):off;
 const showF=fc.visible!==false&&(mobile?fc.show_mobile!==false:fc.show_desktop!==false);
 const f=showF?footerRewardsHtml(cfg,lang,{noHide:true}):off;
 return `<div class="mdl-prev${mobile?" mdl-prev-mobile":""}">
  <div class="mdl-prev-block"><p class="mdl-prev-label">Header link · ${mobile?"mobile":"desktop"}</p><div class="mdl-prev-head"><span class="mdl-prev-brand">MAISON DULCE</span><span class="mdl-prev-nav">MENU · GALLERY · ABOUT</span>${h}</div></div>
  <div class="mdl-prev-block"><p class="mdl-prev-label">Order Request reminder · ${esc(posO)}</p>${o}</div>
  <div class="mdl-prev-block"><p class="mdl-prev-label">Footer Rewards section · ${esc(posF)}</p><div class="mdl-prev-footer-sample">${f}</div></div>
 </div>`;
}
window.MDRewards={DEFAULT_CONFIG,mergeConfig,render,sampleData,FONTS,ICONS,SECTION_TYPES,uid,clone,getText,headerLinkHtml,footerRewardsHtml,orderReminderHtml,placementPreviewHtml};
})();
