let units,heroes,player,cores,time,serial,wave,fx,kills,running=false,over,goal,recall,keys={},joy=[0,0],focus=false,flash=0;
const lanes=[[[300,2700],[300,570],[570,300],[2700,300]],[[300,2700],[2700,300]],[[300,2700],[2430,2700],[2700,2430],[2700,300]]].map(a=>a.map(([x,y])=>({x,y}))),dist=(u,v)=>Math.hypot(u.x-v.x,u.y-v.y),alive=u=>u.hp>0,blue=['#47eaff','#ff615e'];
function spawn(kind,team,type,l,x,y,hp,atk,range,gap){let u={kind,team,type,l,x,y,hp,atk,range,gap,id:serial++,max:hp,angle:team?2.35:-.78,moving:false,swing:0,hit:0,stun:0,guard:0,haste:0,cd:[0,0,0],delay:0,think:0,level:1,k:0,d:0,xp:0,dead:0,building:kind==='tower'||kind==='core',path:team?[...lanes[l]].reverse():lanes[l],pt:1};units.push(u);return u}
function init(){units=[];heroes=[];cores=[];fx=[];time=serial=wave=flash=recall=0;goal=over=null;kills=[0,0];for(let t=0;t<2;t++){
let a=t?2700:300,b=3000-a,s=t?-1:1;cores.push(spawn('core',t,0,1,a,b,5300,225,335,.9));
[[300,1050,0],[300,2070,0],[1110,1890,1],[730,2270,1],[1950,2700,2],[930,2700,2]].forEach(([x,y,l],i)=>spawn('tower',t,i%2,l,t?3000-x:x,t?3000-y:y,2700,179,320,1));
H.forEach((h,i)=>{let l=[0,2,1,0,2][i],u=spawn('hero',t,i,l,a+s*[43,160,112,-40,165][i],b-s*[171,40,112,125,-45][i],h.hp,h.atk,h.range,h.gap);heroes.push(u);u.name=h.name;if(!t&&i===choice)player=u})}
player.atk*=1.15;player.hp=player.max*=1.12;player.x=460;player.y=2540;reinforce()}
function reinforce(){wave=time+14;for(let t=0;t<2;t++)for(let l=0;l<3;l++)for(let j=0;j<3;j++){let a=cores[t],b=t?lanes[l].at(-2):lanes[l][1],n=(240-48*j)/dist(a,b),m=1+time/195;spawn('minion',t,+(j===2),l,a.x+(b.x-a.x)*n,a.y+(b.y-a.y)*n,(j===2?246:368)*m,32*m,j===2?206:66,1.14)}}
function locked(u){return u.kind==='tower'?u.type===1&&units.some(v=>v.kind==='tower'&&v.l===u.l&&v.team===u.team&&!v.type&&alive(v)):u.kind==='core'&&units.filter(v=>v.kind==='tower'&&v.team===u.team&&v.type&&alive(v)).length===3}
function find(u,r,mode=0){let best=null,val=1e6;for(let v of units){if(v.team===u.team||!alive(v))continue;let d=dist(u,v);if(d>r||v.building&&(mode===2||locked(v)))continue;let f=d+(mode&&v.kind==='hero'?-500:0)+(u.building&&v.kind==='minion'?-600:0);if(f<val){best=v;val=f}}return best}
function effect(u,kind,r,color,d=.5,extra={}){fx.push({x:u.x,y:u.y,kind,r,color,d,life:d,...extra})}
function num(u,text,col){effect(u,'num',0,col,.82,{text,y:u.y-(u.building?133:82),x:u.x+Math.random()*28-14})}
function heal(u,n){if(!alive(u))return;let v=Math.min(n,u.max-u.hp);u.hp+=v;if(v>40)num(u,'+'+Math.round(v),'#a3ff96')}
function gain(u,n){if(u.level>=12)return;u.xp+=n;if(u.xp>=80+u.level*16){u.xp=0;u.level++;u.atk+=9;u.max+=103;if(alive(u)){u.hp+=103;effect(u,'nova',72,'#ffdd75')}if(u===player)num(u,'等级 '+u.level,'#ffdb76')}}
function hurt(a,v,n,stun=0){if(!alive(v)||over!==null)return;if(v.building&&a.kind==='minion')n*=1+Math.max(0,time-120)/95;if(v.guard>0)n*=.38;if(v.building){if(locked(v))return;if(!units.some(m=>m.team===a.team&&m.kind==='minion'&&alive(m)&&dist(m,v)<350))n*=.23}
v.hp=Math.max(0,v.hp-n);v.hit=1;v.stun=Math.max(v.stun,stun);if(v===player){flash=.25;recall=0}if(a===player||v===player)num(v,Math.round(n),a===player?'#ffdf86':'#ff8c84');if(alive(v))return;
effect(v,'nova',v.building?130:56,blue[v.team]);for(let h of heroes)if(alive(h)&&h.team===a.team&&dist(h,v)<510)gain(h,v.kind==='minion'?29:95);
if(v.kind==='hero'){kills[a.team]++;v.d++;v.dead=Math.min(19,7+time*.052);if(a.kind==='hero')a.k++;if(v===player){goal=null;recall=0}announce((a.name||(a.building?'防御塔':'小兵'))+'  击败  '+v.name,a.team)}
if(v.kind==='tower')announce((a.team?'敌方':'我方')+'摧毁了防御塔',a.team);if(v.kind==='core')over=a.team}
function go(u,v,step){let d=dist(u,v);if(d<1)return;u.moving=true;u.angle=Math.atan2(v.y-u.y,v.x-u.x);u.x=clamp(u.x+(v.x-u.x)*Math.min(1,step/d),45,2955);u.y=clamp(u.y+(v.y-u.y)*Math.min(1,step/d),45,2955)}
function attack(u,v){if(u.delay>0)return;u.delay=u.gap*(u.haste>0?.52:1);u.angle=Math.atan2(v.y-u.y,v.x-u.x);u.swing=1;let col=u.kind==='hero'?H[u.type].color:blue[u.team];effect(u,'bolt',u.building?9:5,col,u.range>150?.21:.13,{y:u.y-(u.building?95:33),ex:v.x,ey:v.y-28});hurt(u,v,u.atk);if(u===player)ping(220,.08,75,.026)}
function cast(u,j){if(!running||!alive(u)||u.cd[j]>0||u.stun>0)return;let h=H[u.type],[name,,cd,r,k]=h.skills[j],v=find(u,r,2),col=h.color,free=[4,10,13,14].includes(k);if(!v&&!free){if(u===player){effect(u,'range',r,col);num(u,'范围内无目标','#fff')}return false}
if(u===player){recall=0;ping(j===2?150:460,.36,1150,.08);skillSfx(u.type,j);skillVoice(u.type,j);num(u,name,col)}u.cd[j]=cd;u.swing=1;if(v)u.angle=Math.atan2(v.y-u.y,v.x-u.x);
function aoe(p,rad,m,st=0){effect(p,'nova',rad,col,j==2?.78:.44,{k});let count=0;for(let e of units)if(alive(e)&&e.team!==u.team&&!e.building&&dist(e,p)<=rad){hurt(u,e,u.atk*m,st);count++}return count}
if(k===0||k===3||k===9){let x=u.x,y=u.y,a=u.angle,d=k===3?r:Math.max(0,dist(u,v)-38);if(k!==3){go(u,v,d);if(u===player)goal=null}effect({x,y},'ray',k===3?14:42,col,.34,{ex:x+Math.cos(a)*d,ey:y+Math.sin(a)*d});if(k===9)aoe(u,130,1.6,.95);else for(let e of units)if(alive(e)&&e.team!==u.team&&!e.building){let dx=e.x-x,dy=e.y-y;if(Math.abs(dx*Math.sin(a)-dy*Math.cos(a))<62&&Math.hypot(dx,dy)<=d+66&&dx*Math.cos(a)+dy*Math.sin(a)>=-12)hurt(u,e,u.atk*2.15)}}
if(k===1)heal(u,Math.min(3,aoe(u,r,1.9))*u.atk*.95);
if(k===2||k===11)aoe(u,r,k===2?4.1:2.7,k===11?1.45:0);
if(k===4){u.haste=3.5;let a=v?u.angle+pi:u.angle;effect(u,'nova',95,col);go(u,{x:u.x+170*Math.cos(a),y:u.y+170*Math.sin(a)},170);if(u===player)goal=null}
if([5,6,7,8,12].includes(k)){effect(u,'ray',12,col,.29,{ex:v.x,ey:v.y});aoe(v,j===2?179:105,j===2?4.2:k===6?2.65:1.65,k===7?1.35:k===12?.8:0)}
if(k===10){u.guard=3.7;effect(u,'nova',110,col)}if(k>=13){effect(u,'nova',r,col,.8,{k});for(let e of heroes)if(e.team===u.team&&alive(e)&&dist(u,e)<=r){heal(e,u.atk*(k===13?3:4));if(k===14)e.guard=2.7}}
return true}
function human(u,dt){let x=joy[0]+(+!!keys.d)-(+!!keys.a),y=joy[1]+(+!!keys.s)-(+!!keys.w);if(x||y){goal=null;recall=0;go(u,{x:u.x+x*260,y:u.y+y*260},dt*222)}else if(goal){go(u,goal,dt*222);if(dist(u,goal)<5)goal=null}
if(recall>0){recall-=dt;if(recall<=0){u.x=350;u.y=2650;recall=0}return}let v=find(u,u.range,1);if(v)attack(u,v);else if(focus&&!u.moving){v=find(u,435,1);if(v)go(u,v,dt*222)}}
function bot(u,dt){let h=u.kind==='hero',s=dt*(h?154:116),v=find(u,h?360:235,h?1:0),base=cores[u.team];if(h){if(u.hp<u.max*.21)u.back=true;if(u.hp>u.max*.81)u.back=false;if(u.back){go(u,base,s*1.21);return}
if(u.think<=0){u.think=.25+Math.random()*.25;for(let j of [1,0,2]){if(u.cd[j]>0)continue;let k=u.type*3+j;if(k>=13){if(!heroes.some(a=>a.team===u.team&&alive(a)&&a.hp<a.max*(j===1?.76:.42)&&dist(u,a)<280))continue}else if(!v||v.building||j===2&&v.kind!=='hero'||k===4&&dist(u,v)>160||k===10&&dist(u,v)>190)continue;if(cast(u,j))break}}
let threat=units.find(t=>t.building&&alive(t)&&u.team!==t.team&&dist(t,u)<t.range+23&&!units.some(a=>a.kind==='minion'&&a.team===u.team&&alive(a)&&dist(a,t)<t.range));if(threat){go(u,{x:2*u.x-threat.x,y:2*u.y-threat.y},s);return}}
if(v&&alive(v)){if(dist(u,v)<=u.range)attack(u,v);else go(u,v,s);return}
if(dist(u,u.path[u.pt])<90&&u.pt<u.path.length-1)u.pt++;go(u,u.path[u.pt],s)}
function step(dt){time+=dt;if(time>=wave)reinforce();flash-=dt;for(let u of units){u.moving=false;u.delay-=dt;u.hit=Math.max(0,u.hit-dt*6);u.swing=Math.max(0,u.swing-dt*3.1);u.stun-=dt;u.think-=dt;if(u.kind==='hero'){u.guard-=dt;u.haste-=dt;for(let j=0;j<3;j++)u.cd[j]=Math.max(0,u.cd[j]-dt);if(!alive(u)){u.dead-=dt;if(u.dead<=0){u.hp=u.max;u.x=u.team?2640:360;u.y=3000-u.x;u.pt=1;u.back=false;u.cd=[0,0,0]}continue}if(dist(u,cores[u.team])<230)heal(u,u.max*.26*dt);else heal(u,u.max*.003*dt);gain(u,dt*2.4)}
if(!alive(u)||u.stun>0)continue;if(u.building){if(u.delay<=0){let v=find(u,u.range);if(v)attack(u,v)}}else if(u===player)human(u,dt);else bot(u,dt)}
units=units.filter(u=>alive(u)||u.kind==='hero');for(let i=0;i<units.length;i++){let a=units[i];if(!alive(a)||a.building)continue;for(let j=i+1;j<units.length;j++){let b=units[j];if(!alive(b)||Math.abs(a.x-b.x)>65)continue;let d=dist(a,b),r=(a.kind==='hero'?29:16)+(b.kind==='hero'?29:16);if(d<r){let n=(r-d)*Math.min(.5,dt*9)/(d||1),x=(a.x-b.x||.05)*n,y=(a.y-b.y)*n;a.x+=x;a.y+=y;b.x-=x;b.y-=y}}a.x=clamp(a.x,46,2954);a.y=clamp(a.y,46,2954)}fx=fx.filter(e=>(e.life-=dt)>0)}
