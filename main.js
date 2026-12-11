const names=["Home","About","Our Pillars","Events","Visit","Contact"],DUR=7000;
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
 [/hour|open|time|when/,"We’re open Monday to Friday 8:00 am to 4:00 pm and Saturday 9:00 am to 1:00 pm, closed on Sundays and on Kenyan and American public holidays."],
 [/where|location|address|visit/,"We’re at the Kenya National Library Service, Maktaba Kuu, Nairobi. Visit us any time during opening hours. It’s free."],
 [/english/,"English Learning offers conversation clubs, practice sessions and online resources to build confidence."],
 [/study|u\.s\.|university|college|advis/,"Our advisers help with programs, applications and preparing to study in the United States."],
 [/tech|digital|computer|internet|wifi/,"Makerlab technology, eLibraryUSA and hands-on workshops are available to learn and create with technology."],
 [/culture|community|film|speaker/,"Culture & Community includes speaker series, film nights and exchanges that bring people together."],
 [/educationusa|educational advising|study in the u\.s\.|study in the us|advis/,
 "Educational Advising (EducationUSA) provides guidance on studying in the United States."],

 [/information about the united states|u\.s\. society|american history|united states/,
 "The Information about the United States pillar helps you learn about U.S. society, culture and history."],

 [/english language|english/,
 "English Language Teaching and Learning helps you build your English skills with others."],

 [/cultural programs|culture|community|film|speaker/,
 "Cultural Programs include events that celebrate and connect cultures."],

 [/alumni engagement|alumni|exchange alumni/,
 "Alumni Engagement connects exchange alumni with the community."],
 [/free|cost|price|fee/,"Everything at the American Corner Mtaani is free and open to everyone."],
 [/contact|phone|email|whatsapp/,"Call American Corner Mtaani on +254 20 273 9893, email acmtaanike@gmail.com, or use the Contact slide to message any American Space in Kenya."]];;
const msgs=document.getElementById('msgs'),qi=document.getElementById('q');
["What is an American Corner Mtaani?","How do I join?","Upcoming events","Opening hours"].forEach(t=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>ask(t);document.getElementById('chips').appendChild(b)});
function chat(o){chatOpen=!!o;document.getElementById('chat').classList.toggle('open',chatOpen);document.getElementById('fab').style.display=chatOpen?'none':'flex';if(o)qi.focus();sched()}
function add(t,u){const d=document.createElement('div');d.className='m'+(u?' u':'');d.textContent=t;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight}
function ask(t){chat(1);add(t,1);setTimeout(()=>{const k=KB.find(x=>x[0].test(t.toLowerCase()));add(k?k[1]:"I’m not sure about that yet. Please use the Contact slide to message our team and we’ll get back to you.")},450)}
function sendQ(){const t=qi.value.trim();if(!t)return;qi.value='';ask(t)}
qi.addEventListener('keydown',e=>{if(e.key==='Enter')sendQ()});
// ===== American Spaces data (Visit + Contact) =====
const SPACES=[
 {id:'mtaani',chip:'Mtaani · KNLS HQ',city:'Nairobi · Upper Hill',name:'American Corner Mtaani',tag:'Our home',addr:'Mezzanine Floor, KNLS Maktaba Kuu, Ngong Road, Upper Hill',map:'Kenya National Library Service Maktaba Kuu, Ngong Road, Nairobi',phone:'0183673593',phoneTxt:'0183673593',email:'acmtaanike@gmail.com',web:'https://www.facebook.com/p/American-Corner-Mtaani-61565093887159/',hours:'Mon–Fri 8:00–16:00 · Sat 9:00–13:00',sched:{1:[480,960],2:[480,960],3:[480,960],4:[480,960],5:[480,960],6:[540,780]}},
 {id:'center',chip:'American Center',city:'Nairobi · Gigiri',name:'American Center Nairobi',addr:'U.S. Embassy, United Nations Avenue, Gigiri',map:'U.S. Embassy Nairobi, United Nations Avenue, Gigiri',phone:'+254203636205',phoneTxt:'+254 20 363 6205',email:'americancenternairobi@state.gov',web:'https://ke.usembassy.gov/american-center-nairobi/'},
 {id:'moi',chip:'Moi University',city:'Nairobi · CBD',name:'American Corner Moi University',addr:'Moi University Nairobi Campus, The Bazaar Plaza, Moi Avenue',map:'The Bazaar Plaza, Moi Avenue, Nairobi',phone:'+254721302481',phoneTxt:'+254 721 302 481',email:'americancornermoi@gmail.com',web:'https://www.facebook.com/americancornermoinairobi/'},
 {id:'mombasa',chip:'Majengo',city:'Mombasa · Majengo',name:'American Corner Mombasa',addr:'MEWA Information Center, My-Tac Hall, next to Masjid Musa, Majengo',map:'American Corner, WMW6+HM, Mombasa, Kenya',phone:'+254722819795',phoneTxt:'+254 722 819 795',email:'americancornermombasa@gmail.com',web:'https://www.facebook.com/AmericancornerMombasa/'},
 {id:'nakuru',chip:'KNLS Library',city:'Nakuru',name:'American Corner Nakuru',addr:'KNLS Nakuru Branch, off Moses Mudavadi Road',map:'Kenya National Library Service Nakuru',phone:'+254720261120',phoneTxt:'+254 720 261 120',email:'americancornernakuru@gmail.com',web:'https://www.facebook.com/americancornernakuru/'},
 {id:'lamu',chip:'Sea Front',city:'Lamu · Sea Front',name:'American Corner Lamu',addr:'Lamu Museum Information Center, Mwanaarafa House, Sea Front Road',map:'Lamu Museum, Lamu',phone:'+254722572736',phoneTxt:'+254 722 572 736',email:'americancornerlamu@gmail.com',web:'https://www.facebook.com/americancornerlamu1/'}];
const $=id=>document.getElementById(id);
function openState(s){if(!s.sched)return{t:'Call ahead for hours',c:'na'};
 const n=new Date(new Date().toLocaleString('en-US',{timeZone:'Africa/Nairobi'})),r=s.sched[n.getDay()],m=n.getHours()*60+n.getMinutes();
 if(r&&m>=r[0]&&m<r[1])return{t:'Open now',c:'open'};return{t:'Closed now',c:'closed'}}
let vi=0;
function showSpace(i){vi=i;const s=SPACES[i],card=$('vxCard');
 [...$('vxChips').children].forEach((b,k)=>{b.classList.toggle('on',k===i);b.setAttribute('aria-selected',k===i)});
 card.classList.remove('swap');void card.offsetWidth;card.classList.add('swap');
 $('vxCity').textContent=s.city;$('vxName').textContent=s.name;$('vxAddr').textContent=s.addr;
 $('vxHours').textContent=s.hours||'Varies by space. Please call ahead';
 const o=openState(s);$('vxStatus').textContent=o.t;$('vxStatus').className='vx-status '+o.c;
 const q=encodeURIComponent(s.map);$('vxDir').href='https://www.google.com/maps/dir/?api=1&destination='+q;
 $('vxCall').href='tel:'+s.phone;$('vxCall').textContent='Call '+s.phoneTxt;
 const f=$('vxMap');f.classList.add('fade');setTimeout(()=>{f.src='https://www.google.com/maps?q='+q+'&z=16&output=embed'},180);f.onload=()=>f.classList.remove('fade');
 $('vxPin').textContent='★ '+s.name}
SPACES.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.innerHTML='<b>'+s.city.split(' · ')[0]+'</b><small>'+s.chip+'</small>';b.onclick=()=>showSpace(i);$('vxChips').appendChild(b)});
showSpace(0);
// Contact directory carousel
const tr=$('cxTrack');
SPACES.forEach((s,i)=>{const c=document.createElement('article');c.className='cx-card'+(i===0?' home':'');
 c.innerHTML=(s.tag?'<span class="cx-tag">★ '+s.tag+'</span>':'')+'<small>'+s.city+'</small><h3>'+s.name+'</h3>'+
 '<a href="tel:'+s.phone+'"><i>☎</i>'+s.phoneTxt+'</a>'+
 '<a href="mailto:'+s.email+'"><i>✉</i><span>'+s.email+'</span></a>'+
 '<div class="cx-row"><a class="cx-link" href="'+s.web+'" target="_blank" rel="noopener">Page ↗</a><button type="button" class="cx-copy" data-e="'+s.email+'">Copy email</button></div>';tr.appendChild(c)});
tr.addEventListener('click',e=>{const b=e.target.closest('.cx-copy');if(!b)return;navigator.clipboard&&navigator.clipboard.writeText(b.dataset.e);b.textContent='Copied ✓';setTimeout(()=>b.textContent='Copy email',1600)});
const stepW=()=>(tr.firstElementChild?.offsetWidth||240)+14;
$('cxPrev').onclick=()=>tr.scrollBy({left:-stepW(),behavior:'smooth'});$('cxNext').onclick=()=>tr.scrollBy({left:stepW(),behavior:'smooth'});
// Swipes inside these carousels should not change slides
[tr,$('vxChips')].forEach(el=>{el.addEventListener('touchstart',e=>e.stopPropagation(),{passive:true});el.addEventListener('touchend',e=>e.stopPropagation())});
// Contact form
const tps=['General','Visit & tours','Programs','Study in the U.S.','Partnerships'];let topic=tps[0];
tps.forEach((t,i)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.className=i?'':'on';b.onclick=()=>{topic=t;[...$('cxTopics').children].forEach(x=>x.classList.toggle('on',x===b))};$('cxTopics').appendChild(b)});
SPACES.forEach(s=>{const o=document.createElement('option');o.value=s.email;o.textContent=s.name+' ('+s.city.split(' · ')[0]+')';$('cfBranch').appendChild(o)});
$('cxForm').addEventListener('submit',e=>{e.preventDefault();const f=e.target;let ok=true;
 ['cfName','cfEmail','cfMsg'].forEach(id=>{const el=$(id),v=el.checkValidity();el.parentNode.classList.toggle('bad',!v);if(!v)ok=false});
 if(!ok){f.classList.remove('shake');void f.offsetWidth;f.classList.add('shake');return}
 const body=$('cfMsg').value+'\n\n— '+$('cfName').value+' ('+$('cfEmail').value+')';
 location.href='mailto:'+$('cfBranch').value+'?subject='+encodeURIComponent('['+topic+'] Message from the website')+'&body='+encodeURIComponent(body);
 $('cxDone').hidden=false});

render();
render();
