/* coverkit.js — gera a capa padrão (JPG + MP4) no navegador. Requer cover.js.
   CK.make(D, opts) -> {jpg:Blob, mp4:Blob}
   D: {eixo, eixoSlug, local, flags:[url], title, kpis, c:{...}, photo:url, focus, credit} */
(function(){
var W=1600,H=1200,FPS=30,SEC=8;
var SEAL={turismo:'https://cdn.jsdelivr.net/gh/mauricioalm-iqe/pedia-assets@91a84fc/eixos/turismo.svg'};
var TREE='https://ydcuyyjgsuoouznixlpr.supabase.co/storage/v1/object/public/company-logos/temp/1774030674866-etftt4q9g5d.png';
function sealUrl(s){if(!s)return null;if(SEAL[s])return SEAL[s];if(s==='construcao'||s==='saude-bem-estar')return 'https://cdn.jsdelivr.net/gh/mauricioalm-iqe/pedia-assets@b51d5c9/eixos/'+s+'.svg';return 'https://wsrv.nl/?url=sustainable.show/eixos/'+s+'.webp'}
var cache={};
function img(u){if(!u)return Promise.resolve(null);if(cache[u])return cache[u];return cache[u]=new Promise(function(res){var i=new Image();i.crossOrigin='anonymous';i.onload=function(){res(i)};i.onerror=function(){delete cache[u];res(null)};i.src=u})}
var muxP=null;function mux(){return muxP||(muxP=import('https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.3/+esm'))}
var fontsP=null;function fonts(){if(fontsP)return fontsP;
 return fontsP=new Promise(function(res){var l=document.getElementById('ck-font');if(!l){l=document.createElement('link');l.id='ck-font';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700;800&family=Ubuntu:wght@500&display=swap';l.onload=res;l.onerror=res;document.head.appendChild(l)}else res()}).then(async function(){var F=['800 40px Poppins','700 20px Poppins','600 20px Poppins','500 20px Poppins','500 20px Ubuntu'];for(var k=0;k<20;k++){await Promise.all(F.map(function(f){return document.fonts.load(f,'Aá')}));if(F.every(function(f){return document.fonts.check(f,'Aá')}))return;await new Promise(function(r){setTimeout(r,250)})}})}
async function make(D){
 await fonts();
 var A={photo:await img(D.photo),seal:await img(sealUrl(D.eixoSlug)),tree:await img(TREE)};
 A.flags=(await Promise.all((D.flags||[]).map(img))).filter(Boolean);
 if(!A.photo)throw new Error('foto');
 var cv=document.createElement('canvas');cv.width=W;cv.height=H;var x=cv.getContext('2d');
 window.drawCover(x,A,D,0);
 var jpg=await new Promise(function(r){cv.toBlob(r,'image/jpeg',0.9)});
 var M=await mux();var target=new M.ArrayBufferTarget();
 var muxer=new M.Muxer({target:target,video:{codec:'avc',width:W,height:H},fastStart:'in-memory'});
 var enc=new VideoEncoder({output:function(ch,meta){muxer.addVideoChunk(ch,meta)},error:function(e){console.error(e)}});
 enc.configure({codec:'avc1.640028',width:W,height:H,bitrate:2500000,framerate:FPS});
 for(var i=0;i<FPS*SEC;i++){window.drawCover(x,A,D,i/FPS);var vf=new VideoFrame(cv,{timestamp:Math.round(i*1e6/FPS),duration:Math.round(1e6/FPS)});enc.encode(vf,{keyFrame:i%60===0});vf.close();if(i%20===19)await enc.flush()}
 await enc.flush();muxer.finalize();
 var mp4=new Blob([target.buffer],{type:'video/mp4'});
 return {jpg:jpg,mp4:mp4,canvas:cv}}
window.CK={make:make,img:img,sealUrl:sealUrl};
})();
