// Original procedural score and synthesized hero callouts; no external audio assets.
const scoreNotes=[0,2,3,5,3,2,0,-1, 2,3,5,6,5,3,2,-1, 0,2,3,5,6,5,3,2, 3,5,6,8,6,5,3,-1];
const pentatonic=[220,261.63,293.66,329.63,392,440,523.25,587.33,659.25];
const heroCalls=[
 ['剑起！','回澜！','万剑归宗！'],
 ['穿云！','燕返！','燎原箭雨！'],
 ['星芒，绽放！','月蚀！','天陨！'],
 ['撼山！','金身护体！','地裂！'],
 ['藤缚！','春生！','花神庇佑！']
];
let musicTimer=null,musicStep=0,nextMusicAt=0,musicBus=null;
function audioWake(){if(!sound||!window.AudioContext)return;try{ac??=new AudioContext();if(ac.state==='suspended')ac.resume()}catch{}}
function musicTone(freq,at,dur,volume,type='triangle'){
 if(!ac||!musicBus)return;
 const o=ac.createOscillator(),g=ac.createGain(),f=ac.createBiquadFilter();o.type=type;o.frequency.setValueAtTime(freq,at);f.type='lowpass';f.frequency.setValueAtTime(2300,at);o.connect(f);f.connect(g);g.connect(musicBus);g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(volume,at+.018);g.gain.exponentialRampToValueAtTime(.0001,at+dur);o.start(at);o.stop(at+dur+.03)
}
function musicTick(){
 if(!sound||!ac||ac.state!=='running')return;
 const horizon=ac.currentTime+.28;
 while(nextMusicAt<horizon){
  const s=musicStep%scoreNotes.length,n=scoreNotes[s];
  if(n>=0){const f=pentatonic[n];musicTone(f,nextMusicAt,.46,.075,'triangle');if(s%4===0)musicTone(f*2,nextMusicAt,.31,.018,'sine')}
  if(s%8===0){const root=[110,146.83,130.81,164.81][Math.floor(musicStep/8)%4];musicTone(root,nextMusicAt,.92,.052,'sine');musicTone(root*1.5,nextMusicAt+.04,.65,.018,'triangle')}
  musicStep++;nextMusicAt+=.31
 }
}
function musicStart(){
 if(!sound)return;audioWake();if(!ac)return;
 if(!musicBus){musicBus=ac.createGain();musicBus.gain.value=.0001;musicBus.connect(ac.destination)}
 const t=ac.currentTime;musicBus.gain.cancelScheduledValues(t);musicBus.gain.setTargetAtTime(.82,t,.35);
 if(!nextMusicAt||nextMusicAt<t)nextMusicAt=t+.08;
 if(!musicTimer)musicTimer=setInterval(musicTick,100);
}
function musicPause(){if(musicTimer){clearInterval(musicTimer);musicTimer=null}nextMusicAt=0;if(musicBus&&ac){const t=ac.currentTime;musicBus.gain.cancelScheduledValues(t);musicBus.gain.setTargetAtTime(.0001,t,.12)}if(window.speechSynthesis)speechSynthesis.cancel()}
function skillSfx(hero,skill){
 audioWake();if(!sound||!ac)return;const t=ac.currentTime+.015,base=[392,494,659,185,523][hero]||440;
 const presets=[[[1,1.65],[.74,1.2],[1.32,.82]],[[1.35,.75],[1.7,.58],[2.05,.95]],[[1.9,.75],[1.32,1.1],[2.35,.9]],[[.55,.48],[.72,.72],[.42,.9]],[[1.25,.6],[1.55,.85],[1.9,1.15]]][hero]||[[1,1],[1.5,.7],[2,.8]];
 const [mul,dur]=presets[skill]||presets[0],o=ac.createOscillator(),g=ac.createGain(),filter=ac.createBiquadFilter();o.type=hero===0?'sawtooth':hero===3?'triangle':'sine';o.frequency.setValueAtTime(base*mul,t);o.frequency.exponentialRampToValueAtTime(base*mul*(skill===1?.72:1.8),t+dur);filter.type='lowpass';filter.frequency.setValueAtTime(hero===3?720:3600,t);o.connect(filter);filter.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(hero===3?.13:.085,t+.025);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.start(t);o.stop(t+dur+.03);
}
function skillVoice(hero,skill){
 if(!sound||!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;
 try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance((heroCalls[hero]||heroCalls[0])[skill]||'接招！');u.lang='zh-CN';const zh=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('zh-cn'));if(zh)u.voice=zh;u.rate=.92;u.pitch=[.92,1.13,1.2,.78,1.04][hero]||1;u.volume=.9;speechSynthesis.speak(u)}catch{}
}
function audioMute(){musicPause()}
