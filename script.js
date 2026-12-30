const $=s=>document.querySelector(s),u=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
function go(id){['lock','hello','cakes','gift','main'].forEach(x=>$('#'+x).classList.toggle('hide',x!==id));scrollTo(0,0)}
function party(){for(let i=0;i<45;i++){const e=document.createElement('span');e.className='fall';e.textContent=['💗','🧸','🎀','🌸','✨'][i%5];e.style.left=Math.random()*95+'vw';e.style.animationDelay=Math.random()*2+'s';document.body.append(e);setTimeout(()=>e.remove(),7500)}}
async function unlock(){$('#msg').textContent='Opening…';try{
const k=await crypto.subtle.importKey('raw',new TextEncoder().encode($('#pw').value.trim().toLowerCase()),'PBKDF2',false,['deriveKey']);
const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:u(VAULT.salt),iterations:200000,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['decrypt']);
const urls=await Promise.all(VAULT.photos.map(async p=>URL.createObjectURL(new Blob([await crypto.subtle.decrypt({name:'AES-GCM',iv:u(p.iv)},key,u(p.d))],{type:'image/jpeg'}))));
document.querySelectorAll('img[data-i]').forEach(i=>i.src=urls[i.dataset.i]);go('hello');party()}catch(e){$('#msg').textContent='Wrong password, try again 🥺'}}
$('#open').onclick=unlock;$('#pw').onkeydown=e=>{if(e.key==='Enter')unlock()};
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{go(b.dataset.go);if(b.dataset.go==='main')party()});
$('#blow').onclick=()=>{$('#fl').textContent='💨';$('#ct').textContent='Yay! Your wish is on its way';$('#blow').classList.add('hide');party();setTimeout(()=>go('gift'),2500)};
$('#no').onclick=()=>{$('#gt').textContent='Teddy is sad… please try again 🥺'};
const W=['A year full of laughter','Good news when you least expect it','Peace in your heart','Success in everything you try','Endless chocolates','People who value you'];let n=0;
$('#wb').onclick=()=>{$('#wish').textContent=W[n++%W.length]+' 💗';party()};
$('#party').onclick=party;
document.querySelectorAll('.bal').forEach(b=>b.onclick=()=>{$('#bm').textContent=b.dataset.m+' 💗';b.textContent='💥';b.disabled=true});
$('#song').onclick=()=>{const a=new AudioContext();let t=a.currentTime;[[392,.75],[392,.25],[440,1],[392,1],[523,1],[494,2],[392,.75],[392,.25],[440,1],[392,1],[587,1],[523,2],[392,.75],[392,.25],[784,1],[659,1],[523,1],[494,1],[440,2],[698,.75],[698,.25],[659,1],[523,1],[587,1],[523,2]].forEach(([f,d])=>{const o=a.createOscillator(),g=a.createGain();o.frequency.value=f;g.gain.setValueAtTime(.2,t);g.gain.exponentialRampToValueAtTime(.001,t+d*.45);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d*.45);t+=d*.45})};

// soft music: uses song.mp3 if you add one, otherwise a gentle music-box loop
let ac,timer,on=false,step=0;const notes=[523,659,784,659,587,698,880,698,494,587,784,587,523,659,1047,784];
function music(v){on=v;$('#mu').textContent=v?'🔊':'🔇';const a=$('#own');clearInterval(timer);if(!v){a.pause();return}
a.play().catch(()=>{ac=ac||new AudioContext();ac.resume();clearInterval(timer);timer=setInterval(()=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.frequency.value=notes[step++%16];g.gain.setValueAtTime(.07,t);g.gain.exponentialRampToValueAtTime(.001,t+1.2);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+1.2)},420)})}
$('#mu').onclick=()=>music(!on);
$('#open').addEventListener('click',()=>{$('#mu').classList.remove('hide');music(true)});
$('#pw').addEventListener('keydown',e=>{if(e.key==='Enter'){$('#mu').classList.remove('hide');music(true)}});
setInterval(()=>{const e=document.createElement('span');e.className='fly';e.textContent=['💗','🎈','🧸','🌸','🎀'][Math.random()*5|0];e.style.left=Math.random()*92+'vw';document.body.append(e);setTimeout(()=>e.remove(),9000)},1200);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait');io.unobserve(e.target)}}));
document.querySelectorAll('section').forEach(s=>{s.classList.add('wait');io.observe(s)});
let typing;$('#tb').onclick=()=>{const m='Psst, Maryam… someone made this whole little world only for you. They think you are very special. I am just a teddy, but I agree. Happy birthday! 🧸💗',c=[...m];let k=0;clearInterval(typing);typing=setInterval(()=>{$('#type').textContent=c.slice(0,++k).join('');if(k>=c.length)clearInterval(typing)},45)};
let hugs=0;$('#hug').onclick=()=>{$('#hc').textContent='Hugs sent: '+(++hugs)+' 💞';$('#hb').style.fontSize=Math.min(5.5+hugs*.4,9)+'rem';party()};
$('#sur').onclick=()=>{$('#fin').classList.remove('hide');$('#sur').classList.add('hide');party()};
// stop background music while the birthday tune plays
$('#song').addEventListener('click',()=>{const w=on;music(false);setTimeout(()=>music(w),12000)});
