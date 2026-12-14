// Hand-drawn vector parts. Cache the painted layers, not the animation frames.
(function(root){
'use strict';
const cache=new Map(), paths=new Map(), {sin,cos,PI}=Math;
const ink='#16182e', light='#fffbe0', cream='#ffdf89', bronze='#713929', white='#ffffff', sides=[-1,1];
// enamel, rim, shadow, hair highlight, hair midtone, hair shadow
const dyes=[
 ['#13caca','#95fff4','#103561','#ffffff','#d4f0ff','#6083b3'],
 ['#ff4333','#ffb339','#750f37','#ff9562','#d82b38','#540f32'],
 ['#9450fa','#f5aaff','#301056','#d5baff','#8248cd','#241743'],
 ['#efa031','#ffef9a','#512839','#ffe07b','#c77321','#4a2130'],
 ['#19c579','#b5ffd6','#075051','#a0ffdc','#159783','#10344c']
];
const teams=[['#00daff','#b1ffff','#225abf','#082654'],['#ff383e','#ffdab3','#b51045','#510e31']];
let c;
function at(x,y,a=0,s=1,h=s){c.save();c.translate(x,y);if(a)c.rotate(a);if(s!==1||h!==1)c.scale(s,h)}
function end(){c.restore()}
function layer(key,x,y,w,h,fn){
 let el=cache.get(key);
 if(!el){
  if(typeof document==='undefined')return fn();
  el=document.createElement('canvas');let r=w>94?2:3;el.width=w*r;el.height=h*r;
  let prev=c;c=el.getContext('2d');c.scale(r,r);c.translate(-x,-y);c.lineJoin=c.lineCap='round';
  try{fn()}finally{c=prev}cache.set(key,el);
 }
 c.drawImage(el,x,y,w,h);
}
function paint(p,f,b,w){if(f){c.fillStyle=f;c.fill(p)}if(b){c.lineWidth=w;c.strokeStyle=b;c.stroke(p)}}
function P(d,f,b,w=1){let p=paths.get(d);if(!p){p=new Path2D(d);paths.set(d,p)}paint(p,f,b,w)}
function L(d,b,w=1){P(d,null,b,w)}
function E(x,y,r,h,f,b,w=1){let p=new Path2D();p.ellipse(x,y,r,h,0,0,PI*2);paint(p,f,b,w)}
function grad(g,a){a.forEach((v,i)=>g.addColorStop(i/(a.length-1),v));return g}
function G(y,z,...a){return grad(c.createLinearGradient(0,y,0,z),a)}
function gold(y,z){return G(y,z,light,'#ffcf57','#a75116','#ffdf75')}
function halo(x,y,r,col,alpha=.6){at(x,y);c.globalAlpha*=alpha;E(0,0,r,r,grad(c.createRadialGradient(0,0,0,0,0,r),[col,col+'68',col+'00']));end()}
function star(x,y,r,col=white){at(x,y,0,r);P('M0 -1Q.05 -.1 .74 0Q.05 .1 0 1Q-.05 .1 -.74 0Q-.05 -.1 0 -1',col);end()}
function jewel(x,y,w,h,t){
 at(x,y,0,w,h);P('M0 -1L1 0 0 1 -1 0Z',G(-1,1,t[1],t[0],t[2]),light,.09);
 P('M0 -.94L-.88 0 -.22 -.19Z M-.22 -.19L0 .9 .25 .02Z','#ffffffb0');P('M0 -.95L.93 0 .25 .02Z','#36187660');end();
}
function bloom(x,y,r){at(x,y,0,r);for(let k=0;k<5;k++){c.rotate(1.257);P('M0 0Q-.65 -.48 0 -1.1Q.7 -.6 0 0',G(-1,0,white,'#ff95a8'),'#923253',.05)}E(0,0,.33,.33,cream,bronze,.08);end()}
function hair(i){let d=dyes[i];return G(-16,14,d[3],d[4],d[5])}
function locks(i){
 let [a,b,d,h,m,l]=dyes[i],f=G(-8,43,h,m,l,m);
 if(i===1){
 P('M0 0C-7 -17 -25 -10 -24 4S-16 18 -28 28Q-22 28 -18 24Q-20 30 -25 33C-2 31 -15 4 -4 7Z',f,ink,1.5);
 P('M-4 -1Q-21 -16 -22 8Q-17 -6 -4 -1M-19 6Q-9 25 -21 29Q-13 23 -19 6',h);
 }else{
 P('M-2 -8Q-13 -8 -16 13T-29 32Q-22 34 -19 31L-23 39Q-6 37 -2 26L11 36Q19 27 12 8Z',f,ink,1.4);
 P('M-8 1Q-12 30 -25 31L-18 27L-19 32Q-12 28 -8 1M-5 8Q-8 31 -17 36Q-6 32 -5 8',h);
 if(i===4){bloom(-17,24,4);bloom(-21,29,2.5)}
 }
}
function head(i,T,blink){
 let [a,b,d,h,m,l]=dyes[i],f=hair(i),g=gold(-19,8);
 if(i===3){
 P('M-19 11Q-25 -17 -2 -19Q21 -20 18 11L5 18Z',G(-19,13,cream,a,d,ink),ink,2);
 P('M-14 -4L4 1 17 -5 16 11 5 18 -12 12Z',G(-3,16,ink,'#453652',ink),bronze,2);
 for(let s of sides){at(4,0,0,s*(s<0?1:.8),1);
 P('M0 -7L10 -10Q22 -11 25 -24Q26 -7 15 -3L20 11 12 14 13 6 0 0Z',g,ink,1.5);
 P('M1 0L14 -5 12 0 3 3Z',a);L('M3 1L11 -2',light,1.7);
 P('M1 7L13 2 10 8 6 8 5 14 1 16Z',gold(3,14),bronze);L('M9 -8Q21 -9 24 -19',light);end()}
 P('M-3 -11L3 -19 10 -11 4 7Z',g,bronze);jewel(3,-10,4,7,T);return;
 }
 if(i===0){E(-6,-15,7,7,f,ink,1.2);P('M-16 -23L-9 -17 -6 -25 -2 -17 3 -22 1 -12 -13 -12Z',g,bronze);jewel(-6,-17,3,4,T)}
 E(-1,-1,17.8,16.7,f,ink,1.7);
 P('M-10 5Q-20 -2 -16 6Q-14 10 -10 10L-5 13Q10 20 15 8L15 -6 -9 -10Z',G(-4,15,'#c57462','#ffdab0','#ffefd4','#ffbc93'),'#642f3a',1.1);
 for(let s of sides){at(4+s*6,5,0,s*(s<0?1:.84),i===0?.78:1);
 E(2,4,2.6,1,'#ff777477');if(blink)L('M-3 1Q1 2 4 0',ink,1.3);else{
 E(0,0,3.15,3.85,white);E(-s*.5,0,2.65,3.7,G(-3,4,ink,d,a,b),ink,.7);
 E(-s*.45,-.4,1.28,2.35,ink);E(-s*1.36,-1.52,1.06,1,white);E(.9,1.62,.55,.54,white);
 P('M-3.4 -.6Q-1 -3 3 -.9L5.4 -4.6 3 -3.6Q-2 -5 -3.4 -.6',ink,ink,.52);
 }L(i<2?'M-3 -4L2 -6':'M-3 -5Q0 -6 2 -5','#77394d',.8);end()}
 L(i?'M3 11Q4.6 12 6 10.8':'M3 11L6 10.8','#9b4850',.82);
 P('M-13 14Q-23 1 -15 -11Q-4 -24 11 -14Q20 -10 17 5Q11 -1 9 -7Q8 -2 3 1L4 -4Q1 0 -6 2L-6 -1Q-12 7 -8 17Q-13 14 -13 7Z',f,l,1.1);
 P('M-14 -6Q-9 -17 4 -14Q-7 -13 -11 -6L-11 -9ZM-6 0Q1 -4 2 -10Q2 -4 -6 0M8 -12L14 -8 12 -8 14 -5Z',h);
 if(i===1){P('M-8 -2Q-23 -5 -24 -21L-16 -14 -17 -23Q-8 -15 -8 -2',g,bronze);L('M-21 -16L-9 -5',a,2)}
 if(i===2){P('M-7 -19C-27 -22 -26 4 -9 0Q-22 -6 -7 -19',g,bronze);star(-10,-11,5,light);L('M-12 -6Q3 -11 17 -5',cream);jewel(6,-7,2.7,4,[a,b,d])}
 if(i===4){P('M-13 3Q-21 -8 -25 -7L-17 1Q-11 7 -13 3M-10 -6Q-21 -9 -18 -20Q-9 -17 -10 -6',G(-18,3,'#d6ff66',a,l),d);bloom(-10,-9,6);bloom(-16,-4,4);bloom(12,-12,3)}
 if(i)L('M-13 -4L-13 9',cream);jewel(-13,i?8:-3,2.3,3.6,T);
}
function suit(i,T){
 let [a,b,d]=dyes[i],g=gold(-33,-9),f=G(-27,-6,i?b:white,i?a:'#ddfbff',d);
 P('M-10 -35L11 -34 9 -21 17 -9 6 -6 1 -11 -7 -4 -18 -7 -9 -21Z',f,ink,1.5);
 for(let s of sides){at(0,0,0,s,1);
 P('M7 -33Q15 -36 19 -20L15 -15 9 -19 6 -27 -3 -20Z',i===3?g:f,ink);
 P('M5 -19L14 -9 7 -7Z',i===4?white:d,cream,.7);
 L('M-6 -32L4 -22',cream,1.4);E(15,-19,4,4,i===3?ink:'#ffc697',ink);end()}
 P('M-10 -24Q0 -20 10 -24L10 -19 3 -18 0 -6 -5 -19 -10 -19Z',G(-24,-7,T[0],T[2],T[0]),cream);
 jewel(1,-21,4,4,T);
 if(i===3){P('M-27 -31L-17 -36 -7 -30 -9 -13 -17 -5 -26 -14Z',g,ink,2);P('M-24 -28L-17 -31 -10 -28 -17 -10Z',d);jewel(-17,-23,5,7,T)}
}
function gear(i,T){
 let [a,b,d]=dyes[i],g=gold(-36,13);
 if(!i){P('M0 -42L4 -32 3 -3 -3 -3 -4 -32Z',G(-41,-4,white,b,a),d,1.2);P('M0 -41L0 -4 -3 -30Z',white);P('M-9 -7L0 -4 9 -7 2 0 2 10 -2 10 -2 0Z',g,ink)}
 else if(i===1){L('M-6 -24L-14 0 -6 24',light);for(let s of sides){at(0,0,0,1,s);P('M-3 0Q4 -12 -7 -25L-1 -22 5 -10 8 -15 5 -4 2 0Z',g,d);L('M0 -1L3 -10 -4 -21',a,1.5);end()}}
 else{L('M0 -29V15',ink,4);L('M0 -29V15',g,2.4);
 if(i===2){P('M5 -38C-16 -38 -12 -13 7 -20C-4 -20 -6 -32 5 -38',g,d);star(3,-29,7,b)}
 if(i===3)P('M-13 -32L-7 -29 0 -35 8 -29 13 -32 13 -14 5 -17 0 -12 -6 -17 -13 -14Z',g,ink,1.6);
 if(i===4){P('M0 -17Q-12 -20 -10 -30Q-2 -30 0 -17Q4 -28 11 -29Q9 -16 0 -17',a,cream);bloom(0,-30,8)}
 jewel(0,i===3?-24:-28,4,6,T)}
 jewel(0,-3,3,4,T);E(0,2,3.7,3.5,i===3?bronze:'#ffcb9a',ink);
}
function soldier(i,T){
 P(i?'M-13 8Q-16 -9 -5 -14L-8 -19Q14 -17 13 6L0 10Z':'M-13 8L-12 -7Q-2 -19 11 -8L13 7Z',G(-15,9,T[1],T[0],T[2],T[3]),ink,1.4);
 E(2,3,9,6,ink,cream);for(let x of [-1,6])E(x,3,1.5,2.1,T[1]);
 if(!i)P('M-14 0L-16 -7 -3 -4 0 -18 5 -5 14 -8 12 -1 2 0Z',gold(-15,1),bronze);
 jewel(2,-5,3,4,T);
}
function person(u,t,T,S,H){
 const small=u.kind==='minion',i=small?(u.type?2:0):u.type,q=(small?'m':'h')+i+u.team;
 let stride=u.moving?sin(t*14):0,bob=u.moving?-3*Math.abs(stride):sin(t*3),k=sin(PI*S),y=sin(u.angle),r=small?.66:i===3?1.06:1;
 c.scale((cos(u.angle)<0?-1:1)*r,r);
 for(let s of sides){at(s*(6+stride*5),Math.min(0,4*s*cos(t*14)*(u.moving?1:0)),stride*s*.35);
 layer('boot',-6,-15,14,17,()=>P('M-4 -13H4L3 -6Q9 -4 6 0H-4Z',G(-12,0,bronze,ink,'#433467'),ink,1.4));end()}
 at(k*3-3*H,bob+y*k*3,.09*k-.12*H+stride*.04);
 if(!small&&i!==3){at(-4,-46,.12*sin(t*5)+(u.moving?.32:0));layer('locks'+i,-32,-15,56,58,()=>locks(i));end()}
 layer('s'+q,-30,-39,54,39,()=>suit(i,small?T.concat(T):T));
 let blink=!small&&sin(t*1.77)>.997;
 at(0,(small?-38:-45)+y*2,y*.1-stride*.05);
 layer(q+blink,-29,-28,61,50,()=>small?soldier(i,T):head(i,T,blink));end();
 let melee=i===3||!i;
 at(16+k*4,-21+stride*2-k*3,.23+sin(t*4)*.06+(melee?1.53*k-.65*S:.61*k)+y*k*.7,small?.69:i===1?.89:.86);
 if(melee&&k>.1){at(0,0);c.globalAlpha*=k*.77;P('M0 -42Q-32 -39 -39 -5Q-27 -30 0 -34Z',G(-42,-6,T[1],T[0]+'00'));end()}
 layer('w'+i+u.team,-18,-45,36,74,()=>gear(i,T));
 if(k){let x=i===1?10:0,z=i===1?0:i===3?-25:i?-29:-40;halo(x,z,18*k,T[0]);star(x,z,10*k)}
 end();end();
}
function palace(T,core){
 const g=gold(-61,-5);
 for(let j=0;j<3;j++){
 at(0,-j*8,0,1-j*.12,1);
 P('M-43 -9V1L-18 13H18L43 1V-9Z',G(-9,13,bronze,'#39405a',ink),ink,2);
 P('M-43 -9L-18 -19H18L43 -9 18 3H-18Z',G(-18,3,T[3],'#627387'),g,2);
 L('M-42 -3L-18 9H18L42 -3',j===1?T[0]:cream,1.4);end()}
 if(!core){
 P('M-28 -59H28L20 -48 16 -29 27 -21 0 -9 -27 -21 -16 -29 -20 -48Z',G(-59,-11,ink,T[2],T[3],ink),g,3);
 for(let s of sides){at(0,0,0,s,1);L('M15 -50L10 -25 22 -22',g,4);jewel(13,-37,3,7,T);end()}
 jewel(0,-32,7,14,T);
 }
 at(0,core?-23:-54);
 for(let s of sides){at(0,0,0,s,1);
 P('M0 -16Q28 -1 46 -18Q39 1 0 12Z',G(-18,9,T[0],T[3],ink),bronze,2);
 for(let j=0;j<5;j++){at(j*6,-j*1.2,-j*.17);L('M0 -8V7','#fff6bc77',1.3);end()}
 L('M0 11Q39 1 46 -18Q26 -3 0 -16',gold(-17,10),3);jewel(36,0,3,6,T);end()}
 P('M-21 -11L0 -4 21 -11 13 2 0 15 -13 2Z',gold(-12,13),ink);jewel(0,3,7,9,T);end();
}
function tower(u,t,T,S,H){
 let core=u.kind==='core',z=core?1.35:1,b=sin(2.6*t),q=u.kind+u.team;
 at(H*sin(t*67)*3,0,0,z,z);
 layer(q,-50,-110,100,127,()=>{
 for(let s of sides){at(0,core?-20:-50,0,s,1);P('M10 -4Q42 -24 29 -55L24 -39 21 -47Q23 -22 4 -15Z',gold(-50,-5),ink,1.7);jewel(26,-32,4,9,T);end()}
 palace(T,core)});
 at(0,(core?-59:-93)+b*3,0,core?1.25:1);
 layer('orb'+u.team,-40,-40,80,80,()=>{
 halo(0,0,40,T[0]);jewel(0,0,16,30,T);
 for(let s of sides){at(0,0,0,s,1);P('M0 30L18 1 15 16 0 33Z',gold(1,33),bronze);end()}
 jewel(0,1,7,13,T);star(0,1,10)});
 if(S)halo(0,0,31,white,S);
 for(let j=0;j<4;j++){let a=t*1.8+j*1.571;star(22*cos(a),9*sin(a)-6,4+2*sin(a),T[1])}
 star(-5,-14,6+b*3);end();end();
}
root.drawUnit=function drawUnit(ctx,u,t){
 c=ctx;c.save();try{
 c.lineJoin=c.lineCap='round';
 const T=teams[u.team],S=u.swing||0,H=u.hit||0,building=u.kind==='tower'||u.kind==='core',r=building?(u.kind==='tower'?52:70):u.kind==='minion'?16:27;
 at(0,0,0,r/20,r*.018);layer('shadow',-20,-20,40,40,()=>halo(0,0,20,'#071128',.95));end();
 (building?tower:person)(u,t+u.id*1.374,T,S,H);
 if(H){let y=building?-65:-r*1.4;halo(0,y,r,white,H);star(0,y,r*H)}
 }finally{ctx.restore();c=null}
};
})(globalThis);
