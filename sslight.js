/* sslight.js — cabeçalho .shd em fundo claro (hubs com hero branco).
   Parâmetros opcionais na URL do script: ?amb=Urbano,Residencial&pub=Cidadão,Gestor público
   Substituem os grupos Ambiente / Público. Também esconde a faixa duplicada "sustainable.show · Eixo X" do hero. */
(function(){
var me=document.currentScript,src=me&&me.src||"",Q={};
try{var u=new URL(src);u.searchParams.forEach(function(v,k){Q[k]=v})}catch(e){}
var ICON={urbano:"🏙️",residencial:"🏡",rural:"🌾",industrial:"🏭",comercial:"🏢",publico:"🏛️",escolar:"🎓",hospitalar:"🏥",empresarial:"💼",cidadao:"👤","gestor-publico":"🏛️",empreendedor:"💼",empresario:"💼",tecnico:"🔧",pesquisador:"🔬",consumidor:"🛒",familia:"👪",estudante:"🎓",educador:"🧑‍🏫","profissional-de-saude":"🩺",sindico:"🏢"};
function slug(t){return String(t).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var CSS=[
".shd-host.shd-light{background:#fff!important;padding-bottom:0!important}",
".shd.shd-light::before{background:radial-gradient(40% 90% at 12% 50%,rgba(25,195,230,.09),transparent 70%)!important}",
".shd.shd-inhero{margin:0 0 26px!important}",
".shd-light a:focus-visible,.shd-light .shd-hx:focus-visible{outline-color:#b98535!important}",
".shd-light .shd-dk{background:#fff!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;box-shadow:0 14px 34px -16px rgba(16,58,78,.28),0 2px 6px rgba(16,58,78,.07),inset 0 0 0 1px rgba(16,58,78,.07)!important}",
".shd-light .shd-dk::after{background:conic-gradient(from var(--shA),rgba(185,133,53,.10) 0deg,rgba(185,133,53,.65) 40deg,rgba(185,133,53,.10) 90deg,rgba(185,133,53,.10) 360deg)!important}",
".shd-light .shd-bd::after{background:#fff!important}",
".shd-light .shd-bd{box-shadow:0 6px 14px -5px rgba(238,163,48,.45)!important}",
".shd-light .shd-tr{filter:drop-shadow(0 3px 6px rgba(16,58,78,.18))!important}",
".shd-light .shd-wm{color:#16323d!important}",
".shd-light .shd-wm span{background-image:linear-gradient(90deg,#a8742c,#d39a3f,#a8742c)!important}",
".shd-light .shd-sp{background:linear-gradient(transparent,rgba(16,58,78,.2),transparent)!important}",
".shd-light .shd-ex small{color:#a8742c!important}",
".shd-light .shd-ex b{color:#16323d!important}",
".shd-light .shd-tg{background:#f2f7f9!important;box-shadow:inset 0 0 0 1px rgba(16,58,78,.07)!important}",
".shd-light .shd-tg em{color:#a8742c!important}",
".shd-light .shd-tg a{color:#24414d!important;background:transparent}",
".shd-light .shd-tg a:hover{background:#fff!important;color:#0f2a34!important;box-shadow:0 4px 12px -5px rgba(16,58,78,.3),inset 0 0 0 1px rgba(16,58,78,.08)!important}",
".shd-light img.ssloc-flg{box-shadow:0 0 0 1px rgba(16,58,78,.15),0 1px 3px rgba(16,58,78,.2)!important}",
"@media(max-width:760px){",
".shd-light .shd-tg a{background:#fff!important;box-shadow:inset 0 0 0 1px rgba(16,58,78,.08)!important}",
".shd-light .shd-hx{background:#f2f7f9!important;box-shadow:inset 0 0 0 1px rgba(16,58,78,.08)!important}",
".shd-light .shd-hx .hxl{color:#a8742c!important}.shd-light .shd-hx .hxl i{color:rgba(168,116,44,.45)!important}",
".shd-light .shd-hx .hxi b{background:#fff!important;box-shadow:inset 0 0 0 1px rgba(16,58,78,.08)}",
".shd-light .shd-hx svg{color:#a8742c!important}}",
".sslight-dup{display:none!important}"
].join("\n");
function group(lbl,list){
 var h='<em>'+lbl+'</em>';
 list.forEach(function(t){t=t.trim();if(!t)return;var ic=ICON[slug(t)]||"•";
  h+='<a href="https://sustainable.show/search?q='+encodeURIComponent(t)+'" target="_blank" rel="noopener"><span class="shd-ic" aria-hidden="true">'+ic+'</span>'+esc(t)+'</a>'});
 var g=document.createElement("div");g.className="shd-tg";g.setAttribute("role","group");g.setAttribute("aria-label",lbl);g.innerHTML=h;return g}
function apply(d){
 var host=d.querySelector(".shd-host");if(!host)return false;if(host.getAttribute("data-sslight-done"))return true;
 if(!d.getElementById("sslight-css")){var st=d.createElement("style");st.id="sslight-css";st.textContent=CSS;d.head.appendChild(st)}
 host.classList.add("shd-light");
 var nav=host.querySelector("nav.shd-au");
 if(nav&&!nav.getAttribute("data-sslight")){
  ["amb","pub"].forEach(function(k){if(!Q[k])return;var lbl=k==="amb"?"Ambiente":"Público";
   var old=nav.querySelector('.shd-tg[aria-label="'+lbl+'"]'),g=group(lbl,Q[k].split(","));
   if(old)old.replaceWith(g);else{var ap=nav.querySelector(".shd-ap");if(ap)nav.insertBefore(g,ap);else nav.appendChild(g)}});
  if(Q.amb||Q.pub){var hxi=host.querySelector(".shd-hx .hxi");if(hxi){var ics=[].slice.call(nav.querySelectorAll('.shd-tg:not([data-ssloc]) .shd-ic')).slice(0,3).map(function(s){return "<b>"+s.textContent+"</b>"}).join("");var fl=hxi.querySelector("b img");hxi.innerHTML=(fl?"<b>"+fl.outerHTML+"</b>":"")+ics}}
  nav.setAttribute("data-sslight","1")}
 /* faixa duplicada do hero: logo do eixo + "sustainable.show · Eixo X" */
 var dups=d.querySelectorAll(".ax-logo-wrap,.hero-logo-wrap,.hx-logo-wrap");
 var shd=host.querySelector(".shd");if(shd)shd.classList.add("shd-light");
 for(var i=0;i<dups.length;i++){if(!/sustainable/i.test(dups[i].textContent))continue;dups[i].classList.add("sslight-dup");
  /* o cabeçalho entra no lugar da faixa duplicada, sobre o fundo do próprio hero */
  if(shd&&!shd.classList.contains("shd-inhero")){shd.classList.add("shd-inhero");dups[i].parentNode.insertBefore(shd,dups[i]);host.style.setProperty("display","none","important")}}
 if(d.querySelector(".shd.shd-inhero")||!dups.length)host.setAttribute("data-sslight-done","1");
 return true}
function run(){var docs=[document];try{var fr=(window.parent&&window.parent!==window)?window.parent.document.querySelectorAll("iframe"):[];for(var i=0;i<fr.length;i++){try{if(fr[i].contentDocument&&docs.indexOf(fr[i].contentDocument)<0)docs.push(fr[i].contentDocument)}catch(e){}}}catch(e){}
 docs.forEach(function(d){try{apply(d)}catch(e){}})}
[0,600,1500,3000,5000,9000,14000].forEach(function(t){setTimeout(run,t)});
})();
