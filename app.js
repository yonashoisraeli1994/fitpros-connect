{
/* ---------- stage scaling ---------- */
const stage=document.getElementById('stage');
function fit(){const s=Math.min(innerWidth/1920,innerHeight/1080);stage.style.transform=`translate(${(innerWidth-1920*s)/2}px,${(innerHeight-1080*s)/2}px) scale(${s})`}
addEventListener('resize',fit);fit();

/* ---------- icons ---------- */
const P={
chat:'<path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-9l-4.5 3.5V17H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/><path d="M7.5 9.5h9M7.5 12.5h6"/>',
bell:'<path d="M6 9a6 6 0 1 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/>',
x:'<path d="M6 6l12 12M18 6L6 18"/>',plus:'<path d="M12 5v14M5 12h14"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',down:'<path d="M6 9l6 6 6-6"/>',left:'<path d="M15 6l-6 6 6 6"/>',right:'<path d="M9 6l6 6-6 6"/>',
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
const face=(c,s)=>c.a!=null?av(c.a,s):`<span class="av ini" style="width:${s}px;height:${s}px;font-size:${Math.round(s*.36)}px;background:${['#73a0ff','#ffc94d','#ff8f8f','#b380ff','var(--g)'][c.n.length%5]}">${c.n.split(' ').map(w=>w[0]).join('')}</span>`;
const av=(i,s)=>`<span class="av" style="width:${s}px;height:${s}px;background-size:${21*s}px ${s}px;background-position:${-i*s}px 0"></span>`;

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
{id:'noa',flag:'Reported lower-back pain after today’s session',n:'Noa Cohen',a:0,pv:'I felt pain after training',tm:'10:48',un:1,ch:'WhatsApp',since:'March 2025',prog:'Strength Foundations',
 thread:[['day','Mon, 9 Nov'],['in','Leg day done! The squats felt heavy today.'],['out','Great work! Same weight next week.'],['day','Yesterday'],['out','How did today’s workout feel?'],['day','Today · 10:48'],['in','I felt pain after training, mostly in my lower back.']],
 notes:[['leaf','var(--g)','Vegetarian','No meat or fish — plant-based protein in her plan'],['swap','#ffb83f','Switched program a week ago','Moved to Strength Foundations · 26 Nov']],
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
{id:'amit',n:'Amit Ron',a:11,pv:'Got it, thank you',tm:'Thu',ch:'Email',missed:{cls:'HIIT Burn · 16:30 yesterday',mode:'ghost'},thread:[['day','Thursday'],['out','New program is in the app.'],['in','Got it, thank you']]},
{id:'lior',a:13,n:'Lior Ben-David',pv:'Can I bring a friend on Friday?',tm:'Wed',ch:'WhatsApp',thread:[['day','Wednesday'],['in','Can I bring a friend on Friday?']]},
{id:'roni',a:14,n:'Roni Gal',pv:'Thanks for the stretching video',tm:'Wed',ch:'Email',thread:[['day','Wednesday'],['in','Thanks for the stretching video']]},
{id:'itay',a:15,n:'Itay Cohen',pv:'Running late, 10 min',tm:'Tue',ch:'FitPros',thread:[['day','Tuesday'],['in','Running late, 10 min']]},
{id:'neta',a:16,n:'Neta Shani',pv:'Is the pool open this week?',tm:'Tue',ch:'WhatsApp',thread:[['day','Tuesday'],['in','Is the pool open this week?']]},
{id:'avi',a:17,n:'Avi Friedman',pv:'Your plan is ready in the app.',tm:'Mon',ch:'Email',thread:[['day','Monday'],['out','Your plan is ready in the app.']]},
{id:'michal',a:18,n:'Michal Tal',pv:'Loved today’s class!',tm:'Mon',ch:'FitPros',thread:[['day','Monday'],['in','Loved today’s class!']]},
{id:'gil',a:19,n:'Gil Paz',pv:'Can we switch to mornings?',tm:'Sun',ch:'WhatsApp',thread:[['day','Sunday'],['in','Can we switch to mornings?']]},
{id:'hila',a:20,n:'Hila Raz',pv:'Payment sent 👍',tm:'12 Nov',ch:'Email',thread:[['day','12 November'],['in','Payment sent 👍']]}];
const MORE=['Ofer Levin','Shani Dahan','Yuval Segal','Keren Adler','Nir Golan','Adi Weiss','Eden Mor','Liat Baron','Omri Katz','Tamar Ben-Ami','Ariel Sasson'];
const ALL=[...C.map(c=>({n:c.n,a:c.a,ch:c.ch})),...MORE.map((n,i)=>({n,ch:['WhatsApp','Email','FitPros'][i%3]}))];
const T=[['No template','','#9aa3ae','Write your own message. Pick a folder to start from a template.'],
['Injury','Check-in after injury','#ff6b6b','Sorry you’re hurting. Make sure you rest and take it easy this week. Feel better soon!'],
['Cancelled','Session cancelled','#73a0ff','Unfortunately, this session is cancelled. I’d like to see you at the next class.'],
['Keep going','Keep going','#ffc94d','You’re doing great, keep showing up. The progress is real.'],
['PR','Celebrate a PR','var(--g)','Congrats on your new personal record this week. Proud of you!'],
['Holiday','Holiday schedule','#b380ff','Happy holidays! The studio is closed over the holiday, and new times are now available. Wishing you a restful break!'],
['Missed','Missed a session','#2ee6c8','Hi, we missed you at class. Everything okay? Want me to save you a spot at the next one?']];
const uniq=a=>[...new Map(a.map(p=>[p.n,p])).values()];
const classPeople=cls=>{const out=[];cls.forEach((c,k)=>{for(let i=0;i<c.people;i++)out.push(ALL[(i*7+k*3+c.at.getHours())%ALL.length])});return uniq(out)};
const missedMsg=c=>`Hi ${c.n.split(' ')[0]}, we missed you at ${c.missed.cls.split(' ·')[0]}. Everything okay? Want me to save you a spot at the next one?`;

/* ---------- state ---------- */
const S={railMin:false,mins:new Set(),inF:'all',pal:(()=>{try{let v=localStorage.getItem('fp-pal');if(v==='5'&&!localStorage.getItem('fp-pv2')){v='6';localStorage.setItem('fp-pal','6')}localStorage.setItem('fp-pv2','1');return v===null?4:+v}catch(e){return 4}})(),palOpen:false,order:[],newSave:null,sp:{d:1,t:null},tq:'',to:[],toOpen:false,theme:(()=>{try{return localStorage.getItem('fp-theme')||'dark'}catch(e){return 'dark'}})(),rail:false,railMode:'inbox',q:'',menu:false,notif:false,chat:null,min:false,tpl:false,folder:0,draft:{},sched:null,schedPop:false,
panel:null,// 'new' | 'cal' | 'clients' | 'done'
day:new Date(NOW),filter:'All',fmenu:false,sel:new Set(),selClients:new Set(),cq:'',bcTo:null,bcText:'',
xcal:false,xview:'Week',anchor:new Date(NOW),vmenu:false,editor:null,broadcasts:[],toast:''};
const unreadTotal=()=>C.filter(c=>c.un).length;

/* ---------- render ---------- */
const PROPI=document.getElementById('propi-src').innerHTML;
function dash(){const navs=[['grid',190,1],['users',232],['bars',274],['gear',316],['doc',400],['clip',442],['db',484],['phone',568],['globe',610],['msg',652]];
return `<aside class="side"><div class="logo">${I('db',24,'style="color:#fff"')}</div><div class="coach" title="Coach · Free plan">${av(12,40)}<span class="free">FREE</span></div>
<button class="nav palbtn" data-a="palOpen" style="top:auto;bottom:70px" aria-label="Colour palette" title="Colour palette"><span class="sw" style="--a:${S.pal===CU?CUSTOM[0]:PALETTES[S.pal][1]};--b:${S.pal===CU?CUSTOM[1]:S.pal?PALETTES[S.pal][2]:'var(--sw-base)'}"></span></button>${S.palOpen?`<div class="pal"><div class="pal-row">${PALETTES.map((p,i)=>`<button class="sw${i===S.pal?' on':''}" data-a="setPal" data-i="${i}" title="${p[0]}" style="--a:${p[1]};--b:${i?p[2]:'var(--sw-base)'}"></button>`).join('')}<button class="sw cust${S.pal===CU?' on':''}" data-a="setPal" data-i="${CU}" title="Your own colours" style="--a:${CUSTOM[0]};--b:${CUSTOM[1]}">${S.pal===CU?'':I('plus',14)}</button></div>
${S.pal===CU?`<div class="pal-cust"><label><input type="color" id="cc1" value="${CUSTOM[0]}"><span>Main</span></label><label><input type="color" id="cc2" value="${CUSTOM[1]}"><span>Second</span></label></div>`:''}</div>`:''}
<button class="nav theme" data-a="theme" style="top:auto;bottom:22px" aria-label="${S.theme==='light'?'Switch to dark mode':'Switch to light mode'}" title="${S.theme==='light'?'Dark mode':'Light mode'}">${I(S.theme==='light'?'moon':'sun',22)}</button>
${navs.map(([n,y,on])=>`<button class="nav${on?' on':''}" style="top:${y*1.125-14}px" aria-label="${n}">${I(n,22)}</button>`).join('')}</aside>
<main class="dash">
<div class="hdr-actions"><button class="ibtn" data-a="notif" aria-label="Notifications">${I('bell',24)}<span class="badge">3</span></button>
<button class="ibtn" data-a="openInbox" aria-label="Messages">${I('chat',24)}${unreadTotal()?`<span class="badge">${unreadTotal()}</span>`:''}</button>
</div>
<div class="stats glass"><span class="it">${I('users',18)}9 New Clients<span class="up">+50%</span></span><i class="sep"></i><span class="it">${I('act',18)}86 Workouts Completed<span class="up">+12%</span></span><i class="sep"></i><span class="it">${I('doc',18)}5 Programs Shared<span class="up">+25%</span></span></div>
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

function rail(){if(!S.rail||S.railMin)return'';
if(S.railMode==='client'&&S.chat)return clientPanel(C.find(c=>c.id===S.chat));
const q=S.q.toLowerCase();const list=C.filter(c=>c.n.toLowerCase().includes(q));
return `<aside class="rail"><div class="rail-top"><span class="rt">Inbox</span><span class="dh-act"><button class="ib" data-a="minRail" aria-label="Minimise inbox" title="Minimise">${I('down',22)}</button><button class="ib" data-a="closeRail" aria-label="Close inbox" title="Close">${I('x',18)}</button></span></div>
<div class="rail-h"><div class="grow"><small>${unreadTotal()} unread · ${C.length} conversations</small></div><button class="btn g" data-a="newMsg">${I('plus',16)}New message</button></div>
<label class="search">${I('search',17,'style="color:var(--mu2)"')}<input id="q" placeholder="Search clients…" value="${esc(S.q)}" autocomplete="off"></label>
<div class="chips-f">${[['All','all'],['Unread','un'],['WhatsApp','WhatsApp'],['Email','Email'],['FitPros','FitPros']].map(([l,v])=>`<button class="${S.inF===v?'on':''}" data-a="inF" data-v="${v}">${l}${v==='un'&&unreadTotal()?` <i>${unreadTotal()}</i>`:''}</button>`).join('')}</div>
<div class="convs">${S.broadcasts.filter(b=>b.n.toLowerCase().includes(q)).map(b=>`<div class="conv read bc"><span class="av" style="width:40px;height:40px">${I(b.icon,20)}</span><div class="tx"><b>${esc(b.n)}</b><small>${esc(b.pv)}</small></div><span class="tm">${b.tm}</span></div>`).join('')}
${list.filter(c=>S.inF==='all'||(S.inF==='un'?c.un:c.ch===S.inF)).map(c=>`<button class="conv ${c.un?'unread':'read'}${S.chat===c.id?' cur':''}" data-a="openChat" data-id="${c.id}"><span class="avw">${face(c,42)}<i class="chb ${c.ch.toLowerCase()}" title="${c.ch}"></i></span><div class="tx"><b>${c.n}</b><small>${esc(c.pv)}</small></div><span class="tm">${c.tm}</span>${c.un?`<span class="cnt">${c.un}</span>`:''}</button>`).join('')||'<div class="empty">No clients match “'+esc(S.q)+'”</div>'}</div>
</aside>`}
function railChip(){if(!S.rail||!S.railMin)return'';const n=unreadTotal();
return `<section class="dock idle min railchip" style="right:0;width:${RAILCHIP}px" aria-label="Inbox (minimised)"><div class="dh" data-a="expandRail"><span class="sb-ic">${I('chat',15)}</span><b>Inbox</b>${n?`<i class="rc-n" title="${n} unread">${n}</i>`:''}<span class="dh-act"><button class="ib" data-a="expandRail" aria-label="Expand inbox" style="transform:rotate(180deg)">${I('down',22)}</button><button class="ib" data-a="closeRail" aria-label="Close inbox">${I('x',18)}</button></span></div></section>`}
const PROGS=['Strength Foundations','Lean & Strong','Mobility Reset','HIIT 30','Upper/Lower Split','Run Ready'];
const GOALS=['Build strength','Lose 4 kg','Run 10K','Move without pain','Get consistent','Tone up'];
function cinfo(c){const k=(c.a??0)*7+c.n.length;const r=n=>(k*9301+n*49297)%233280/233280;
 const prog=c.prog||PROGS[k%PROGS.length],weeks=8,week=1+k%7,done=c.upd?c.upd.trained:2+k%3,planned=4+k%2;
 const days=['M','T','W','T','F','S','S'].map((d,i)=>({d,s:i>0?'up':(c.missed&&i===0?'miss':'done')}));
 // Mon 16 Nov is "today" → earlier days of last week shown as history
 const hist=[...Array(7)].map((_,i)=>i<done?'d-ok':(c.missed&&i===done)?'d-miss':'d-rest');
 const w0=58+Math.round(r(1)*24),trend=[...Array(8)].map((_,i)=>+(w0+1.6-i*.22+r(i+3)*.6).toFixed(1));
 const next=['Lower Body · Tue 18:30','Pilates · Wed 07:00','HIIT Burn · Tue 16:30','Full Body · Thu 19:00'][k%4];
 const recent=[[`Logged ${['Full Body','Upper Push','Lower Body','Core & Mobility'][k%4]}`,'Today'],
  [k%3?`New PR · ${['Back Squat','Deadlift','Bench Press'][k%3]} ${50+k%40} kg`:'Weekly check-in answered','Sat'],
  ['Weigh-in · '+trend[6]+' kg','Thu']];
 return {prog,week,weeks,done,planned,hist,trend,next,recent,goal:c.goal||GOALS[k%GOALS.length],streak:3+k%12,att:78+k%20,since:c.since||['Jan 2025','May 2025','Aug 2025','Oct 2025'][k%4]}}
function spark(v){const mn=Math.min(...v)-.3,mx=Math.max(...v)+.3,W=120,H=34;const pts=v.map((y,i)=>`${(i/(v.length-1)*W).toFixed(1)},${(H-(y-mn)/(mx-mn)*H).toFixed(1)}`).join(' ');
 return `<svg class="spark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><polyline points="${pts}"/><circle cx="${W}" cy="${(H-(v[v.length-1]-mn)/(mx-mn)*H).toFixed(1)}" r="3"/></svg>`}
function clientPanel(c){const x=cinfo(c);const first=c.n.split(' ')[0];const d=(x.trend[7]-x.trend[0]).toFixed(1);
const notes=(c.notes||[]).map(n=>[n[2],n[3]]);
return `<aside class="rail"><div class="cp"><div class="top"><button class="ib back-l" data-a="backInbox" aria-label="Back to inbox">${I('left',18)}</button><b>Client</b></div>
<div class="hero">${face(c,64)}<div><h3>${c.n}</h3><p>Client since ${x.since} · ${c.ch}</p><div class="tags"><span class="tg on">Active</span><span class="tg">${esc(x.goal)}</span></div></div></div>
<div class="kpis"><div><b>${x.done}<i>/${x.planned}</i></b><small>sessions this week</small></div><div><b>${x.streak}</b><small>day streak</small></div><div><b>${x.att}<i>%</i></b><small>attendance</small></div></div>
<section class="blk"><div class="bh"><span>Program</span><button class="lnk">Open</button></div>
<div class="pg-name">${esc(x.prog)}</div><div class="pg-sub">Week ${x.week} of ${x.weeks}</div>
<div class="seg">${[...Array(x.weeks)].map((_,i)=>`<i class="${i<x.week-1?'s-ok':i===x.week-1?'s-now':''}"></i>`).join('')}</div>
<div class="next">${I('clock',15)}<span>Next · ${x.next}</span></div></section>
<section class="blk"><div class="bh"><span>Last 7 days</span></div><div class="week7">${x.hist.map((h,i)=>`<div class="${h}"><i></i><small>${['M','T','W','T','F','S','S'][i]}</small></div>`).join('')}</div>
${c.flag?`<div class="flag">${esc(c.flag)}</div>`:''}${c.missed?`<div class="flag">${first} missed ${esc(c.missed.cls.split(' ·')[0])} · ${esc(c.missed.cls.split('· ')[1]||'')}</div>`:''}</section>
<section class="blk"><div class="bh"><span>Body weight</span><em class="${d<=0?'dn':'up'}">${d>0?'+':''}${d} kg · 8 wks</em></div><div class="bw"><b>${x.trend[7]}<i> kg</i></b>${spark(x.trend)}</div></section>
<section class="blk"><div class="bh"><span>Notes</span><button class="lnk">+ Add</button></div>
${notes.length?notes.map(([t,s])=>`<div class="note"><b>${esc(t)}</b><small>${esc(s)}</small></div>`).join(''):`<div class="note nempty">Nothing yet. Add what you want to remember about ${first}.</div>`}</section>
<section class="blk"><div class="bh"><span>Recent</span></div><ul class="tl">${x.recent.map(([t,w])=>`<li><span>${esc(t)}</span><time>${w}</time></li>`).join('')}</ul></section>
</div></aside>`}
function chat(){if(!S.chat)return'';const c=C.find(x=>x.id===S.chat);const d=S.draft[c.id]||'';
const showGhost=c.missed&&c.missed.mode==='ghost'&&!d;const showPulse=c.missed&&c.missed.mode==='pulse'&&!d;
return `<section class="dock${isMin()?' min':''}" aria-label="Chat with ${c.n}"><div class="dh">${face(c,30)}<b>${c.n}</b><span class="dh-act"><button class="ib" data-a="minChat" aria-label="${isMin()?'Expand':'Minimize'}" style="transform:rotate(${isMin()?180:0}deg)">${I('down',22)}</button><button class="ib" data-a="closeChat" aria-label="Close">${I('x',18)}</button></span></div>
${isMin()?'':`<div class="wall">${wallHTML(c.id)}</div><div class="thread" id="thread">${c.thread.map(([k,t,meta])=>k==='day'?`<div class="day">${esc(t)}</div>`:k==='sys'?`<div class="sys">! ${esc(t)}</div>`:`<div class="msg ${k}">${esc(t)}${meta?`<span class="meta">${esc(meta)}</span>`:''}</div>`).join('')}
${c.missed?`<div class="day">Today · 07:00</div><div class="sys">! ${c.n.split(' ')[0]} missed ${esc(c.missed.cls)}</div>`:''}</div>
${showPulse?`<button class="suggest pulse" data-a="useSuggest">${I('spark',16,'style="color:var(--g)"')}Suggested: missed-session check-in<span class="u">Use</span></button>`:''}
<div class="comp"><div class="reply">${showGhost?`<div class="ghost" data-a="useSuggest">${esc(missedMsg(c))}<br><span class="tag">✦ Suggested · click to use</span></div>`:`<textarea id="draft" rows="1" placeholder="Write a reply…" aria-label="Message">${esc(d)}</textarea>`}</div>
<div class="cbar"><button class="btn ${S.tpl?'out':''}" data-a="tpl">Templates</button><span class="grow"></span>${S.sched?`<button class="when" data-a="clearSched" title="Cancel scheduled time">${esc(S.sched)}<span class="wx" aria-hidden="true">×</span></button>`:''}<button class="ib clk${S.sched?' on':''}" data-a="schedPop" aria-label="Schedule send">${I('clock',19)}</button><button class="btn ${d.trim()?'g':''}" data-a="send" ${d.trim()?'':'disabled'}>Send</button></div>
</div>
${S.schedPop?schedPop():''}`}</section>${!isMin()?folders():''}`}
const TIMES=['08:00','10:00','12:00','16:00','18:00','20:00'];
function schedPop(){const sp=S.sp;const days=[...Array(7)].map((_,k)=>addD(NOW,k));const d=days[sp.d];
const past=t=>sp.d===0&&+t.slice(0,2)*60<=NOW.getHours()*60+NOW.getMinutes();
return `<div class="sheet" role="dialog" aria-label="Send later"><div class="sh-h"><b>Send later</b><button class="ib" data-a="schedPop" aria-label="Close">${I('x',16)}</button></div>
<div class="sh-days">${days.map((x,k)=>`<button class="${k===sp.d?'on':''}" data-a="spDay" data-k="${k}"><small>${k===0?'Today':DN[x.getDay()].slice(0,3)}</small><b>${x.getDate()}</b></button>`).join('')}</div>
<div class="sh-times">${TIMES.map(t=>`<button class="${sp.t===t?'on':''}" data-a="spTime" data-v="${t}" ${past(t)?'disabled':''}>${t}</button>`).join('')}</div>
<div class="sh-f"><span>${sp.t?`${sp.d===0?'Today':DN[d.getDay()]} ${d.getDate()} ${MN[d.getMonth()].slice(0,3)} · ${sp.t}`:'Pick a day and a time'}</span><button class="btn ${sp.t?'g':''}" data-a="spSet" ${sp.t?'':'disabled'}>Set time</button></div></div>`}
function recTpl(){const c=S.panel?null:C.find(x=>x.id===S.chat);if(!c)return -1;if(c.missed)return T.findIndex(t=>t[0]==='Missed');if(c.id==='noa')return T.findIndex(t=>t[0]==='Injury');return -1}
function folders(){const a=S.folder;const rec=recTpl();
return `<div class="folders${S.tpl?'':' hide'}" aria-hidden="${!S.tpl}"><div class="ftabs">${T.map(([lab,,col],k)=>`<button class="ftab${k===a?' on':''}${k===rec&&k!==a?' rec':''}" data-a="pickTpl" data-i="${k}" style="--c:${col}" title="${k===rec?'Suggested · ':''}${k?esc(T[k][3]):'Clear the message'}"><span>${lab}</span></button>`).join('')}</div>
<button class="ftab add" data-a="newTpl" aria-label="New template" title="New template">${I('plus',16)}</button></div>`}

function calSmall(){const d=S.day;const lab=sameDay(d,NOW)?'Today':sameDay(d,addD(NOW,1))?'Tomorrow':sameDay(d,addD(NOW,-1))?'Yesterday':DN[d.getDay()];
const list=dayClasses(d).filter(c=>S.filter==='All'||c.cat===S.filter);const n=S.sel.size;
return `<section class="dock" aria-label="Calendar"><div class="dh"><button class="ib back-l" data-a="backNew" aria-label="Back to message">${I('left',18)}</button><button class="ib fbtn${S.filter!=='All'?' fon':''}" data-a="fmenu" aria-label="Filter classes" title="Filter: ${S.filter==='All'?'All classes':S.filter}">${I('filter',18)}</button><b>Choose classes</b><span class="dh-act"><button class="ib" data-a="xcal" aria-label="Expand calendar" title="Expand">${I('expand',19)}</button><button class="ib" data-a="closePanel" aria-label="Close">${I('x',18)}</button></span></div>
${S.fmenu?fmenu():''}
<div class="cal-h"><button class="ib" data-a="day" data-d="-1" aria-label="Previous day">${I('left',20)}</button><div><b>${lab}</b><small>${DN[d.getDay()]}, ${d.getDate()} ${MN[d.getMonth()]}</small></div><button class="ib" data-a="day" data-d="1" aria-label="Next day">${I('right',20)}</button></div>
<div class="classes" id="classes">${list.map(c=>`<button class="cls${c.past?' past':''}${S.sel.has(c.id)?' sel':''}" data-a="selCls" data-id="${c.id}" data-now="${!c.past&&!list.find(x=>!x.past&&x.at<c.at)?1:0}"><span class="t">${c.t}</span><b>${c.n}</b><span class="chk">${S.sel.has(c.id)?I('check',14):''}</span></button>`).join('')||'<div class="empty">No classes</div>'}</div>
<div class="foot"><span class="grow">${n} selected</span><button class="btn" data-a="selAll">Select all</button><button class="btn ${n?'g':''}" data-a="calNext" ${n?'':'disabled'}>Next</button></div></section>`}
function fmenu(){return `<div class="fmenu">${['All','Strength','Pilates','HIIT'].map(f=>`<button class="${S.filter===f?'on':''}" data-a="setFilter" data-v="${f}">${f==='All'?'All classes':f}${S.filter===f?I('check',16):''}</button>`).join('')}</div>`}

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
return `<section class="xcal" aria-label="Calendar expanded"><div class="xh"><button class="ib dh-lead" data-a="xcal" aria-label="Collapse calendar" title="Collapse">${I('collapse',20)}</button><span class="grow" style="margin-left:12px">Calendar</span></div>
<div class="xnav"><span></span><div class="c"><button class="ib" data-a="shift" data-d="-1" aria-label="Previous">${I('left',22)}</button><span>${title}</span><button class="ib" data-a="shift" data-d="1" aria-label="Next">${I('right',22)}</button></div>
<div class="r"><button class="ib fbtn${S.filter!=='All'?' fon':''}" data-a="fmenu" aria-label="Filter">${I('filter',20)}</button>${S.fmenu?fmenu().replace('class="fmenu"','class="fmenu" style="left:auto;right:150px;top:46px"'):''}<button class="vbtn" data-a="vmenu">${v}${I('down',18,'style="color:var(--ink)"')}</button>${S.vmenu?`<div class="vmenu">${['Week','Month','Year'].map(x=>`<button class="${x===v?'on':''}" data-a="setView" data-v="${x}">${x}</button>`).join('')}</div>`:''}</div></div>
${body}${n?`<div class="xfoot">${n} class${n>1?'es':''} selected<button class="btn" data-a="clearSel">Clear</button><button class="btn g" data-a="calNext">${S.xFromTo?"Done":"Message them"}</button></div>`:''}</section>`}

function clientsPanel(){const q=S.cq.toLowerCase();const list=ALL.map((c,i)=>({...c,i})).filter(c=>c.n.toLowerCase().includes(q));const n=S.selClients.size;const cols=['var(--g)','#73a0ff','#ffc94d','#ff8f8f','#b380ff'];
return `<section class="dock" aria-label="Choose clients"><div class="dh"><button class="ib back-l" data-a="backNew" aria-label="Back to message">${I('left',18)}</button><b>Choose clients</b><span class="dh-act"><button class="ib" data-a="closePanel" aria-label="Close">${I('x',18)}</button></span></div>
<label class="search" style="margin-top:12px">${I('search',17,'style="color:var(--mu2)"')}<input id="cq" placeholder="Search ${ALL.length} clients…" value="${esc(S.cq)}" autocomplete="off"></label>
<div class="clist">${list.map(c=>`<button class="crow${S.selClients.has(c.i)?' sel':''}" data-a="selClient" data-i="${c.i}">${c.a!=null?av(c.a,34):`<span class="ini" style="background:${cols[c.i%5]}">${c.n.split(' ').map(x=>x[0]).join('')}</span>`}<b>${esc(c.n)}</b><span class="chk">${S.selClients.has(c.i)?I('check',14):''}</span></button>`).join('')}</div>
<div class="foot"><span class="grow">${n} selected</span><button class="btn" data-a="selAllClients">${n===ALL.length?'Clear':'Select all'}</button><button class="btn ${n?'g':''}" data-a="clientsNext" ${n?'':'disabled'}>Next</button></div></section>`}
function toList(){const q=S.tq.trim().toLowerCase();const m=x=>!q||x.toLowerCase().includes(q);const tab=S.toTab||'classes';
const tabs=`<div class="tl-tabs" role="tablist"><button role="tab" class="${tab==='classes'?'on':''}" data-a="toTab" data-v="classes">${I('cal',15)}Classes</button><button role="tab" class="${tab==='trainees'?'on':''}" data-a="toTab" data-v="trainees">${I('users',15)}Trainees</button></div>`;
if(tab==='classes'){const d=S.day;const mon=addD(d,-((d.getDay()+6)%7));const sun=addD(mon,6);
 const title=mon.getMonth()===sun.getMonth()?`${mon.getDate()}–${sun.getDate()} ${MN[sun.getMonth()]} ${sun.getFullYear()}`:`${mon.getDate()} ${MN[mon.getMonth()].slice(0,3)} – ${sun.getDate()} ${MN[sun.getMonth()].slice(0,3)} ${sun.getFullYear()}`;
 const picked=ds=>S.to.some(t=>t.k==='class'&&t.id&&t.id.split('|')[0]===ds);
 const strip=Array.from({length:7},(_,i)=>{const x=addD(mon,i);const ds=dayClasses(x)[0]?.id.split('|')[0];return `<button class="wk-d${sameDay(x,NOW)?' today':''}${sameDay(x,d)?' on':''}${x<new Date(NOW.getFullYear(),NOW.getMonth(),NOW.getDate())?' past':''}" data-a="toDay" data-t="${x.getTime()}"><small>${DN[x.getDay()].slice(0,3)}</small><b>${x.getDate()}</b><i class="${ds&&picked(ds)?'dot':''}"></i></button>`}).join('');
 const list=dayClasses(d).filter(c=>m(c.n)||m(c.t));const allOn=list.length&&list.every(c=>S.to.some(t=>t.id===c.id));
 return `<div class="tolist tl2" role="listbox">${tabs}
<div class="mcal-h"><button class="ib" data-a="toWk" data-d="-1" aria-label="Previous week">${I('left',18)}</button><span>${title}</span><button class="ib" data-a="toWk" data-d="1" aria-label="Next week">${I('right',18)}</button>${NOW>=mon&&NOW<addD(sun,1)?'':`<button class="tl-today" data-a="toToday">Today</button>`}<button class="ib tl-x" data-a="toXcal" aria-label="Open the full calendar" title="Full calendar">${I('expand',17)}</button></div>
<div class="wk">${strip}</div>
<div class="mcol${sameDay(d,NOW)?' today':''}"><div class="mcol-h"><h5>${DN[d.getDay()]} ${d.getDate()}${sameDay(d,NOW)?' · Today':''}</h5>${list.length?`<button class="tl-all" data-a="toAllCls">${allOn?'Clear all':`Select all ${list.length}`}</button>`:''}</div>
${list.map(c=>{const on=S.to.some(t=>t.id===c.id);return `<button class="wc mwc${on?' sel':''}${c.past?' past':''}" data-a="toCls" data-id="${c.id}"><span><span class="t">${c.t}</span><b>${c.n}</b></span><small>${classPeople([c]).length}${I('users',13)}</small><span class="chk">${on?I('check',13):''}</span></button>`}).join('')||'<div class="empty">No classes this day</div>'}</div></div>`}
const every=S.to.some(t=>t.k==='all');const people=ALL.map((c,i)=>({...c,i})).filter(c=>m(c.n));
return `<div class="tolist tl2" role="listbox">${tabs}
<div class="tl-sub"><span>${ALL.length} trainees</span><button class="tl-all" data-a="toAllPpl">${every?'Clear all':`Select all ${ALL.length}`}</button></div>
${people.map(c=>{const on=every||S.to.some(t=>t.k==='person'&&t.label===c.n);return `<button class="tl-row tl-p${on?' on':''}" data-a="toPerson" data-i="${c.i}">${c.a!=null?av(c.a,30):`<span class="ini" style="background:#73a0ff;width:30px;height:30px;font-size:12px">${c.n.split(' ').map(w=>w[0]).join('')}</span>`}<span><b>${c.n}</b><small>${c.ch}</small></span><span class="chk">${on?I('check',13):''}</span></button>`}).join('')||'<div class="empty">No one matches</div>'}</div>`}
function toChips(){const out=[];const done=new Set();
S.to.forEach((t,k)=>{if(done.has(k))return;
 if(t.k==='class'&&t.id){const ds=t.id.split('|')[0];const day=dayClasses(new Date(ds));const ks=S.to.map((x,j)=>x.k==='class'&&x.id&&x.id.split('|')[0]===ds?j:-1).filter(j=>j>=0);
  if(day.length>1&&ks.length===day.length){ks.forEach(j=>done.add(j));const d=new Date(ds);const lab=sameDay(d,NOW)?'Today':sameDay(d,addD(NOW,1))?'Tomorrow':`${DN[d.getDay()].slice(0,3)} ${d.getDate()} ${MN[d.getMonth()].slice(0,3)}`;
   out.push(`<span class="tochip">${I('cal',14)}${lab} · all ${day.length} classes<button data-a="rmDay" data-d="${ds}" aria-label="Remove ${lab}">${I('x',12)}</button></span>`);return}}
 out.push(`<span class="tochip">${t.icon?I(t.icon,14):''}${esc(t.label)}<button data-a="rmTo" data-i="${k}" aria-label="Remove ${esc(t.label)}">${I('x',12)}</button></span>`)});
const cap=4;if(out.length>cap&&!S.toMore)return out.slice(0,cap-1).join('')+`<button class="tochip more" data-a="toMore">+${out.length-cap+1} more</button>`;
return out.join('')}
function newPanel(){const ok=S.to.length&&S.bcText.trim();const n=uniq(S.to.flatMap(t=>t.people)).length;
return `<section class="dock" aria-label="New message"><div class="dh"><b>New message</b><span class="dh-act"><button class="ib" data-a="closePanel" aria-label="Close">${I('x',18)}</button></span></div>
<div class="tofield${S.toOpen?' open':''}" data-a="toOpen"><span class="tl">To</span>${toChips()}<input id="tq" placeholder="${S.to.length?'':'Classes or trainees'}" value="${esc(S.tq)}" autocomplete="off">${S.toOpen?toList():''}</div>
${n?`<div class="tosum">${I('users',14)}${n} ${n===1?'person':'people'} · each gets a private message</div>`:''}
<div class="bigbox"><textarea id="bc" placeholder="Write your message… use {first_name} to personalise">${esc(S.bcText)}</textarea></div>
<div class="comp"><div class="cbar"><button class="btn ${S.tpl?'out':''}" data-a="tpl">Templates</button><span class="grow"></span>${S.sched?`<button class="when" data-a="clearSched" title="Cancel scheduled time">${esc(S.sched)}<span class="wx" aria-hidden="true">×</span></button>`:''}<button class="ib clk${S.sched?' on':''}" data-a="schedPop" aria-label="Schedule send">${I('clock',19)}</button><button class="btn ${ok?'g':''}" data-a="sendNew" ${ok?'':'disabled'}>Send</button></div>
</div>${S.schedPop?schedPop():''}</section>${folders()}`}
function donePanel(){const b=S.done;return `<section class="dock sent"><div class="dh"><b>Sent</b><span class="dh-act"><button class="ib" data-a="closePanel" aria-label="Close">${I('x',18)}</button></span></div><div class="done"><div><div class="ok">${I(b.sched?'clock':'check',30)}</div><h4>${b.sched?'Scheduled':'Message sent'}</h4><p>${b.sched?`Will reach ${b.n} people ${b.sched}`:`Delivered privately to ${b.n} people`}<br>${esc(b.title)}</p><br><button class="btn g" data-a="closePanel">Back to inbox</button></div></div></section>`}

function editor(){if(!S.editor)return'';const e=S.editor;const cats=[['Injury & recovery','#ff6b6b'],['Schedule change','#73a0ff'],['Personal check-in','var(--g)'],['Motivation','#ffc94d'],['Nutrition','#ff9f43']];
const prevTxt=(e.text||'').replace(/\{first_name\}/g,'Noa').replace(/\{last_session\}/g,'Monday’s session').replace(/\{next_session\}/g,'Wed 18 Nov at 18:00').replace(/\{coach_name\}/g,'Dafna');
return `<div class="scrim"><div class="modal" role="dialog" aria-label="New template"><h3>New template<button class="xbtn" data-a="closeEditor" aria-label="Close">${I('x',15)}</button></h3>
<div><div class="fld">Template name</div><input class="inp" id="tname" value="${esc(e.name)}" placeholder="e.g. Recovery check-in">
<div class="fld">Category</div><div class="chips">${cats.map(([c,col])=>`<button class="chip${e.cat===c?' on':''}" data-a="tcat" data-v="${c}"><span style="color:${col}">●</span> ${c}</button>`).join('')}</div>
<div class="fld">Message</div><div class="chips" style="margin-bottom:8px">${['first_name','last_session','next_session','coach_name'].map(v=>`<button class="var" data-a="tvar" data-v="${v}">+ ${v.replace('_',' ')}</button>`).join('')}</div>
<textarea class="inp" id="ttext" placeholder="Hi {first_name}, …">${esc(e.text)}</textarea></div>
<div><div class="fld">Preview</div><div class="prev"><div style="font-size:12px;color:var(--mu);margin-bottom:10px">Example for Noa Cohen</div><div class="msg out" style="max-width:100%">${esc(prevTxt||'Your message will appear here')}</div></div></div>
<div class="mrow"><button class="btn" data-a="closeEditor">Cancel</button><button class="btn g" data-a="saveTpl" ${e.name&&e.text?'':'disabled'}>Save template</button></div></div></div>`}

const DOODLE={
dumbbell:'<rect x="4" y="34" width="10" height="32" rx="3"/><rect x="15" y="40" width="7" height="20" rx="2"/><path d="M22 50h56"/><rect x="78" y="40" width="7" height="20" rx="2"/><rect x="86" y="34" width="10" height="32" rx="3"/>',
kettle:'<path d="M34 34c-3-18 4-26 16-26s19 8 16 26"/><path d="M22 66c0-18 12-30 28-30s28 12 28 30c0 12-7 20-15 20H37c-8 0-15-8-15-20z"/><path d="M40 62h20"/>',
plate:'<circle cx="50" cy="50" r="40"/><circle cx="50" cy="50" r="27"/><circle cx="50" cy="50" r="7"/><path d="M50 10v5M50 85v5M10 50h5M85 50h5"/>',
rope:'<rect x="8" y="10" width="9" height="26" rx="4.5"/><rect x="83" y="10" width="9" height="26" rx="4.5"/><path d="M12 36c0 64 76 64 76 0"/>',
watch:'<circle cx="50" cy="56" r="32"/><path d="M50 56V36M50 56l12 8M42 12h16M50 12v12M76 28l6-6"/>',
shoe:'<path d="M10 66c0-10 4-22 10-30l14 6c6 3 10 8 18 10l26 6c8 2 12 8 12 14v6H10z"/><path d="M10 72h80M36 44l-4 8M44 48l-4 8M52 52l-3 7"/>',
bottle:'<path d="M42 8h16v10l6 10v58c0 4-3 6-6 6H42c-3 0-6-2-6-6V28l6-10z"/><path d="M36 46h28M36 66h28"/>',
barbell:'<path d="M6 50h88"/><rect x="16" y="28" width="8" height="44" rx="2"/><rect x="25" y="34" width="6" height="32" rx="2"/><rect x="76" y="28" width="8" height="44" rx="2"/><rect x="69" y="34" width="6" height="32" rx="2"/>',
ball:'<circle cx="50" cy="50" r="38"/><path d="M14 40c24 10 48 10 72 0M14 60c24-10 48-10 72 0M50 12v76"/>',
whistle:'<path d="M20 44h44c12 0 22 8 22 20s-10 20-22 20-22-8-22-20H20z"/><circle cx="64" cy="64" r="6"/><path d="M20 44v-8h20v8M86 30l8-8"/>',
play:'<path d="M10 20l12 12M22 20L10 32"/><path d="M34 30c22-22 50-18 60 8" stroke-dasharray="5 7"/><path d="M86 30l8 8-11 3"/><circle cx="20" cy="76" r="8"/><path d="M32 76h40M66 70l6 6-6 6"/>',
tally:'<path d="M20 22v56M34 22v56M48 22v56M62 22v56M12 70l60-40"/>',
pulse:'<path d="M4 54h22l8-20 12 40 10-52 10 32h30"/>',
plates:'<path d="M8 50h84"/><rect x="58" y="16" width="9" height="68" rx="3"/><rect x="68" y="24" width="8" height="52" rx="3"/><rect x="77" y="32" width="6" height="36" rx="2"/><rect x="24" y="44" width="6" height="12" rx="2"/>',
roller:'<rect x="10" y="34" width="80" height="32" rx="16"/><path d="M26 34v32M42 34v32M58 34v32M74 34v32"/>',
glove:'<path d="M30 80V44c0-16 10-26 24-26 16 0 24 10 24 24v18c0 10-6 20-16 20z"/><path d="M30 56c-10 0-16-6-16-14s6-12 14-10M28 80h36v12H28z"/>',
band:'<path d="M14 30c20 30 52 30 72 0M14 70c20-30 52-30 72 0"/><circle cx="14" cy="50" r="6"/><circle cx="86" cy="50" r="6"/>',
box:'<path d="M14 40l22-16h50l-22 16z"/><path d="M14 40h50v44H14zM64 40l22-16v44L64 84"/><path d="M26 58h26"/>',
medal:'<path d="M34 8l16 30 16-30M28 8h12M60 8h12"/><circle cx="50" cy="62" r="24"/><path d="M50 50l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z"/>',
shaker:'<path d="M32 26h36l-4 64H36z"/><path d="M30 14h40v12H30zM40 6h20v8H40z"/><path d="M36 54h28"/>',
heart:'<path d="M50 84C20 64 10 48 10 34c0-12 10-22 22-22 8 0 14 4 18 10 4-6 10-10 18-10 12 0 22 10 22 22 0 14-10 30-40 50z"/><path d="M22 46h14l6-10 8 20 6-10h22"/>',
arm:'<path d="M16 76c0-14 6-24 18-30l8-20c4-8 14-10 18-2l-6 16c10-2 20 2 26 10 8 12 2 30-14 32H24c-5 0-8-3-8-6z"/><path d="M44 56c6-4 14-4 18 2"/>',
bench:'<path d="M10 46h80M14 46v34M86 46v34M30 46l-8-20M70 46l8-20M18 26h66"/>',
wave:'<path d="M6 40c10-14 18-14 28 0s18 14 28 0 18-14 28 0M6 62c10-14 18-14 28 0s18 14 28 0 18-14 28 0"/><rect x="88" y="34" width="8" height="34" rx="4"/>',
grip:'<path d="M24 14c-10 20-10 52 0 72M40 14c10 20 10 52 0 72"/><path d="M24 14h16M24 86h16M42 30c20 6 34 18 40 40"/>',
cone:'<path d="M38 18h24l16 64H22z"/><path d="M14 82h72M32 44h36M27 62h46"/>',
mat:'<rect x="10" y="30" width="62" height="40" rx="4"/><circle cx="78" cy="50" r="16"/><circle cx="78" cy="50" r="7"/>'};
const DPLACE=[['mat',1066,747,86,-26],['glove',523,521,60,13],['box',859,901,86,2],['bench',1684,168,68,34],['plates',664,328,68,16],['ball',238,550,68,29],['rope',465,859,44,26],['pulse',149,402,96,25],['grip',55,873,44,-1],['shaker',1430,340,76,-29],['barbell',340,7,68,-38],['dumbbell',84,14,52,-26],['bottle',493,151,68,38],['shaker',1651,865,86,22],['plate',245,728,60,-39],['roller',147,531,60,-2],['wave',467,341,52,38],['medal',1255,708,52,26],['dumbbell',1513,-26,52,3],['cone',905,33,86,16],['glove',1525,514,68,-10],['tally',1345,892,60,11],['band',1242,504,86,-8],['plates',108,195,52,15],['grip',945,560,96,-15],['watch',330,379,52,9],['shoe',833,183,52,34],['play',1747,47,60,-14],['whistle',1642,755,52,-23],['arm',921,355,68,4],['barbell',1131,354,96,-35],['mat',1074,889,86,-32],['watch',1489,199,60,-19],['tally',1044,519,44,17],['pulse',490,16,68,-5],['medal',52,735,52,12],['arm',1240,34,68,40],['rope',652,10,76,23],['kettle',1739,360,86,0],['plate',1041,-5,86,39],['box',443,710,68,1],['heart',640,526,44,-36],['play',1344,391,60,37],['cone',1532,728,44,-5],['band',640,899,76,5],['roller',1697,535,60,32],['heart',946,740,44,-23],['kettle',248,147,68,18],['wave',652,166,52,-37],['bench',322,879,96,-6],['shoe',1292,197,52,-22],['ball',655,698,96,-34],['whistle',1498,922,86,-26],['bottle',1082,214,68,-27]];
const doodleHTML=()=>DPLACE.map(([k,x,y,sz,r],i)=>`<svg class="dd" viewBox="0 0 100 100" style="left:${x}px;top:${y}px;width:${sz}px;height:${sz}px;--r:${r}deg;--a:${6+(i%5)*1.5}deg;--d:${6+(i%4)*3}px;animation-duration:${7+(i*7)%7}s;animation-delay:-${(i*13)%11}s${i%5===2?';color:var(--doodle-c2)':''}"><g filter="url(#rough)">${DOODLE[k]}</g></svg>`).join('');
const CUSTOM=(()=>{try{return JSON.parse(localStorage.getItem('fp-custom'))||['#22d3ee','#f472b6']}catch(e){return ['#22d3ee','#f472b6']}})();
const PALETTES=[['Basic · Black & green','#1fe85c','#1fe85c'],['Yellow · Purple','#ffd23f','#8b5cf6'],['Mint · Pink','#3ddc97','#ff5fa2','#ff5fa2'],['Red · Blue','#ff4d5e','#3b82f6'],['Orange · Purple','#ff8a3d','#6d28d9','#ff8a3d'],['Soft · Black & white','#e4e1db','#3b3b41','#d8d4cc']];const CU=6;
function applyPal(){const p=S.pal===CU?['Custom',CUSTOM[0],CUSTOM[1]]:(PALETTES[S.pal]||PALETTES[0]);const d=document.documentElement;d.style.setProperty('--p',p[1]);d.style.setProperty('--p2',p[2]);d.style.setProperty('--m',p[3]||p[1]);if(S.pal>0)d.dataset.pal=S.pal;else delete d.dataset.pal}
const WTYPES=['dumbbell','plate','kettle','shoe','watch','band','bottle','barbell','heart','glove','rope','medal','roller','shaker','cone','grip','ball','whistle','box','arm','plates','tally','pulse','bench','wave','mat'];
function wallHTML(seed){let h=0;for(const ch of String(seed||'x'))h=(h*31+ch.charCodeAt(0))>>>0;const rnd=()=>{h=(h*1664525+1013904223)>>>0;return h/4294967296};
 let dur;const types=[...WTYPES].sort(()=>rnd()-.5);const layout=Math.floor(rnd()*3);const out=[];let i=0;
 const cols=layout===0?4:layout===1?3:5,rows=layout===0?6:layout===1?5:7,cw=370/cols,rh=520/rows;
 for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const x=Math.round(c*cw+(r%2?cw/2:0)-10+rnd()*16),y=Math.round(r*rh-6+rnd()*16);const sz=Math.round((layout===1?48:layout===2?34:40)+rnd()*14);const rot=Math.round(-40+rnd()*80);
  out.push(`<svg class="wd" viewBox="0 0 100 100" style="left:${x}px;top:${y}px;width:${sz}px;height:${sz}px;--r:${rot}deg;--a:${11+(i%4)*2}deg;--d:${8+(i%3)*3}px;animation-duration:${dur=12+(i*7)%7}s;animation-delay:-${((Date.now()/1000+i*3.7)%(dur*2)).toFixed(2)}s"><g filter="url(#rough)">${DOODLE[types[i%types.length]]}</g></svg>`);i++}
 return out.join('')}
/* ---- Propi: picks spots on card edges that cover no text, walks / runs / drops between them ---- */
/* ---- background: one big illustrated close-up, a different one each visit ---- */
const G=(id,a,b,c)=>`<radialGradient id="${id}" cx="35%" cy="30%" r="75%"><stop offset="0" style="stop-color:var(${a})"/><stop offset=".55" style="stop-color:var(${b})"/><stop offset="1" style="stop-color:var(${c})"/></radialGradient>`;
const ILL={
kettle:`<defs>${G('kb','--i3','--i2','--i1')}</defs><path d="M190 230c-30-150 250-150 220 0" fill="none" style="stroke:var(--i2)" stroke-width="54" stroke-linecap="round"/><path d="M190 230c-30-150 250-150 220 0" fill="none" style="stroke:var(--i3)" stroke-width="10" stroke-linecap="round" opacity=".5" transform="translate(-6 -8)"/>
 <path d="M110 420c0-120 85-200 190-200s190 80 190 200c0 70-40 110-90 120H200c-50-10-90-50-90-120z" fill="url(#kb)"/><path d="M150 380c10-80 60-130 130-140" fill="none" style="stroke:var(--i3)" stroke-width="16" stroke-linecap="round" opacity=".45"/>
 <rect x="170" y="535" width="260" height="22" rx="8" style="fill:var(--i1)"/>`,
plate:`<defs>${G('pl','--i3','--i2','--i1')}</defs><circle cx="300" cy="300" r="280" fill="url(#pl)"/><circle cx="300" cy="300" r="205" fill="none" style="stroke:var(--i1)" stroke-width="18" opacity=".55"/><circle cx="300" cy="300" r="150" style="fill:var(--i2)" opacity=".7"/>
 <circle cx="300" cy="300" r="52" style="fill:var(--i1)"/><circle cx="300" cy="300" r="30" style="fill:var(--bg2)"/>
 ${[0,120,240].map(a=>`<rect x="282" y="100" width="36" height="78" rx="18" style="fill:var(--i1)" transform="rotate(${a} 300 300)"/>`).join('')}
 
 <path d="M90 230a230 230 0 0 1 150-150" fill="none" style="stroke:var(--i3)" stroke-width="14" stroke-linecap="round" opacity=".5"/>`,
dumbbell:`<defs>${G('db1','--i3','--i2','--i1')}<pattern id="knurl" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 5h10" style="stroke:var(--i1)" stroke-width="3"/></pattern></defs>
 <rect x="170" y="262" width="260" height="76" rx="12" style="fill:var(--i2)"/><rect x="180" y="268" width="240" height="64" fill="url(#knurl)" opacity=".6"/>
 ${[60,430].map(x=>`<path d="M${x} 300l28-150h54l28 150-28 150h-54z" fill="url(#db1)"/><path d="M${x+20} 300l20-110" style="stroke:var(--i3)" stroke-width="10" stroke-linecap="round" opacity=".45"/>`).join('')}`,
barbell:`<defs>${G('bb','--i3','--i2','--i1')}</defs><rect x="0" y="282" width="600" height="36" rx="10" style="fill:var(--i2)"/><rect x="380" y="270" width="220" height="60" rx="10" style="fill:var(--i2)"/>
 ${[[150,40,250],[200,34,220],[245,30,180],[285,24,120]].map(([x,w,h])=>`<rect x="${x}" y="${300-h}" width="${w}" height="${h*2}" rx="10" fill="url(#bb)"/><rect x="${x+6}" y="${300-h+18}" width="6" height="${h*2-36}" rx="3" style="fill:var(--i3)" opacity=".45"/>`).join('')}
 <rect x="320" y="262" width="34" height="76" rx="8" style="fill:var(--i1)"/>`,
watch:`<defs>${G('swg','--i3','--i2','--i1')}</defs><rect x="268" y="20" width="64" height="70" rx="14" style="fill:var(--i2)"/><rect x="228" y="6" width="144" height="34" rx="14" style="fill:var(--i1)"/>
 <circle cx="300" cy="330" r="250" fill="url(#swg)"/><circle cx="300" cy="330" r="200" style="fill:var(--i1)" opacity=".55"/>
 ${[...Array(60)].map((_,i)=>`<rect x="297" y="${i%5?140:134}" width="${i%5?3:6}" height="${i%5?14:26}" rx="2" style="fill:var(--i3)" opacity="${i%5?.45:.8}" transform="rotate(${i*6} 300 330)"/>`).join('')}
 <path d="M300 330L300 170" style="stroke:var(--i3)" stroke-width="10" stroke-linecap="round"/><path d="M300 330L390 390" style="stroke:var(--i3)" stroke-width="6" stroke-linecap="round" opacity=".7"/><circle cx="300" cy="330" r="16" style="fill:var(--i3)"/>`};
const ILL_SLOT=[{left:1020,top:-240,width:1150,r:-6},{left:120,top:520,width:1150,r:10}];
const ILL_KEYS=(()=>{const q=new URLSearchParams(location.search).get('ill');const k=Object.keys(ILL).sort(()=>Math.random()-.5);return q?[q,k.find(x=>x!==q)]:k.slice(0,2)})();
const illHTML=()=>ILL_KEYS.map((k,i)=>{const p=ILL_SLOT[i];return `<svg class="ill" viewBox="0 0 600 600" style="left:${p.left}px;top:${p.top}px;width:${p.width}px;--ir:${p.r}deg;animation-delay:-${i*31}s" aria-hidden="true"><g>${ILL[k]}</g></svg>`}).join('');

/* ---- home background modes: 'line' = one continuous-line athlete, 'blur' = two huge out-of-focus shapes ---- */
const BG_MODE=new URLSearchParams(location.search).get('bg')||window.FP_BG||'glow';
const LINE_ATHLETE='M401.999 171C415.999 153 441.999 155 454.999 171C461.999 180 459.999 193 464.999 201L475.999 213C478.999 216 475.999 219 466.999 220C466.999 225 469.999 228 464.999 231C467.999 239 460.999 246 450.999 245L440.999 243C434.999 258 441.999 271 450.999 282C464.999 300 480.999 315 499.999 329C521.999 344 545.999 355 565.999 361C573.999 359 578.999 353 586.999 352C600.999 349 612.999 356 618.999 369L626.999 391C643.999 398 650.999 411 651.999 427C654.999 449 640.999 463 618.999 465C594.999 467 575.999 455 574.999 435C572.999 417 579.999 401 592.999 394L584.999 374C581.999 365 587.999 360 595.999 362C603.999 364 606.999 376 609.999 388C599.999 389 589.999 385 581.999 381C575.999 379 572.999 372 567.999 372C565.999 379 573.999 384 579.999 383C562.999 386 551.999 379 539.999 376C512.999 369 488.999 359 466.999 346C450.999 337 436.999 326 426.999 314C420.999 338 399.999 353 388.999 374C378.999 391 372.999 408 368.999 424C396.999 449 434.999 475 453.999 503C464.999 518 469.999 531 461.999 550C449.999 581 432.999 622 423.999 653C419.999 665 417.999 678 421.999 685C430.999 692 445.999 696 461.999 700C471.999 702 476.999 708 474.999 712C450.999 715 423.999 715 400.999 713C395.999 709 396.999 700 399.999 688C404.999 658 407.999 624 411.999 595C414.999 573 417.999 553 418.999 541C398.999 531 365.999 506 339.999 480C344.999 499 362.999 519 371.999 535C378.999 547 371.999 561 362.999 576C347.999 601 323.999 641 309.999 674C306.999 681 305.999 686 310.999 690C318.999 694 327.999 697 335.999 702C341.999 706 342.999 711 337.999 713H271.999C263.999 712 260.999 708 265.999 701L281.999 683C293.999 650 303.999 614 312.999 580C316.999 566 321.999 551 322.999 542C305.999 518 289.999 489 285.999 465C280.999 444 286.999 424 298.999 402C315.999 369 330.999 333 348.999 303C361.999 281 380.999 263 399.999 250C408.999 243 410.999 233 406.999 224C397.999 220 391.999 210 392.999 200C393.999 193 401.999 192 404.999 199C408.999 193 406.999 183 401.999 176C390.999 182 384.999 195 381.999 208C377.999 229 368.999 247 349.999 256C337.999 262 325.999 262 316.999 258C342.999 253 347.999 234 349.999 212C351.999 191 366.999 176 386.999 179C386.999 164 397.999 151 413.999 149C430.999 147 445.999 152 454.999 163';
function bgHTML(){
 if(BG_MODE==='glow')return '';
 if(BG_MODE==='line')return `<svg class="bgline" viewBox="140 120 560 620" aria-hidden="true"><path d="${LINE_ATHLETE}" pathLength="1"/></svg>`;
 const SH={plate:'<circle cx="300" cy="300" r="270"/>',kettle:'<path d="M190 230c-30-150 250-150 220 0" fill="none" stroke-width="60" stroke-linecap="round"/><path d="M110 420c0-120 85-200 190-200s190 80 190 200c0 70-40 110-90 120H200c-50-10-90-50-90-120z"/>',
  bell:'<path d="M60 300l28-150h54l28 150-28 150h-54z"/><rect x="170" y="262" width="260" height="76" rx="12"/><path d="M430 300l28-150h54l28 150-28 150h-54z"/>',ball:'<circle cx="300" cy="300" r="230"/>',bottle:'<path d="M250 60h100v60l40 60v360c0 20-16 30-30 30H240c-14 0-30-10-30-30V180l40-60z"/>'};
 const P=[['plate',1240,-260,900,0],['kettle',-60,560,760,-12],['bell',700,700,700,18],['ball',820,-160,420,0],['bottle',1500,560,520,-20]];
 return P.map(([k,x,y,sz,r],i)=>`<svg class="bgblur" viewBox="0 0 600 600" style="left:${x}px;top:${y}px;width:${sz}px;height:${sz}px;--r:${r}deg;animation-delay:-${i*17}s;opacity:${[.55,.5,.38,.42,.4][i]}" aria-hidden="true">${SH[k]}</svg>`).join('')}
let SPOTS=[[355,46]];const XSPOT=[420,-3];let spot=0;
function stageBox(e){const k=stage.getBoundingClientRect();const sc=k.width/1920;const r=e.getBoundingClientRect();return [(r.left-k.left)/sc,(r.top-k.top)/sc,r.width/sc,r.height/sc]}
function textRects(){const out=[];const w=document.createTreeWalker(UI.querySelector('.dash')||UI,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.nodeValue.trim()?1:2});const rg=document.createRange();let n;
 while((n=w.nextNode())){rg.selectNodeContents(n);for(const r of rg.getClientRects()){if(r.width<2)continue;const k=stage.getBoundingClientRect(),sc=k.width/1920;out.push([(r.left-k.left)/sc-6,(r.top-k.top)/sc-6,r.width/sc+12,r.height/sc+12])}}
 UI.querySelectorAll('.dash .ibtn,.dash .av,.dash .bar,.dash .chip').forEach(e=>out.push(stageBox(e)));return out}
function buildSpots(){CARDS=[...UI.querySelectorAll('.dash .stats,.dash .wr,.dash .goals,.dash .act')].map(stageBox);const tr=textRects();const list=[];
 CARDS.forEach(([x,y,w],ci)=>{for(let px=x+10;px<=x+w-100;px+=40){const sp=[Math.round(px),Math.round(y-71),ci];const box=[sp[0]+14,sp[1]+4,72,92];if(!tr.some(t=>hit(box,t)))list.push(sp)}});
 if(list.length)SPOTS=list}
let CARDS=[];
function occluders(){const o=[];if(S.rail&&!S.railMin)o.push([1560,0,360,1080]);
 const ak=activeKey();S.order.forEach(k=>{const R=slotRight(k);const top=S.mins.has(k)?1024:540;const W=slotW(k);o.push([1920-R-W-(k===ak&&S.tpl?50:0),top,W+(k===ak&&S.tpl?50:0),1080-top])});
 if(S.xcal)o.push([65,0,1495,1080]);if(S.notif)o.push([1380,104,460,300]);if(S.palOpen)o.push([65,860,260,220]);return o}
const hit=(a,b)=>a[0]<b[0]+b[2]&&a[0]+a[2]>b[0]&&a[1]<b[1]+b[3]&&a[1]+a[3]>b[1];
const spotFree=n=>{const [x,y]=SPOTS[n];const r=[x+10,y,80,100];return !occluders().some(o=>hit(r,o))};
const PBOT={guard(){}};const LANE=78;
function propiLoop(){const w=document.querySelector('.propi-wrap');if(!w)return;const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const EX=['squat','pullup','rope','squat'];const later=(f,ms)=>setTimeout(f,ms);let cur=[...SPOTS[0]];let curCard=0;let busy=false;
 const MV=['mv','walk','run','fall','climb','flip','hang','land','peek','pull','shim','up'];const clear=()=>w.classList.remove(...MV);
 // one movement step: any of left/top, one duration, one pose
 function step(to,ms,ease,cls,flip,done){w.style.transition=Object.keys(to).map(p=>`${p} ${ms}ms ${ease}`).join(',');clear();if(cls.length)w.classList.add('mv',...cls);if(flip)w.classList.add('flip');
  requestAnimationFrame(()=>{for(const p in to){w.style[p]=to[p]+'px'}});if(to.left!=null)cur[0]=to.left;if(to.top!=null)cur[1]=to.top;later(done,ms+30)}
 const WALK=c=>CARDS[c][1]-90, SIT=c=>CARDS[c][1]-71, HANG=y=>y-18;
 function walkTo(x,next){const d=Math.abs(x-cur[0]);if(d<3)return next();const run=d>650;step({left:x},Math.round(d/(run?140:62)*1000),'linear',[run?'run':'walk'],x<cur[0],next)}
 function standUp(c,next){if(Math.abs(cur[1]-WALK(c))<2)return next();step({top:WALK(c)},320,'ease-out',['walk'],false,next)}
 function sitDown(c,next){step({top:SIT(c)},380,'ease-in-out',[],false,next)}
 // climbing between two cards along a shared side wall (corner cx, side 'L' or 'R')
 function down(A,B,cx,side,next){const a=CARDS[A],b=CARDS[B];const faceL=side==='R';
  const onEdge=side==='L'?cx-28:cx-72, wall=side==='L'?cx-56:cx-44, land=side==='L'?cx-18:cx-82;
  walkTo(onEdge,()=>step({left:wall,top:HANG(a[1])},760,'cubic-bezier(.4,0,.2,1)',['hang'],faceL,()=>{          // turn, grip the edge, lower body over it
   const low=Math.max(HANG(a[1]),a[1]+a[3]-92);const sh=low-HANG(a[1]);
   const lower=n=>sh<6?n():step({top:low},Math.round(sh/55*1000),'linear',['hang','shim'],faceL,n);            // hand over hand down the wall
   lower(()=>later(()=>{const drop=WALK(B)-cur[1];
    step({left:land,top:WALK(B)},Math.round(300+Math.sqrt(Math.max(drop,1))*24),'cubic-bezier(.45,0,1,.55)',['fall'],faceL,()=>{  // let go
     clear();w.classList.add('mv','land');if(faceL)w.classList.add('flip');later(()=>{curCard=B;next()},560)})},260))}))}            // soft knees
 function up(A,B,cx,side,next){const a=CARDS[A],b=CARDS[B];const faceL=side==='R';
  const onEdge=side==='L'?cx-28:cx-72, wall=side==='L'?cx-56:cx-44, top=side==='L'?cx-30:cx-70;
  walkTo(onEdge,()=>{clear();w.classList.add('mv','land');later(()=>{                                            // crouch to jump
   const grab=Math.max(HANG(b[1]),b[1]+b[3]-92);
   step({left:wall,top:grab},Math.round(420+Math.sqrt(Math.abs(cur[1]-grab))*16),'cubic-bezier(.2,.8,.3,1)',['climb'],faceL,()=>{   // jump and grab the wall
    const sh=grab-HANG(b[1]);const rise=n=>sh<6?n():step({top:HANG(b[1])},Math.round(sh/50*1000),'linear',['hang','shim','up'],faceL,n);
    rise(()=>step({left:top,top:WALK(B)},820,'cubic-bezier(.3,0,.2,1)',['pull'],faceL,()=>{curCard=B;next()}))})},280)})}
 function route(fromC,toC,tx){ // list of [A,B] climbs from card fromC to card toC
  const a=CARDS[fromC],b=CARDS[toC];if(fromC===toC||Math.abs(a[1]-b[1])<4)return {hops:[],cx:null};
  const lo=Math.max(a[0],b[0]),hi=Math.min(a[0]+a[2],b[0]+b[2]);const cands=[[lo,'L'],[hi,'R']];
  const [cx,side]=cands.sort((p,q)=>(Math.abs(cur[0]-p[0])+Math.abs(p[0]-tx))-(Math.abs(cur[0]-q[0])+Math.abs(q[0]-tx)))[0];
  const goingDown=b[1]>a[1];const mid=CARDS.map((c,i)=>[c,i]).filter(([c,i])=>i!==fromC&&i!==toC&&(goingDown?c[1]>a[1]&&c[1]<b[1]:c[1]<a[1]&&c[1]>b[1])&&cx>=c[0]-2&&cx<=c[0]+c[2]+2).sort((p,q)=>goingDown?p[0][1]-q[0][1]:q[0][1]-p[0][1]).map(p=>p[1]);
  const chain=[fromC,...mid,toC];const hops=[];for(let i=0;i<chain.length-1;i++)hops.push([chain[i],chain[i+1]]);return {hops,cx,side,goingDown}}
 function moveTo(x,y,done,toCard){w.classList.remove('ex','ex-squat','ex-pullup','ex-rope');
  if(calm||toCard==null||!CARDS.length){w.style.transition='none';w.style.left=x+'px';w.style.top=y+'px';cur=[x,y];if(toCard!=null)curCard=toCard;done&&done();return}
  busy=true;const fin=()=>{clear();w.style.transition='none';busy=false;done&&done()};
  const r=route(curCard,toCard,x);
  standUp(curCard,()=>{let i=0;const nextHop=()=>{if(i>=r.hops.length)return walkTo(x,()=>sitDown(toCard,fin));const [A,B]=r.hops[i++];(r.goingDown?down:up)(A,B,r.cx,r.side,nextHop)};nextHop()})}
 function go(n,done){spot=n;moveTo(SPOTS[n][0],SPOTS[n][1],done,SPOTS[n][2])}
 function nearestFree(){let best=-1,bd=1e9;SPOTS.forEach((p,n)=>{if(!spotFree(n))return;const d=Math.abs(p[0]-cur[0])+(p[2]===curCard?0:900);if(d<bd){bd=d;best=n}});return best}
 PBOT.place=(x,y,c)=>{cur=[x,y];spot=-1;if(c!=null)curCard=c;w.style.transition='none';w.style.left=x+'px';w.style.top=y+'px'};
 PBOT.go=n=>go(n);PBOT.spots=()=>SPOTS;PBOT.cards=()=>CARDS;window.PBOT=PBOT;
 PBOT.guard=()=>{if(busy)return;if(S.xcal)return;
  if(spot<0||!spotFree(spot)){
   const box=[cur[0]+10,cur[1],80,100];const occ=occluders().find(o=>hit(box,o));
   const px=occ?Math.round(occ[0]-92):-1;const c=CARDS[curCard];const onCard=c&&px>c[0]-20&&px<c[0]+c[2]-60;const pbox=[px+10,cur[1],80,100];
   if(occ&&onCard&&!occluders().some(o=>hit(pbox,o))){
    busy=true;walkTo(px,()=>{clear();w.style.transition='none';w.classList.add('peek');later(()=>{w.classList.remove('peek');busy=false;const m=nearestFree();if(m>=0)go(m)},2800)})}
   else{const n=nearestFree();if(n>=0)go(n)}}};
 function exercise(){const e=EX[Math.floor(Math.random()*EX.length)];w.classList.add('ex','ex-'+e);later(()=>w.classList.remove('ex','ex-'+e),9000)}
 function tick(){if(calm)return;if(document.hidden||busy||S.xcal){later(tick,5000);return}
  const free=SPOTS.map((_,n)=>n).filter(n=>n!==spot&&spotFree(n));
  const near=free.filter(n=>SPOTS[n][2]===curCard&&Math.abs(SPOTS[n][0]-cur[0])<520&&Math.abs(SPOTS[n][0]-cur[0])>120);
  const other=free.filter(n=>SPOTS[n][2]!==curCard);
  const r=Math.random();
  if(r<.35&&near.length)go(near[Math.floor(Math.random()*near.length)],()=>{if(Math.random()<.5)later(exercise,1500)});
  else if(r<.55&&other.length)go(other[Math.floor(Math.random()*other.length)],()=>{if(Math.random()<.5)later(exercise,1500)});
  else exercise();
  later(tick,24000+Math.random()*16000)}
 setTimeout(()=>{buildSpots();let n=0,bd=1e9;SPOTS.forEach((p,i)=>{const d=Math.hypot(p[0]-355,p[1]-46);if(d<bd){bd=d;n=i}});spot=n;curCard=SPOTS[n][2]||0;w.style.transition='none';w.style.left=SPOTS[n][0]+'px';w.style.top=SPOTS[n][1]+'px';cur=[SPOTS[n][0],SPOTS[n][1]];PBOT.guard()},60);
 addEventListener('resize',()=>later(buildSpots,200));
 later(tick,9000)}
let UI;function mountStatic(){stage.innerHTML=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="grainI" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.7" numOctaves="2" seed="7" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .38 -.13" result="w"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -.42 .27" result="d"/><feComposite in="w" in2="SourceGraphic" operator="in" result="wi"/><feComposite in="d" in2="SourceGraphic" operator="in" result="di"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="di"/><feMergeNode in="wi"/></feMerge></filter><pattern id="hatchI" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 8h16" style="stroke:var(--ill-c)" stroke-width="2.2"/></pattern><filter id="rough"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3.4"/></filter></svg><div class="bgfx"><div class="blob b1"></div><div class="blob b2"></div>${bgHTML()}</div><div class="propi-wrap">${PROPI}</div><div id="ui"></div>`;UI=document.getElementById('ui')}
function render(){if(!UI){mountStatic();propiLoop()}const keep=document.activeElement&&document.activeElement.id;const pos=keep&&document.activeElement.selectionStart;
const th=document.getElementById('thread');const atBottom=!th||th.scrollTop+th.clientHeight>=th.scrollHeight-20;
const ak=activeKey();let main=(S.panel==='cal'?calSmall():S.panel==='clients'?clientsPanel():S.panel==='new'?newPanel():S.panel==='done'?donePanel():chat());if(ak||S.panel==='done'){const R=ak?slotRight(ak):railW();main=main.replace('<section class="dock',`<section style="right:${R}px" class="dock`).replace('<div class="folders',`<div style="right:${R+359}px" class="folders`)}
const keepS={};['.convs','.cp','.classes','.clist','.tolist','.ftabs'].forEach(q=>{const e=UI&&UI.querySelector(q);if(e)keepS[q]=e.scrollTop});const idleS={};UI&&UI.querySelectorAll('.thread[data-k]').forEach(e=>idleS[e.dataset.k]=e.scrollTop);const thTop=th?th.scrollTop:0;
UI.innerHTML=dash()+rail()+railChip()+main+idleDocks()+xcal()+editor()+(S.toast?`<div class="toast">${esc(S.toast)}</div>`:'');
if(keep){const el=document.getElementById(keep);if(el){el.focus();try{el.setSelectionRange(pos,pos)}catch(e){}}}
const t=document.getElementById('thread');if(t)t.scrollTop=atBottom?t.scrollHeight:thTop;Object.entries(keepS).forEach(([q,v])=>{const e=UI.querySelector(q);if(e)e.scrollTop=v});UI.querySelectorAll('.thread[data-k]').forEach(e=>{e.scrollTop=e.dataset.k in idleS?idleS[e.dataset.k]:e.scrollHeight});
PBOT.guard();const dr=document.getElementById('draft');if(dr){dr.style.height='22px';dr.style.height=Math.min(96,dr.scrollHeight)+'px'}}
function toast(m){S.toast=m;render();clearTimeout(toast.t);toast.t=setTimeout(()=>{S.toast='';render()},2600)}
function toScrollNow(){const L=document.querySelector('.tolist.tl2');const el=L&&L.querySelector('.mwc:not(.past)');if(L&&el)L.scrollTop=Math.max(0,el.offsetTop-L.querySelector('.mcol').offsetTop-6+L.querySelector('.mcol').offsetTop-L.offsetTop-260)}
function scrollToNow(){const el=document.querySelector('#classes [data-now="1"]');const box=document.getElementById('classes');if(el&&box)box.scrollTop=el.offsetTop-box.offsetTop-4;else if(box)box.scrollTop=0}

/* ---------- actions ---------- */
/* ---- several open conversations: oldest stays right, newer open to its left ---- */
const RAILCHIP=280;
const railW=()=>S.rail?(S.railMin?RAILCHIP+12:360):12;
const isMin=k=>S.mins.has(k||activeKey());
const activeKey=()=>S.chat?'chat:'+S.chat:(['new','cal','clients','done'].includes(S.panel)?'new':null);
/* up to 6 conversations; the one in use stays full size, the others shrink to share the bottom bar */
function dockLayout(){const ak=activeKey();const n=S.order.length;const idle=n-(S.order.includes(ak)?1:0);
 const room=1920-railW()-65-24-(ak?360+12+(S.tpl?50:0):0);const gap=idle>6?6:12;const iw=idle?Math.max(64,Math.min(360,Math.floor((room-gap*(idle-1))/idle))):360;
 const L={};let r=railW();S.order.forEach(k=>{const wd=k===ak?360:iw;L[k]={right:r,width:wd};r+=wd+(k===ak?12:gap)+(k===ak&&S.tpl?50:0)});return L}
const slotRight=k=>(dockLayout()[k]||{right:railW()}).right;
const slotW=k=>(dockLayout()[k]||{width:360}).width;
function addKey(k){if(!S.order.includes(k)){S.order.push(k);if(S.order.length>12)S.order.shift()}}
function saveNew(){if(activeKey()==='new')S.newSave={to:S.to.slice(),bc:S.bcText}}
function openChatId(id){saveNew();addKey('chat:'+id);A._openChat(id)}
function idleDocks(){const ak=activeKey();return S.order.filter(k=>k!==ak).map(k=>{const R=slotRight(k);
 if(k==='new'){const n=S.newSave||{to:[],bc:''};
  if(S.mins.has('new'))return `<section class="dock idle min${slotW(k)<150?' tiny':''}" style="right:${R}px;width:${slotW(k)}px" aria-label="New message (minimised)"><div class="dh" data-a="focusDock" data-k="new"><span class="sb-ic">${I('chat',15)}</span><b>New message</b>${(n.bc||n.to.length)?'<i class="dr-dot" title="Unsent draft"></i>':''}<span class="dh-act"><button class="ib" data-a="focusDock" data-k="new" aria-label="Expand" style="transform:rotate(180deg)">${I('down',22)}</button><button class="ib" data-a="closeDock" data-k="new" aria-label="Close">${I('x',18)}</button></span></div></section>`;
  return `<section class="dock idle${slotW(k)<300?' narrow':''}${slotW(k)<150?' tiny':''}" style="right:${R}px;width:${slotW(k)}px" aria-label="New message (paused)"><div class="dh" data-a="focusDock" data-k="new"><span class="sb-ic">${I('chat',15)}</span><b>New message</b><span class="dh-act"><button class="ib" data-a="minDock" data-k="new" aria-label="Minimise">${I('down',22)}</button><button class="ib" data-a="closeDock" data-k="new" aria-label="Close">${I('x',18)}</button></span></div>
  <div class="idle-body" data-a="focusDock" data-k="new"><div class="idle-to">${n.to.length?'To · '+esc(n.to.map(t=>t.label).join(', ')):'No recipients yet'}</div><p>${esc(n.bc)||'<span>Nothing written yet</span>'}</p></div>
  <button class="comp-idle" data-a="focusDock" data-k="new">Continue writing</button></section>`}
 const c=C.find(x=>'chat:'+x.id===k);if(!c)return'';const d=S.draft[c.id]||'';
 if(S.mins.has(k))return `<section class="dock idle min${slotW(k)<150?' tiny':''}" style="right:${R}px;width:${slotW(k)}px" aria-label="Chat with ${c.n} (minimised)"><div class="dh" data-a="focusDock" data-k="${k}">${face(c,30)}<b>${c.n}</b>${d?'<i class="dr-dot" title="Unsent draft"></i>':''}<span class="dh-act"><button class="ib" data-a="focusDock" data-k="${k}" aria-label="Expand" style="transform:rotate(180deg)">${I('down',22)}</button><button class="ib" data-a="closeDock" data-k="${k}" aria-label="Close">${I('x',18)}</button></span></div></section>`;
 return `<section class="dock idle${slotW(k)<300?' narrow':''}${slotW(k)<150?' tiny':''}" style="right:${R}px;width:${slotW(k)}px" aria-label="Chat with ${c.n} (paused)"><div class="dh" data-a="focusDock" data-k="${k}">${face(c,30)}<b>${c.n}</b><span class="dh-act"><button class="ib" data-a="minDock" data-k="${k}" aria-label="Minimise">${I('down',22)}</button><button class="ib" data-a="closeDock" data-k="${k}" aria-label="Close">${I('x',18)}</button></span></div>
 <div class="wall">${wallHTML(c.id)}</div><div class="thread" data-k="${k}">${c.thread.map(([t,x,meta])=>t==='day'?`<div class="day">${esc(x)}</div>`:t==='sys'?`<div class="sys">! ${esc(x)}</div>`:`<div class="msg ${t}">${esc(x)}${meta?`<span class="meta">${esc(meta)}</span>`:''}</div>`).join('')}</div>
 <button class="comp-idle" data-a="focusDock" data-k="${k}">${d?esc(d):'Reply to '+c.n.split(' ')[0]+'…'}</button></section>`}).join('')}
const A={
palOpen(){S.palOpen=!S.palOpen},setPal(el){S.pal=+el.dataset.i;applyPal();try{localStorage.setItem('fp-pal',S.pal)}catch(e){}},inF(el){S.inF=el.dataset.v},theme(){S.theme=S.theme==='light'?'dark':'light';document.documentElement.dataset.theme=S.theme;try{localStorage.setItem('fp-theme',S.theme)}catch(e){}},openInbox(){S.rail=true;S.railMin=false;S.railMode='inbox';S.notif=false;S.menu=false},
minRail(){S.railMin=true;S.q=''},expandRail(){S.railMin=false;S.railMode='inbox'},
closeRail(){S.rail=false;S.railMin=false;S.q=''},
/* a click on the home screen: nothing is thrown away, every open window drops to the bottom bar as a small tab */
tuck(){saveNew();S.order.forEach(k=>S.mins.add(k));S.chat=null;if(S.panel!=='done')S.panel=null;S.railMode='inbox';S.tpl=false;S.schedPop=false;S.xcal=false;S.toOpen=false;S.notif=false;S.menu=false;if(S.rail)S.railMin=true},
notif(){S.notif=!S.notif},menu(){S.menu=!S.menu},
openChat(el){openChatId(el.dataset.id)},focusDock(el){const k=el.dataset.k;if(k===activeKey())return;if(k==='new'){S.mins.delete('new');saveNew();S.chat=null;S.railMode='inbox';S.panel='new';const n=S.newSave||{to:[],bc:''};S.to=n.to;S.bcText=n.bc;S.tq='';S.toOpen=false;S.tpl=false;S.sched=null}else openChatId(k.slice(5))},minDock(el){S.mins.add(el.dataset.k)},closeDock(el){const k=el.dataset.k;S.mins.delete(k);S.order=S.order.filter(x=>x!==k);if(k==='new')S.newSave=null},_openChat(id){const c=C.find(x=>x.id===id);c.un=0;S.chat=c.id;S.rail=true;S.railMin=false;S.railMode='client';S.mins.delete('chat:'+id);S.tpl=false;S.folder=0;S.panel=null;S.sched=null;S.schedPop=false;S.notif=false;S.menu=false;S.xcal=false},
backInbox(){S.railMode='inbox'},closeChat(){S.order=S.order.filter(x=>x!=='chat:'+S.chat);S.chat=null;S.railMode='inbox';S.tpl=false;S.schedPop=false},minChat(){const k=activeKey();if(S.mins.has(k)){S.mins.delete(k);S.railMode='client'}else{S.mins.add(k);S.railMode='inbox'}S.tpl=false;S.schedPop=false},
tpl(){S.tpl=!S.tpl;S.schedPop=false},pickTpl(el){const k=+el.dataset.i;S.folder=k;const cc=S.chat&&C.find(x=>x.id===S.chat);const txt=!k?'':(T[k][0]==='Missed'&&cc&&cc.missed&&!S.panel)?missedMsg(cc):T[k][3];if(S.panel==='new')S.bcText=txt.replace(/^Hi /,'Hi {first_name}, ');else if(S.chat)S.draft[S.chat]=txt},folder(el){S.folder=+el.dataset.i},
useTpl(el){const txt=T[+el.dataset.i][3];if(S.panel==='new')S.bcText=txt.replace(/^Hi /,'Hi {first_name}, ');else S.draft[S.chat]=txt;S.tpl=false},
useSuggest(){const c=C.find(x=>x.id===S.chat);S.draft[c.id]=missedMsg(c)},
schedPop(){S.schedPop=!S.schedPop;S.tpl=false},spDay(el){S.sp.d=+el.dataset.k;if(S.sp.t&&S.sp.d===0&&+S.sp.t.slice(0,2)*60<=NOW.getHours()*60+NOW.getMinutes())S.sp.t=null},spTime(el){S.sp.t=el.dataset.v},spSet(){const d=addD(NOW,S.sp.d);S.sched=`${S.sp.d===0?'Today':DN[d.getDay()].slice(0,3)} ${S.sp.t}`;S.schedPop=false},
pickCustom(){const v=document.getElementById('custom').value;if(v){const d=new Date(v);S.sched=`${DN[d.getDay()].slice(0,3)} ${d.getDate()} ${MN[d.getMonth()].slice(0,3)} · ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`}S.schedPop=false},
clearSched(){S.sched=null},
send(){const c=C.find(x=>x.id===S.chat);const t=(S.draft[c.id]||'').trim();if(!t)return;
 if(c.missed)c.missed=null;c.thread.push(['out',t,S.sched?`⏱ Scheduled · ${S.sched}`:'Now · '+c.ch]);c.pv=(S.sched?'Scheduled: ':'You: ')+t;c.tm='Now';S.draft[c.id]='';S.sched=null},
byCal(){S.toOpen=false;S.tq='';S.panel='cal';S.menu=false;S.chat=null;S.railMode='inbox';S.tpl=false;S.sched=null;setTimeout(scrollToNow)},
byClients(){S.panel='clients';S.menu=false;S.chat=null;S.railMode='inbox';S.tpl=false;S.sched=null},
newMsg(){if(S.order.includes('new')&&activeKey()!=='new'){A.focusDock({dataset:{k:'new'}});return}saveNew();addKey('new');S.mins.delete('new');S.newSave=null;S.panel='new';S.tq='';S.to=[];S.toMore=false;S.toOpen=false;S.bcText='';S.chat=null;S.railMode='inbox';S.tpl=false;S.sched=null;S.xcal=false;S.notif=false;setTimeout(()=>{const i=document.getElementById('tq');i&&i.focus()})},backNew(){S.panel='new';S.xcal=false},toOpen(){S.toOpen=true;setTimeout(()=>{const i=document.getElementById('tq');i&&i.focus()})},
toTab(el){S.toTab=el.dataset.v;S.tq='';S.toOpen=true},
toToday(){S.day=new Date(NOW)},toDay(el){S.day=new Date(+el.dataset.t)},toWk(el){S.day=addD(S.day,7*+el.dataset.d)},
toXcal(){S.toOpen=false;S.xcal=true;S.xFromTo=true;S.sel=new Set(S.to.filter(t=>t.k==='class'&&t.id).map(t=>t.id));S.vmenu=false;S.fmenu=false;S.anchor=new Date(S.day)},
toCls(el){const id=el.dataset.id;const k=S.to.findIndex(t=>t.id===id);if(k>=0){S.to.splice(k,1);return}const [ds,t]=id.split('|');const c=dayClasses(new Date(ds)).find(x=>x.t===t);const d=new Date(ds);const pre=sameDay(d,NOW)?'':`${DN[d.getDay()].slice(0,3)} ${d.getDate()} · `;S.to.push({k:'class',id,label:`${pre}${c.t} ${c.n}`,icon:'cal',people:classPeople([c])})},
toAllCls(){const list=dayClasses(S.day);const allOn=list.every(c=>S.to.some(t=>t.id===c.id));if(allOn)S.to=S.to.filter(t=>!list.some(c=>c.id===t.id));else list.forEach(c=>{if(!S.to.some(t=>t.id===c.id))A.toCls({dataset:{id:c.id}})})},
toAllPpl(){if(S.to.some(t=>t.k==='all'))S.to=S.to.filter(t=>t.k!=='all');else{S.to=S.to.filter(t=>t.k==='class');S.to.push({k:'all',label:'Everyone',icon:'users',people:ALL})}},
toPerson(el){const p=ALL[+el.dataset.i];const ei=S.to.findIndex(t=>t.k==='all');if(ei>=0){S.to.splice(ei,1);ALL.forEach(x=>{if(x!==p)S.to.push({k:'person',label:x.n,people:[x]})});return}const k=S.to.findIndex(t=>t.k==='person'&&t.label===p.n);if(k>=0)S.to.splice(k,1);else S.to.push({k:'person',label:p.n,people:[p]})},
addAll(){S.to=S.to.filter(t=>t.k==='class');S.to.push({k:'all',label:'Everyone',icon:'users',people:ALL});S.tq='';S.toOpen=false},
addClass(el){const [ds,t]=el.dataset.id.split('|');const c=dayClasses(new Date(ds)).find(x=>x.t===t);S.to.push({k:'class',label:`${c.t} ${c.n}`,icon:'cal',people:classPeople([c])});S.tq='';S.toOpen=false},
addPerson(el){const p=ALL[+el.dataset.i];S.to.push({k:'person',label:p.n,people:[p]});S.tq='';S.toOpen=false},
rmTo(el){S.to.splice(+el.dataset.i,1)},rmDay(el){const ds=el.dataset.d;S.to=S.to.filter(t=>!(t.k==='class'&&t.id&&t.id.split('|')[0]===ds))},toMore(){S.toMore=true;S.toOpen=true},
sendNew(){const people=uniq(S.to.flatMap(t=>t.people));const title=S.to.map(t=>t.label).join(', ');S.bcTo={kind:S.to.some(t=>t.k==='class')?'classes':'clients',title,people};S.toOpen=false;A.sendBc()},closePanel(){S.mins.delete('new');S.order=S.order.filter(x=>x!=='new');S.newSave=null;S.panel=null;S.to=[];S.tq='';S.toOpen=false;S.sel.clear();S.selClients.clear();S.bcText='';S.tpl=false;S.sched=null;S.xcal=false},
fmenu(){S.fmenu=!S.fmenu},setFilter(el){S.filter=el.dataset.v;S.fmenu=false},
day(el){S.day=addD(S.day,+el.dataset.d);setTimeout(scrollToNow)},
selCls(el){const id=el.dataset.id;S.sel.has(id)?S.sel.delete(id):S.sel.add(id)},
selAll(){const ids=dayClasses(S.day).filter(c=>S.filter==='All'||c.cat===S.filter).map(c=>c.id);const all=ids.every(i=>S.sel.has(i));ids.forEach(i=>all?S.sel.delete(i):S.sel.add(i))},
clearSel(){S.sel.clear()},
calNext(){if(S.xFromTo){S.to=S.to.filter(t=>!(t.k==='class'&&t.id&&!S.sel.has(t.id)));S.xFromTo=false;S.toOpen=true}const ids=[...S.sel];const cls=ids.map(id=>{const [ds,t]=id.split('|');return dayClasses(new Date(ds)).find(c=>c.t===t)});const people=classPeople(cls);
 cls.forEach(c=>{const l=`${c.t} ${c.n}`;if(!S.to.some(t=>t.label===l||t.id===c.id))S.to.push({k:'class',id:c.id,label:l,icon:'cal',people:classPeople([c])})});S.sel.clear();S.panel='new';S.xcal=false},
selClient(el){const i=+el.dataset.i;S.selClients.has(i)?S.selClients.delete(i):S.selClients.add(i)},
selAllClients(){if(S.selClients.size===ALL.length)S.selClients.clear();else ALL.forEach((_,i)=>S.selClients.add(i))},
clientsNext(){const people=[...S.selClients].map(i=>ALL[i]);if(people.length===ALL.length){S.to=S.to.filter(t=>t.k==='class');S.to.push({k:'all',label:'Everyone',icon:'users',people:ALL})}else people.forEach(p=>{if(!S.to.some(t=>t.label===p.n))S.to.push({k:'person',label:p.n,people:[p]})});S.selClients.clear();S.panel='new'},
draftHoliday(){saveNew();addKey('new');S.mins.delete('new');S.notif=false;S.rail=true;S.railMin=false;S.railMode='inbox';S.chat=null;S.to=[{k:'all',label:'Everyone',icon:'users',people:ALL}];S.panel='new';S.toOpen=false;S.bcText=T[5][3].replace(/^Happy/,'Hi {first_name}! Happy')},
sendBc(){const b=S.bcTo;S.to=[];S.tq='';S.done={n:b.people.length,title:b.title,sched:S.sched};S.broadcasts.unshift({n:b.kind==='classes'?'Broadcast · Classes':'Broadcast · Clients',pv:(S.sched?'Scheduled · ':'Sent · ')+b.title,tm:S.sched?S.sched.split(' · ')[0]:'Now',icon:b.kind==='classes'?'cal':'users'});S.panel='done';clearTimeout(S._dt);S._dt=setTimeout(()=>{if(S.panel!=='done')return;const d=UI.querySelector('.dock.sent');if(d)d.classList.add('fade');setTimeout(()=>{if(S.panel==='done'){A.closePanel();render()}},900)},2000);S.sel.clear();S.selClients.clear();S.bcText='';S.sched=null;S.tpl=false},
xcal(){if(S.xcal&&S.xFromTo){A.calNext();return}S.xcal=!S.xcal;S.vmenu=false;S.fmenu=false;S.anchor=new Date(S.day)},vmenu(){S.vmenu=!S.vmenu;S.fmenu=false},setView(el){S.xview=el.dataset.v;S.vmenu=false;S.anchor=new Date(NOW)},
shift(el){const d=+el.dataset.d,a=S.anchor;S.anchor=S.xview==='Week'?addD(a,7*d):S.xview==='Month'?new Date(a.getFullYear(),a.getMonth()+d,1):new Date(a.getFullYear()+d,0,1)},
toWeek(el){S.anchor=new Date(+el.dataset.t);S.xview='Week'},toMonth(el){S.anchor=new Date(S.anchor.getFullYear(),+el.dataset.m,1);S.xview='Month'},
newTpl(){S.editor={name:'',cat:'Personal check-in',text:''};S.tpl=false},closeEditor(){S.editor=null},
tcat(el){S.editor.cat=el.dataset.v},tvar(el){const ta=document.getElementById('ttext');const v=`{${el.dataset.v}}`;const s=ta.selectionStart??S.editor.text.length;S.editor.text=S.editor.text.slice(0,s)+v+S.editor.text.slice(s)},
saveTpl(){const e=S.editor;T.push([e.name.slice(0,11),e.name,'var(--g)',e.text]);S.folder=T.length-1;S.editor=null;S.tpl=true;toast('Template saved')}};
const KEEP_MENUS=new Set(['toDay','toWk','rmDay','toMore','toTab','toToday','toCls','toAllCls','toAllPpl','toPerson','day','rmTo','palOpen','setPal','toOpen','menu','notif','fmenu','vmenu','schedPop','tcat','tvar','setFilter','setView']);
stage.addEventListener('click',e=>{const el=e.target.closest('[data-a]');
 if(!el&&S.toOpen&&!e.target.closest('.tofield,.tolist')){S.toOpen=false;render();return}
 if(!el&&((S.rail&&!S.railMin)||activeKey())&&e.target.closest('.dash,.side,.bgfx')&&!e.target.closest('.npanel')){A.tuck();render();return}
 if(!el){if(S.palOpen&&!e.target.closest('.pal')){S.palOpen=false;render();return}if(S.menu||S.fmenu||S.vmenu||S.schedPop||(S.notif&&!e.target.closest('.npanel'))){S.menu=S.fmenu=S.vmenu=S.schedPop=false;if(!e.target.closest('.npanel'))S.notif=false;render()}return}
 const a=el.dataset.a;if(a!=='palOpen'&&a!=='setPal')S.palOpen=false;
 if(!KEEP_MENUS.has(a)){S.menu=false;S.fmenu=false;S.vmenu=false;if(!['spDay','spTime','pickSched','pickCustom'].includes(a))S.schedPop=false}
 if(A[a]){A[a](el);render();if(a==='openChat'||a==='send'){const t=document.getElementById('thread');if(t)t.scrollTop=t.scrollHeight}}});
stage.addEventListener('input',e=>{const t=e.target;
 if(t.id==='q'){S.q=t.value;render()}else if(t.id==='cq'){S.cq=t.value;render()}else if(t.id==='cc1'||t.id==='cc2'){CUSTOM[t.id==='cc1'?0:1]=t.value;try{localStorage.setItem('fp-custom',JSON.stringify(CUSTOM))}catch(e){}applyPal();const sw=document.querySelector('.sw.cust');if(sw){sw.style.setProperty('--a',CUSTOM[0]);sw.style.setProperty('--b',CUSTOM[1])}const sb=document.querySelector('.palbtn .sw');if(sb){sb.style.setProperty('--a',CUSTOM[0]);sb.style.setProperty('--b',CUSTOM[1])}}
 else if(t.id==='tq'){S.tq=t.value;S.toOpen=true;render()}
 else if(t.id==='draft'){S.draft[S.chat]=t.value;const btn=stage.querySelector('[data-a="send"]');btn.disabled=!t.value.trim();btn.classList.toggle('g',!!t.value.trim());t.style.height='22px';t.style.height=Math.min(96,t.scrollHeight)+'px'}
 else if(t.id==='bc'){S.bcText=t.value;const btn=stage.querySelector('[data-a="sendNew"]');const ok=!!(t.value.trim()&&S.to.length);btn.disabled=!ok;btn.classList.toggle('g',ok)}
 else if(t.id==='tname'){S.editor.name=t.value;stage.querySelector('[data-a="saveTpl"]').disabled=!(S.editor.name&&S.editor.text)}
 else if(t.id==='ttext'){S.editor.text=t.value;render()}});
stage.addEventListener('keydown',e=>{if(e.target.id==='tq'&&e.key==='Backspace'&&!e.target.value&&S.to.length){S.to.pop();render();return}
 if(e.target.id==='tq'&&e.key==='Escape'){S.toOpen=false;render();return}
 if(e.target.id==='draft'&&e.key==='Enter'&&!e.shiftKey){e.preventDefault();A.send();render()}
 if(e.key==='Escape'){S.menu=S.notif=S.fmenu=S.vmenu=S.schedPop=false;if(S.editor)S.editor=null;else if(S.tpl)S.tpl=false;render()}
 if(e.key==='Tab'&&S.chat&&!S.draft[S.chat]){const c=C.find(x=>x.id===S.chat);if(c.missed&&c.missed.mode==='ghost'){e.preventDefault();A.useSuggest();render()}}});
document.documentElement.dataset.theme=S.theme;document.documentElement.dataset.glass=new URLSearchParams(location.search).get('glass')||window.FP_GLASS||'a';applyPal();
render();
}
