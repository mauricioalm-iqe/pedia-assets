/* cover.js — capa padrão Sustentável Show (canvas 1600×1200, loop de 8 s).
   drawCover(ctx, A, D, t)
   A = {photo:Image, seal:Image, tree:Image, flag:Image}
   D = {eixo:'Ar', local:'Brasil', title:'...', kpis:[[val,label],...], c:{dark,mid,accent,bar:[...]}, focus:{x,y} (0-1 foco da foto)} */
(function(){
var W=1600,H=1200,TAU=Math.PI*2,LOOP=8;
var SX=262,SY=372,SW=1076,SH=456;
function rr(x,X,y,w,h,r){x.beginPath();x.roundRect(X,y,w,h,r)}
function wrap(x,txt,maxW){var ws=txt.split(/\s+/),ls=[],cur='';ws.forEach(function(w){var t=cur?cur+' '+w:w;if(x.measureText(t).width>maxW&&cur){ls.push(cur);cur=w}else cur=t});if(cur)ls.push(cur);return ls}
var flagCvs=[];
function drawFlag(x,img,X,Y,FW,FH,t,idx){
 idx=idx||0;var k=4,flagCv=flagCvs[idx];if(!flagCv||flagCv._src!==img){flagCv=flagCvs[idx]=document.createElement('canvas');flagCv._src=img;flagCv.width=FW*k;flagCv.height=FH*k;var fc=flagCv.getContext('2d'),r=Math.max(FW*k/img.width,FH*k/img.height);fc.drawImage(img,(FW*k-img.width*r)/2,(FH*k-img.height*r)/2,img.width*r,img.height*r)}
 var w=TAU*4/LOOP;
 x.save();
 for(var i=0;i<FW;i++){var q=i/FW,ph=q*TAU*1.1-w*t,amp=(0.6+3.4*q)*FH/40;
  var dy=amp*Math.sin(ph),sh=Math.cos(ph)*(0.3+0.7*q);
  x.globalAlpha=1;x.drawImage(flagCv,i*k,0,k,FH*k,X+i,Y+dy,1.6,FH);
  x.fillStyle=sh>0?'rgba(255,255,255,'+(sh*.16)+')':'rgba(0,0,0,'+(-sh*.28)+')';x.fillRect(X+i,Y+dy,1.05,FH)}
 x.restore()}
window.drawCover=function(x,A,D,t){
 var c=D.c,ph=t/LOOP*TAU;
 x.save();x.clearRect(0,0,W,H);x.fillStyle=c.dark;x.fillRect(0,0,W,H);
 /* foto com Ken Burns em ciclo fechado */
 var p=A.photo,s=Math.max(W/p.width,H/p.height)*(1.04+0.03*Math.sin(ph)),pw=p.width*s,phh=p.height*s;
 var fx=(D.focus&&D.focus.x!=null)?D.focus.x:0.5,fy=(D.focus&&D.focus.y!=null)?D.focus.y:0.5;
 var ox=(W-pw)*fx+18*Math.sin(ph+1),oy=(H-phh)*fy+10*Math.cos(ph);
 x.drawImage(p,ox,oy,pw,phh);
 /* tingimento na cor do eixo + legibilidade à esquerda */
 x.globalCompositeOperation='multiply';x.fillStyle=c.tint||c.mid;x.globalAlpha=.35;x.fillRect(0,0,W,H);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 var g=x.createLinearGradient(0,0,W,0);g.addColorStop(0,c.dark);g.addColorStop(.16,hexA(c.dark,.97));g.addColorStop(.46,hexA(c.dark,.86));g.addColorStop(.66,hexA(c.dark,.35));g.addColorStop(.86,hexA(c.dark,.05));g.addColorStop(1,hexA(c.dark,0));x.fillStyle=g;x.fillRect(0,0,W,H);
 var gv=x.createLinearGradient(0,0,0,H);gv.addColorStop(0,hexA(c.dark,.75));gv.addColorStop(.28,hexA(c.dark,0));gv.addColorStop(.72,hexA(c.dark,0));gv.addColorStop(1,hexA(c.dark,.8));x.fillStyle=gv;x.fillRect(0,0,W,H);
 /* brilho do eixo atrás do texto */
 var rg=x.createRadialGradient(420,560,0,420,560,520);rg.addColorStop(0,hexA(c.accent,.16));rg.addColorStop(1,hexA(c.accent,0));x.fillStyle=rg;x.fillRect(0,0,W,H);
 /* partículas leves em loop */
 for(var i=0;i<26;i++){var a=(i*137.5)%360,bx=(i*263)%W,by=(i*419)%H,r=1.2+(i%4)*.7;var px=(bx+Math.cos(ph+i)*30+W*((t/LOOP+i/26)%1))%W,py=by+Math.sin(ph*1+i)*24;x.fillStyle='rgba(255,255,255,'+(.10+.10*Math.sin(ph+i))+')';x.beginPath();x.arc(px,py,r,0,TAU);x.fill()}
 /* ===== bloco de texto (zona segura) ===== */
 var LW=640,y;
 /* medidas */
 x.font='800 60px Poppins';var ts=64,tl;
 for(;;){x.font='800 '+ts+'px Poppins';tl=[];var parts=D.title.split(/:\s*/);
  if(parts.length>1&&parts[0].length<26){tl=[parts[0]+':'].concat(wrap(x,parts.slice(1).join(': '),LW))}else tl=wrap(x,D.title,LW);
  if(tl.length<=3||ts<=38)break;ts-=2}
 var hBadge=64,hLoc=30,hTitle=tl.length*ts*1.06,hK=D.kpis.length?118:0;
 var total=hBadge+20+hLoc+16+hTitle+(hK?26+hK:0);
 y=SY+(SH-total)/2;
 /* badge: selo do eixo + nome | árvore + sustainable.show */
 var hasE=!!D.eixo;x.font='700 22px Poppins';var nm=D.eixo||'',nmw=hasE?x.measureText(nm).width:0;
 x.font='500 25px Ubuntu';var wm1=x.measureText('sustainable').width,wm2;x.font='500 17px Ubuntu';wm2=x.measureText('.show').width;
 var bw=(hasE?12+48+12+Math.max(nmw,36)+18+1+18:16)+44+10+wm1+wm2+20;
 rr(x,SX,y,bw,hBadge,20);x.fillStyle='rgba(255,255,255,.10)';x.fill();x.lineWidth=1.2;
 var bg=x.createLinearGradient(SX,y,SX+bw,y);bg.addColorStop(0,'rgba(255,255,255,.08)');bg.addColorStop((Math.sin(ph)*.5+.5)*.8+.1,'rgba(246,215,154,.55)');bg.addColorStop(1,'rgba(255,255,255,.08)');x.strokeStyle=bg;x.stroke();
 var cx=SX+12+24,cy=y+hBadge/2,tx=SX+16;
 if(hasE){
 x.save();x.beginPath();x.arc(cx,cy,24,0,TAU);x.closePath();x.fillStyle='#fff';x.fill();x.clip();if(A.seal)x.drawImage(A.seal,cx-24.5,cy-24.5,49,49);x.restore();
 x.beginPath();x.arc(cx,cy,25.5,0,TAU);x.strokeStyle=hexA(c.accent,.85);x.lineWidth=2;x.stroke();
 tx=SX+12+48+12;x.fillStyle='rgba(246,215,154,.8)';x.font='600 10px Poppins';x.textBaseline='alphabetic';x.fillText('EIXO',tx,cy-6);
 x.fillStyle='#fff';x.font='700 21px Poppins';x.fillText(nm,tx,cy+17);
 tx+=Math.max(nmw,36)+18;x.fillStyle='rgba(255,255,255,.28)';x.fillRect(tx,cy-18,1,36);tx+=18;}
 var th=46,tw=A.tree.width*th/A.tree.height;x.drawImage(A.tree,tx,cy-th/2,tw,th);tx+=tw+10;
 x.fillStyle='#fff';x.font='500 25px Ubuntu';x.fillText('sustainable',tx,cy+9);x.fillStyle='#f6d79a';x.font='500 17px Ubuntu';x.fillText('.show',tx+wm1,cy+9);
 y+=hBadge+20;
 /* local: bandeira ondulando + nome */
 var fl=A.flags||(A.flag?[A.flag]:[]),fxp=SX+2;
 fl.slice(0,3).forEach(function(f,i){drawFlag(x,f,fxp,y+2,40,28,t+i*.7,i);fxp+=50});
 x.fillStyle='rgba(255,255,255,.92)';x.font='600 19px Poppins';x.fillText(D.local,fxp+4,y+22);
 x.fillStyle=hexA(c.accent,.9);x.font='600 12px Poppins';
 y+=hLoc+16;
 /* título */
 x.fillStyle='#fff';x.font='800 '+ts+'px Poppins';x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=18;
 tl.forEach(function(l,i){y+=ts*.96;if(i===0&&D.title.indexOf(':')>0&&l.slice(-1)===':'){x.fillStyle=c.accent}else x.fillStyle='#fff';x.fillText(l,SX-2,y);y+=ts*.10});
 x.shadowBlur=0;
 /* linha de destaque animada */
 y+=16;var lw2=120+40*Math.sin(ph);var lg=x.createLinearGradient(SX,0,SX+lw2,0);lg.addColorStop(0,c.accent);lg.addColorStop(1,hexA(c.accent,0));x.fillStyle=lg;x.fillRect(SX,y,lw2,4);
 /* KPIs */
 if(hK){y+=22;var n=D.kpis.length,gap=12,kw=(LW+60-gap*(n-1))/n,kx=SX;
  D.kpis.forEach(function(k,i){rr(x,kx,y,kw,hK,14);x.fillStyle='rgba(255,255,255,.08)';x.fill();x.strokeStyle='rgba(255,255,255,.16)';x.lineWidth=1;x.stroke();
   x.fillStyle=c.accent;x.fillRect(kx,y+14,3,hK-28);
   var vs=34;x.font='800 '+vs+'px Poppins';while(x.measureText(k[0]).width>kw-30&&vs>18){vs--;x.font='800 '+vs+'px Poppins'}
   x.fillStyle='#fff';x.fillText(k[0],kx+18,y+16+vs*.9);
   x.font='500 13px Poppins';x.fillStyle='rgba(255,255,255,.72)';var ll=wrap(x,k[1],kw-30);if(ll.length>3){ll=ll.slice(0,3);ll[2]=ll[2].replace(/\s*\S*$/,'')+'…'}
   ll.forEach(function(l,j){x.fillText(l,kx+18,y+16+vs+18+j*16)});kx+=kw+gap})}
 /* crédito da foto */
 if(D.credit){x.font='500 12px Poppins';x.textAlign='right';x.fillStyle='rgba(255,255,255,.62)';x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=6;x.fillText(D.credit,1336,842);x.shadowBlur=0;x.textAlign='left'}
 /* faixa de rodapé */
 var hb=x.createLinearGradient(0,0,W,0);c.bar.forEach(function(cc,i){hb.addColorStop(i/(c.bar.length-1),cc)});x.fillStyle=hb;x.fillRect(0,H-10,W,10);
 x.restore()};
function hexA(h,a){h=h.replace('#','');if(h.length===3)h=h.split('').map(function(c){return c+c}).join('');var n=parseInt(h,16);return 'rgba('+(n>>16&255)+','+(n>>8&255)+','+(n&255)+','+a+')'}
window.hexA=hexA;
})();
