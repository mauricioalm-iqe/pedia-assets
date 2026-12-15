/* ssnav.js — "Navegue pelos eixos do Sustentável Show": grade padrão de eixos antes do fechamento (section.f2).
   Em páginas que já têm a grade antiga (.xeixo-grid), só corrige as logos. */
(function(){
var E="https://sustainable.show/eixos/",P="https://e.pedia.digital/article/";
var SVG_CON='<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="50" fill="#5f5f5f"/><text x="50" y="31" text-anchor="middle" font-family="Poppins,sans-serif" font-weight="800" font-size="10.5" fill="#fff" letter-spacing=".3">CONSTRUÇÃO</text><g fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M29 77V55l13-9v31M42 77V43l17-8v42M59 77V50h13v27"/><path d="M22 77h56"/><path d="M47 52h7M47 61h7M47 70h7"/></g></svg>';
var SVG_SAU='<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="50" fill="#1F9E8F"/><text x="50" y="31" text-anchor="middle" font-family="Poppins,sans-serif" font-weight="800" font-size="13" fill="#fff">SAÚDE</text><path d="M50 81C31 68 25 58 25 49a12.5 12.5 0 0 1 25-6 12.5 12.5 0 0 1 25 6c0 9-6 19-25 32z" fill="#fff"/><path d="M31 59h10l4-8 6 14 5-10h13" stroke="#1F9E8F" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
var X=[
 ["agua","Água","#2E8FD0","b7ce45fd-07c0-4d87-903d-78c0067a7fc7"],
 ["ar","Ar","#5BB8DD","a609ad6e-745b-4db4-885d-3c22b4430fd0"],
 ["energia","Energia","#5FA83F","5438a10f-7a7b-445d-b982-ca887e5e8215"],
 ["alimento","Alimento","#F2A12E","465345ac-f7a0-4117-9db1-cdb54fa6e33d"],
 ["reciclagem","Reciclagem","#EF4923","cebff3ee-021a-4f38-a047-c22b9d92ba44"],
 ["construcao","Construção","#5F5F5F","0a6bbda7-2a91-4371-a5ad-0720dfab9554",SVG_CON],
 ["lar-horta","Lar & Horta","#A87C4F","5ffd4855-0ba1-4b37-9b2a-a73aa104797f"],
 ["mobilidade","Mobilidade","#7A7A7A","d62612b7-a9c9-4a99-a8a5-b9088c755365"],
 ["ecocidade","Ecocidade","#7FA33A","3f942f1b-68ef-46b2-93ea-4852cd5f997a"],
 ["turismo","Turismo","#2F6B34","df608ea2-06d9-4fa1-8fc9-154676014929"],
 ["saude-bem-estar","Saúde & Bem-Estar","#1F9E8F","8e382eda-ac59-40d0-a4c4-eca98e7a7b60",SVG_SAU],
 ["esporte","Esporte","#3A86D0","f728e288-92ff-4612-847b-048eb7eed2ac"],
 ["estilo-beleza","Estilo & Beleza","#C2185B","08e2946d-b90f-409d-b0ab-6d44e68bc1a8"],
 ["cuidado-pet","CuidadoPET","#7CAB22","a99f0012-2c5f-4325-8e6a-f01cbdbbd68f"],
 ["acessibilidade","Acessibilidade","#2B4BA0","0f8b342c-cf0b-422a-936c-e44a627749a4"]];
var HOME="cc41f765-cf67-4019-b20d-7e9dd22e9576";
function src(k){return k==="turismo"?"https://cdn.jsdelivr.net/gh/mauricioalm-iqe/pedia-assets@91a84fc/eixos/turismo.svg":E+k+".webp"}
function logo(x){return x[4]||'<img src="'+src(x[0])+'" alt="" loading="lazy" width="88" height="88">'}
function norm(t){return String(t||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/&/g," ").replace(/[^a-z]+/g," ").trim()}
var BYNAME={};X.forEach(function(x){BYNAME[norm(x[1])]=x});BYNAME["lar horta"]=X[6];BYNAME["estilo beleza"]=X[12];BYNAME["moda beleza"]=X[12];BYNAME["saude bem estar"]=X[10];BYNAME["cuidadopet"]=X[13];BYNAME["cuidado pet"]=X[13];
var BYID={};X.forEach(function(x){BYID[x[3]]=x});
var CSS=[
"section.ssn{display:block!important;opacity:1!important;transform:none!important;visibility:visible!important;padding:56px 0 64px;font-family:Poppins,system-ui,sans-serif;clear:both}",
".ssn-in{max-width:1180px;margin:0 auto;padding:0 32px;box-sizing:border-box}",
".ssn-k{font:700 10.5px/1 Poppins,sans-serif;letter-spacing:.24em;text-transform:uppercase;color:#a8742c;margin:0 0 12px}",
".ssn-t{font:800 clamp(22px,2.6vw,30px)/1.15 Poppins,sans-serif;letter-spacing:-.02em;color:#1c1c1c;margin:0 0 10px!important;padding:0!important;border:0!important}",
".ssn-t::after,.ssn-t::before{display:none!important}",
".ssn-s{font:400 15px/1.7 Poppins,sans-serif;color:#5a5f63;margin:0 0 28px!important;max-width:720px}",
".ssn.ssn-dark .ssn-t{color:#fdf6ef}.ssn.ssn-dark .ssn-s{color:rgba(253,246,239,.72)}.ssn.ssn-dark .ssn-k{color:#d6aa6e}",
".ssn-g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px}",
"@media(max-width:980px){.ssn-g{grid-template-columns:repeat(3,minmax(0,1fr))}}",
"a.ssn-c{position:relative;display:flex;flex-direction:column;align-items:center;gap:12px;padding:26px 12px 20px;background:#fff;border:1px solid #e6e6e6;border-radius:18px;box-shadow:0 1px 3px rgba(0,0,0,.05),0 8px 22px rgba(0,0,0,.06);text-align:center;overflow:hidden;text-decoration:none!important;color:inherit;transition:transform .25s cubic-bezier(.2,.8,.2,1),box-shadow .25s;box-sizing:border-box}",
"a.ssn-c::before{content:'';position:absolute;inset:0 0 auto 0;height:5px;background:var(--xc)}",
"a.ssn-c::after{content:'';position:absolute;width:140px;height:140px;border-radius:50%;top:-46px;left:50%;transform:translateX(-50%);background:radial-gradient(circle,color-mix(in srgb,var(--xc) 16%,transparent),transparent 70%);pointer-events:none}",
".ssn-l{position:relative;z-index:1;width:88px;height:88px;border-radius:50%;display:block;overflow:hidden;box-shadow:0 6px 16px color-mix(in srgb,var(--xc) 30%,transparent);transition:transform .45s cubic-bezier(.3,1.5,.5,1)}",
".ssn-l img,.ssn-l svg{width:100%!important;height:100%!important;max-width:none!important;margin:0!important;padding:0!important;border:0!important;border-radius:50%!important;display:block!important;clip-path:circle(49% at 50% 50%)}",
".ssn-n{position:relative;z-index:1;font:800 15px/1.2 Poppins,sans-serif;color:#1c1c1c;letter-spacing:-.01em}",
".ssn-n b{color:#a8742c;font-weight:800}",
".ssn-go{position:absolute;right:14px;bottom:12px;font:800 16px/1 Poppins,sans-serif;color:var(--xc);opacity:0;transform:translateX(-6px);transition:.25s}",
"a.ssn-c:hover{transform:translateY(-5px);box-shadow:0 2px 6px rgba(0,0,0,.06),0 16px 34px color-mix(in srgb,var(--xc) 22%,transparent)}",
"a.ssn-c:hover .ssn-l{transform:scale(1.08) rotate(-5deg)}a.ssn-c:hover .ssn-go{opacity:1;transform:none}",
"a.ssn-c:focus-visible{outline:2px solid var(--xc);outline-offset:3px}",
"a.ssn-c.ssn-cur{border:2px solid var(--xc);background:color-mix(in srgb,var(--xc) 6%,#fff)}",
".ssn-here{position:absolute;z-index:2;top:12px;right:10px;font:700 8.5px/1 Poppins,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#fff;background:var(--xc);padding:5px 9px;border-radius:20px}",
"a.ssn-c.ssn-home{background:linear-gradient(150deg,#2a1508,#3d1f0a 60%,#4a2c12);border-color:#4a2c12}",
"a.ssn-c.ssn-home::before{background:linear-gradient(90deg,#2E8FD0,#F2A12E,#5FA83F,#EF4923,#A87C4F)}",
"a.ssn-c.ssn-home .ssn-n{color:#fdf6ef}a.ssn-c.ssn-home .ssn-n b{color:#c9a07a}",
"a.ssn-c.ssn-home .ssn-l{background:#fdf6ef;padding:12px;box-sizing:border-box;box-shadow:0 6px 18px rgba(0,0,0,.35)}",
"a.ssn-c.ssn-home .ssn-l img{border-radius:0!important;clip-path:none}a.ssn-c.ssn-home .ssn-go{color:#c9a07a}",
"@media(max-width:700px){section.ssn{padding:40px 0 44px}.ssn-in{padding:0 16px}.ssn-s{font-size:14px;margin-bottom:20px!important}",
".ssn-g{grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}",
"a.ssn-c{padding:18px 6px 14px;gap:9px;border-radius:14px}",
".ssn-l{width:58px;height:58px}a.ssn-c.ssn-home .ssn-l{padding:8px}",
".ssn-n{font-size:11.5px;line-height:1.25}",
".ssn-here{top:7px;right:50%;transform:translateX(50%);font-size:7px;letter-spacing:.08em;padding:3px 6px;white-space:nowrap}",
"a.ssn-c.ssn-cur{padding-top:24px}.ssn-go{display:none}}",
"@media(prefers-reduced-motion:reduce){a.ssn-c,.ssn-l,.ssn-go{transition:none}}",
/* grade antiga dos hubs: logos padronizadas */
".xeixo-card .xe2-logo{overflow:hidden}.xeixo-card .xe2-logo img{clip-path:circle(49% at 50% 50%)}.xeixo-card.home .xe2-logo img{clip-path:none}",
/* hub Ar: caixa de fechamento escura com texto escuro */
".arx section.ax-sec .ax-concl h2{color:#a8e9f5!important}.arx section.ax-sec .ax-concl p{color:rgba(232,247,251,.82)!important}.arx section.ax-sec .ax-concl strong{color:#fff!important}"
].join("\n");
function eixoOf(d){
 var im=d.querySelector('.shd img[src*="/eixos/"]');if(im){var m=im.getAttribute("src").match(/\/eixos\/([a-z0-9-]+)\./);if(m)return m[1]}
 var a=d.querySelector('a[href*="themes="]');if(a){var t=decodeURIComponent(a.getAttribute("href").split("themes=")[1]).split(/[&,]/)[0];var x=BYNAME[norm(t.replace(/-/g," "))];if(x)return x[0];return t}
 return null}
function pageId(){try{var h=(window.top||window).location.pathname;var m=h.match(/([0-9a-f]{8})[0-9a-f]{4}$/i)||h.match(/\/article\/([0-9a-f]{8})-/i);return m?m[1].toLowerCase():null}catch(e){return null}}
function card(x,cur,isHub){
 var lbl=cur?(isHub?"você está aqui":"eixo deste artigo"):"";
 return '<a class="ssn-c'+(cur?" ssn-cur":"")+'" href="'+P+x[3]+'" target="_top" style="--xc:'+x[2]+'" aria-label="Eixo '+x[1]+(cur?" ("+lbl+")":"")+'">'+(cur?'<span class="ssn-here">'+lbl+'</span>':"")+'<span class="ssn-l">'+logo(x)+'</span><span class="ssn-n">'+x[1].replace(/&/g,"&amp;")+'</span><span class="ssn-go" aria-hidden="true">→</span></a>'}
function css(d){if(!d.getElementById("ssnav-css")){var st=d.createElement("style");st.id="ssnav-css";st.textContent=CSS;(d.head||d.body).appendChild(st)}}
function fixOld(d){
 var cs=d.querySelectorAll(".xeixo-card");if(!cs.length)return false;css(d);
 for(var i=0;i<cs.length;i++){var c=cs[i];if(c.classList.contains("home"))continue;
  var href=c.getAttribute("href")||"",m=href.match(/([0-9a-f]{8}-[0-9a-f-]{27})/),x=m&&BYID[m[1]];
  if(!x)x=BYNAME[norm((c.getAttribute("aria-label")||"").replace(/\(.*\)/,""))];
  var L=c.querySelector(".xe2-logo");if(!x||!L)continue;
  if(x[4]){if(!L.querySelector("svg"))L.innerHTML=x[4];continue}
  var im=L.querySelector("img"),want=src(x[0]);
  if(!im){L.innerHTML='<img src="'+want+'" alt="" loading="lazy">'}else if(im.getAttribute("src")!==want){im.src=want}}
 return true}
function build(d){
 if(d.querySelector("section.ssn"))return true;
 if(d.querySelector(".xeixo-card"))return true;
 var f2=d.querySelector("section.f2");if(!f2)return false;
 css(d);
 var cur=eixoOf(d),pid=pageId(),hubX=null;X.forEach(function(x){if(pid&&x[3].slice(0,8)===pid)hubX=x});
 if(hubX)cur=hubX[0];
 var dark=false;try{var c=d.defaultView.getComputedStyle(f2.parentElement).backgroundColor,mm=c.match(/\d+/g);if(mm&&(mm.length<4||+mm[3]>0)){dark=(0.299*mm[0]+0.587*mm[1]+0.114*mm[2])<110}}catch(e){}
 var curX=null;X.forEach(function(x){if(x[0]===cur)curX=x});
 var h='<div class="ssn-in"><p class="ssn-k">Sustentável Show</p><h2 class="ssn-t">Navegue pelos eixos</h2><p class="ssn-s">'+(curX?(hubX?'O eixo '+curX[1]+' é uma das frentes do Sustentável Show. ':'Este artigo faz parte do eixo '+curX[1]+'. '):'')+'Cada eixo reúne o catálogo de conteúdos de uma frente da sustentabilidade prática — explore os demais e o hub geral.</p><div class="ssn-g">';
 X.forEach(function(x){h+=card(x,x[0]===cur,!!hubX)});
 h+='<a class="ssn-c ssn-home" href="'+P+HOME+'" target="_top" style="--xc:#3D1F0A" aria-label="Hub geral sustainable.show"><span class="ssn-l"><img src="https://sustainable.show/logo-sustentavel-show.png" alt="" loading="lazy"></span><span class="ssn-n">sustainable<b>.show</b></span><span class="ssn-go" aria-hidden="true">→</span></a></div></div>';
 var s=d.createElement("section");s.className="ssn"+(dark?" ssn-dark":"");s.setAttribute("aria-label","Navegue pelos eixos do Sustentável Show");s.innerHTML=h;
 f2.parentNode.insertBefore(s,f2);return true}
function docs(){var a=[document];try{var fr=(window.parent&&window.parent!==window)?window.parent.document.querySelectorAll("iframe"):[];for(var i=0;i<fr.length;i++){try{var cd=fr[i].contentDocument;if(cd&&a.indexOf(cd)<0)a.push(cd)}catch(e){}}}catch(e){}return a}
function run(){docs().forEach(function(d){try{fixOld(d);build(d);var ac=d.querySelector(".ax-concl");if(ac)css(d)}catch(e){}})}
[0,800,1800,3500,6000,10000,14000,20000].forEach(function(t){setTimeout(run,t)});
})();
