// Original WAV assets are decoded once and played via an unlocked Web Audio graph.
const heroCalls=[
 ['剑起！','回澜！','万剑归宗！'],
 ['穿云！','燕返！','燎原箭雨！'],
 ['星芒，绽放！','月蚀！','天陨！'],
 ['撼山！','金身护体！','地裂！'],
 ['藤缚！','春生！','花神庇佑！']
];
const audioBuffers=new Map();let audioMaster=null,musicSource=null,musicGain=null,musicWanted=false,fallbackMusic=null;const fallbackClips=new Set();
function fallbackPlay(path,loop=false,volume=.9){try{const a=new Audio(path);a.loop=loop;a.volume=volume;a.muted=false;const p=a.play();if(p&&p.catch)p.catch(e=>console.warn('HTML audio fallback failed',e));if(loop)fallbackMusic=a;else{fallbackClips.add(a);a.onended=()=>fallbackClips.delete(a)}return a}catch(e){console.warn('HTML audio fallback unavailable',e);return null}}
function audioWake(){if(!sound)return;try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;if(!ac){try{ac=new C({latencyHint:'interactive'})}catch{ac=new C()}}if(!audioMaster){audioMaster=ac.createGain();audioMaster.gain.value=.95;audioMaster.connect(ac.destination)}if(ac.state!=='running'){const r=ac.resume();if(r&&r.catch)r.catch(e=>console.warn('audio resume failed',e))}}catch(e){console.warn('audio context unavailable',e)}}
async function loadAudioBuffer(path){if(audioBuffers.has(path))return audioBuffers.get(path);const p=fetch(path).then(r=>{if(!r.ok)throw Error('audio '+r.status);return r.arrayBuffer()}).then(b=>ac.decodeAudioData(b));audioBuffers.set(path,p);try{return await p}catch(e){audioBuffers.delete(path);throw e}}
async function musicStart(){if(!sound)return;musicWanted=true;if(musicSource)return;fallbackMusic?.pause();fallbackMusic=fallbackPlay('audio/bgm.wav',true,.42);audioWake();if(!ac)return;try{const buffer=await loadAudioBuffer('audio/bgm.wav');if(!sound||!musicWanted||musicSource)return;if(ac.state!=='running')return;if(fallbackMusic){fallbackMusic.pause();fallbackMusic.currentTime=0;fallbackMusic=null}musicSource=ac.createBufferSource();musicSource.buffer=buffer;musicSource.loop=true;musicGain=ac.createGain();musicGain.gain.value=.68;musicSource.connect(musicGain);musicGain.connect(audioMaster);musicSource.onended=()=>{musicSource=null};musicSource.start()}catch(e){console.warn('background music unavailable',e)}}
function musicPause(){musicWanted=false;if(musicSource){try{musicSource.stop()}catch{}musicSource=null}musicGain=null;if(fallbackMusic){fallbackMusic.pause();fallbackMusic.currentTime=0;fallbackMusic=null}for(const a of fallbackClips){a.pause();a.currentTime=0}fallbackClips.clear();if(window.speechSynthesis)speechSynthesis.cancel()}
async function playClip(path,volume=.9){if(!sound)return;audioWake();if(!ac||ac.state!=='running'){fallbackPlay(path,false,volume);return}try{const buffer=await loadAudioBuffer(path);if(!sound)return;if(ac.state!=='running'){fallbackPlay(path,false,volume);return}const src=ac.createBufferSource(),gain=ac.createGain();src.buffer=buffer;gain.gain.value=volume;src.connect(gain);gain.connect(audioMaster);src.start()}catch(e){console.warn('effect unavailable',path,e);fallbackPlay(path,false,volume)}}
function skillSfx(hero,skill){const path=`audio/skill-${hero}-${skill}.wav`;if(sound){fallbackPlay(path,false,.96)}else return}
function hitSfx(){playClip('audio/hit.wav',.92)}
function skillVoice(hero,skill){if(!sound||!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance((heroCalls[hero]||heroCalls[0])[skill]||'接招！');u.lang='zh-CN';const zh=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('zh-cn'));if(zh)u.voice=zh;u.rate=.92;u.pitch=[.92,1.13,1.2,.78,1.04][hero]||1;u.volume=.95;speechSynthesis.speak(u)}catch{}}
function audioMute(){musicPause();for(const [path,p] of audioBuffers){if(path!=='audio/bgm.wav')p.catch(()=>{})}}
