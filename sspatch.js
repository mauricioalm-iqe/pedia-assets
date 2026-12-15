/* sspatch.js: ajustes leves dos artigos Sustentavel Show. iQe Group / XPlay */
(function(){
var ID="sspatch-css-2";
var W=["agua","ar","alimento","acessibilidade","cuidado-pet","ecocidade"];
var sel=W.map(function(e){return 'img[src$="/eixos/'+e+'.webp"]'}).join(",");
var CSS=sel+"{clip-path:circle(49% at 50% 50%)!important;-webkit-clip-path:circle(49% at 50% 50%)!important;border-radius:50%!important;background:none!important}"
+"section.f2{opacity:1!important;transform:none!important;visibility:visible!important;display:block!important}"
+"@media(max-width:760px){.f2 .ssf-lk{gap:10px!important;max-width:100%}.f2 .ssf-wm{font-size:clamp(17px,6.4vw,30px)!important}.f2 .ssf-tr{width:clamp(48px,16vw,70px)!important;height:clamp(48px,16vw,70px)!important}.f2 .bc-in{padding-left:14px!important;padding-right:14px!important}.f2b-ft{font-size:10.5px!important}}";
function put(d){if(!d||!d.head||d.getElementById(ID))return;var s=d.createElement("style");s.id=ID;s.textContent=CSS;d.head.appendChild(s)}
function ok(d){return d&&d.body&&d.body.textContent.length>200}
function run(){var me=document;if(ok(me)){put(me);return}var P;try{P=parent.document}catch(e){return}if(!P||P===me)return;[].forEach.call(P.querySelectorAll("iframe"),function(f){var d;try{d=f.contentDocument}catch(e){return}if(d&&d!==me&&ok(d))put(d)})}
[0,1500,4000,9000].forEach(function(t){setTimeout(run,t)});
})();
