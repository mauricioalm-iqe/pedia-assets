/* sspatch.js: ajustes leves dos artigos Sustentavel Show (carregado pela branch, para corrigir sem reabrir as paginas). iQe Group / XPlay */
(function(){
var W=["agua","ar","alimento","acessibilidade","cuidado-pet","ecocidade"];
var sel=W.map(function(e){return 'img[src$="/eixos/'+e+'.webp"]'}).join(",");
var CSS=sel+"{clip-path:circle(49% at 50% 50%)!important;-webkit-clip-path:circle(49% at 50% 50%)!important;border-radius:50%!important;background:none!important}";
function put(d){if(!d||!d.head||d.getElementById("sspatch-css"))return;var s=d.createElement("style");s.id="sspatch-css";s.textContent=CSS;d.head.appendChild(s)}
function ok(d){return d&&d.body&&d.body.textContent.length>200}
function run(){var me=document;if(ok(me)){put(me);return}var P;try{P=parent.document}catch(e){return}if(!P||P===me)return;[].forEach.call(P.querySelectorAll("iframe"),function(f){var d;try{d=f.contentDocument}catch(e){return}if(d&&d!==me&&ok(d))put(d)})}
[0,1500,4000,9000].forEach(function(t){setTimeout(run,t)});
})();
