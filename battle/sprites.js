const atlas=['unit00.png','unit01.png','unit02.png','unit03.png','unit04.png','unit05.png','unit06.png','unit07.png','unit08.png','unit09.png','unit10.png','unit11.png','unit12.png','unit13.png','unit14.png','unit15.png'].map(url=>{let img=new Image;img.src=url;return img});
const drawFallback=drawUnit;
globalThis.drawUnit=function(c,u,t){
 const hero=u.kind==='hero',small=u.kind==='minion',core=u.kind==='core',index=hero?u.type:(small?5+u.type:core?8:7)+u.team*7,img=pick(u,t,atlas[index]);if(!img.naturalWidth)return drawFallback(c,u,t);
 const h=hero?(u.type===3?98:93):small?47:core?157:155,w=h*img.width/img.height,team=blue[u.team],color=hero?H[u.type].color:team,angle=u.angle,sign=Math.cos(angle)<0?-1:1,phase=t*14+u.id,attack=Math.sin(Math.PI*u.swing),walk=u.moving?Math.sin(phase):0,r=hero?36:small?18:w*.44;
 c.save();c.scale(1,.42);let shadow=c.createRadialGradient(0,0,0,0,0,r*1.45);shadow.addColorStop(0,'#001628ec');shadow.addColorStop(.64,'#00152490');shadow.addColorStop(1,'#00162800');ring(c,0,0,r*1.45,'',0,shadow);if(hero){let col=player===u?'#bcff71':team;ring(c,0,0,r,col,3,col+'47');ring(c,0,0,r+4,'#ffffffbb',1.4)}c.restore();
 c.save();if(!u.building){c.translate((attack*12-u.hit*5)*Math.cos(angle),attack*8*Math.sin(angle)-Math.abs(walk)*(img.fr?1:4)+Math.sin(t*3+u.id)*1.4);c.scale(sign,1);c.rotate((img.fr?0:attack*.11+walk*.036)-u.hit*.06)}
 const x=-w*(hero?[.54,.48,.49,.49,.5][u.type]:.5),y=-h+(u.building?19:6);D(c,img,x,y,w,h,u,t);if(u.hit>0){c.save();c.globalAlpha=u.hit*.74;c.globalCompositeOperation='lighter';D(c,img,x,y,w,h,u,t);c.restore()}
 if(u.building){let y0=y+(core?42:16);c.globalCompositeOperation='lighter';let rad=(core?50:28)+Math.sin(t*3)*5+attack*17,g=c.createRadialGradient(0,y0,0,0,y0,rad);g.addColorStop(0,'#fff');g.addColorStop(.25,team+'ad');g.addColorStop(1,team+'00');ring(c,0,y0,rad,'',0,g);for(let k=0;k<9;k++){let f=(k*.37+t*.43)%1;c.globalAlpha=Math.sin(f*Math.PI);ring(c,Math.cos(k*9+t)*w*.37,-f*h,2,'',0,team)}}
 c.restore();if(attack>0&&!u.building){c.save();c.translate(0,-h*.35);c.rotate(angle);c.globalCompositeOperation='lighter';c.globalAlpha=attack*.87;c.fillStyle=color;if(u.range<150){c.rotate((.5-u.swing)*1.5);c.beginPath();c.arc(0,0,r*1.9,-1.28,1.28);c.quadraticCurveTo(r*2.48,0,r*1.9*Math.cos(1.28),-r*1.9*Math.sin(1.28));c.fill()}else ring(c,r,0,attack*10,'#fff',2,color);c.restore()}
};
function grovePaint(c,x,y,d,im,rocks,trees){let i=rocks.includes(im)?9:trees.indexOf(im)>8?11:10,p=atlas[i],size=d*170;if(!p.naturalWidth||d<.32){c.drawImage(im,x-d*110,y-d*110,d*220,d*220);return}c.save();c.translate(x,y);if(Math.round(x)%2)c.scale(-1,1);c.scale(1,.56);let g=c.createRadialGradient(0,19*d,0,0,19*d,size*.75);g.addColorStop(0,'#001c22ec');g.addColorStop(1,'#00232b00');ring(c,0,19*d,size*.75,'',0,g);c.scale(1,1/.56);c.drawImage(p,-size*.5,-size*.54,size,size*p.height/p.width);c.restore()}

function D(c,img,x,y,w,h,u,t){
 if(u.building||img.fr)return c.drawImage(img,x,y,w,h);
 const N=30,iw=img.width,ih=img.height,ph=t*14+u.id,mv=u.moving?1:0,walk=Math.sin(ph)*mv,atk=Math.sin(Math.PI*(u.swing||0)),hero=u.kind==='hero';
 const br=Math.sin(t*2.6+u.id)*(1-mv*.5),wind=Math.sin(t*3.1+u.id*1.7),stretch=1+br*.018-atk*.03,H2=h*stretch,Y2=y+h-H2;
 for(let i=0;i<N;i++){
  const f=i/N,sy=f*ih,sh=ih/N+1,dy=Y2+f*H2,dh=H2/N+1;
  const top=Math.pow(1-f,2.2),hip=f>.6&&f<.7?1:0;
  let dx=wind*(hero?3.2:1.6)*top+atk*(hero?10:6)*(1-f)*(1-f)+walk*1.6*(f<.6?1:0);
  const sq=1+br*.022*(f>.25&&f<.62?1:0)+atk*.05*(1-f);
  const ww=w*sq,xx=x-(ww-w)/2+dx;
  if(f>.62){
   const leg=(f-.62)/.38,o=walk*(hero?10:6)*leg,lift=Math.max(0,walk)*3*leg,lift2=Math.max(0,-walk)*3*leg;
   c.drawImage(img,0,sy,iw/2,sh,xx+o,dy-lift,ww/2+.5,dh);
   c.drawImage(img,iw/2,sy,iw/2,sh,xx+ww/2-o,dy-lift2,ww/2,dh);
  }else c.drawImage(img,0,sy,iw,sh,xx,dy,ww,dh);
 }
}
const heroFrames=[['hero0_0.png','hero0_1.png','hero0_2.png','hero0_3.png','hero0_4.png','hero0_5.png','hero0_6.png','hero0_7.png'],['hero1_0.png','hero1_1.png','hero1_2.png','hero1_3.png','hero1_4.png','hero1_5.png','hero1_6.png','hero1_7.png'],['hero2_0.png','hero2_1.png','hero2_2.png','hero2_3.png','hero2_4.png','hero2_5.png','hero2_6.png','hero2_7.png'],['hero3_0.png','hero3_1.png','hero3_2.png','hero3_3.png','hero3_4.png','hero3_5.png','hero3_6.png','hero3_7.png'],['hero4_0.png','hero4_1.png','hero4_2.png','hero4_3.png','hero4_4.png','hero4_5.png','hero4_6.png','hero4_7.png']].map(r=>r.map(n=>{let m=new Image;m.fr=1;m.src=n;return m}));atlas.push(...heroFrames.flat());
function pick(u,t,base){if(u.kind!=='hero')return base;let f=heroFrames[u.type],k;if(u.swing>0)k=4+Math.min(3,Math.floor((1-u.swing)*4));else if(u.moving)k=Math.floor(t*8+u.id)%4;else k=0;return f[k].naturalWidth?f[k]:base}
