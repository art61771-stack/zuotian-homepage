function buildTerrain(){
  'use strict';
  const canvas=n=>Object.assign(document.createElement('canvas'),{width:n,height:n}), map=canvas(3000);
  let c=map.getContext('2d',{alpha:false}),seed=731;
  const T=2*Math.PI,q=Math.SQRT1_2,R=(n=1)=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)*n,
    J=n=>R(2*n)-n,pick=a=>a[R(a.length)|0],many=(n,f)=>{for(let i=0;i<n;i++)f(i)},
    at=(x,y,a=0,w=1,h=w)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(w,h)}, back=()=>c.restore(),
    ink=(f,s,b)=>{if(f){c.fillStyle=f;c.fill()}if(s){c.lineWidth=b;c.strokeStyle=s;c.stroke()}},
    dot=(x,y,w,h,f,s,b)=>{c.beginPath();c.ellipse(x,y,w,h,0,0,T);ink(f,s,b)},
    ring=(r,s,b)=>dot(0,0,r,r,null,s,b),
    path=(p,f,s,b)=>{c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);if(f)c.closePath();ink(f,s,b)},
    line=(p,s,b=1)=>path(p,null,s,b),
    stops=(g,a)=>{a.forEach((v,i)=>g.addColorStop(i/(a.length-1),v));return g},
    grad=(x,y,w,h,...a)=>stops(c.createLinearGradient(x,y,w,h),a),
    glow=(x,y,r,f)=>{let g=stops(c.createRadialGradient(x,y,0,x,y,r),[f,f.slice(0,7)+'00']);dot(x,y,r,r,g)},
    dark='#102e39',gold='#ebca82',bronze='#846442',light='#ffefb7';
  c.lineJoin=c.lineCap='round';
  c.fillStyle=grad(0,0,3000,3000,'#164951','#52985d','#357e61','#52985d','#164951');c.fillRect(0,0,3000,3000);
  many(480,()=>glow(R(3000),R(3000),90+R(280),pick(['#bddf4e73','#092f4bb0','#1776749c','#e9dc6555'])));
  many(12000,()=>{let x=R(3000),y=R(3000),r=2+R(16);path([x-r,y,x+3,y-r*.37,x+r,y-2,x,y+r*.21],pick(['#e4ff871a','#043e4818']))});
  const A=[300,2700],B=[2700,300],lanes=[[A,[300,570],[570,300],B],[A,B],[A,[2430,2700],[2700,2430],B]],
    segments=lanes.flatMap(l=>l.slice(1).map(([u,v],i)=>{let [x,y]=l[i],d=u-x,e=v-y,L=Math.hypot(d,e);return [x,y,L,Math.atan2(e,d),d/L,e/L]})),
    road=(x,y)=>Math.min(...segments.map(([a,b,L,_,u,v])=>{let t=Math.min(L,Math.max(0,(x-a)*u+(y-b)*v));return Math.hypot(x-a-u*t,y-b-v*t)}));
  // The stream narrows underneath the three causeways.
  const wave=t=>16*Math.sin(t/80)+13*Math.sin(t/39), bank=t=>104+wave(t)+J(3),river=[];
  for(let t=-200;t<3250;t+=26)river.push(t+wave(t)*.6,t-wave(t)*.6);
  for(let [b,f] of [[313,'#183f4133'],[279,'#2a6260'],[255,'#79b692'],[233,'#b0e7bb'],[226,'#5fd9bf'],[201,'#3ccab580'],[172,'#1caaa899'],[119,'#1187a2aa'],[76,'#216e9a55']])line(river,f,b);
  many(800,()=>{let t=R(3100),a=J(64),x=t+a,y=t-a,r=3+R(31);line([x,y,x+r*.56,y+r*.35,x+r,y+r],pick(['#9effee38','#09668324','#f2ffff38']),R(4)+1);if(R()<.18)dot(x,y,5+R(9),1,'#e6ffff98')});
  many(115,()=>{let t=R(3000),v=pick([-1,1])*(44+J(16))+wave(t)*.6,x=t+v,y=t-v;
    dot(x,y+2,11,7,'#0f5c6288');dot(x,y,10,6,grad(x,y-6,x,y+6,'#b6db69','#308e60'));
    if(R()<.24){many(7,i=>dot(x+5*Math.cos(i*T/7),y-4+3*Math.sin(i*T/7),3,4,i<4?'#ff98ae':'#ffece5'));dot(x,y-4,3,2,light)}
  });
  for(let l of lanes){let p=l.flat();line(p,'#163a4352',252);line(p,'#324c50',233);line(p,'#657771',222)}
  // Weathered limestone, alternating courses and chipped edges.
  for(let [x,y,L,a] of segments){
    at(x,y,a);let k=Math.ceil(L/88);
    for(let s of [-1,1]){at(0,0,0,1,s);line([0,106,L,106],'#cfb075',3);line([0,97,L,97],'#435d59',5);
      many(k,i=>{let u=i*L/k+1,v=u+L/k-3;path([u,99,v,99,v,110,u+5,112],pick(['#adb195','#888e7e','#a4a38b']));line([u,100,v,100],'#dfd1a2',2)});back()}
    many(5,j=>{let y=-95+j*38,z=y+36.5,u=0;
      while(u<L-2){let v=Math.min(L,u+(u===0&&j%2?30:57)+R(55));if(v>L-20)v=L;
        let d=R(8)+2,f=pick(['#a8b29f','#b0b7a2','#a2ae9d','#b9bca7','#a5b2a6','#b4b6a1']);
        path([u+2,y+4,u+d,y,v-5,y,v,y+d,v,z-3,v-4,z,u+5,z,u+2,z-d],grad(u,y,v,z,f,'#919f90',f));
        line([u+3,y+5,u+d,y+1,v-6,y+1],'#e2e4be88',2);
        if(R()<.34)line([u+18,z,u+16,z-7,u+23,z-13,u+24,z-18],'#60716a75');
        many(3,()=>{let t=u+R(v-u-14),w=y+R(31);path([t,w,t+8,w-1,t+13,w+2,t+7,w+4],'#fdf3c323')});u=v
      }
    });
    c.fillStyle=grad(0,-113,0,113,'#234c4bc7','#a0b89738','#ffe7ae30','#a0b89738','#234c4bc7');c.fillRect(0,-114,L,228);back()
  }
  // Fan-shaped courses at the four road elbows.
  for(let [x,y,a] of [[300,570,4],[570,300,5],[2700,2430,0],[2430,2700,1]]){
    at(x,y,a*T/8);
    for(let r of [19,57,95,114]){
      c.beginPath();c.moveTo(0,0);c.arc(0,0,r,0,T/8);c.closePath();ink(r>95?'#939e89':'#a6b09e','#687d72',1.6);
    }
    for(let r of [19,57,95,106]){c.beginPath();c.arc(0,0,r,0,T/8);ink(null,r===106?gold:'#819185',2)}back()
  }
  function seal(x,y,r,red){
    at(x,y,0,r/100,r/110);
    let gem=red?'#ff655a':'#39d6ff',jade=red?'#943f49':'#11608a';
    dot(2,5,102,102,'#18374799');dot(0,0,100,100,grad(-20,-100,20,100,'#eee0b9','#899891','#566776'),dark,1);
    for(let [d,f,b] of [[99,gold,1],[92,bronze,3],[92,light,1],[79,dark,17],[79,jade,14],[86,gold,2],[72,gold,2],[64,bronze,1],[44,gold,2]])ring(d,f,b);
    many(16,i=>{at(0,0,i*T/16);line([-19,-93,-17,-86],bronze,.7);
      line([-13,-81,-9,-81,-6,-77,6,-77,9,-81,13,-81],gem,1.4);
      path([0,-84,3,-81,0,-78,-3,-81],light);
      if(i%2===0){path([-13,-46,0,-68,13,-46,0,-22],jade,gold,1);path([0,-62,6,-46,0,-32,-6,-46],gem);line([0,-59,0,-38],light,1.4)}back()});
    dot(0,0,33,33,dark,gold,2);ring(28,gem,1);glow(0,0,48,gem+'ba');back()
  }
  for(let t of [435,1500,2565]){
    at(t,t,-T/8);
    for(let s of [-1,1]){at(0,0,0,1,s);line([-148,109,148,109],dark,27);line([-148,107,148,107],gold,19);line([-148,107,148,107],'#346660',14);
      for(let x=-150;x<=150;x+=75){path([x-17,107,x,91,x+17,107,x,123],'#36575c',gold,3);dot(x,107,7,7,'#76f5d2',light,2)}back()}
    dot(0,0,88,88,'#657f78',gold,3);ring(79,'#b8c4ac',9);
    many(8,i=>{at(0,0,i*T/8);path([-12,-42,0,-73,12,-42,0,-14],'#95bdab','#eadaaf',2);back()});ring(23,gold,3);back()
  }
  for(let [x,y] of [[300,1050],[1950,2700],[1110,1890],[300,2070],[930,2700],[730,2270]]){seal(x,y,77,false);seal(3000-x,3000-y,77,true)}
  seal(...A,305,false);seal(...B,305,true);
  // Small cached paintings of mountain pines, plum and moss-covered shale.
  let main=c;
  function sprite(draw){let im=canvas(220);c=im.getContext('2d');c.translate(110,114);c.lineJoin='round';
    at(10,23,0,1,.72);glow(0,0,97,'#06252df9');back();draw();c=main;return im}
  const rocks=[],trees=[];
  many(6,i=>rocks.push(sprite(()=>{
    for(let [x,y,r] of [[0,0,1],[-48,22,.4],[36,37,.33]]){
      at(x,y,J(.29),r,r*(.64+R(.6)));let u=J(18);
      path([-65,-10,-43,-44,u,-54,51,-38,68,6,41,47,-29,53,-63,26],grad(-30,-28,28,45,'#809596','#304450','#1f3743'),dark,2);
      path([-65,-10,-28,7,-29,53,-63,26],'#697f85');path([-28,7,26,-5,41,47,-29,53],'#516974');
      path([-65,-10,-43,-44,u,-54,51,-38,26,-5,-28,7],grad(-45,-44,27,2,'#d4d3ad','#99aba5','#829a98'));
      line([-64,-10,-28,7,25,-5,50,-38],'#d8dcbb',2);line([u,-53,u+9,-34,u-6,-24,u,-9],'#647e7e',2);
      many(24,()=>{let x=J(30)-12,y=J(14)-29;dot(x,y,3+R(12),2+R(5),pick(['#5c854d','#7dad54','#b3cc678c']))});back()
    }
  })));
  for(let colors of ['123f42 206254 368655 65a84c a3ce56 d8ed82','113c47 145555 227c65 39a26c 7aca69 b2ec97','263e37 476739 719639 98bd40 c7db5c fff499','542f4e 954362 c05e79 ea8390 ffa69e ffe1c9']){
    let p=colors.split(' ').map(v=>'#'+v);
    many(3,()=>trees.push(sprite(()=>{
      path([-28,55,-7,27,-39,-27,1,5,45,-35,16,20,31,53,5,42],'#403836');
      many(10,i=>{let a=i*2.4,d=55-i*5,r=31+R(13),x=Math.cos(a)*d,y=Math.sin(a)*d*.68-13-i*3;
        at(x,y,J(.35));dot(0,7,r,r*.7,p[0]);
        many(3,j=>{let f=grad(0,-r*.7,0,r*.66,p[j+2],p[j]);
          many(13,k=>{let a=k*T/13,u=Math.cos(a)*r*(.69-j*.15),v=Math.sin(a)*r*(.44-j*.1)-j*7;
            dot(u,v,r*(.22+R(.2)),r*.28,f)})});
        many(38,k=>{let u=J(r*.8),v=J(r*.43)-9+u*.1,h=J(7);path([u-6,v+h,u-2,v-3,u+8,v-h,u+1,v+2],pick([p[3],p[4],p[5]+'99',p[2]+'aa']))});back()
      })
    })))
  }
  const grove=[];
  many(670,()=>{
    let x=R(3080)-40,y=R(3080)-40,r=road(x,y),k=R(),size=Math.min(.35+R(.85),(r-86)/89);
    if(size<.3||Math.abs(y-x)<200||Math.abs(x-y)>2275&&r<278)return;
    let shrub=k>.58,hue=k<.11?9:pick([0,0,3,3,6]);
    many(2+R(3),i=>{
      let a=x+J(82),b=y+J(72),d=Math.min(size*(i?.35+R(.45):1),(road(a,b)-88)/85,(Math.abs(a-b)*q-84)/70);
      if(d>.15&&Math.min(Math.hypot(a-300,b-2700),Math.hypot(a-2700,b-300))>304+70*d)grove.push([a,b,d,shrub&&i===0?pick(rocks):trees[hue+(R(3)|0)]])
    })
  });
  many(3000,()=>{let x=R(3000),y=R(3000);
    if(road(x,y)<116||Math.abs(x-y)<153||Math.abs(x-y)>2160)return;
    let f=pick(['#f9de7a','#fff9d2','#ffb7ac','#c2deff']),bloom=R()<.16;
    many(9,i=>{let u=x+J(19),v=y+J(11),d=J(11),h=6+R(14);path([u-3,v,u+d,v-h,u+3,v-3],pick(['#a3d052ad','#d5f67ba6','#215c4cb8','#338954']));if(bloom&&i%2){dot(u,v-h,3,2.5,f);dot(u+1,v-h-1,1.3,1.3,'#ffffed')}})
  });
  grove.sort((a,b)=>a[1]-b[1]).forEach(([x,y,d,im])=>grovePaint(c,x,y,d,im,rocks,trees));
  for(let im of rocks.concat(trees))im.width=0;
  return map;
}
