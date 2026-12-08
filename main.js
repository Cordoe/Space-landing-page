const names=["Home","About","Programs","Events","Visit","Contact"],DUR=7000;
const slides=[...document.querySelectorAll('.slide')],nav=document.getElementById('nav'),dots=document.getElementById('dots');
document.getElementById('stage').style.setProperty('--dur',DUR+'ms');document.documentElement.style.setProperty('--dur',DUR+'ms');
const durFor=i=>i===0?12000:DUR;let cur=0,timer=null,paused=false,chatOpen=false,hover=false;
names.forEach((n,i)=>{const a=document.createElement('a');a.textContent=n;a.onclick=()=>go(i);nav.appendChild(a);
 const d=document.createElement('button');d.className='dot';d.setAttribute('aria-label',n);d.onclick=()=>go(i);dots.appendChild(d)});
const pp=document.createElement('button');pp.className='pp';pp.textContent='Pause';pp.onclick=()=>{paused=!paused;pp.textContent=paused?'Play':'Pause';sched()};dots.appendChild(pp);
function render(){if(cur===0)showHero(0);slides.forEach((s,i)=>{s.classList.toggle('on',i===cur);s.classList.toggle('prev',i<cur)});
 [...nav.children].forEach((a,i)=>a.classList.toggle('on',i===cur));
 [...dots.querySelectorAll('.dot')].forEach((d,i)=>{d.classList.remove('on');if(i===cur){void d.offsetWidth;d.classList.add('on');d.style.setProperty('--dur',durFor(cur)+'ms')}});
 const last=cur===names.length-1;
 document.getElementById('next').textContent=last?'Back to start  ›':'Next: '+names[cur+1]+'  ›';
 document.getElementById('back').style.opacity=cur?1:.45;sched()}
function go(i){cur=(i+names.length)%names.length;render()}
const hc=[...document.querySelectorAll('.hc')],hd=[...document.querySelectorAll('.hd')];let hi=0,ht=null;
function showHero(i){hi=(i+hc.length)%hc.length;hc.forEach((e,k)=>e.classList.toggle('on',k===hi));hd.forEach((e,k)=>e.classList.toggle('on',k===hi))}
hd.forEach((e,k)=>e.onclick=()=>showHero(k));
function sched(){clearTimeout(timer);clearInterval(ht);const stop=paused||chatOpen||hover;document.body.classList.toggle('paused',stop);
 if(cur===0&&!stop)ht=setInterval(()=>showHero(hi+1),4000);if(!stop)timer=setTimeout(()=>go(cur+1),durFor(cur))}
document.getElementById('next').onclick=()=>go(cur+1);document.getElementById('back').onclick=()=>go(cur-1);
const st=document.getElementById('stage');
st.addEventListener('mouseenter',()=>{hover=true;sched()});st.addEventListener('mouseleave',()=>{hover=false;sched()});
st.addEventListener('focusin',()=>{hover=true;sched()});st.addEventListener('focusout',()=>{hover=false;sched()});
document.addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA')return;if(e.key==='ArrowRight')go(cur+1);if(e.key==='ArrowLeft')go(cur-1)});
let tx=0;st.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});
st.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>60)go(cur+(d<0?1:-1))});
// Chatbot
const KB=[
 [/what is|about|american space/,"An American Corner Mtaani is a free, public centre supported by the U.S. Embassy where you can practise English, get study-in-the-U.S. advice, use technology and join community events."],
 [/join|register|sign|member/,"Joining is free and takes 3 steps: visit or message us, register with our team, then start exploring programs and events."],
 [/event|what.?s on|workshop/,"We host workshops, clubs, speaker sessions and cultural nights every month. Check the Events slide for dates and how to register."],
 [/hour|open|time|when/,"We’re open Monday to Saturday, 9:00 am to 5:00 pm, and closed on Kenyan public holidays."],
 [/where|location|address|visit/,"We’re at the Kenya National Library Service, Maktaba Kuu, Nairobi. Visit us any time during opening hours. It’s free."],
 [/english/,"English Learning offers conversation clubs, practice sessions and online resources to build confidence."],
 [/study|u\.s\.|university|college|advis/,"Our advisers help with programs, applications and preparing to study in the United States."],
 [/tech|digital|computer|internet|wifi/,"Makerlab technology, eLibraryUSA and hands-on workshops are available to learn and create with technology."],
 [/culture|community|film|speaker/,"Culture & Community includes speaker series, film nights and exchanges that bring people together."],
 [/free|cost|price|fee/,"Everything at the American Corner Mtaani is free and open to everyone."],
 [/contact|phone|email|whatsapp/,"Use the Contact slide to send a message, or reach us on [phone / WhatsApp / email]."]];
const msgs=document.getElementById('msgs'),qi=document.getElementById('q');
["What is an American Corner Mtaani?","How do I join?","Upcoming events","Opening hours"].forEach(t=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>ask(t);document.getElementById('chips').appendChild(b)});
function chat(o){chatOpen=!!o;document.getElementById('chat').classList.toggle('open',chatOpen);document.getElementById('fab').style.display=chatOpen?'none':'flex';if(o)qi.focus();sched()}
function add(t,u){const d=document.createElement('div');d.className='m'+(u?' u':'');d.textContent=t;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight}
function ask(t){chat(1);add(t,1);setTimeout(()=>{const k=KB.find(x=>x[0].test(t.toLowerCase()));add(k?k[1]:"I’m not sure about that yet. Please use the Contact slide to message our team and we’ll get back to you.")},450)}
function sendQ(){const t=qi.value.trim();if(!t)return;qi.value='';ask(t)}
qi.addEventListener('keydown',e=>{if(e.key==='Enter')sendQ()});
document.getElementById('sendmsg').onclick=function(){this.textContent='Thanks! We’ll be in touch.'};
render();
