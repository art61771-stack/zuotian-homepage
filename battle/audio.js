// Original WAV assets are decoded once and played via an unlocked Web Audio graph.
const heroCalls=[
 ['剑起！','回澜！','万剑归宗！'],
 ['穿云！','燕返！','燎原箭雨！'],
 ['星芒，绽放！','月蚀！','天陨！'],
 ['撼山！','金身护体！','地裂！'],
 ['藤缚！','春生！','花神庇佑！']
];
const audioBuffers=new Map();let audioMaster=null,musicSource=null,musicGain=null,musicWanted=false;
function audioWake(){if(!sound||!window.AudioContext)return;try{ac??=new AudioContext({latencyHint:'interactive'});if(!audioMaster){audioMaster=ac.createGain();audioMaster.gain.value=.9;audioMaster.connect(ac.destination)}if(ac.state!=='running')ac.resume().catch(()=>{})}catch{}}
async function loadAudioBuffer(path){if(audioBuffers.has(path))return audioBuffers.get(path);const p=fetch(path).then(r=>{if(!r.ok)throw Error('audio '+r.status);return r.arrayBuffer()}).then(b=>ac.decodeAudioData(b));audioBuffers.set(path,p);try{return await p}catch(e){audioBuffers.delete(path);throw e}}
async function musicStart(){if(!sound)return;musicWanted=true;audioWake();if(!ac)return;try{const buffer=await loadAudioBuffer('audio/bgm.wav');if(!sound||!musicWanted||ac.state!=='running'||musicSource)return;musicSource=ac.createBufferSource();musicSource.buffer=buffer;musicSource.loop=true;musicGain=ac.createGain();musicGain.gain.value=.52;musicSource.connect(musicGain);musicGain.connect(audioMaster);musicSource.onended=()=>{musicSource=null};musicSource.start()}catch(e){console.warn('background music unavailable',e)}}
function musicPause(){musicWanted=false;if(musicSource){try{musicSource.stop()}catch{}musicSource=null}musicGain=null;if(window.speechSynthesis)speechSynthesis.cancel()}
async function playClip(path,volume=.9){if(!sound)return;audioWake();if(!ac)return;try{const buffer=await loadAudioBuffer(path);if(!sound||ac.state!=='running')return;const src=ac.createBufferSource(),gain=ac.createGain();src.buffer=buffer;gain.gain.value=volume;src.connect(gain);gain.connect(audioMaster);src.start()}catch(e){console.warn('effect unavailable',path,e)}}
function skillSfx(hero,skill){playClip(`audio/skill-${hero}-${skill}.wav`,.9)}
function hitSfx(){playClip('audio/hit.wav',.92)}
function skillVoice(hero,skill){if(!sound||!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance((heroCalls[hero]||heroCalls[0])[skill]||'接招！');u.lang='zh-CN';const zh=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('zh-cn'));if(zh)u.voice=zh;u.rate=.92;u.pitch=[.92,1.13,1.2,.78,1.04][hero]||1;u.volume=.95;speechSynthesis.speak(u)}catch{}}
function audioMute(){musicPause();for(const [path,p] of audioBuffers){if(path!=='audio/bgm.wav')p.catch(()=>{})}}
