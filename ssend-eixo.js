/* ssend-eixo.js: completa o fechamento (selo e nome do eixo) e o selo do hero quando o cabecalho do eixo aparece depois do fechamento. iQe Group / XPlay */
(function(){
var EIXO="https://sustainable.show/eixos/";
var EIMG={"turismo":"https://cdn.jsdelivr.net/gh/mauricioalm-iqe/pedia-assets@91a84fc/eixos/turismo.svg"};
var NOIMG={"saude-bem-estar":1,"construcao":1};
var NOME={"agua":"Água","ar":"Ar","alimento":"Alimento","energia":"Energia","reciclagem":"Reciclagem","lar-horta":"Lar & Horta","mobilidade":"Mobilidade","ecocidade":"Ecocidade","turismo":"Turismo","esporte":"Esporte","acessibilidade":"Acessibilidade","cuidado-pet":"CuidadoPET","construcao":"Construção","estilo-beleza":"Estilo & Beleza","saude-bem-estar":"Saúde & Bem-estar"};
var EX={"a-gua":"agua","lar-e-horta":"lar-horta","larhorta":"lar-horta","cuidadopet":"cuidado-pet","moda-beleza":"estilo-beleza","estilo-e-beleza":"estilo-beleza","construcao-civil":"construcao","saude-e-bem-estar":"saude-bem-estar","eixo-acessibilidade":"acessibilidade"};
function slug(s){return(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/&/g," ").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
function eslug(s){var k=slug(String(s).replace(/^\s*eixo\s+/i,""));return EX[k]||k}
function eimg(s){return EIMG[s]||EIXO+s+".webp"}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function eixoOf(d){
 var im=d.querySelector('.shd img[src*="/eixos/"]');if(im){var m=im.getAttribute("src").match(/\/eixos\/([a-z0-9-]+)\.(webp|svg|png)/);if(m)return m[1]}
 var cap=d.querySelector(".hero-logo-caption");if(cap&&/eixo/i.test(cap.textContent))return eslug(cap.textContent);
 var a=d.querySelector('a[href*="themes="]');if(a){try{return eslug(decodeURIComponent(a.getAttribute("href").split("themes=")[1].split(/[&,]/)[0]))}catch(e){}}
 var ax=d.querySelector(".ssb-ax");if(ax)return eslug(ax.textContent);
 return null}
function fix(d){
 var s=eixoOf(d),n=s&&NOME[s];if(!n)return;
 var c=d.querySelector(".hero-logo-circle");if(c&&!c.classList.contains("f2h")&&!NOIMG[s]){c.classList.add("f2h");c.innerHTML='<img src="'+eimg(s)+'" alt="Eixo '+esc(n)+'">'}
 var sec=d.querySelector("section.f2");if(!sec||sec.querySelector(".f2b-eixo"))return;
 var br=sec.querySelector(".f2b-br");if(!br)return;
 if(!NOIMG[s]){br.insertAdjacentHTML("afterbegin",'<img class="f2b-seal" src="'+eimg(s)+'" alt="Eixo '+esc(n)+'"><span class="f2b-dv" aria-hidden="true"></span>')}
 var inner=br.querySelector(":scope>div");if(inner)inner.insertAdjacentHTML("afterbegin",'<span class="f2b-eixo">Eixo '+esc(n)+' do</span>');
 sec.setAttribute("aria-label","Eixo "+n+" · "+sec.getAttribute("aria-label"));
}
function ok(d){return d&&d.body&&d.body.textContent.length>200}
function run(){var me=document;if(ok(me)){fix(me);return}var P;try{P=parent.document}catch(e){return}if(!P||P===me)return;[].forEach.call(P.querySelectorAll("iframe"),function(f){var d;try{d=f.contentDocument}catch(e){return}if(d&&d!==me&&ok(d))fix(d)})}
[0,1500,4000,9000,12000,16000,22000].forEach(function(t){setTimeout(run,t)});
})();
