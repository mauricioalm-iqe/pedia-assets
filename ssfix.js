/* ssfix.js — correções em tempo real dos artigos do Sustentável Show na Pedia
   1. troca logos em endereços que saíram do ar (sustentavel.show, xplay pedia_assets) pelas de sustainable.show
   2. corrige links internos quebrados (rascunhos, IDs errados, marcadores)
   3. carrega o ssloc.js (bandeira do local) quando o artigo pede (data-l) e ainda não tem
   Uso: <script src="https://cdn.jsdelivr.net/gh/mauricioalm-iqe/pedia-assets@main/ssfix.js" data-l="br"></script> */
!function(){"use strict";
var me=document.currentScript,SRC=me&&me.src,LOC=me&&me.getAttribute("data-l");
var SSLOC="https://cdn.jsdelivr.net/gh/mauricioalm-iqe/pedia-assets@dd0b79b/ssloc.js";
var LOGO="https://sustainable.show/logo-sustentavel-show.png";
var EIXO="https://sustainable.show/eixos/";
/* links: alvo quebrado -> [novo alvo | null = tirar o link e manter o texto | "rm" = remover o item da lista] */
var LINKS={
 "6298815a-da69-4adb-b68d-a37adde48c3a":"5218bf6b-17f9-4fb2-bb39-a977f050268c",
 "e712a276-2a02-4ecb-8a04-2e6d93b6b4a6":"e712a276-2c6a-4397-a325-1974890b94b3",
 "05adabd4-c19f-4118-97fb-6d3ed51d9594":"a9bf368c-53e4-4f39-a36c-2129fa57e62e",
 "9988a97a-fe5e-4068-b645-3cf41645d64c":"rm",
 "UUID-DO-MANIFESTO":"ee201112-4da0-4368-b76d-73a0f003f480",
 "UUID-DA-TESE":null
};
function slug(s){return s.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
var EX={"a-gua":"agua","ar":"ar","agua":"agua","alimento":"alimento","energia":"energia","reciclagem":"reciclagem","lar-horta":"lar-horta","mobilidade":"mobilidade","ecocidade":"ecocidade","turismo":"turismo","esporte":"esporte","acessibilidade":"acessibilidade","cuidadopet":"cuidadopet","construcao":"construcao","estilo-beleza":"estilo-beleza","moda-beleza":"estilo-beleza","saude-bem-estar":"saude-bem-estar"};
function fixUrl(u){
 if(!u)return null;
 if(/sustentavel\.show\/img\/favicon/i.test(u)||/pedia_assets\/sustentavel-show\/simbolo/i.test(u))return LOGO;
 var m=u.match(/sustentavel\.show\/fotos\/tema-([^-.\/]+(?:-[^-.\/]+)?)-[0-9a-f]{20,}/i)||u.match(/pedia_assets\/sustentavel-show\/eixos\/([a-z0-9-]+)\.png/i);
 if(m){var k=slug(m[1]);return EIXO+(EX[k]||k)+".webp"}
 return null}
function fixImgs(root){
 var im=root.querySelectorAll('img[src*="sustentavel.show/"],img[src*="pedia_assets/sustentavel-show"],img[data-alt*="pedia_assets"]');
 for(var i=0;i<im.length;i++){var n=fixUrl(im[i].getAttribute("src"));if(n&&im[i].getAttribute("src")!==n){im[i].removeAttribute("data-alt");im[i].src=n}}
 var ic=root.querySelectorAll('link[rel~="icon"][href*="sustentavel.show/"]');for(i=0;i<ic.length;i++)ic[i].href=LOGO}
function fixLinks(root){
 var a=root.querySelectorAll("a[href*='/article/']");
 for(var i=0;i<a.length;i++){var h=a[i].getAttribute("href"),m=h.match(/\/article\/([A-Za-z0-9-]+)/);if(!m||!(m[1] in LINKS))continue;
  var t=LINKS[m[1]];
  if(t==="rm"){var li=a[i].closest("li");(li||a[i]).remove();continue}
  if(t===null){var s=document.createElement("span");s.innerHTML=a[i].innerHTML;a[i].replaceWith(s);continue}
  a[i].setAttribute("href",h.replace(m[1],t));if(a[i].hasAttribute("data-article-id"))a[i].setAttribute("data-article-id",t)}}
function onErr(e){var t=e.target;if(t&&t.tagName==="IMG"){var n=fixUrl(t.getAttribute("src"));if(n&&t.src!==n)t.src=n}}
function run(){if(!document.body)return;fixImgs(document);fixLinks(document);
 if(LOC&&!document.querySelector("[data-ssloc]")&&!document.querySelector('script[src*="ssloc.js"]')){var s=document.createElement("script");s.src=SSLOC;s.setAttribute("data-l",LOC);document.body.appendChild(s)}}
/* bloco separado (iframe pequeno, sem o artigo): repassa o script para o iframe do artigo */
var txt=document.body?document.body.textContent.replace(/\s+/g,""):"";
if(window.parent!==window&&SRC&&txt.length<40&&!document.querySelector("img")){
 try{window.frameElement&&window.frameElement.style.setProperty("display","none","important")}catch(e){}
 var n=0,iv=setInterval(function(){n++;try{var fr=window.parent.document.querySelectorAll("iframe");for(var i=0;i<fr.length;i++){var f=fr[i];if(f===window.frameElement)continue;var d=f.contentDocument;if(d&&d.body&&d.body.textContent.length>200&&!d.documentElement.hasAttribute("data-ssfix")){d.documentElement.setAttribute("data-ssfix","1");var s=d.createElement("script");s.src=SRC;if(LOC)s.setAttribute("data-l",LOC);d.body.appendChild(s)}}}catch(e){}if(n>60)clearInterval(iv)},500);
 return}
document.documentElement.setAttribute("data-ssfix","1");
document.addEventListener("error",onErr,true);
run();if(document.readyState!=="complete")window.addEventListener("load",run);
var k=0,iv2=setInterval(function(){run();if(++k>10)clearInterval(iv2)},500);
}();
