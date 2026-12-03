{
/* ---------- stage scaling ---------- */
const stage=document.getElementById('stage');
function fit(){const s=Math.min(innerWidth/1920,innerHeight/1080);stage.style.transform=`translate(${(innerWidth-1920*s)/2}px,${(innerHeight-1080*s)/2}px) scale(${s})`}
addEventListener('resize',fit);fit();

/* ---------- icons ---------- */
const P={
chat:'<path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-9l-4.5 3.5V17H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/><path d="M7.5 9.5h9M7.5 12.5h6"/>',
bell:'<path d="M6 9a6 6 0 1 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/>',
x:'<path d="M6 6l12 12M18 6L6 18"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',down:'<path d="M6 9l6 6 6-6"/>',left:'<path d="M15 6l-6 6 6 6"/>',right:'<path d="M9 6l6 6-6 6"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="M20.5 20.5L16 16"/>',filter:'<path d="M3.5 5h17l-6.5 7.5V19l-4 1.5v-8z"/>',
expand:'<path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/>',collapse:'<path d="M4 14h6v6M10 14l-7 7M20 10h-6V4M14 10l7-7"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',plus:'<path d="M12 5v14M5 12h14"/>',check:'<path d="M20 6L9 17l-5-5"/>',
users:'<path d="M16 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20"/><circle cx="9" cy="7.5" r="3.5"/><path d="M22 20v-1.5a3.5 3.5 0 0 0-2.6-3.4M15.5 4.2a3.5 3.5 0 0 1 0 6.6"/>',
act:'<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',doc:'<path d="M14 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8z"/><path d="M14 2.5V8h5.5M8.5 13.5h7M8.5 17H13"/>',
grid:'<rect x="3" y="3" width="7" height="10" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="17" width="7" height="4" rx="1.5"/>',
bars:'<path d="M6 10v9M12 5v14M18 10v9"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68 1.65 1.65 0 0 0 10 3.17V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
clip:'<path d="M6 17.5V5a2 2 0 0 1 2-2h8"/><rect x="9" y="6.5" width="11" height="15" rx="2"/><path d="M12 11h5M12 14h5M12 17h5"/>',
db:'<path d="M14.4 14.4L9.6 9.6M18.66 21.49a2 2 0 1 1-2.83-2.83l-1.77 1.77a2 2 0 1 1-2.83-2.83l6.36-6.36a2 2 0 1 1 2.83 2.83l-1.77 1.77a2 2 0 1 1 2.83 2.83zM21.5 21.5l-1.4-1.4M3.9 3.9L2.5 2.5M6.4 12.77a2 2 0 1 1-2.83-2.83l1.77-1.77a2 2 0 1 1-2.83-2.83l2.83-2.83a2 2 0 1 1 2.83 2.83l1.77-1.77a2 2 0 1 1 2.83 2.83z"/>',
phone:'<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 18h3"/>',
globe:'<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5a14.5 14.5 0 0 1 0 19 14.5 14.5 0 0 1 0-19z"/>',
msg:'<path d="M4.5 4h15a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H14l-2 3-2-3H4.5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="M7 9h10M7 12.5h6.5"/>',
leaf:'<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.4 5.1-6"/>',
swap:'<path d="M17 2l4 4-4 4M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v1a4 4 0 0 1-4 4H3"/>',
cal:'<rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>',
wa:'<path d="M3.5 20.5l1.3-4A8.5 8.5 0 1 1 8 19.6z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .9a5 5 0 0 1-2.3-2.3l.9-1-1-2z"/>',
mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/>',spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>'};
const I=(n,s=22,extra='')=>`<svg class="svgi" style="width:${s}px;height:${s}px" viewBox="0 0 24 24" ${extra}>${P[n]}</svg>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const av=(i,s)=>`<span class="av" style="width:${s}px;height:${s}px;background-size:${13*s}px ${s}px;background-position:${-i*s}px 0"></span>`;

/* ---------- data ---------- */
const NOW=new Date(2026,10,16,11,5);
const sameDay=(a,b)=>a.getFullYear()==b.getFullYear()&&a.getMonth()==b.getMonth()&&a.getDate()==b.getDate();
const addD=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const MN=['January','February','March','April','May','June','July','August','September','October','November','December'];
const DN=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const WEEK=[ // Monday..Sunday
[['06:00','Early Strength'],['07:00','Pilates Basics'],['09:30','HIIT Circuit'],['12:30','Lunch Pilates'],['14:00','Strength & Conditioning'],['16:30','HIIT Burn'],['18:30','Evening Pilates'],['20:00','Strength Basics']],
[['06:30','Morning Strength'],['08:00','Pilates Basics'],['10:00','HIIT Express'],['12:30','Lunch Pilates'],['17:00','Strength Foundations'],['19:00','Evening HIIT'],['20:30','Pilates Flow']],
[['06:30','Sunrise Strength'],['09:00','Mat Pilates'],['12:00','HIIT Express'],['15:00','Lunch Pilates'],['18:00','Strength Clinic'],['19:30','HIIT Burn'],['20:30','Pilates Flow']],
[['06:00','Early Strength'],['07:30','Reformer Pilates'],['09:30','HIIT Circuit'],['12:00','Core Pilates'],['17:30','Strength Foundations'],['19:00','Evening HIIT'],['20:30','Pilates Stretch']],
[['07:00','Morning Strength'],['08:30','Pilates Basics'],['09:00','HIIT Express'],['11:30','Strength & Conditioning'],['13:00','HIIT Burn'],['15:00','Evening Pilates']],
[['07:30','Weekend Strength'],['09:00','Pilates Flow'],['10:00','HIIT Bootcamp'],['12:00','Lunch Pilates'],['16:00','Strength Basics'],['18:00','Sunset HIIT']],
[['07:00','Easy Pilates'],['09:30','Strength Basics'],['11:00','HIIT Express'],['13:00','Pilates Stretch'],['17:30','Strength Foundations'],['19:00','Evening HIIT'],['20:30','Recovery Pilates']]];
const cat=n=>/HIIT/.test(n)?'HIIT':/Pilates/.test(n)?'Pilates':'Strength';
const dayClasses=d=>WEEK[(d.getDay()+6)%7].map(([t,n],i)=>{const [h,m]=t.split(':');const at=new Date(d.getFullYear(),d.getMonth(),d.getDate(),+h,+m);return{id:`${d.toDateString()}|${t}`,t,n,cat:cat(n),at,people:9+((d.getDate()*3+i*5)%8),past:at<NOW}});
const C=[
{id:'noa',n:'Noa Cohen',a:0,pv:'I felt pain after training',tm:'10:48',un:1,ch:'WhatsApp',since:'March 2025',prog:'Strength Foundations',
 thread:[['day','Mon, 9 Nov'],['in','Leg day done! The squats felt heavy today.'],['out','Great work! Same weight next week.'],['day','Yesterday'],['out','How did today’s workout feel?'],['day','Today · 10:48'],['in','I felt pain after training, mostly in my lower back.']],
 notes:[['leaf','#1fe85c','Vegetarian','No meat or fish — plant-based protein in her plan'],['swap','#ffb83f','Switched program a week ago','Moved to Strength Foundations · 26 Nov']],
 upd:{trained:4,meals:true,finish:'On track to finish in ~1 month',finishSub:'If she keeps this pace, she completes her current program by early January',pct:75}},
{id:'daniel',n:'Daniel Levy',a:1,pv:'Can we change the time?',tm:'09:15',un:1,ch:'Email',thread:[['day','Today · 09:15'],['in','Hi! Can we change the time of Wednesday’s session? 18:00 is hard for me.']]},
{id:'maya',n:'Maya Bar',a:2,pv:'I hit a new squat record!',tm:'08:40',un:1,ch:'WhatsApp',thread:[['day','Today · 08:40'],['in','I hit a new squat record! 85 kg 🎉']]},
{id:'yossi',n:'Yossi Mizrahi',a:3,pv:'I’ve missed a few sessions.',tm:'Monday',ch:'FitPros',missed:{cls:'Morning Strength · 06:30',mode:'pulse'},thread:[['day','Monday'],['in','I’ve missed a few sessions. Work has been crazy.'],['out','No worries, let’s get you back on track.']]},
{id:'tamar',n:'Tamar Dovrat',a:4,pv:'Ready for my first session!',tm:'Sunday',ch:'Email',thread:[['day','Sunday'],['in','Ready for my first session!']]},
{id:'shira',n:'Shira Katz',a:5,pv:'See you on Thursday',tm:'Sun',ch:'WhatsApp',thread:[['day','Sunday'],['out','Thursday 07:30 Reformer Pilates works?'],['in','See you on Thursday']]},
{id:'omer',n:'Omer Levi',a:6,pv:'I finished my program',tm:'Sat',ch:'FitPros',thread:[['day','Saturday'],['in','I finished my program']]},
{id:'yael',n:'Yael Mizrahi',a:7,pv:'Thanks for the warm-up tips',tm:'Sat',ch:'WhatsApp',thread:[['day','Saturday'],['in','Thanks for the warm-up tips']]},
{id:'eitan',n:'Eitan Perez',a:8,pv:'Can you share the new plan?',tm:'Fri',ch:'Email',thread:[['day','Friday'],['in','Can you share the new plan?']]},
{id:'dana',n:'Dana Halevi',a:9,pv:'The new schedule works for me',tm:'Fri',ch:'WhatsApp',thread:[['day','Friday'],['in','The new schedule works for me']]},
{id:'tal',n:'Tal Azulay',a:10,pv:'Thanks, see you next week',tm:'Thu',ch:'FitPros',thread:[['day','Thursday'],['in','Thanks, see you next week']]},
{id:'amit',n:'Amit Ron',a:11,pv:'Got it, thank you',tm:'Thu',ch:'Email',missed:{cls:'HIIT Burn · 16:30 yesterday',mode:'ghost'},thread:[['day','Thursday'],['out','New program is in the app.'],['in','Got it, thank you']]}];
const MORE=['Lior Ben-David','Roni Gal','Itay Cohen','Neta Shani','Avi Friedman','Michal Tal','Gil Paz','Hila Raz','Ofer Levin','Shani Dahan','Yuval Segal','Keren Adler','Nir Golan','Adi Weiss','Eden Mor','Liat Baron','Omri Katz','Tamar Ben-Ami','Ariel Sasson'];
const ALL=[...C.map(c=>({n:c.n,a:c.a,ch:c.ch})),...MORE.map((n,i)=>({n,ch:['WhatsApp','Email','FitPros'][i%3]}))];
const T=[['No template','','#9aa3ae','Write your own message. Pick a folder to start from a template.'],
['Injury','Check-in after injury','#ff6b6b','Sorry you’re hurting. Make sure you rest and take it easy this week. Feel better soon!'],
['Cancelled','Session cancelled','#73a0ff','Unfortunately, this session is cancelled. I’d like to see you at the next class.'],
['Keep going','Keep going','#ffc94d','You’re doing great, keep showing up. The progress is real.'],
['PR','Celebrate a PR','#1fe85c','Congrats on your new personal record this week. Proud of you!'],
['Holiday','Holiday schedule','#b380ff','Happy holidays! The studio is closed over the holiday, and new times are now available. Wishing you a restful break!']];
const missedMsg=c=>`Hi ${c.n.split(' ')[0]}, we missed you at ${c.missed.cls.split(' ·')[0]}. Everything okay? Want me to save you a spot at the next one?`;

/* ---------- state ---------- */
const S={theme:(()=>{try{return localStorage.getItem('fp-theme')||'dark'}catch(e){return 'dark'}})(),rail:false,railMode:'inbox',q:'',menu:false,notif:false,chat:null,min:false,tpl:false,folder:0,draft:{},sched:null,schedPop:false,
panel:null,// 'cal' | 'clients' | 'compose' | 'done'
day:new Date(NOW),filter:'All',fmenu:false,sel:new Set(),selClients:new Set(),cq:'',bcTo:null,bcText:'',
xcal:false,xview:'Week',anchor:new Date(NOW),vmenu:false,editor:null,broadcasts:[],toast:''};
const unreadTotal=()=>C.filter(c=>c.un).length;

/* ---------- render ---------- */
const PROPI=document.getElementById('propi-src').innerHTML;
document.documentElement.style.setProperty('--wall',`url("data:image/svg+xml;utf8,${encodeURIComponent(PROPI.replace(/fill="[^"]*"/g,'fill="none"').replace('<svg','<svg stroke="white" stroke-width="1.2"').replace(/class="[^"]*"/g,''))}")`);
function dash(){const navs=[['grid',190,1],['users',232],['bars',274],['gear',316],['doc',400],['clip',442],['db',484],['phone',568],['globe',610],['msg',652]];
return `<div class="bgfx"><div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div></div>
<aside class="side"><div class="logo">${I('db',24,'style="color:#fff"')}</div><div class="coach">${av(12,38)}<span class="free">FREE</span></div>
${navs.map(([n,y,on])=>`<button class="nav${on?' on':''}" style="top:${y*1.125-22}px" aria-label="${n}">${I(n,22)}</button>`).join('')}</aside>
<main class="dash"><div class="propi-wrap">${PROPI}</div>
<div class="hdr-actions"><button class="ibtn theme" data-a="theme" aria-label="${S.theme==='light'?'Switch to dark mode':'Switch to light mode'}" title="${S.theme==='light'?'Dark mode':'Light mode'}">${I(S.theme==='light'?'moon':'sun',22)}</button>
<button class="ibtn" data-a="notif" aria-label="Notifications">${I('bell',24)}<span class="badge">3</span></button>
<button class="ibtn" data-a="openInbox" aria-label="Messages">${I('chat',24)}${unreadTotal()?`<span class="badge">${unreadTotal()}</span>`:''}</button></div>
<div class="stats glass"><span class="it">${I('users',18)}3 New Clients<span class="up">+50%</span></span><i class="sep"></i><span class="it">${I('act',18)}86 Workouts Completed<span class="up">+12%</span></span><i class="sep"></i><span class="it">${I('doc',18)}5 Programs Shared<span class="up">+25%</span></span></div>
<div class="sec-t" style="left:111px;top:205px">Weekly Report<span class="pro">★ PRO</span></div><div class="sec-s" style="left:111px;top:240px">How your clients are doing this week</div>
<button class="sec-s" style="right:80px;top:226px;color:var(--ink);font-weight:600">View full report →</button>
<section class="wr glass"><div class="metrics"><div><b>24</b><small>Active Clients</small><i>of 30 total</i></div><div><b>86</b><small>Total Workouts</small></div><div><b>365,500</b><small>Total Volume · kg</small></div><div><b>9</b><small>Personal Records</small></div></div>
<div class="perf-t">Top Performers</div><div class="perf">${[['Maya Bar',2,'6 workouts · 2 PRs'],['Daniel Levy',1,'5 workouts · 1 PR'],['Shira Katz',5,'5 workouts']].map(([n,a,s],i)=>`<div class="pc"><span class="rank">0${i+1}</span>${av(a,36)}<div><b>${n}</b><small>${s}</small></div></div>`).join('')}</div></section>
<div class="sec-t" style="left:111px;top:562px">This Month’s Progress</div><div class="sec-s" style="left:111px;top:598px">Track your coaching impact and client engagement</div>
<section class="goals glass"><div class="card-t">Your Goals</div>
<div class="goal"><div class="h">${I('act',17,'style="color:#73a0ff"')}Client Workouts</div><div class="track"><i style="width:64%;background:var(--g)"></i></div><div class="f"><span>191 / 300</span><span style="color:var(--g)">64%</span></div></div>
<div class="goal"><div class="h">${I('users',17,'style="color:#fbbf24"')}Active Clients</div><div class="track"><i style="width:80%;background:#fbbf24"></i></div><div class="f"><span>24 / 30</span><span style="color:#fbbf24">80%</span></div></div></section>
<section class="act glass"><div class="card-t">Recent Activity</div>
${[['Noa Cohen logged Full Body Basics · Week 2 · Day 1','Mon 16 Nov 2026 · 1 hour ago'],['Maya Bar set a new PR · Back Squat 85 kg','Mon 16 Nov 2026 · 3 hours ago'],['Daniel Levy logged Upper Body Push · Week 4 · Day 1','Sun 15 Nov 2026 · Yesterday']].map(([a,b])=>`<div class="arow"><i></i><div><b>${a}</b><small>${b}</small></div></div>`).join('')}</section>
${S.notif?notifPanel():''}</main>`}
function notifPanel(){return `<div class="npanel" role="dialog" aria-label="Needs attention"><div class="np-h">Needs attention<button class="xbtn" data-a="notif" aria-label="Close">${I('x',15)}</button></div>
<div class="nitem"><div><b>Noa Cohen reported pain</b><small>Reported after Monday’s session</small></div><button class="btn g" data-a="openChat" data-id="noa">Message</button></div>
<div class="nitem"><div><b>${unreadTotal()} unread messages</b><small>From ${C.filter(c=>c.un).map(c=>c.n.split(' ')[0]).join(', ').replace(/, ([^,]*)$/,' and $1')||'—'}</small></div><button class="btn gl" data-a="openInbox">Open inbox</button></div>
<div class="nitem"><div><b>Hanukkah schedule</b><small>Let clients know the holiday hours</small></div><button class="btn gl" data-a="draftHoliday">Draft update</button></div></div>`}

function rail(){if(!S.rail)return'';
if(S.railMode==='client'&&S.chat)return clientPanel(C.find(c=>c.id===S.chat));
const q=S.q.toLowerCase();const list=C.filter(c=>c.n.toLowerCase().includes(q));
return `<aside class="rail"><div class="rail-h">${I('chat',24)}<span class="grow">Messages</span><button class="ib" data-a="closeInbox" aria-label="Close inbox">${I('x',20)}</button></div>
<div class="row-b"><b>Inbox</b><button class="btn g" data-a="menu">New message</button></div>
<label class="search">${I('search',17,'style="color:var(--mu2)"')}<input id="q" placeholder="Search clients…" value="${esc(S.q)}" autocomplete="off"></label>
<div class="convs">${S.broadcasts.filter(b=>b.n.toLowerCase().includes(q)).map(b=>`<div class="conv read bc"><span class="av" style="width:40px;height:40px">${I(b.icon,20)}</span><div class="tx"><b>${esc(b.n)}</b><small>${esc(b.pv)}</small></div><span class="tm">${b.tm}</span></div>`).join('')}
${list.map(c=>`<button class="conv ${c.un?'unread':'read'}" data-a="openChat" data-id="${c.id}">${av(c.a,40)}<div class="tx"><b>${c.n}</b><small>${esc(c.pv)}</small></div><span class="tm">${c.tm}</span>${c.un?`<span class="cnt">${c.un}</span>`:''}</button>`).join('')||'<div class="empty">No clients match “'+esc(S.q)+'”</div>'}</div>
${S.menu?`<div class="menu"><button data-a="byCal">${I('cal',20,'style="color:var(--g)"')}<span><b>By calendar</b><small>Message one class or a whole day</small></span></button><button data-a="byClients">${I('users',20,'style="color:var(--g)"')}<span><b>By clients</b><small>Pick people or everyone</small></span></button></div>`:''}</aside>`}
function clientPanel(c){const u=c.upd||{trained:2+(c.a%3),meals:c.a%2==0,finish:'Program in progress',finishSub:'Keeps a steady weekly rhythm',pct:30+c.a*5};
const notes=c.notes||[['doc','#73a0ff','No notes yet','Add a note to remember what matters for '+c.n.split(' ')[0]]];
return `<aside class="rail"><div class="cp"><div class="top"><button class="back" data-a="backInbox">${I('left',18)}Inbox</button></div>
<div class="prof">${av(c.a,92)}<h3>${c.n}</h3><p>Client since ${c.since||'2025'} · ${c.prog||'Strength Basics'} · ${c.ch}</p></div>
<div class="lab">NOTES</div>${notes.map(([ic,col,t,s])=>`<div class="ncard"><span class="ic" style="background:${col}22;color:${col}">${I(ic,19)}</span><div><b>${t}</b><small>${s}</small></div></div>`).join('')}
<div class="lab">UPDATES</div>
${c.missed?`<div class="ncard"><span class="ic" style="background:#ffb83f22;color:#ffb83f">${I('clock',19)}</span><div><b>Missed ${c.missed.cls.split(' ·')[0]}</b><small>${c.missed.cls}</small></div></div>`:''}
<div class="ncard"><span class="ic" style="background:#1fe85c22;color:#1fe85c">${I('db',19)}</span><div><b>Trained ${u.trained} times this week</b><div class="dots">${Array.from({length:7},(_, i)=>`<i class="${i<u.trained?'on':''}"></i>`).join('')}</div></div></div>
<div class="ncard"><span class="ic" style="background:#1fe85c22;color:#1fe85c">${I('check',19)}</span><div><b>${u.meals?'Ate according to her plan':'Meal log incomplete'}</b><small>${u.meals?'Logged meals match the nutrition plan':'Two days without a meal log'}</small></div></div>
<div class="ncard"><span class="ic" style="background:#1fe85c22;color:#1fe85c">${I('act',19)}</span><div style="flex:1"><b>${u.finish}</b><small>${u.finishSub}</small><div class="prog"><i style="width:${u.pct}%"></i></div></div></div></div></aside>`}

function chat(){if(!S.chat)return'';const c=C.find(x=>x.id===S.chat);const d=S.draft[c.id]||'';
const showGhost=c.missed&&c.missed.mode==='ghost'&&!d;const showPulse=c.missed&&c.missed.mode==='pulse'&&!d;
return `<section class="dock${S.min?' min':''}" aria-label="Chat with ${c.n}"><div class="dh"><button class="ib" data-a="closeChat" aria-label="Close">${I('x',18)}</button>${av(c.a,30)}<b>${c.n}</b><button class="ib" data-a="minChat" aria-label="${S.min?'Expand':'Minimize'}" style="transform:rotate(${S.min?180:0}deg)">${I('down',22)}</button></div>
${S.min?'':`<div class="thread" id="thread"><div class="wall"></div>${c.thread.map(([k,t,meta])=>k==='day'?`<div class="day">${esc(t)}</div>`:k==='sys'?`<div class="sys">! ${esc(t)}</div>`:`<div class="msg ${k}">${esc(t)}${meta?`<span class="meta">${esc(meta)}</span>`:''}</div>`).join('')}
${c.missed?`<div class="day">Today · 07:00</div><div class="sys">! ${c.n.split(' ')[0]} missed ${esc(c.missed.cls)}</div>`:''}</div>
${showPulse?`<button class="suggest pulse" data-a="useSuggest">${I('spark',16,'style="color:var(--g)"')}Suggested: missed-session check-in<span class="u">Use</span></button>`:''}
<div class="comp"><div class="reply">${showGhost?`<div class="ghost" data-a="useSuggest">${esc(missedMsg(c))}<br><span class="tag">✦ Suggested · click to use</span></div>`:`<textarea id="draft" rows="1" placeholder="Write a reply…" aria-label="Message">${esc(d)}</textarea>`}</div>
<div class="cbar"><button class="btn ${S.tpl?'out':''}" data-a="tpl">Templates</button><span class="grow"></span><button class="ib" data-a="schedPop" aria-label="Schedule send" style="background:rgba(var(--fg-rgb),.06)">${I('clock',19)}</button><button class="btn ${d.trim()?'g':''}" data-a="send" ${d.trim()?'':'disabled'}>${S.sched?'Schedule':'Send'}</button></div>
${S.sched?`<div style="font-size:12px;color:var(--g);margin-top:6px">⏱ Will send ${S.sched} · <button data-a="clearSched" style="color:var(--mu);text-decoration:underline">cancel</button></div>`:''}</div>
${S.schedPop?schedPop():''}`}</section>${!S.min?folders():''}`}
function schedPop(){const opts=['Later today · 18:00','Tomorrow · 08:00','Monday · 08:00'];return `<div class="pop"><div class="t">Schedule send</div>${opts.map(o=>`<button data-a="pickSched" data-v="${o}" class="${S.sched===o?'on':''}">${o}</button>`).join('')}<div class="t">Custom</div><input type="datetime-local" id="custom" value="2026-11-16T18:00"><button data-a="pickCustom" style="color:var(--g);font-weight:600">Set custom time</button></div>`}
function folders(){const pos=i=>({x:(i%3)*100,y:i<3?0:26});const a=S.folder;const order=[...T.keys()].filter(k=>k!==a).concat(a);
return `<div class="folders${S.tpl?'':' hide'}" aria-hidden="${!S.tpl}">${order.map(k=>{const [lab,title,col,txt]=T[k];const act=k===a;const p=pos(k);const bg=act?'var(--fold-on)':`color-mix(in srgb,var(--fold) ${100-k*3}%,var(--ink))`;
return `<button class="ftab" data-a="folder" data-i="${k}" style="left:${p.x}px;top:${p.y}px;background:${bg};${act?`border-color:${col};color:var(--ink)`:''};z-index:${act?20:k}"><i style="background:${col}"></i>${lab}</button>
<div class="fbody" style="background:${bg};border-color:${act?col:'var(--line)'};z-index:${act?19:k-1}">${act?`<h4>${title||'No template'}</h4><p>${esc(txt)}</p>${k?`<button class="btn g" data-a="useTpl" data-i="${k}">Use template</button>`:`<button class="btn" data-a="newTpl">+ New template</button>`}`:''}</div>`}).join('')}</div>`}

function calSmall(){const d=S.day;const lab=sameDay(d,NOW)?'Today':sameDay(d,addD(NOW,1))?'Tomorrow':sameDay(d,addD(NOW,-1))?'Yesterday':DN[d.getDay()];
const list=dayClasses(d).filter(c=>S.filter==='All'||c.cat===S.filter);const n=S.sel.size;
return `<section class="dock" aria-label="Calendar"><div class="dh"><button class="ib" data-a="closePanel" aria-label="Close">${I('x',18)}</button><b>Calendar</b><button class="ib" data-a="fmenu" aria-label="Filter classes" style="${S.filter!=='All'?'color:var(--g)':''}">${I('filter',19)}</button><button class="ib" data-a="xcal" aria-label="Expand calendar">${I('expand',19)}</button></div>
${S.fmenu?fmenu():''}
<div class="cal-h"><button class="ib" data-a="day" data-d="-1" aria-label="Previous day">${I('left',20)}</button><div><b>${lab}</b><small>${DN[d.getDay()]}, ${d.getDate()} ${MN[d.getMonth()]}</small></div><button class="ib" data-a="day" data-d="1" aria-label="Next day">${I('right',20)}</button></div>
<div class="classes" id="classes">${list.map(c=>`<button class="cls${c.past?' past':''}${S.sel.has(c.id)?' sel':''}" data-a="selCls" data-id="${c.id}" data-now="${!c.past&&!list.find(x=>!x.past&&x.at<c.at)?1:0}"><span class="t">${c.t}</span><b>${c.n}</b><span class="chk">${S.sel.has(c.id)?I('check',14):''}</span></button>`).join('')||'<div class="empty">No classes</div>'}</div>
<div class="foot"><span class="grow">${n} selected</span><button class="btn" data-a="selAll">Select all</button><button class="btn ${n?'g':''}" data-a="calNext" ${n?'':'disabled'}>Next</button></div></section>`}
function fmenu(){return `<div class="fmenu">${['All','Strength','Pilates','HIIT'].map(f=>`<button data-a="setFilter" data-v="${f}">${f==='All'?'All classes':f}${S.filter===f?I('check',16,'style="color:var(--g)"'):''}</button>`).join('')}</div>`}

function xcal(){if(!S.xcal)return'';const a=S.anchor,v=S.xview;let title,body;
if(v==='Week'){const mon=addD(a,-((a.getDay()+6)%7));const sun=addD(mon,6);title=`${mon.getDate()}–${sun.getDate()} ${MN[sun.getMonth()]} ${sun.getFullYear()}`;
 body=`<div class="week">${Array.from({length:7},(_,i)=>{const d=addD(mon,i);const cs=dayClasses(d).filter(c=>S.filter==='All'||c.cat===S.filter);return `<div class="col${sameDay(d,NOW)?' today':''}"><h5>${DN[d.getDay()]} ${d.getDate()}</h5>${cs.map(c=>`<button class="wc${c.past?' past':''}${S.sel.has(c.id)?' sel':''}" data-a="selCls" data-id="${c.id}"><span class="t">${c.t}</span><b>${c.n}</b></button>`).join('')}</div>`}).join('')}</div>`}
else if(v==='Month'){title=`${MN[a.getMonth()]} ${a.getFullYear()}`;const first=new Date(a.getFullYear(),a.getMonth(),1);const st=addD(first,-((first.getDay()+6)%7));const last=new Date(a.getFullYear(),a.getMonth()+1,0);const rows=Math.ceil((((first.getDay()+6)%7)+last.getDate())/7);
 body=`<div class="month" style="grid-template-rows:22px repeat(${rows},1fr)">${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(x=>`<div class="mh">${x}</div>`).join('')}${Array.from({length:rows*7},(_,i)=>{const d=addD(st,i);const inM=d.getMonth()===a.getMonth();let cs=dayClasses(d).filter(c=>S.filter==='All'||c.cat===S.filter);if(sameDay(d,NOW))cs=cs.filter(c=>!c.past);const pastD=d<new Date(NOW.getFullYear(),NOW.getMonth(),NOW.getDate());
 return `<button class="mday${sameDay(d,NOW)?' today':''}${!inM?' out':pastD?' past':''}" data-a="toWeek" data-t="${d.getTime()}"><span class="n">${d.getDate()}</span>${inM?cs.slice(0,3).map(c=>`<span class="mc"><i>${c.t}</i>${c.n}</span>`).join('')+(cs.length>3?`<span class="more">+${cs.length-3} more</span>`:''):''}</button>`}).join('')}</div>`}
else{title=String(a.getFullYear());body=`<div class="year">${MN.map((m,mi)=>{const f=new Date(a.getFullYear(),mi,1),l=new Date(a.getFullYear(),mi+1,0);const off=(f.getDay()+6)%7;let cnt=0;for(let x=1;x<=l.getDate();x++)cnt+=dayClasses(new Date(a.getFullYear(),mi,x)).filter(c=>S.filter==='All'||c.cat===S.filter).length;
 const pm=l<NOW;const cur=a.getFullYear()===NOW.getFullYear()&&mi===NOW.getMonth();
 return `<button class="ym${pm?' pastm':''}${cur?' cur':''}" data-a="toMonth" data-m="${mi}"><div class="hh">${m}<small>${cnt} classes</small></div><div class="g">${'MTWTFSS'.split('').map(x=>`<span class="w">${x}</span>`).join('')}${'<span></span>'.repeat(off)}${Array.from({length:l.getDate()},(_,x)=>{const d=new Date(a.getFullYear(),mi,x+1);return `<span class="${sameDay(d,NOW)?'td':d<NOW?'p':''}">${x+1}</span>`}).join('')}</div></button>`}).join('')}</div>`}
const n=S.sel.size;
return `<section class="xcal" aria-label="Calendar expanded"><div class="xh"><span class="grow">Calendar</span><button class="ib" data-a="xcal" aria-label="Collapse calendar">${I('collapse',20)}</button></div>
<div class="xnav"><span></span><div class="c"><button class="ib" data-a="shift" data-d="-1" aria-label="Previous">${I('left',22)}</button><span>${title}</span><button class="ib" data-a="shift" data-d="1" aria-label="Next">${I('right',22)}</button></div>
<div class="r"><button class="ib" data-a="fmenu" aria-label="Filter" style="${S.filter!=='All'?'color:var(--g)':''}">${I('filter',20)}</button>${S.fmenu?fmenu().replace('class="fmenu"','class="fmenu" style="right:150px;top:46px"'):''}<button class="vbtn" data-a="vmenu">${v}${I('down',18,'style="color:var(--ink)"')}</button>${S.vmenu?`<div class="vmenu">${['Week','Month','Year'].map(x=>`<button class="${x===v?'on':''}" data-a="setView" data-v="${x}">${x}</button>`).join('')}</div>`:''}</div></div>
${body}${n?`<div class="xfoot">${n} class${n>1?'es':''} selected<button class="btn" data-a="clearSel">Clear</button><button class="btn g" data-a="calNext">Message them</button></div>`:''}</section>`}

function clientsPanel(){const q=S.cq.toLowerCase();const list=ALL.map((c,i)=>({...c,i})).filter(c=>c.n.toLowerCase().includes(q));const n=S.selClients.size;const cols=['#1fe85c','#73a0ff','#ffc94d','#ff8f8f','#b380ff'];
return `<section class="dock" aria-label="Choose clients"><div class="dh"><button class="ib" data-a="closePanel" aria-label="Close">${I('x',18)}</button><b>Message clients</b></div>
<label class="search" style="margin-top:12px">${I('search',17,'style="color:var(--mu2)"')}<input id="cq" placeholder="Search ${ALL.length} clients…" value="${esc(S.cq)}" autocomplete="off"></label>
<div class="clist">${list.map(c=>`<button class="crow${S.selClients.has(c.i)?' sel':''}" data-a="selClient" data-i="${c.i}">${c.a!=null?av(c.a,34):`<span class="ini" style="background:${cols[c.i%5]}">${c.n.split(' ').map(x=>x[0]).join('')}</span>`}<b>${esc(c.n)}</b><span class="chk">${S.selClients.has(c.i)?I('check',14):''}</span></button>`).join('')}</div>
<div class="foot"><span class="grow">${n} selected</span><button class="btn" data-a="selAllClients">${n===ALL.length?'Clear':'Select all'}</button><button class="btn ${n?'g':''}" data-a="clientsNext" ${n?'':'disabled'}>Next</button></div></section>`}
function composePanel(){const b=S.bcTo;const counts={WhatsApp:0,Email:0,FitPros:0};b.people.forEach(p=>counts[p.ch]++);
return `<section class="dock" aria-label="New message"><div class="dh"><button class="ib" data-a="${b.kind==='classes'?'byCal':'byClients'}" aria-label="Back">${I('left',18)}</button><b>New message</b><button class="ib" data-a="closePanel" aria-label="Close">${I('x',18)}</button></div>
<div class="to"><div>To · ${esc(b.title)}<small>${esc(b.sub)}</small></div><span class="btn" style="height:30px;display:flex;align-items:center;gap:6px;font-size:13px">${I('users',15)}${b.people.length}</span></div>
<div class="chs"><span>${I('wa',16,'style="color:#25d366"')}${counts.WhatsApp}</span><span>${I('mail',16,'style="color:#73a0ff"')}${counts.Email}</span><span>${I('phone',16,'style="color:var(--g)"')}${counts.FitPros}</span><span style="color:var(--mu)">Each person receives a private message</span></div>
<div class="bigbox"><textarea id="bc" placeholder="Write your message… use {first_name} to personalise">${esc(S.bcText)}</textarea></div>
<div class="comp"><div class="cbar"><button class="btn ${S.tpl?'out':''}" data-a="tpl">Templates</button><span class="grow"></span><button class="ib" data-a="schedPop" aria-label="Schedule send" style="background:rgba(var(--fg-rgb),.06)">${I('clock',19)}</button><button class="btn ${S.bcText.trim()?'g':''}" data-a="sendBc" ${S.bcText.trim()?'':'disabled'}>${S.sched?'Schedule':'Send'}</button></div>
${S.sched?`<div style="font-size:12px;color:var(--g);margin-top:6px">⏱ Will send ${S.sched} · <button data-a="clearSched" style="color:var(--mu);text-decoration:underline">cancel</button></div>`:''}</div>${S.schedPop?schedPop():''}</section>${folders()}`}
function donePanel(){const b=S.done;return `<section class="dock"><div class="dh"><b>Sent</b><button class="ib" data-a="closePanel" aria-label="Close">${I('x',18)}</button></div><div class="done"><div><div class="ok">${I(b.sched?'clock':'check',30)}</div><h4>${b.sched?'Scheduled':'Message sent'}</h4><p>${b.sched?`Will reach ${b.n} people ${b.sched}`:`Delivered privately to ${b.n} people`}<br>${esc(b.title)}</p><br><button class="btn g" data-a="closePanel">Back to inbox</button></div></div></section>`}

function editor(){if(!S.editor)return'';const e=S.editor;const cats=[['Injury & recovery','#ff6b6b'],['Schedule change','#73a0ff'],['Personal check-in','#1fe85c'],['Motivation','#ffc94d'],['Nutrition','#ff9f43']];
const prevTxt=(e.text||'').replace(/\{first_name\}/g,'Noa').replace(/\{last_session\}/g,'Monday’s session').replace(/\{next_session\}/g,'Wed 18 Nov at 18:00').replace(/\{coach_name\}/g,'Dafna');
return `<div class="scrim"><div class="modal" role="dialog" aria-label="New template"><h3>New template<button class="xbtn" data-a="closeEditor" aria-label="Close">${I('x',15)}</button></h3>
<div><div class="fld">Template name</div><input class="inp" id="tname" value="${esc(e.name)}" placeholder="e.g. Recovery check-in">
<div class="fld">Category</div><div class="chips">${cats.map(([c,col])=>`<button class="chip${e.cat===c?' on':''}" data-a="tcat" data-v="${c}"><span style="color:${col}">●</span> ${c}</button>`).join('')}</div>
<div class="fld">Message</div><div class="chips" style="margin-bottom:8px">${['first_name','last_session','next_session','coach_name'].map(v=>`<button class="var" data-a="tvar" data-v="${v}">+ ${v.replace('_',' ')}</button>`).join('')}</div>
<textarea class="inp" id="ttext" placeholder="Hi {first_name}, …">${esc(e.text)}</textarea></div>
<div><div class="fld">Preview</div><div class="prev"><div style="font-size:12px;color:var(--mu);margin-bottom:10px">Example for Noa Cohen</div><div class="msg out" style="max-width:100%">${esc(prevTxt||'Your message will appear here')}</div></div></div>
<div class="mrow"><button class="btn" data-a="closeEditor">Cancel</button><button class="btn g" data-a="saveTpl" ${e.name&&e.text?'':'disabled'}>Save template</button></div></div></div>`}

function render(){const keep=document.activeElement&&document.activeElement.id;const pos=keep&&document.activeElement.selectionStart;
const th=document.getElementById('thread');const atBottom=!th||th.scrollTop+th.clientHeight>=th.scrollHeight-20;
stage.innerHTML=dash()+rail()+(S.panel==='cal'?calSmall():S.panel==='clients'?clientsPanel():S.panel==='compose'?composePanel():S.panel==='done'?donePanel():chat())+xcal()+editor()+(S.toast?`<div class="toast">${esc(S.toast)}</div>`:'');
if(keep){const el=document.getElementById(keep);if(el){el.focus();try{el.setSelectionRange(pos,pos)}catch(e){}}}
const t=document.getElementById('thread');if(t&&atBottom)t.scrollTop=t.scrollHeight;
const dr=document.getElementById('draft');if(dr){dr.style.height='22px';dr.style.height=Math.min(96,dr.scrollHeight)+'px'}}
function toast(m){S.toast=m;render();clearTimeout(toast.t);toast.t=setTimeout(()=>{S.toast='';render()},2600)}
function scrollToNow(){const el=document.querySelector('#classes [data-now="1"]');const box=document.getElementById('classes');if(el&&box)box.scrollTop=el.offsetTop-box.offsetTop-4;else if(box)box.scrollTop=0}

/* ---------- actions ---------- */
const A={
theme(){S.theme=S.theme==='light'?'dark':'light';document.documentElement.dataset.theme=S.theme;try{localStorage.setItem('fp-theme',S.theme)}catch(e){}},openInbox(){S.rail=true;S.railMode='inbox';S.notif=false;S.menu=false},closeInbox(){S.rail=false;S.chat=null;S.panel=null;S.xcal=false},
notif(){S.notif=!S.notif},menu(){S.menu=!S.menu},
openChat(el){const c=C.find(x=>x.id===el.dataset.id);c.un=0;S.chat=c.id;S.rail=true;S.railMode='client';S.min=false;S.tpl=false;S.folder=0;S.panel=null;S.sched=null;S.schedPop=false;S.notif=false;S.menu=false;S.xcal=false},
backInbox(){S.railMode='inbox'},closeChat(){S.chat=null;S.railMode='inbox';S.tpl=false},minChat(){S.min=!S.min;S.tpl=false;S.schedPop=false},
tpl(){S.tpl=!S.tpl;S.schedPop=false},folder(el){S.folder=+el.dataset.i},
useTpl(el){const txt=T[+el.dataset.i][3];if(S.panel==='compose')S.bcText=txt.replace(/^Hi /,'Hi {first_name}, ');else S.draft[S.chat]=txt;S.tpl=false},
useSuggest(){const c=C.find(x=>x.id===S.chat);S.draft[c.id]=missedMsg(c)},
schedPop(){S.schedPop=!S.schedPop;S.tpl=false},pickSched(el){S.sched=el.dataset.v;S.schedPop=false},
pickCustom(){const v=document.getElementById('custom').value;if(v){const d=new Date(v);S.sched=`${DN[d.getDay()].slice(0,3)} ${d.getDate()} ${MN[d.getMonth()].slice(0,3)} · ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`}S.schedPop=false},
clearSched(){S.sched=null},
send(){const c=C.find(x=>x.id===S.chat);const t=(S.draft[c.id]||'').trim();if(!t)return;
 if(c.missed)c.missed=null;c.thread.push(['out',t,S.sched?`⏱ Scheduled · ${S.sched}`:'Now · '+c.ch]);c.pv=(S.sched?'Scheduled: ':'You: ')+t;c.tm='Now';S.draft[c.id]='';S.sched=null},
byCal(){S.panel='cal';S.menu=false;S.chat=null;S.railMode='inbox';S.tpl=false;S.sched=null;setTimeout(scrollToNow)},
byClients(){S.panel='clients';S.menu=false;S.chat=null;S.railMode='inbox';S.tpl=false;S.sched=null},
closePanel(){S.panel=null;S.sel.clear();S.selClients.clear();S.bcText='';S.tpl=false;S.sched=null;S.xcal=false},
fmenu(){S.fmenu=!S.fmenu},setFilter(el){S.filter=el.dataset.v;S.fmenu=false},
day(el){S.day=addD(S.day,+el.dataset.d);setTimeout(scrollToNow)},
selCls(el){const id=el.dataset.id;S.sel.has(id)?S.sel.delete(id):S.sel.add(id)},
selAll(){const ids=dayClasses(S.day).filter(c=>S.filter==='All'||c.cat===S.filter).map(c=>c.id);const all=ids.every(i=>S.sel.has(i));ids.forEach(i=>all?S.sel.delete(i):S.sel.add(i))},
clearSel(){S.sel.clear()},
calNext(){const ids=[...S.sel];const cls=ids.map(id=>{const [ds,t]=id.split('|');return dayClasses(new Date(ds)).find(c=>c.t===t)});const people=[];cls.forEach((c,k)=>{for(let i=0;i<c.people;i++)people.push(ALL[(i*7+k*3)%ALL.length])});
 S.bcTo={kind:'classes',title:cls.length===1?`${cls[0].t} ${cls[0].n}`:`${cls.length} classes`,sub:cls.length===1?`${DN[cls[0].at.getDay()]} ${cls[0].at.getDate()} ${MN[cls[0].at.getMonth()]} · ${people.length} participants · individual delivery`:`${people.length} participants · ${cls.map(c=>c.n).slice(0,2).join(', ')}${cls.length>2?'…':''}`,people};S.panel='compose';S.xcal=false;S.bcText=''},
selClient(el){const i=+el.dataset.i;S.selClients.has(i)?S.selClients.delete(i):S.selClients.add(i)},
selAllClients(){if(S.selClients.size===ALL.length)S.selClients.clear();else ALL.forEach((_,i)=>S.selClients.add(i))},
clientsNext(){const people=[...S.selClients].map(i=>ALL[i]);S.bcTo={kind:'clients',title:people.length===ALL.length?`All clients (${people.length})`:people.length===1?people[0].n:`${people.length} clients`,sub:people.slice(0,4).map(p=>p.n.split(' ')[0]).join(', ')+(people.length>4?` and ${people.length-4} more`:''),people};S.panel='compose';S.bcText=''},
draftHoliday(){S.notif=false;S.rail=true;S.railMode='inbox';S.chat=null;S.selClients=new Set(ALL.map((_,i)=>i));A.clientsNext();S.bcText=T[5][3]},
sendBc(){const b=S.bcTo;S.done={n:b.people.length,title:b.title,sched:S.sched};S.broadcasts.unshift({n:b.kind==='classes'?'Broadcast · Classes':'Broadcast · Clients',pv:(S.sched?'Scheduled · ':'Sent · ')+b.title,tm:S.sched?S.sched.split(' · ')[0]:'Now',icon:b.kind==='classes'?'cal':'users'});S.panel='done';S.sel.clear();S.selClients.clear();S.bcText='';S.sched=null;S.tpl=false},
xcal(){S.xcal=!S.xcal;S.vmenu=false;S.fmenu=false;S.anchor=new Date(S.day)},vmenu(){S.vmenu=!S.vmenu;S.fmenu=false},setView(el){S.xview=el.dataset.v;S.vmenu=false;S.anchor=new Date(NOW)},
shift(el){const d=+el.dataset.d,a=S.anchor;S.anchor=S.xview==='Week'?addD(a,7*d):S.xview==='Month'?new Date(a.getFullYear(),a.getMonth()+d,1):new Date(a.getFullYear()+d,0,1)},
toWeek(el){S.anchor=new Date(+el.dataset.t);S.xview='Week'},toMonth(el){S.anchor=new Date(S.anchor.getFullYear(),+el.dataset.m,1);S.xview='Month'},
newTpl(){S.editor={name:'',cat:'Personal check-in',text:''};S.tpl=false},closeEditor(){S.editor=null},
tcat(el){S.editor.cat=el.dataset.v},tvar(el){const ta=document.getElementById('ttext');const v=`{${el.dataset.v}}`;const s=ta.selectionStart??S.editor.text.length;S.editor.text=S.editor.text.slice(0,s)+v+S.editor.text.slice(s)},
saveTpl(){const e=S.editor;T.push([e.name.slice(0,11),e.name,'#1fe85c',e.text]);S.folder=T.length-1;S.editor=null;S.tpl=true;toast('Template saved')}};
const KEEP_MENUS=new Set(['menu','notif','fmenu','vmenu','schedPop','tcat','tvar','setFilter','setView']);
stage.addEventListener('click',e=>{const el=e.target.closest('[data-a]');
 if(!el){if(S.menu||S.fmenu||S.vmenu||S.schedPop||(S.notif&&!e.target.closest('.npanel'))){S.menu=S.fmenu=S.vmenu=S.schedPop=false;if(!e.target.closest('.npanel'))S.notif=false;render()}return}
 const a=el.dataset.a;if(!KEEP_MENUS.has(a)){S.menu=false;S.fmenu=false;S.vmenu=false;if(a!=='pickSched'&&a!=='pickCustom')S.schedPop=false}
 if(A[a]){A[a](el);render();if(a==='openChat'||a==='send'){const t=document.getElementById('thread');if(t)t.scrollTop=t.scrollHeight}}});
stage.addEventListener('input',e=>{const t=e.target;
 if(t.id==='q'){S.q=t.value;render()}else if(t.id==='cq'){S.cq=t.value;render()}
 else if(t.id==='draft'){S.draft[S.chat]=t.value;const btn=stage.querySelector('[data-a="send"]');btn.disabled=!t.value.trim();btn.classList.toggle('g',!!t.value.trim());t.style.height='22px';t.style.height=Math.min(96,t.scrollHeight)+'px'}
 else if(t.id==='bc'){S.bcText=t.value;const btn=stage.querySelector('[data-a="sendBc"]');btn.disabled=!t.value.trim();btn.classList.toggle('g',!!t.value.trim())}
 else if(t.id==='tname'){S.editor.name=t.value;stage.querySelector('[data-a="saveTpl"]').disabled=!(S.editor.name&&S.editor.text)}
 else if(t.id==='ttext'){S.editor.text=t.value;render()}});
stage.addEventListener('keydown',e=>{if(e.target.id==='draft'&&e.key==='Enter'&&!e.shiftKey){e.preventDefault();A.send();render()}
 if(e.key==='Escape'){S.menu=S.notif=S.fmenu=S.vmenu=S.schedPop=false;if(S.editor)S.editor=null;else if(S.tpl)S.tpl=false;render()}
 if(e.key==='Tab'&&S.chat&&!S.draft[S.chat]){const c=C.find(x=>x.id===S.chat);if(c.missed&&c.missed.mode==='ghost'){e.preventDefault();A.useSuggest();render()}}});
document.documentElement.dataset.theme=S.theme;
render();
}
