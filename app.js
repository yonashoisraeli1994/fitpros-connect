{
/* ---------- stage scaling ---------- */
const stage=document.getElementById('stage');
function fit(){const s=Math.min(innerWidth/1920,innerHeight/1080);stage.style.width=Math.max(1920,innerWidth/s)+'px';stage.style.height=Math.max(1080,innerHeight/s)+'px';stage.style.transform=`scale(${s})`}
addEventListener('resize',fit);fit();

/* ---------- icons ---------- */
const P={
play:'<path d="M8 5.5v13l10.5-6.5z"/>',
drop:'<path d="M12 3.5c3 3.6 5.5 6.6 5.5 10a5.5 5.5 0 0 1-11 0c0-3.4 2.5-6.4 5.5-10z"/>',
stretch:'<circle cx="12" cy="4.5" r="1.8"/><path d="M4 8.5l8 1.5 8-1.5M12 10v5l-4 5.5M12 15l4 5.5"/>',
dumb:'<path d="M6.5 7v10M17.5 7v10M3.5 9.5v5M20.5 9.5v5M6.5 12h11"/>',
att:'<path d="M20.5 11.5l-8.6 8.6a5.2 5.2 0 0 1-7.4-7.4l8.9-8.9a3.5 3.5 0 0 1 5 5l-8.9 8.9a1.8 1.8 0 0 1-2.5-2.5l8.2-8.2"/>',
chat:'<path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-9l-4.5 3.5V17H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/><path d="M7.5 9.5h9M7.5 12.5h6"/>',
bell:'<path d="M6 9a6 6 0 1 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/>',
x:'<path d="M6 6l12 12M18 6L6 18"/>',down:'<path d="M6 9l6 6 6-6"/>',left:'<path d="M15 6l-6 6 6 6"/>',right:'<path d="M9 6l6 6-6 6"/>',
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
send:'<path d="M6 12 3.27 3.13A59.8 59.8 0 0 1 21.49 12 59.8 59.8 0 0 1 3.27 20.88L6 12zm0 0h7.5"/>',
alert:'<path d="M12 4.2 2.9 19.6h18.2L12 4.2z"/><path d="M12 10.2v4.4M12 17.3v.2"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>',
pal:'<path d="M12 3a9 9 0 1 0 0 18c1.2 0 2-.9 2-2 0-.5-.2-1-.5-1.4-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.3A3.7 3.7 0 0 0 21 10.7C21 6.4 17 3 12 3Z"/><path d="M7.5 12h.01M9.5 8h.01M14.5 7.5h.01"/>',
moon:'<path d="M20 14.2A8.3 8.3 0 0 1 9.8 4a8.3 8.3 0 1 0 10.2 10.2z"/>',
globe:'<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5a14.5 14.5 0 0 1 0 19 14.5 14.5 0 0 1 0-19z"/>',
msg:'<path d="M4.5 4h15a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H14l-2 3-2-3H4.5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="M7 9h10M7 12.5h6.5"/>',
leaf:'<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.4 5.1-6"/>',
swap:'<path d="M17 2l4 4-4 4M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v1a4 4 0 0 1-4 4H3"/>',
cal:'<rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>',
wa:'<path d="M3.5 20.5l1.3-4A8.5 8.5 0 1 1 8 19.6z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .9a5 5 0 0 1-2.3-2.3l.9-1-1-2z"/>',
mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/>',spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>'};
P.reply='<path d="M10 5l-6 6 6 6"/><path d="M4 11h10a6 6 0 0 1 6 6v2"/>';P.smile='<circle cx="12" cy="12" r="9"/><path d="M8.5 14.2a4.2 4.2 0 0 0 7 0M9 9.8v.2M15 9.8v.2"/>';P.fwd='<path d="M14 5l6 6-6 6"/><path d="M20 11H10a6 6 0 0 0-6 6v2"/>';P.dot='<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/>';P.trend='<path d="M4 16l5-5 4 4 7-8"/><path d="M15 7h5v5"/>';P.bang='<path d="M12 5v9M12 18.4v.4"/>';
P.tpl='<path d="M6.5 3.5h11a1 1 0 0 1 1 1v16l-6.5-4.3-6.5 4.3v-16a1 1 0 0 1 1-1z"/><path d="M9.5 8.5h5M9.5 12h5"/>';
const I=(n,s=22,extra='')=>`<svg class="svgi" style="width:${s}px;height:${s}px" viewBox="0 0 24 24" ${extra}>${P[n]}</svg>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const av=(i,s)=>`<span class="av" style="width:${s}px;height:${s}px;background-size:${32*s}px ${s}px;background-position:${-i*s}px 0"></span>`;

const INI_COL=['#14ea78','#73a0ff','#ffc94d','#ff8f8f','#b380ff','#5ee0c8'];
const seed=c=>c.a!=null?c.a:c.k+3;
const cav=(c,s)=>c.a!=null?av(c.a,s):`<span class="av ini" style="width:${s}px;height:${s}px;background:${INI_COL[c.k%INI_COL.length]};font-size:${Math.round(s*.36)}px">${c.n.split(' ').map(x=>x[0]).join('')}</span>`;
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
 notes:[['leaf','#14ea78','Vegetarian','No meat or fish — plant-based protein in her plan'],['swap','#ffb83f','Switched program a week ago','Moved to Strength Foundations · 26 Nov']],
 upd:{trained:4,meals:true,finish:'On track to finish in ~1 month',finishSub:'If she keeps this pace, she completes her current program by early January',pct:75}},
{id:'daniel',n:'Daniel Levy',a:1,pv:'Can we change the time?',tm:'09:15',un:1,ch:'Email',thread:[['day','Today · 09:15'],['in','Hi! Can we change the time of Wednesday’s session? 18:00 is hard for me.']]},
{id:'maya',n:'Maya Bar',a:2,pv:'I hit a new squat record!',tm:'08:40',un:1,ch:'WhatsApp',thread:[['day','Today · 08:40'],['in','I hit a new squat record! 85 kg 🎉']]},
{id:'yossi',n:'Yossi Mizrahi',a:3,pv:'I’ve missed a few sessions.',tm:'Monday',ch:'FitPros',missed:{cls:'Morning Strength · 06:30',n:3,days:['Wed 11','Fri 13','Mon 16'],tm:'06:30'},thread:[['day','Monday'],['in','I’ve missed a few sessions. Work has been crazy.'],['out','No worries, let’s get you back on track.']]},
{id:'tamar',n:'Tamar Dovrat',a:4,pv:'Ready for my first session!',tm:'Sunday',ch:'Email',thread:[['day','Sunday'],['in','Ready for my first session!']]},
{id:'shira',n:'Shira Katz',a:5,pv:'See you on Thursday',tm:'Sun',ch:'WhatsApp',thread:[['day','Sunday'],['out','Thursday 07:30 Reformer Pilates works?'],['in','See you on Thursday']]},
{id:'omer',n:'Omer Levi',a:6,pv:'I finished my program',tm:'Sat',ch:'FitPros',thread:[['day','Saturday'],['in','I finished my program']]},
{id:'yael',n:'Yael Mizrahi',a:7,pv:'Thanks for the warm-up tips',tm:'Sat',ch:'WhatsApp',thread:[['day','Saturday'],['in','Thanks for the warm-up tips']]},
{id:'eitan',n:'Eitan Perez',a:8,pv:'Can you share the new plan?',tm:'Fri',ch:'Email',thread:[['day','Friday'],['in','Can you share the new plan?']]},
{id:'dana',n:'Dana Halevi',a:9,pv:'The new schedule works for me',tm:'Fri',ch:'WhatsApp',thread:[['day','Friday'],['in','The new schedule works for me']]},
{id:'tal',n:'Tal Azulay',a:10,pv:'Thanks, see you next week',tm:'Thu',ch:'FitPros',thread:[['day','Thursday'],['in','Thanks, see you next week']]},
{id:'amit',n:'Amit Ron',a:11,pv:'Got it, thank you',tm:'Thu',ch:'Email',missed:{cls:'HIIT Burn · 16:30 yesterday',days:['Sun 15'],tm:'Yesterday'},thread:[['day','Thursday'],['out','New program is in the app.'],['in','Got it, thank you']]},
{id:'lior',n:'Lior Ben-David',a:13,k:0,pv:'Can I bring a friend on Friday?',tm:'Wed',ch:'WhatsApp',thread:[['day','Wed'],['in','Can I bring a friend on Friday?']]},
{id:'roni',n:'Roni Gal',a:14,k:1,pv:'My knee feels much better now',tm:'Wed',ch:'FitPros',thread:[['day','Wed'],['in','My knee feels much better now']]},
{id:'itay',n:'Itay Cohen',a:15,k:2,pv:'What should I eat before training?',tm:'Tue',ch:'Email',thread:[['day','Tue'],['in','What should I eat before training?']]},
{id:'neta',n:'Neta Shani',a:16,k:3,pv:'Done! 5 km in 28 minutes',tm:'Tue',ch:'WhatsApp',thread:[['day','Tue'],['in','Done! 5 km in 28 minutes']]},
{id:'avi',n:'Avi Friedman',a:17,k:4,pv:'Running late, 10 minutes',tm:'Mon',ch:'WhatsApp',thread:[['day','Mon'],['in','Running late, 10 minutes']]},
{id:'michal',n:'Michal Tal',a:18,k:5,pv:'Loved today’s Pilates class',tm:'Mon',ch:'FitPros',thread:[['day','Mon'],['in','Loved today’s Pilates class']]},
{id:'gil',n:'Gil Paz',a:19,k:6,pv:'Is the 06:30 class still on?',tm:'12 Nov',ch:'Email',thread:[['day','12 Nov'],['in','Is the 06:30 class still on?']]},
{id:'hila',n:'Hila Raz',a:20,k:7,pv:'Thanks for the new program!',tm:'11 Nov',ch:'WhatsApp',thread:[['day','11 Nov'],['in','Thanks for the new program!']]},
{id:'ofer',n:'Ofer Levin',a:21,k:8,pv:'Back from vacation, ready to go',tm:'10 Nov',ch:'FitPros',thread:[['day','10 Nov'],['in','Back from vacation, ready to go']]},
{id:'shani',n:'Shani Dahan',a:22,k:9,pv:'Can we do a session online?',tm:'9 Nov',ch:'Email',thread:[['day','9 Nov'],['in','Can we do a session online?']]}];
const MORE=['Lior Ben-David','Roni Gal','Itay Cohen','Neta Shani','Avi Friedman','Michal Tal','Gil Paz','Hila Raz','Ofer Levin','Shani Dahan','Yuval Segal','Keren Adler','Nir Golan','Adi Weiss','Eden Mor','Liat Baron','Omri Katz','Tamar Ben-Ami','Ariel Sasson'];
const ALL=[...C.map(c=>({n:c.n,a:c.a,ch:c.ch})),...MORE.filter(n=>!C.some(c=>c.n===n)).map((n,i)=>({n,a:23+i,ch:['WhatsApp','Email','FitPros'][i%3]}))];
const T=[['No template','','#9aa3ae','Write your own message. Pick a folder to start from a template.'],
['Injury','Check-in after injury','#F27373','Sorry you’re hurting. Make sure you rest and take it easy this week. Feel better soon!',['injury']],
['Cancelled','Session cancelled','#7399FF','Unfortunately, this session is cancelled. I’d like to see you at the next class.',['sched']],
['Keep going','Encouragement','#FACC4D','You’re doing great, keep showing up. The progress is real.',['cheer']],
['PR','Celebrate an achievement','#14ea78','Congrats on your new personal record this week. Proud of you!',['cheer']],
['Holiday','Holiday schedule','#b380ff','Happy holidays! The studio is closed over the holiday, and new times are now available. Wishing you a restful break!',['sched','cheer']],
/* class set, as in the Figma frame "Class flow · Templates" (6th field 'c'); 'g' = only when messaging several chosen clients */
['Cancelled','Session cancelled','#7399FF','Unfortunately, this session is cancelled. I’d like to see you at the next class.',['csched'],'c'],
['Equipment','New equipment','#14ea78','New kettlebells and rowers just arrived at the studio. Come try them in your next class!',['ccheck'],'c'],
['Great work','Great work','#FACC4D','Great work in class today, everyone. Your effort really shows!',['cmot'],'c'],
['Lost','Left something at the studio','#14ea78','Someone left a water bottle and a towel at the studio. Message me to pick them up.',['ccheck'],'c'],
['Workshop','Workshop or special event','#7399FF','Join us on {date} at {time} for our {workshop name}. Save your spot in advance.',['csched'],'c'],
['Holiday','Holiday greeting','#FACC4D','Happy holidays! Wishing you a restful break. See you back in class soon.',['cmot'],'c'],
['Vacation','Coach on vacation','#7399FF','I’m on vacation until {date}, so classes during this time are cancelled. See you when I’m back!',['csched'],'c'],
['Update','Training update','#7399FF','Hi {first_name}, a quick update about your training this week: ',['sched'],'g'],
['Missed','Missed session','#ffb83f','Hi {first_name}, we missed you at {last_session}. Everything okay? Want me to save you a spot at the next one?',['sched']]];
const TK={great:8,update:13};
/* a tab is a category (icon + colour); a template can sit in more than one */
const CATS=[['injury','heart','Injury'],['sched','cal','Schedule'],['cheer','star','Encouragement']];
const CATS_C=[['csched','cal','Schedule'],['ccheck','chat','Check-in'],['cmot','star','Motivation']];
const EDIT='<svg class="mini" viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
const TRASH='<svg class="mini" viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>';
/* templates: one button in the composer opens a popover. Categories on the left, the templates of the one pointed at on the right; it opens on the category that holds the suggestion. */
P.more='<circle cx="5.5" cy="12" r=".9"/><circle cx="12" cy="12" r=".9"/><circle cx="18.5" cy="12" r=".9"/>';
const tplBtn=()=>`<button class="tbtn${S.tpl?' on':''}" data-a="tpl" aria-haspopup="dialog" aria-expanded="${!!S.tpl}">${I('tpl',16)}<span>Templates</span></button>`;
function tplPop(sug,mode='p'){const fits=t=>mode==='c'?t[5]==='c':!t[5]||t[5]===mode;
 const cats=(mode==='c'?CATS_C:CATS).map(([key,,name])=>({key,name,list:T.map((t,k)=>({t,k})).filter(x=>x.k&&fits(x.t)&&(x.t[4]||['cheer']).includes(key)).sort((a,b)=>(b.k===sug)-(a.k===sug))})).filter(x=>x.list.length);
 const tab=cats.find(x=>x.key===S.tplTab)||cats.find(x=>x.list.some(y=>y.k===sug))||cats[0];
 return `<div class="tscrim${S.tplFresh?' fresh':''}" data-a="tpl" aria-hidden="true"></div><div class="spop tpop${S.tplFresh?' fresh':''}" role="dialog" aria-label="Templates">
 <div class="tp-c"><div class="sp-h">Templates</div>${cats.map(x=>`<button class="tp-cat${x===tab?' on':''}${x.list.some(y=>y.k===sug)?' sug':''}" data-a="tplTab" data-v="${x.key}" aria-expanded="${x===tab}">${esc(x.name)}${I('right',15)}</button>`).join('')}<span class="grow"></span><button class="tmanage" data-a="newTpl">Manage templates</button></div>
 <div class="tp-l">${cats.map(x=>`<div class="tp-p${x===tab?' on':''}" data-k="${x.key}">${x.list.map(({t,k})=>`<button class="tr${k===sug?' sug':''}" data-a="useTpl" data-i="${k}"><b>${esc(t[1])}${k===sug?'<em>Suggested</em>':''}</b><span>${esc(t[3])}</span></button>`).join('')}</div>`).join('')}</div></div>`}
/* pointing at (or tabbing to) a category shows its templates, without a click and without a re-render */
function tplShow(b){if(S.tplTab===b.dataset.v&&b.classList.contains('on'))return;S.tplTab=b.dataset.v;const pop=b.closest('.tpop');
 pop.querySelectorAll('.tp-cat').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-expanded',on)});
 pop.querySelectorAll('.tp-p').forEach(x=>x.classList.toggle('on',x.dataset.k===S.tplTab))}
const cur=()=>C.find(x=>x.id===S.chat);
const stamp=()=>`Today ${p2(NOW.getHours())}:${p2(NOW.getMinutes())}`;
/* private coach records per client: limitations and notes, each with a time stamp */
function info(c){if(!c.info)c.info=c.id==='noa'?{lims:[{t:'Lower-back pain after training',at:'Today 10:48',src:'From chat'}],notes:[{t:'Vegetarian — plant-based protein in her plan',at:'12 Mar 2025'},{t:'Switched to Strength Foundations',at:'9 Nov'}]}:{lims:[],notes:[]};return c.info}
function activity(c){const out=[];const lastIn=[...c.thread].reverse().find(m=>m[0]==='in');
 if(lastIn)out.push(['#73a0ff',`Wrote “${lastIn[1].length>40?lastIn[1].slice(0,38)+'…':lastIn[1]}”`,/^\d/.test(c.tm)&&c.tm.includes(':')?'Today '+c.tm:c.tm]);
 if(c.missed)out.push(['#ffb83f',`Missed ${c.missed.cls.split(' ·')[0]}`,'Today 07:00']);
 recentWorkouts(c).forEach(([n,d,m],i)=>out.push(['var(--g)',`Logged ${n} · ${m}`,`${d} ${['07:40','18:20','09:05','17:45'][i]}`]));
 return out.slice(0,5)}
const missedMsg=c=>{const f=c.n.split(' ')[0],[cls,at]=c.missed.cls.split(' · '),n=c.missed.n||1;return n>=3?`Hi ${f}, I noticed you missed the last ${['three','four','five'][n-3]||n} ${cls} sessions. Is everything okay? If ${at} is hard right now, I can move you to a later class.`:fillT(T.find(t=>t[1]==='Missed session')[3],c)};
const fillT=(t,c)=>t.replace(/\{first_name\}/g,c.n.split(' ')[0]).replace(/\{last_session\}/g,c.missed?c.missed.cls.split(' · ')[0]:'our last session').replace(/\{next_session\}/g,'the next session').replace(/\{coach_name\}/g,'Dafna');
/* what the reply field offers, always a template from the library and named as one */
function suggestFor(c){const tk=n=>T.findIndex(t=>t[1]===n&&!t[5]);if(c.missed)return{text:missedMsg(c),k:tk('Missed session')};
 const m=c.thread.filter(x=>x[0]==='in'||x[0]==='out').pop();if(!m||m[0]!=='in')return null;
 const k=/pain|hurt|injur|sore/i.test(m[1])?tk('Check-in after injury'):/record|personal best|\bPR\b/i.test(m[1])?tk('Celebrate an achievement'):-1;return k>0?{text:fillT(T[k][3],c),k}:null}

/* ---------- state ---------- */
/* ---- colour palettes: every tinted token is turned to the palette's hue in OKLCH, lightness untouched ---- */
const PALS=[['lime','Lime',null],['graphite','Graphite',{h:150,k:0,wh:85,g:"#14ea78",gd:"#001c0b",pos:"#06783b"}],['citrus','Citrus',{h:280,k:3.2,hl:105,kl:3.4,hd:285,hd2:300,kd:1.3,wh:40,g:"#d4ff3a",gd:"#1a2400",pos:"#4b2fd6"}],['harbor','Harbor',{h:258,k:3.2,hl:55,kl:3.2,hd:258,kd:1.2,wh:98,g:"#ff7a6b",gd:"#330a04",pos:"#1f4fd0"}],['orchid','Orchid',{h:330,k:3.0,hl:235,kl:3.2,hd:330,hd2:250,kd:1.3,wh:100,g:"#5cd2ff",gd:"#00222e",pos:"#b0186b"}]];
/* '#e8ede9' is the one white of all primary text: it stays neutral in every palette */
const PKEEP=new Set(['#ffffff','#000000','#e8ede9','#fbbf24','#ffb83f','#ff8f8f','#f58c8c','#ec5d62','#e5484d','#e5261c','#73a0ff','#2f5fd0','#8a5a00','#1a1300','#25d366']);
const PSKIP=new Set(['--ov','--ga','--red','--amb','--ambr','--d-blue','--g','--gr','--gd','--d-pos','--d-rkc','--line']);
const PACC=new Set(['#1a3a28','#204932','#e8fbea']);
const s2l=c=>{c/=255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4},l2s=c=>{c=Math.max(0,Math.min(1,c));return Math.round(255*(c<=.0031308?12.92*c:1.055*c**(1/2.4)-.055))};
function hex2lch(h){const [r,g,b]=[1,3,5].map(i=>s2l(parseInt(h.slice(i,i+2),16)));
 const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
 const L=.2104542553*l+.793617785*m-.0040720468*s,a=1.9779984951*l-2.428592205*m+.4505937099*s,b2=.0259040371*l+.7827717662*m-.808675766*s;
 return [L,Math.hypot(a,b2),(Math.atan2(b2,a)*180/Math.PI+360)%360]}
function lch2hex(L,C,H){let r;for(let i=0;i<60;i++){const a=C*Math.cos(H*Math.PI/180),b=C*Math.sin(H*Math.PI/180);
  const l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3;
  r=[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s];
  if(r.every(x=>x>=-.0005&&x<=1.0005))break;C*=.95}
 return '#'+r.map(x=>l2s(x).toString(16).padStart(2,'0')).join('')}
function palShift(v,p,name='',light=false){let n=0;return v.replace(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g,m=>{let h=m.toLowerCase();if(h.length===4)h='#'+[...h.slice(1)].map(c=>c+c).join('');
 if(PKEEP.has(h))return h;const [L,C]=hex2lch(h),hd=p.hd??p.h,hl=p.hl??hd;
 if(PACC.has(h))return lch2hex(L,C,p.ah);
 if(L>.25&&C>.05)return lch2hex(L,C*(p.kd??p.k),name==='--d-page'?[hd,p.hd2??hd][Math.min(n++,1)]:hd);
 if((light||name.startsWith('--d-'))&&L>.5)return lch2hex(L,C*(p.kl??p.k),hl);
 return lch2hex(L,C*p.k,p.h)})}
/* the tokens as the stylesheet states them (the lime original), read once: the base block, the dark dashboard, and the light messaging layer */
function palBase(){if(palBase.c)return palBase.c;const out={r:[],d:[],l:[]};
 for(const sh of document.styleSheets){if(!sh.href)continue;let rules;try{rules=sh.cssRules}catch(e){continue}
  for(const r of rules){if(!r.selectorText)continue;const k=r.selectorText===':root'?'r':/^:root\[data-theme=["']?dark["']?\]$/.test(r.selectorText)?'d':/^:root\[data-theme=["']?light["']?\]$/.test(r.selectorText)?'l':null;if(!k)continue;
   for(const nm of r.style)if(nm.startsWith('--')&&!PSKIP.has(nm))out[k].push([nm,r.style.getPropertyValue(nm).trim()])}}
 return palBase.c=out}
/* the caution colour: the palette's own warm hue (wh), or for a palette of the coach's the warm tone furthest from its accent and its panels. One lightness for all, so it reads the same everywhere */
const WARN=[85,100,40],hueGap=(a,b)=>{const d=Math.abs(a-b)%360;return d>180?360-d:d};
const warnHue=(p,H)=>p.wh??WARN.reduce((a,b)=>Math.min(hueGap(b,H),hueGap(b,p.h))>Math.min(hueGap(a,H),hueGap(a,p.h))?b:a);
const hexRgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).join(',');
function palCss(p){const [L,C,H]=hex2lch(p.g);p.ah=H;const b=palBase(),rgb=hexRgb(p.g),wh=warnHue(p,H),amb=lch2hex(.85,.115,wh);
 const blk=(list,light)=>list.map(([n,v])=>`${n}:${palShift(v,p,n,light)}`).join(';');
 return `:root{${blk(b.r)};--g:${p.g};--gr:${rgb};--gd:${p.gd};--d-pos:${p.pos||lch2hex(.5,Math.min(C,.16),H)};--d-rkc:${p.g};--amb:${amb};--ambr:${hexRgb(amb)}}\n:root[data-theme=dark]{${blk(b.d)};--d-pos:${p.g};--d-rkc:${lch2hex(Math.min(L+.04,.93),C*.8,H)}}\n:root[data-theme=light]{${blk(b.l,true)};--amb:${lch2hex(.47,.11,wh)}}`}
/* a palette of the coach's own: three picked colours give two hues and an accent; lightness stays ours so text stays readable */
function custParams(c){const [,Ca,Ha]=hex2lch(c.a),[,Cb,Hb]=hex2lch(c.b),[Lg,Cg,Hg]=hex2lch(c.c),kk=C=>Math.min(3.4,C/.03);
 return {h:Hb,k:kk(Cb),hl:Ha,kl:kk(Ca),hd:Hb,kd:Math.min(1.3,Cb/.05),g:c.c,gd:Lg>.62?lch2hex(.17,Math.min(Cg,.05),Hg):'#ffffff'}}
const custOf=id=>/^c\d+$/.test(id)?S.custs[+id.slice(1)]:null;
const palParams=id=>{const c=custOf(id);return c?custParams(c):(PALS.find(x=>x[0]===id)||[])[2]};
function applyPal(){let st=document.getElementById('pal');if(!st){st=document.createElement('style');st.id='pal';document.head.appendChild(st)}
 const p=palParams(S.pal);st.textContent=p?palCss(p):'';try{localStorage.setItem('fp-pal',S.pal);localStorage.setItem('fp-pal-customs',JSON.stringify(S.custs))}catch(e){}}
/* a swatch is the accent over the palette's second colour at full strength (the tone of its dark dashboard), so the pair reads as two colours; greys get a mid grey */
const palSw=(id,p)=>!p?['#14ea78','#1d2520']:[p.g,p.k===0?'#6f6f6f':palShift('#1f653d',p)];
const palSwNow=()=>palSw(S.pal,palParams(S.pal));
const CUST_MAX=4,CUST_START=[{a:'#ffe1c2',b:'#1d2f6b',c:'#ff7a6b'},{a:'#d9f2ff',b:'#5a1f4a',c:'#ffd23f'},{a:'#fff3c4',b:'#0f4f4a',c:'#ff6fae'},{a:'#e9defa',b:'#5a2410',c:'#3ddc97'}];
function palPop(){if(!S.palOpen)return'';const sw=(id,name,p)=>{const [a,b]=palSw(id,p);return `<button class="sw${S.pal===id?' on':''}" data-a="setPal" data-v="${id}" title="${name}" aria-label="${name}" aria-pressed="${S.pal===id}" style="--a:${a};--b:${b}"></button>`};
 const c=custOf(S.pal),n=S.custs.length;
 return `<div class="palpop" role="dialog" aria-label="Colour palette"><div class="pal-row">${PALS.map(([id,name,p])=>sw(id,name,p)).join('')}${S.custs.map((x,i)=>sw('c'+i,n>1?`Your palette ${i+1}`:'Your palette',custParams(x))).join('')}${n<CUST_MAX?`<button class="sw cust" data-a="palNew" title="New palette" aria-label="New palette">${I('plus',14)}</button>`:''}</div>
${c?`<div class="pal-cust">${[['a','Light','The colour of the light backgrounds'],['b','Dark','The colour of the dark panels and of dark mode'],['c','Accent','Buttons, highlights and Propi']].map(([k,l,t])=>`<label title="${t}"><input type="color" id="pc-${k}" value="${c[k]}"><span>${l}</span></label>`).join('')}<button class="pal-del" data-a="palDel" aria-label="Delete this palette" title="Delete this palette">${TRASH}</button></div>`:''}</div>`}
function applyTheme(){document.documentElement.dataset.theme=S.theme;try{localStorage.setItem('fp-theme',S.theme)}catch(e){}}
const S={nmOut:new Set(),attPrev:null,att:{},attPop:false,attTab:'program',pal:(()=>{try{const v=localStorage.getItem('fp-pal');return v==='custom'?'c0':/^c\d+$/.test(v)||PALS.some(x=>x[0]===v)?v:'lime'}catch(e){return'lime'}})(),custs:(()=>{const ok=c=>c&&['a','b','c'].every(k=>/^#[0-9a-f]{6}$/i.test(c[k]+''));try{const l=JSON.parse(localStorage.getItem('fp-pal-customs'));if(Array.isArray(l))return l.filter(ok).slice(0,4);const o=JSON.parse(localStorage.getItem('fp-pal-custom'));return ok(o)?[o]:[]}catch(e){return[]}})(),palOpen:false,theme:(()=>{try{return localStorage.getItem('fp-theme')}catch(e){}})()==='dark'?'dark':'light',rail:false,railMode:'inbox',q:'',menu:false,notif:false,chat:null,min:false,tpl:false,folder:0,draft:{},sched:null,schedPop:false,
panel:null,// 'cal' | 'clients' | 'compose' | 'done'
day:new Date(NOW),filter:'All',fmenu:false,sel:new Set(),selClients:new Set(),cq:'',bcTo:null,bcText:'',
xcal:false,xview:'Week',anchor:new Date(NOW),vmenu:false,editor:null,broadcasts:[],toast:'',schedAt:null,pick:{mode:'list',d:null,t:null,m:0},scheduled:[],inboxTab:'all',edit:null,tplTab:null,nm:{q:'',pick:true,tab:'cls'},nmFresh:false};
const unreadTotal=()=>C.filter(c=>c.un).length;
Object.assign(S,{reply:{},mx:{},mact:null,fwd:null,nDone:{},nOpen:null,nEdit:null,nText:'',nFresh:false,nJust:null});

/* ---------- render ---------- */
const PROPI=document.getElementById('propi-src').innerHTML;
const PSIDE=document.getElementById('pside-src').innerHTML;
applyTheme();if(/^c\d+$/.test(S.pal)&&!custOf(S.pal))S.pal='lime';applyPal();
function dash(){const navs=[['grid',190,1],['users',232],['bars',274],['gear',316],['doc',400],['clip',442],['db',484],['phone',568],['globe',610],['msg',652]];
return `<div class="bgfx"></div>
<aside class="side"><div class="logo">${I('db',24,'style="color:#fff"')}</div><div class="coach">${av(12,38)}<span class="free">FREE</span></div>
${navs.map(([n,y,on])=>`<button class="nav${on?' on':''}" style="top:${y*1.125-22}px" aria-label="${n}">${I(n,22)}</button>`).join('')}
<button class="nav palbtn${S.palOpen?' on':''}" style="top:960px" data-a="pal" aria-label="Colour palette" title="Colour palette" aria-expanded="${S.palOpen}"><span class="sw" style="--a:${palSwNow()[0]};--b:${palSwNow()[1]}"></span></button>
<button class="nav" style="top:1010px" data-a="theme" aria-label="Switch to ${S.theme==='dark'?'light':'dark'} mode" title="Switch to ${S.theme==='dark'?'light':'dark'} mode">${I(S.theme==='dark'?'sun':'moon',22)}</button></aside>
<main class="dash">
<div class="hdr-actions"><button class="ibtn${S.notif?' on':''}" data-a="notif" aria-label="Notifications" aria-expanded="${S.notif}">${I('bell',24)}${needCount()?`<span class="badge">${needCount()}</span>`:''}</button>
<button class="ibtn" data-a="openInbox" aria-label="Messages">${I('chat',24)}${unreadTotal()?`<span class="badge">${unreadTotal()}</span>`:''}</button></div>
<div class="stats glass"><span class="it">${I('users',18)}3 New Clients<span class="up">+50%</span></span><i class="sep"></i><span class="it">${I('act',18)}86 Workouts Completed<span class="up">+12%</span></span><i class="sep"></i><span class="it">${I('doc',18)}5 Programs Shared<span class="up">+25%</span></span></div>
<div class="sec-t" style="left:111px;top:205px">Weekly Report<span class="pro">★ PRO</span></div><div class="sec-s" style="left:111px;top:240px">How your clients are doing this week</div>
<button class="sec-s" style="right:80px;top:226px;color:var(--ink);font-weight:500">View full report →</button>
<section class="wr glass"><div class="metrics"><div><b>24</b><small>Active Clients</small><i>of 30 total</i></div><div><b>86</b><small>Total Workouts</small></div><div><b>365,500</b><small>Total Volume · kg</small></div><div><b>9</b><small>Personal Records</small></div></div>
<div class="perf-t">Top Performers</div><div class="perf">${[['Maya Bar',2,'6 workouts · 2 PRs'],['Daniel Levy',1,'5 workouts · 1 PR'],['Shira Katz',5,'5 workouts']].map(([n,a,s],i)=>`<div class="pc"><span class="rank">0${i+1}</span>${av(a,36)}<div><b>${n}</b><small>${s}</small></div></div>`).join('')}</div></section>
<div class="sec-t" style="left:111px;top:562px">This Month’s Progress</div><div class="sec-s" style="left:111px;top:598px">Track your coaching impact and client engagement</div>
<section class="goals glass"><div class="card-t">Your Goals</div>
<div class="goal"><div class="h">${I('act',17,'style="color:var(--d-blue)"')}Client Workouts</div><div class="track"><i style="width:64%;background:var(--g)"></i></div><div class="f"><span>191 / 300</span><span style="color:var(--d-pos)">64%</span></div></div>
<div class="goal"><div class="h">${I('users',17,'style="color:var(--d-blue)"')}Active Clients</div><div class="track"><i class="b2" style="width:80%"></i></div><div class="f"><span>24 / 30</span><span style="color:var(--d-pos)">80%</span></div></div></section>
<section class="act glass"><div class="card-t">Recent Activity</div>
${[['Noa Cohen logged Full Body Basics · Week 2 · Day 1','Mon 16 Nov 2026 · 1 hour ago'],['Maya Bar set a new PR · Back Squat 85 kg','Mon 16 Nov 2026 · 3 hours ago'],['Daniel Levy logged Upper Body Push · Week 4 · Day 1','Sun 15 Nov 2026 · Yesterday']].map(([a,b])=>`<div class="arow"><i></i><div><b>${a}</b><small>${b}</small></div></div>`).join('')}</section>
${S.notif?notifPanel():''}</main>`}
/* ---- notifications: who needs the coach, worked out from the trainees' state ---- */
function notes(){const by=id=>C.find(c=>c.id===id),f=c=>c.n.split(' ')[0],lastIn=c=>{const m=c.thread.filter(x=>x[0]==='in'||x[0]==='out').pop();return m&&m[0]==='in'?m[1]:null};
 const L=[],noa=by('noa'),dan=by('daniel'),maya=by('maya');
 if(/pain|hurt/i.test(lastIn(noa)||''))L.push({id:'pain:noa',g:'need',p:0,c:noa,tone:'red',ic:'bang',who:f(noa),t:'reported lower-back pain',q:lastIn(noa),tm:noa.tm,cta:'Reply',a:'nOpen',msg:T.find(t=>t[0]==='Injury')[3]});
 C.filter(c=>c.missed).forEach(c=>{const m=c.missed,[cls,at]=m.cls.split(' · '),n=m.n||1;L.push({id:'miss:'+c.id,g:'need',p:n>=3?1:3,c,tone:'amb',ic:'x',who:f(c),t:n>=3?`missed ${n} sessions in a row`:`missed ${cls}`,sub:n>=3?m.cls:`Didn’t show at ${at}`,tm:m.tm||'Today',cta:'Check in',a:'nOpen',miss:m,msg:missedMsg(c)})});
 if(/change the time|resched/i.test(lastIn(dan)||''))L.push({id:'ask:daniel',g:'need',p:2,c:dan,tone:'',ic:'swap',who:f(dan),t:'wants to move Wednesday',q:lastIn(dan),tm:dan.tm,cta:'Reply',a:'nOpen',msg:''});
 if(/record/i.test(lastIn(maya)||''))L.push({id:'pr:maya',g:'good',p:0,c:maya,tone:'g',ic:'trend',who:f(maya),t:'hit a new squat record',q:lastIn(maya),tm:maya.tm,cta:'Congratulate',a:'nOpen',msg:T.find(t=>t[0]==='PR')[3]});
 const days=Math.round((new Date(2026,11,4)-new Date(NOW.getFullYear(),NOW.getMonth(),NOW.getDate()))/864e5);
 if(days>0)L.push({id:'holiday',g:'soon',p:0,ic:'cal',who:'Hanukkah',t:`starts in ${days} days`,sub:'Let your trainees know the holiday hours',tm:'4 Dec',cta:'Draft message',a:'draftHoliday'});
 /* reminders the coach set on a message */
 Object.entries(S.mx).filter(([,x])=>x.rem).sort((a,b)=>a[1].remAt-b[1].remAt).forEach(([key,x],j)=>{const [cid,i]=key.split(':'),c=by(cid),m=c&&c.thread[+i],d=new Date(x.remAt);if(!m)return;
  L.push({id:'rem:'+key,g:'soon',p:-9+j,c,who:'Reminder',t:`to get back to ${f(c)}`,sub:m[1],tm:(sameDay(d,NOW)?'':DN[d.getDay()].slice(0,3)+' ')+p2(d.getHours())+':'+p2(d.getMinutes()),cta:'Open chat',a:'openChat',plain:true})});
 const out=L.filter(n=>S.nDone[n.id]!=='gone');
 Object.entries(S.nDone).forEach(([id,v])=>{if(v&&v.sent)out.push({id,g:v.g,p:v.p,c:by(v.cid),sent:true})});
 const G={need:0,good:1,soon:2};return out.sort((a,b)=>G[a.g]-G[b.g]||a.p-b.p)}
const needCount=()=>notes().filter(n=>n.g==='need'&&!n.sent).length;
function notifPanel(){const L=notes();
 const row=n=>{const c=n.c;
  if(n.sent)return `<li class="nt nt-sent${S.nJust===n.id?' just':''}" data-n="${n.id}"><span class="nt-who">${cav(c,40)}<span class="nt-ok">${I('check',12)}</span></span><div class="nt-tx"><p>Sent to ${c.n.split(' ')[0]}</p></div><button class="nt-link" data-a="openChat" data-id="${c.id}">View chat</button></li>`;
  const open=S.nOpen===n.id,ed=S.nEdit===n.id,arg=n.a==='nOpen'?n.id:c?c.id:'';
  const lead=c?cav(c,40):`<span class="nt-ic">${I(n.ic,20)}</span>`;
  const more=open&&c?`<div class="nt-more">${ed?`<textarea id="ntext" class="${n.msg?'':'short'}" aria-label="Message to ${esc(n.who)}" placeholder="Write a reply to ${esc(n.who)}…">${esc(S.nText)}</textarea>`:`<p class="nt-msg">${esc(n.msg)}</p>`}
   <div class="nt-btns"><button class="nt-link" data-a="openChat" data-id="${c.id}">Open chat</button><span class="grow"></span>${ed?`<button class="btn sm" data-a="nEditNo">Cancel</button>`:`<button class="btn sm" data-a="nEdit" data-id="${n.id}">Edit</button>`}<button class="btn sm g" id="nsend" data-a="nSend" data-id="${n.id}"${ed&&!S.nText.trim()?' disabled':''}>Send</button></div></div>`:'';
  return `<li class="nt${open?' open':''}" data-n="${n.id}"><button class="nt-top" data-a="${n.a}" data-id="${arg}"${c&&!n.plain?` aria-expanded="${open}"`:''}>${lead}<span class="nt-tx"><p><b>${esc(n.who)}</b> ${esc(n.t)}</p><small>${esc(n.q||n.sub)}</small></span><span class="nt-side"><time>${n.tm}</time><em>${n.cta}</em></span></button>${more}</li>`};
 return `<div class="npanel${S.nFresh?' fresh':''}${S.rail?' by-rail':''}" role="dialog" aria-label="Notifications"><header class="np-h"><h2>Notifications</h2><button class="xbtn" data-a="notif" aria-label="Close notifications">${I('x',15)}</button></header>
 <div class="np-b">${L.length?`<ul>${L.map(row).join('')}</ul>`:`<div class="np-0"><b>You’re all caught up</b><p>When a trainee needs you, it shows up here.</p></div>`}</div></div>`}

function rail(){if(!S.rail)return'';
if(S.railMode==='client'&&S.chat)return clientPanel(C.find(c=>c.id===S.chat));
const q=S.q.toLowerCase();const hasS=S.scheduled.length>0;if(!hasS&&S.inboxTab==='sched')S.inboxTab='all';const onlyUn=S.inboxTab==='unread';const list=C.filter(c=>c.n.toLowerCase().includes(q)&&(!onlyUn||c.un));const tab=(v,label,n,ic)=>`<button role="tab" aria-selected="${S.inboxTab===v}" class="${S.inboxTab===v?'on':''}" data-a="inboxTab" data-v="${v}">${ic?I(ic,14):''}${label}${n?`<span class="n">${n}</span>`:''}</button>`;
return `<aside class="rail"><div class="rail-h"><span class="grow">Inbox</span><button class="btn g nmbtn${S.panel==='new'?' open':''}" data-a="newMsg">${I('plus',16)}New message</button><button class="ib" data-a="closeInbox" aria-label="Close inbox">${I('x',20)}</button></div>
<label class="search">${I('search',17,'style="color:var(--mu2)"')}<input id="q" placeholder="Search trainees…" value="${esc(S.q)}" autocomplete="off"></label>
<div class="itabs" role="tablist">${tab('all','All')}${tab('unread','Unread',unreadTotal())}${hasS?tab('sched','Scheduled',S.scheduled.length,'clock'):''}</div>
${S.inboxTab==='sched'?schedList():''}<div class="convs"${S.inboxTab==='sched'?' hidden':''}>${S.broadcasts.filter(b=>!onlyUn&&b.n.toLowerCase().includes(q)).map(b=>`<div class="conv read bc"><span class="av" style="width:40px;height:40px">${I(b.icon,20)}</span><div class="tx"><b>${esc(b.n)}</b><small>${esc(b.pv)}</small></div><span class="tm">${b.tm}</span></div>`).join('')}
${list.map(c=>`<button class="conv ${c.un?'unread':'read'}" data-a="openChat" data-id="${c.id}">${cav(c,40)}<div class="tx"><b>${c.n}</b>${c.missed?`<small class="miss">${c.missed.n>=3?`Missed ${c.missed.n} sessions in a row`:`Missed ${esc(c.missed.cls.split(' · ')[0])}`}</small>`:`<small>${esc(c.pv)}</small>`}</div><span class="tm">${c.tm}</span>${c.un?`<span class="cnt">${c.un}</span>`:''}</button>`).join('')||(onlyUn&&!S.q?'<div class="empty">You’re all caught up. No unread messages.</div>':'<div class="empty">No trainees match “'+esc(S.q)+'”</div>')}</div>
</aside>`}
function schedList(){const list=[...S.scheduled].sort((a,b)=>a.at-b.at);
return `<div class="convs slistv">${list.map(it=>`<div class="sitem"><div class="si-h">${I(it.kind==='chat'?'chat':'users',15)}<b>${esc(it.to)}</b><time>${esc(it.label)}</time></div><p>${esc(it.text)}</p><div class="si-a">${it.kind==='chat'?`<button class="btn" data-a="openChat" data-id="${it.cid}">Open chat</button>`:''}<span class="grow"></span><button class="btn" data-a="cancelSched" data-id="${it.id}">Cancel</button><button class="btn gl" data-a="sendNow" data-id="${it.id}">Send now</button></div></div>`).join('')||`<div class="sempty">${I('clock',26)}<b>Nothing scheduled</b><small>Use the arrow next to Send to pick a time.</small></div>`}</div>`}
const GOALS=['Build strength without back pain','Fit training around work','Hit a 100 kg squat','Get back to a weekly routine','Start training safely','Stay consistent with Pilates','Finish the program and level up','Improve mobility','Train for a first 10K','Build a steady habit','Tone up and gain energy','Lose 5 kg by spring'];
function clientPanel(c){const sd=seed(c),f=c.n.split(' ')[0],inf=info(c),E=S.edit;
const u=c.upd||{trained:2+(sd%3),finish:'In progress · steady weekly rhythm',pct:30+sd*5};const ns=nextSessions(c),rw=recentWorkouts(c);
const form=sec=>`<div class="it-f"><textarea id="cedit" rows="2" placeholder="${sec==='lims'?'e.g. Left knee — avoid deep squats':'What should you remember about '+f+'?'}">${esc(E.text)}</textarea><div><small>Only you see this · Enter to save</small><button class="btn" data-a="cancelItem">Cancel</button><button class="btn g" data-a="saveItem">Save</button></div></div>`;
const row=(sec,it,i)=>E&&E.sec===sec&&E.i===i?form(sec):`<div class="it"><div class="it-t">${esc(it.t)}</div><div class="it-m"><time>${it.ed?'Edited ':''}${esc(it.at)}</time>${it.src?`<span class="tag">${it.src}</span>`:''}</div><span class="it-a"><button data-a="editItem" data-s="${sec}" data-i="${i}" aria-label="Edit">${EDIT}</button><button data-a="delItem" data-s="${sec}" data-i="${i}" aria-label="Delete">${TRASH}</button></span></div>`;
const sec=(key,title,empty)=>{const adding=E&&E.sec===key&&E.i===-1;const warn=key==='lims'&&inf[key].length;return `<section class="sec${warn?' warn':''}"><header><h4>${warn?I('alert',17):''}${title}</h4>${adding?'':`<button class="add" data-a="addItem" data-s="${key}">${I('plus',14)}Add</button>`}</header>${adding?form(key):''}${inf[key].map((it,i)=>row(key,it,i)).join('')||(adding?'':`<p class="none">${empty}</p>`)}</section>`};
return `<aside class="rail"><div class="cp"><div class="top"><button class="back" data-a="backInbox">${I('left',18)}Inbox</button></div>
<header class="cx-id">${cav(c,56)}<div><h3>${c.n}</h3><p><span>Goal</span>${GOALS[C.indexOf(c)%GOALS.length]}</p></div></header>
${c.missed?`<div class="cx-miss">${I('alert',17)}<span>Missed <b>${esc(c.missed.cls)}</b></span></div>`:''}
${sec('lims','Limitations &amp; injuries','Nothing recorded.')}
<div class="cx-sum"><div><span>Next session</span><b>${ns[0]?ns[0][0]+' · '+ns[0][1]:'Not booked'}</b><small>${ns[0]?ns[0][2]:'Nothing on the calendar'}</small></div><div><span>This week</span><b>${u.trained} of 7 days</b><div class="cx-dots" aria-hidden="true">${[0,1,3,4,5,2,6].map((d,i,a)=>a.slice(0,u.trained).includes(i)?'<i class="on"></i>':'<i></i>').join('')}</div></div></div>
<section class="sec"><header><h4>${c.prog||'Strength Basics'}</h4><b class="ppc">${u.pct}%</b></header><div class="prog"><i style="width:${u.pct}%"></i></div></section>
${sec('notes','Notes','No notes yet.')}</div></aside>`}
function nextSessions(c){const sd=seed(c);const out=[];for(let k=1;out.length<3&&k<10;k++){const d=addD(NOW,k);const cs=dayClasses(d).filter(x=>x.cat===(sd%3===1?'Pilates':'Strength'));if(cs.length&&(k+sd)%2===0||cs.length&&k>5){const x=cs[(sd+k)%cs.length];out.push([`${DN[d.getDay()].slice(0,3)} ${d.getDate()}`,x.t,x.n])}}return out}
function recentWorkouts(c){const sd=seed(c);const W=['Full Body Basics','Upper Body Push','Lower Body Power','Core & Mobility','Pull Day'];const days=['Today','Yesterday','Sat','Thu'];return days.slice(0,3+(sd%2)).map((d,i)=>[W[(sd+i)%W.length],d,`${42+((sd*7+i*11)%18)} min`])}

/* ---- attach from FitPros: things the coach already built there ride along with a message ---- */
const FP={program:['Programs','db',[['Full Body Basics','4 weeks · 3 workouts a week',,['Full Body A · 40 min','Full Body B · 40 min','Core & Mobility · 25 min'],'A first routine for someone new to the gym.'],['Strength Foundations','8 weeks · 4 workouts a week',,['Lower Body · 50 min','Upper Push · 45 min','Lower Body Power · 50 min','Upper Pull · 45 min'],'Builds the main lifts with steady weekly progress.'],['Knee-friendly Strength','6 weeks · 3 workouts a week',,['Hips & Hamstrings · 40 min','Upper Body · 40 min','Glutes & Core · 35 min'],'Leg strength without deep knee bends or jumping.'],['Core & Mobility','4 weeks · 2 workouts a week',,['Core Stability · 25 min','Hips & Spine Mobility · 25 min'],'Short sessions for a stronger trunk and easier movement.'],['Return After a Break','3 weeks · 2 workouts a week',,['Full Body Light · 30 min','Mobility & Walk · 30 min'],'Eases back in at a lower volume before the usual load.']],['Assigned','Started · Week 1']],
 /* a form previews its first questions: [name, how many questions, , first questions · how each is answered, what it is for] */
 form:['Forms','clip',[['Weekly Check-in','8 questions',,['Energy this week · 1 to 5','Sleep · Hours a night','Sessions done · Number','Anything that hurt? · Yes / No'],'A short look back at the week: energy, sleep and how training went.'],['Movement Assessment','12 questions',,['Overhead reach · 1 to 5','Deep squat · 1 to 5','Single-leg balance · Seconds','Pain in any movement? · Yes / No'],'How the trainee moves today, before a new program is built.'],['New Trainee Intake','15 questions',,['Training goal · Text','Experience · Choice','Past injuries · Text','Days available · Choice'],'What you need to know before the first session.'],['Monthly Goals Review','6 questions',,['Goal for this month · Text','Last month’s goal · 1 to 5','What got in the way · Text'],'Looks at last month’s goal and sets the next one.'],['Pain & Injury Report','5 questions',,['Where does it hurt? · Choice','Pain level · 1 to 10','When did it start? · Date','Does it hurt at rest? · Yes / No'],'A quick report to read before deciding what to change.']],['Waiting for answers','Filled in']],
 /* a habit previews how the trainee meets it: [name, how often, icon, when it reminds · how it is marked, what it is for] */
 habit:['Habits','leaf',[['10 minutes of stretching','Every day','stretch',['Reminder · 8:00 pm','Marked done · One tap'],'A short routine for hips, hamstrings and back.'],['2 litres of water','Every day','drop',['Reminder · 10:00 am, 3:00 pm','Marked done · Glass by glass'],'Counts glasses through the day until the goal is reached.'],['8 hours of sleep','Every night','moon',['Reminder · 10:30 pm','Marked done · Next morning'],'A wind-down reminder in the evening and a check in the morning.'],['8,000 steps','Every day','act',['Reminder · 5:00 pm, if under half','Marked done · By the phone'],'Read from the phone’s step count, so there is nothing to type.'],['Protein with every meal','Every day','leaf',['Reminder · With each meal','Marked done · One tap a meal'],'A nudge at breakfast, lunch and dinner.']],['Added','Day 1 done']],
 /* an exercise carries a short video: [name, area · length, icon, the cue the trainee hears] */
 exercise:['Exercises','dumb',[['Goblet Squat','Legs · 0:40 video','dumb','Chest up, elbows inside the knees, sit back and down.'],['Glute Bridge','Glutes · 0:35 video','dumb','Heels close, ribs down, squeeze at the top for a second.'],['Dead Bug','Core · 0:45 video','dumb','Lower back stays on the floor while the opposite arm and leg reach.'],['Hip Flexor Stretch','Mobility · 0:50 video','stretch','Tuck the pelvis first, then lean forward. No arching.'],['Cat-Cow','Mobility · 0:30 video','stretch','Move one vertebra at a time, breathing with the movement.'],['Romanian Deadlift','Hamstrings · 0:55 video','dumb','Soft knees, hips back, the bar stays close to the legs.'],['Push-up','Chest · 0:40 video','dumb','One straight line from head to heels, elbows at 45 degrees.']],['Sent','Watched']]};
const FPK={program:'Program',form:'Form',habit:'Habit',exercise:'Exercise'},attName=a=>FP[a.ty][2][a.i][0],attIc=a=>FP[a.ty][2][a.i][2]||FP[a.ty][1];
/* a message can carry several things from FitPros */
const atts=()=>S.att[attKey()]||[],attNames=a=>attName(a[0])+(a.length>1?` +${a.length-1}`:'');
const attKey=()=>S.panel==='new'?'new':S.chat;
const attBtn=()=>`<button class="ib abtn${S.attPop?' on':''}" data-a="attPop" data-tip="Attach from FitPros" aria-label="Attach from FitPros" aria-haspopup="dialog" aria-expanded="${S.attPop}">${I('att',18)}</button>`;
function attChip(note){const a=atts();if(!a.length)return'';
 if(a.length===1)return `<div class="achip"><span class="ath">${I(attIc(a[0]),16)}</span><span><b>${esc(attName(a[0]))}</b>${FPK[a[0].ty]} · ${esc(note)}</span><button data-a="attNo" data-k="0" aria-label="Remove ${esc(attName(a[0]))}">${I('x',14)}</button></div>`;
 return `<div class="achips">${a.map((x,k)=>`<span class="apill">${I(attIc(x),14)}<span>${esc(attName(x))}</span><button data-a="attNo" data-k="${k}" aria-label="Remove ${esc(attName(x))}">${I('x',12)}</button></span>`).join('')}</div><p class="anote">${a.length} attached · ${esc(note)}</p>`}
const attNote=c=>c.ch==='FitPros'?'opens in the FitPros app':`${c.n.split(' ')[0]} will get this as a link`;
function attPop(){const tab=S.attTab,a=atts(),pv=S.attPrev,has=(ty,i)=>a.some(x=>x.ty===ty&&x.i===i);
 if(pv!=null){const it=FP[tab][2][pv],[n,sub,ic]=it,on=has(tab,pv),more=tab==='form'?parseInt(sub)-it[3].length:0;
  const inner=tab==='exercise'?`<div class="fpvid">${I(ic,44)}<i></i><small>${sub.split(' · ')[1].replace(' video','')}</small></div><p class="fpcue">${esc(it[3])}</p>`
   :`<p class="fpcue">${esc(it[4])}</p><div class="fpwk"><b>${esc(sub)}</b>${it[3].map((w,k)=>{const [nm,len]=w.split(' · ');return `<span>${tab==='habit'?'':`<i>${k+1}</i>`}${esc(nm)}<small>${len}</small></span>`}).join('')}${more>0?`<span class="more">and ${more} more</span>`:''}</div>`;
  return `<div class="spop apop" role="dialog" aria-label="Preview of ${esc(n)}"><div class="sp-h"><button class="ib" data-a="attPrevNo" aria-label="Back to the list">${I('left',18)}</button>${esc(n)}</div>
 ${inner}<div class="fpact"><button class="btn sm${on?'':' g'}" data-a="attPick" data-i="${pv}">${on?'Remove':'Attach'}</button></div></div>`}
 return `<div class="spop apop${S.attFresh?' fresh':''}" role="dialog" aria-label="Attach from FitPros"><div class="sp-h">Attach from FitPros</div><p class="sp-sub">Saved in your FitPros library</p>
 <div class="atabs" role="tablist">${Object.keys(FP).map(k=>{const c=a.filter(x=>x.ty===k).length;return `<button role="tab" aria-selected="${k===tab}" class="${k===tab?'on':''}" data-a="attTab" data-v="${k}">${FP[k][0]}${c?`<span class="n">${c}</span>`:''}</button>`}).join('')}</div>
 <div class="fplist">${FP[tab][2].map(([n,sub,ic],i)=>{const on=has(tab,i);return `<div class="fprow${on?' on':''}"><button class="fpk" data-a="attPick" data-i="${i}" aria-pressed="${on}"><span class="ath">${I(ic||FP[tab][1],18)}</span><span><b>${esc(n)}</b>${esc(sub)}</span>${on?I('check',16):''}</button><button class="fpv" data-a="attPrev" data-i="${i}" data-tip="Preview" aria-label="Preview ${esc(n)}">${I(tab==='exercise'?'play':'right',15)}</button></div>`}).join('')}</div>
 <div class="fpfoot"><span>${a.length?`${a.length} attached`:'Pick one or more'}</span><button class="btn sm${a.length?' g':''}" data-a="attPop">Done</button></div></div>`}
const ANS=[['Energy this week','4 of 5'],['Sleep','7 hours a night'],['Sessions done','3 of 3']];
const attCards=(att,i,solo,pend)=>(att||[]).map((a,j)=>attCard(a,i,solo&&!j,pend,j)).join('');
function attCard(a,i,solo,pend,j){const done=a.st>0,filled=done&&a.ty==='form';
 return `<span class="mcard${solo?' solo':''}${done?' go':a.ty==='form'&&!pend?' wait':''}${a.fresh?' fresh':''}"><span class="ath">${I(attIc(a),18)}</span><span><b>${esc(attName(a))}</b><small>${pend?FPK[a.ty]:FP[a.ty][3][a.st]}${filled?` · <button data-a="attAns" data-k="${i}" data-j="${j}" aria-expanded="${!!a.open}">${a.open?'Hide answers':'View answers'}</button>`:''}</small></span></span>${filled&&a.open?`<span class="mans">${ANS.map(([q,v])=>`<span>${q}<b>${v}</b></span>`).join('')}</span>`:''}`}
/* the prototype plays the trainee's side: a little later the card moves to its next state */
function attLive(c,a,quiet){setTimeout(()=>{if(a.st)return;a.st=1;a.fresh=true;render();a.fresh=false;if(quiet)return;const fn=c.n.split(' ')[0],n=attName(a);
 cheer({program:`${fn} just started ${n}.`,form:`${fn} filled in ${n}. The answers are in the chat.`,habit:`${fn} did day 1 of “${n}”.`,exercise:`${fn} watched ${n}.`}[a.ty])},9000)}
function chat(){if(!S.chat)return'';const c=C.find(x=>x.id===S.chat);const d=S.draft[c.id]||'';
const rq=S.reply[c.id];const sg=!d&&!rq?suggestFor(c):null,showGhost=!!sg;
return `<section class="dock${S.min?' min':''}${S.tpl&&!S.min?' tpl-on':''}" aria-label="Chat with ${c.n}"><div class="dh"><b>${c.n}</b><button class="ib" data-a="minChat" aria-label="${S.min?'Expand':'Minimize'}" style="transform:rotate(${S.min?180:0}deg)">${I('down',20)}</button><button class="ib" data-a="closeChat" aria-label="Close chat">${I('x',18)}</button></div>
${S.min?'':`<div class="thread" id="thread">${c.thread.map(([k,t,meta,flag,sid,qt,att],i)=>k==='day'?`<div class="day">${esc(t)}</div>`:k==='sys'?`<div class="sys">${esc(t)}</div>`:flag==='sched'?`<div class="msg out sched">${esc(t)}${attCards(att,i,!t,1)}<span class="meta">${I('clock',12)}${esc(meta)}</span><span class="sact"><button data-a="sendNow" data-id="${sid}">Send now</button><button data-a="cancelSched" data-id="${sid}">Cancel</button></span></div>`:msgHtml(c,k,t,meta,i,qt,att)).join('')}
${c.missed?`<div class="day">Today · 07:00</div><div class="sys">${c.n.split(' ')[0]} missed ${esc(c.missed.cls)}</div>`:''}</div>

<div class="comp">${schedChip()}${rq?`<div class="rq"><span><b>${esc(rq.who)}</b>${esc(rq.text)}</span><button data-a="mReplyNo" aria-label="Cancel reply">${I('x',14)}</button></div>`:''}${attChip(attNote(c))}<div class="reply">${showGhost?`<div class="ghost" data-a="useSuggest">${esc(sg.text)}<br><span class="tag">✦ ${esc(T[sg.k][1].length<=16?T[sg.k][1]:T[sg.k][0])} template · Tab to use</span></div>`:`<textarea id="draft" rows="1" placeholder="Write a reply…" aria-label="Message">${esc(d)}</textarea>`}<div class="cbar">${tplBtn()}<span class="grow"></span>${attBtn()}${sendSplit('send',d.trim()||(S.att[c.id]||[]).length)}</div></div></div>`}</section>${S.schedPop&&!S.min?schedPop({kind:'chat',c}):''}${S.attPop&&!S.min?attPop():''}${S.tpl&&!S.min?tplPop(d?0:(suggestFor(c)||{}).k||0):''}`}
const p2=n=>String(n).padStart(2,'0');
/* ---- actions on one message: react, forward, remind me, mark unread ---- */
const REACTS=['👍','❤️','😂','💪','🎉','🙏'];
const EMOJI=['👍','👎','👏','🙌','💪','🙏','🤝','👌','❤️','🔥','🎉','⭐','🏆','🥇','✅','💯','😂','😊','😍','😎','🤩','😅','😮','😢','😴','🤕','🤔','😬','🏃','🏋️','🧘','🚴','🥗','💧','⏰','📅'];
const remindAt=()=>{const tom=addD(NOW,1),mon=addD(NOW,((8-NOW.getDay())%7)||7);return [['In 1 hour',new Date(NOW.getTime()+3600e3)],['Tomorrow morning',atTime(tom,'08:00')],['Next Monday',atTime(mon,'08:00')]]};
function msgHtml(c,k,t,meta,i,qt,att){const key=c.id+':'+i,x=S.mx[key]||{},on=S.mact&&S.mact.k===key?S.mact.m:null;
 const b=(a,ic,tip,act)=>`<button class="${act?'on':''}" data-a="${a}" data-k="${i}" data-tip="${tip}" aria-label="${tip}">${I(ic,18)}</button>`;
 const emo=e=>`<button class="emo" data-a="mPick" data-k="${i}" data-e="${e}" aria-label="React ${e}">${e}</button>`;
 const bar=on==='react'||on==='emoji'?`<span class="mbar hold">${REACTS.map(emo).join('')}<button class="${on==='emoji'?'on':''}" data-a="mEmoji" data-k="${i}" data-tip="More" aria-label="More emoji">${I('plus',18)}</button></span>`
  :`<span class="mbar${on?' hold':''}">${b('mReply','reply','Reply')}${b('mReact','smile','React')}${b('mFwd','fwd','Forward')}${b('mRemind','clock','Remind me',on==='remind')}${k==='in'?b('mUnread','dot','Mark unread'):''}</span>`;
 const menu=on==='remind'?`<span class="mmenu" role="menu">${remindAt().map(([l,d])=>`<button role="menuitem" data-a="mRemSet" data-k="${i}" data-t="${d.getTime()}"><b>${l}</b><time>${sameDay(d,NOW)?'':DN[d.getDay()].slice(0,3)+' '}${p2(d.getHours())}:${p2(d.getMinutes())}</time></button>`).join('')}</span>`
  :on==='emoji'?`<span class="mmenu emog">${EMOJI.map(emo).join('')}</span>`:'';
 return `<div class="msg ${k}${x.r?' has-r':''}" data-k="${i}"><span class="msw" aria-hidden="true">${I('reply',18)}</span>${qt?`<span class="mq"><b>${esc(qt.who)}</b>${esc(qt.text)}</span>`:''}${esc(t)}${attCards(att,i,!t)}${meta?`<span class="meta">${esc(meta)}</span>`:''}${x.rem?`<button class="mrem" data-a="mRemClear" data-k="${i}" data-tip="Remove reminder" aria-label="Remove reminder, ${esc(x.rem)}">${I('clock',12)}${esc(x.rem)}</button>`:''}${x.r?`<button class="mreact" data-a="mPick" data-k="${i}" data-e="${x.r}" aria-label="Remove reaction ${x.r}">${x.r}</button>`:''}${bar}${menu}</div>`}
const fmtAt=d=>`${DN[d.getDay()].slice(0,3)} ${d.getDate()} ${MN[d.getMonth()].slice(0,3)} · ${p2(d.getHours())}:${p2(d.getMinutes())}`;
const atTime=(day,hm)=>{const [h,m]=hm.split(':');return new Date(day.getFullYear(),day.getMonth(),day.getDate(),+h,+m)};
function sendSplit(act,has){return `<div class="split${has?' on':''}"><button class="btn sbtn" data-a="${act}" ${has?'':'disabled'} aria-label="${S.sched?'Schedule message':'Send message'}" title="${S.sched?'Schedule':'Send'}">${I(S.sched?'clock':'send',18)}</button><button class="btn scaret${S.schedPop?' open':''}" data-a="schedPop" aria-label="Schedule send" aria-haspopup="dialog" aria-expanded="${S.schedPop}">${I('down',16)}</button></div>`}
function schedChip(){return S.sched?`<div class="schip">${I('clock',14)}<span>Sends <b>${esc(S.sched)}</b></span><button data-a="schedPop">Change</button><button class="x" data-a="clearSched" aria-label="Don’t schedule">${I('x',13)}</button></div>`:''}
function schedPresets(ctx){const out=[];const today=new Date(NOW);const tom=addD(NOW,1);const sun=addD(NOW,(7-NOW.getDay())||7);
 if(ctx.kind==='bc'&&ctx.b.cls&&ctx.b.cls.length===1){const c=ctx.b.cls[0];
  if(!c.past){const before=new Date(c.at.getTime()-3600e3);if(before>NOW)out.push(['1 hour before class',`${c.n} starts ${c.t}`,before])}
  const after=new Date(c.at.getTime()+3600e3);if(after>NOW)out.push(['Right after class','When it ends',after])}
 if(ctx.kind==='chat'){const ns=nextSessions(ctx.c)[0];if(ns){const d=addD(NOW,[1,2,3,4,5,6,7].find(k=>`${DN[addD(NOW,k).getDay()].slice(0,3)} ${addD(NOW,k).getDate()}`===ns[0])||1);const before=new Date(atTime(d,ns[1]).getTime()-3600e3);out.push(['Before their next class',`${ns[2]} · ${ns[0]} ${ns[1]}`,before])}}
 if(NOW.getHours()<17)out.push(['This evening','',atTime(today,'18:00')]);
 out.push(['Tomorrow morning','',atTime(tom,'08:00')]);
 if(!sameDay(sun,tom))out.push(['Sunday morning','Start of the week',atTime(sun,'08:00')]);
 return out.slice(0,4)}
function schedPop(ctx){const P=S.pick;
 if(P.mode==='list')return `<div class="spop${S.spFresh?' fresh':''}" role="dialog" aria-label="Send later"><div class="sp-h">Send later</div>
 ${schedPresets(ctx).map(([l,sub,d])=>`<button class="sp-row${S.sched===fmtAt(d)?' on':''}" data-a="pickSched" data-t="${d.getTime()}"><b>${l}</b><time>${fmtAt(d)}</time></button>`).join('')}
 <div class="sp-sep"></div><button class="sp-row sp-c" data-a="pickMode" data-v="custom">${I('cal',16)}<b>Custom date &amp; time</b>${I('right',15)}</button></div>`;
 const selD=new Date(P.d);const slots=[];for(let h=6;h<=21;h++)for(const m of ['00','30'])slots.push(`${p2(h)}:${m}`);
 const days=Array.from({length:30},(_,i)=>addD(NOW,i)).filter(d=>slots.some(x=>atTime(d,x)>NOW));
 const dl=d=>sameDay(d,NOW)?'Today':sameDay(d,addD(NOW,1))?'Tomorrow':`${DN[d.getDay()].slice(0,3)} ${d.getDate()} ${MN[d.getMonth()].slice(0,3)}`;
 return `<div class="spop" role="dialog" aria-label="Custom time"><div class="sp-h"><button class="ib" data-a="pickMode" data-v="list" aria-label="Back">${I('left',18)}</button>Custom time</div>
 <div class="sp-cust"><select id="pdate" aria-label="Date">${days.map(d=>`<option value="${d.getTime()}" ${sameDay(d,selD)?'selected':''}>${dl(d)}</option>`).join('')}</select><select id="ptime" aria-label="Time">${slots.filter(x=>atTime(selD,x)>NOW).map(x=>`<option ${P.t===x?'selected':''}>${x}</option>`).join('')}</select><button class="btn g" data-a="pickCustom">Set</button></div></div>`}
function fmenu(){return `<div class="fmenu">${['All','Strength','Pilates','HIIT'].map(f=>`<button data-a="setFilter" data-v="${f}">${f==='All'?'All classes':f}${S.filter===f?I('check',16,'style="color:var(--ga)"'):''}</button>`).join('')}</div>`}

/* the calendar of the grown New message window: week, month or year */
function calBody(){const a=S.anchor,v=S.xview;let title,body;
if(v==='Week'){const mon=addD(a,-((a.getDay()+6)%7));const sun=addD(mon,6);title=`${mon.getDate()}–${sun.getDate()} ${MN[sun.getMonth()]} ${sun.getFullYear()}`;
 body=`<div class="week">${Array.from({length:7},(_,i)=>{const d=addD(mon,i);const cs=dayClasses(d).filter(c=>S.filter==='All'||c.cat===S.filter);return `<div class="col${sameDay(d,NOW)?' today':''}"><h5><span>${DN[d.getDay()]} ${d.getDate()}</span>${cs.length?`<button class="lnk" data-a="selAll" data-t="${d.getTime()}">${cs.every(c=>S.sel.has(c.id))?'Clear':'All'}</button>`:''}</h5>${cs.map(c=>`<button class="wc${c.past?' past':''}${S.sel.has(c.id)?' sel':''}" data-a="selCls" data-id="${c.id}"><span class="t">${c.t}</span><b>${c.n}</b></button>`).join('')}</div>`}).join('')}</div>`}
else if(v==='Month'){title=`${MN[a.getMonth()]} ${a.getFullYear()}`;const first=new Date(a.getFullYear(),a.getMonth(),1);const st=addD(first,-((first.getDay()+6)%7));const last=new Date(a.getFullYear(),a.getMonth()+1,0);const rows=Math.ceil((((first.getDay()+6)%7)+last.getDate())/7);
 body=`<div class="month" style="grid-template-rows:22px repeat(${rows},1fr)">${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(x=>`<div class="mh">${x}</div>`).join('')}${Array.from({length:rows*7},(_,i)=>{const d=addD(st,i);const inM=d.getMonth()===a.getMonth();let cs=dayClasses(d).filter(c=>S.filter==='All'||c.cat===S.filter);if(sameDay(d,NOW))cs=cs.filter(c=>!c.past);const pastD=d<new Date(NOW.getFullYear(),NOW.getMonth(),NOW.getDate());
 return `<button class="mday${sameDay(d,NOW)?' today':''}${!inM?' out':pastD?' past':''}${inM&&dayClasses(d).some(c=>S.sel.has(c.id))?' has':''}" data-a="toWeek" data-t="${d.getTime()}"><span class="n">${d.getDate()}</span>${inM?cs.slice(0,3).map(c=>`<span class="mc"><i>${c.t}</i>${c.n}</span>`).join('')+(cs.length>3?`<span class="more">+${cs.length-3} more</span>`:''):''}</button>`}).join('')}</div>`}
else{title=String(a.getFullYear());body=`<div class="year">${MN.map((m,mi)=>{const f=new Date(a.getFullYear(),mi,1),l=new Date(a.getFullYear(),mi+1,0);const off=(f.getDay()+6)%7;let cnt=0;for(let x=1;x<=l.getDate();x++)cnt+=dayClasses(new Date(a.getFullYear(),mi,x)).filter(c=>S.filter==='All'||c.cat===S.filter).length;
 const pm=l<NOW;const cur=a.getFullYear()===NOW.getFullYear()&&mi===NOW.getMonth();
 return `<button class="ym${pm?' pastm':''}${cur?' cur':''}" data-a="toMonth" data-m="${mi}"><div class="hh">${m}<small>${cnt} classes</small></div><div class="g">${'MTWTFSS'.split('').map(x=>`<span class="w">${x}</span>`).join('')}${'<span></span>'.repeat(off)}${Array.from({length:l.getDate()},(_,x)=>{const d=new Date(a.getFullYear(),mi,x+1);return `<span class="${sameDay(d,NOW)?'td':d<NOW?'p':''}">${x+1}</span>`}).join('')}</div></button>`}).join('')}</div>`}
return `<div class="xnav"><span></span><div class="c"><button class="ib" data-a="shift" data-d="-1" aria-label="Previous">${I('left',22)}</button><span>${title}</span><button class="ib" data-a="shift" data-d="1" aria-label="Next">${I('right',22)}</button></div>
<div class="r"><button class="ib" data-a="fmenu" aria-label="Filter" style="${S.filter!=='All'?'color:var(--ga)':''}">${I('filter',20)}</button>${S.fmenu?fmenu().replace('class="fmenu"','class="fmenu" style="right:150px;top:46px"'):''}<button class="vbtn" data-a="vmenu">${v}${I('down',18,'style="color:var(--ink)"')}</button>${S.vmenu?`<div class="vmenu">${['Week','Month','Year'].map(x=>`<button class="${x===v?'on':''}" data-a="setView" data-v="${x}">${x}</button>`).join('')}</div>`:''}</div></div>
${body}`}

const clsById=id=>{const [ds,t]=id.split('|');return dayClasses(new Date(ds)).find(c=>c.t===t)};
const pav=(p,s)=>p.a!=null?av(p.a,s):`<span class="av ini" style="width:${s}px;height:${s}px;background:#5ee0c8;font-size:${Math.round(s*.36)}px">${p.n.split(' ').map(x=>x[0]).join('')}</span>`;
/* who is in a class: a fixed list per class, so someone picked through a class can be ticked off on their own */
const gcd=(a,b)=>b?gcd(b,a%b):a;
function clsRoster(c){const N=ALL.length,st=[7,11,13,1].find(x=>gcd(x,N)===1),k=(c.at.getDate()*5+(+c.t.slice(0,2))*3+(+c.t.slice(3)))%N;return Array.from({length:Math.min(c.people,N)},(_,i)=>(k+i*st)%N)}
/* trainee → the picked class that brings them in */
function nmCover(){const m=new Map();[...S.sel].map(clsById).forEach(c=>clsRoster(c).forEach(i=>{if(!m.has(i))m.set(i,c)}));return m}
/* everyone who gets the message: the classes' people, minus the ones ticked off, plus the ones picked by name */
function nmIdx(){const out=new Set();nmCover().forEach((c,i)=>{if(!S.nmOut.has(i))out.add(i)});S.selClients.forEach(i=>out.add(i));return out}
function nmPeople(){return [...nmIdx()].map(i=>ALL[i])}
/* the To row: one token per class (or per whole day), one per trainee picked by name */
function nmTokens(){const cov=nmCover(),out=[],byDay={};[...S.sel].forEach(id=>{const k=id.split('|')[0];(byDay[k]=byDay[k]||[]).push(id)});
 const cnt=cs=>{const u=new Set();cs.forEach(c=>clsRoster(c).forEach(i=>{if(!S.nmOut.has(i))u.add(i)}));return u.size};
 Object.entries(byDay).forEach(([k,ids])=>{const dd=new Date(k),tot=dayClasses(dd).length,cs=ids.map(clsById);
  if(tot>1&&ids.length===tot)out.push({ic:'cal',t:`All ${tot} classes ${dlab(dd)}`,n:cnt(cs),a:'nmRmDay',at:`data-t="${dd.getTime()}"`});
  else cs.forEach(c=>out.push({ic:'cal',t:c.n,tip:`${c.n} · ${clsWhen(c)}`,n:cnt([c]),a:'selCls',at:`data-id="${c.id}"`}))});
 if(S.selClients.size===ALL.length)out.push({ic:'users',t:'All trainees',n:ALL.length,a:'nmRmAll',at:''});
 else [...S.selClients].filter(i=>!cov.has(i)).forEach(i=>out.push({p:ALL[i],t:ALL[i].n,a:'selClient',at:`data-i="${i}"`}));
 return out}
function nmToRow(edit){const tk=nmTokens(),max=S.xcal&&!edit?12:3,open=S.nm.more,show=open?tk:tk.slice(0,max),rest=tk.length-show.length;
 const chip=x=>`<span class="chip"${x.tip?` title="${esc(x.tip)}"`:''}>${x.p?pav(x.p,20):I(x.ic,14)}<span>${esc(x.t)}${x.n!=null?` · ${x.n}`:''}</span><button data-a="${x.a}" ${x.at} aria-label="Remove ${esc(x.t)}">${I('x',13)}</button></span>`;
 return `<div class="nm-to"><div class="nm-chips${open?' all':''}"><span class="lb">To</span>${show.map(chip).join('')||'<span class="nm-ph">Pick classes or trainees</span>'}${rest>0?`<button class="chip more" data-a="nmMore" aria-expanded="false">+${rest} more</button>`:open&&tk.length>max?`<button class="chip more" data-a="nmMore" aria-expanded="true">Show less</button>`:''}${edit?`<button class="lnk" data-a="nmPick">Edit</button>`:tk.length>1?`<button class="lnk" data-a="clearSel">Clear</button>`:''}</div></div>`}
const clsWhen=c=>(sameDay(c.at,NOW)?'':DN[c.at.getDay()].slice(0,3)+' ')+c.t;
const dlab=x=>sameDay(x,NOW)?'today':sameDay(x,addD(NOW,1))?'tomorrow':sameDay(x,addD(NOW,-1))?'yesterday':`${DN[x.getDay()].slice(0,3)} ${x.getDate()} ${MN[x.getMonth()].slice(0,3)}`;
function nmNames(){const byDay={};[...S.sel].forEach(id=>{const k=id.split('|')[0];(byDay[k]=byDay[k]||[]).push(id)});
 const out=Object.entries(byDay).flatMap(([k,ids])=>{const dd=new Date(k),tot=dayClasses(dd).length;return ids.length===tot?[`All ${tot} classes ${dlab(dd)}`]:ids.map(clsById).map(c=>`${c.n} ${clsWhen(c)}`)});
 return S.selClients.size===ALL.length?[...out,`All ${ALL.length} trainees`]:[...out,...[...S.selClients].map(i=>ALL[i].n)]}
const nmLine=()=>{const a=nmNames();return a.slice(0,2).join(', ')+(a.length>2?` +${a.length-2} more`:'')};
function nmTo(){const people=nmPeople(),cls=[...S.sel].map(clsById),nc=S.selClients.size;
 const title=nmLine();
 return{kind:cls.length?'classes':'clients',cls,title,people}}
/* New message: one window. First who (Classes as a day calendar, or Trainees), then the message. */
function nmMatches(){const q=S.nm.q.trim().toLowerCase();return ALL.map((c,i)=>({...c,i})).filter(c=>!q||c.n.toLowerCase().includes(q))}
function newPanel(){const d=S.day,idx=nmIdx(),n=idx.size,cov=nmCover(),all=n===ALL.length,cls=dayClasses(d),cl=nmMatches(),pick=S.nm.pick,big=S.xcal&&pick;
 const mon=addD(d,-((d.getDay()+6)%7)),day0=new Date(NOW.getFullYear(),NOW.getMonth(),NOW.getDate());
 const strip=Array.from({length:7},(_,i)=>{const x=addD(mon,i),on=sameDay(x,d);return `<button class="wk-d${sameDay(x,NOW)?' today':''}${on?' on':''}${x<day0?' past':''}" data-a="toDay" data-t="${x.getTime()}" aria-pressed="${on}" aria-label="${DN[x.getDay()]}, ${x.getDate()} ${MN[x.getMonth()]}"><small>${DN[x.getDay()].slice(0,3)}</small><b>${x.getDate()}</b><i class="${dayClasses(x).some(k=>S.sel.has(k.id))?'dot':''}"></i></button>`}).join('');
 const allDay=cls.length&&cls.every(c=>S.sel.has(c.id));
 const head=`<section class="dock nm${big?' big':''}${S.nmFresh?' fresh':''}${S.tpl?' tpl-on':''}" aria-label="New message"><div class="dh"><b>${S.fwd?'Forward message':'New message'}</b>${pick?`<button class="ib" data-a="xcal" aria-label="${big?'Make the window smaller':'Make the window bigger'}" title="${big?'Smaller window':'Bigger window'}">${I(big?'collapse':'expand',18)}</button>`:''}<button class="ib" data-a="closePanel" aria-label="Close">${I('x',18)}</button></div>${S.fwd&&pick?`<p class="nm-fwd">${I('fwd',15)}<span>${esc(S.fwd.text)}</span></p>`:''}`;
 const people=pick?[]:nmPeople();
 if(!pick)return `${head}
${nmToRow(true)}
<div class="nm-body"><textarea id="bc" placeholder="Write your message…" aria-label="Message">${esc(S.bcText)}</textarea></div>
<div class="comp">${schedChip()}${attChip(n===1&&C.find(c=>c.n===people[0].n)?attNote(C.find(c=>c.n===people[0].n)):'each person gets their own')}<div class="nm-bar">${tplBtn()}<span class="grow"></span>${attBtn()}${sendSplit('sendBc',(S.bcText.trim()||(S.att.new||[]).length)&&n)}</div></div></section>${S.schedPop?schedPop({kind:'bc',b:nmTo()}):''}${S.attPop?attPop():''}${S.tpl?tplPop(S.bcText?0:S.sel.size?([...S.sel].map(clsById).every(c=>c.past)?TK.great:0):0,S.sel.size?'c':'g'):''}`;
 const q=S.nm.q.trim(),tab=S.nm.tab,nowId=(cls.find(c=>!c.past)||{}).id;
 const clsRow=c=>{const on=S.sel.has(c.id);return `<button class="cls${c.past?' past':''}${on?' sel':''}" data-a="selCls" data-id="${c.id}" data-now="${c.id===nowId?1:0}" aria-pressed="${on}"><span class="t">${c.t}</span><b>${esc(c.n)}</b><small>${c.people}<span class="sronly"> people</span>${I('users',14)}</small><span class="chk">${on?I('check',14):''}</span></button>`};
 /* a trainee who is in through a class is ticked too, with the class named; the tick can still be taken off */
 const trRow=c=>{const on=idx.has(c.i),via=on&&!S.selClients.has(c.i)&&cov.get(c.i);return `<button class="nrow${on?' sel':''}" data-a="selClient" data-i="${c.i}" aria-pressed="${on}">${pav(c,34)}<span class="nx"><b>${esc(c.n)}</b>${via?`<small>${esc(via.n)}</small>`:''}</span><span class="chk">${on?I('check',14):''}</span></button>`};
 const tb=(v,label,k)=>`<button role="tab" id="nmtab-${v}" aria-selected="${tab===v}" class="${tab===v?'on':''}" data-a="nmTab" data-v="${v}">${label}${k?`<span class="n">${k}</span>`:''}</button>`;
 const bar=(count,act,label)=>`<div class="nm-bar2"><span>${count}</span><button class="lnk" data-a="${act}">${label}</button></div>`;
 const body=tab==='cls'?(big?calBody():`<div class="wk" role="group" aria-label="Day">${strip}</div>
${bar(`${cls.length} classes`,'selAll',allDay?'Clear all':`Select all ${cls.length}`)}
<div class="nm-list cal" id="nmlist">${cls.map(clsRow).join('')}</div>`)
 :`<label class="search nm-q">${I('search',17,'style="color:var(--mu2)"')}<input id="nmq" placeholder="Search trainees…" value="${esc(S.nm.q)}" autocomplete="off" aria-label="Search trainees"></label>
${q?'':bar(`${ALL.length} trainees`,'selAllClients',all?'Clear all':`Select all ${ALL.length}`)}
<div class="nm-list${q?' found':''}${big?' cols':''}" id="nmlist">${cl.map(trRow).join('')||`<p class="nm-none">No trainees match “${esc(q)}”.</p>`}</div>`;
 return `${head}
${nmToRow()}
<div class="itabs nm-tabs" role="tablist" aria-label="Recipients">${tb('cls','Classes',S.sel.size)}${tb('tr','Trainees',n)}</div>
${body}
<div class="foot nm-foot"><span class="grow"></span><button class="btn ${n?'g':''}" data-a="nmDone" ${n?'':'disabled'}>${S.fwd?'Continue':'Write message'}${n?` (${n})`:''}</button></div></section>`}
function donePanel(){const b=S.done;return `<section class="dock"><div class="dh"><b>${b.sched?'Scheduled':'Sent'}</b><button class="ib" data-a="doneClose" aria-label="Close">${I('x',18)}</button></div><div class="done${S.doneFresh?' fresh':''}"><div><div class="ok">${I(b.sched?'clock':'check',30)}</div><h4>${b.sched?'Scheduled':'Message sent'}</h4><p>${b.sched?`Will reach ${b.n} people on ${b.sched}`:`Delivered privately to ${b.n} people`}<br>${esc(b.title)}</p><div class="chs dchs"><span title="WhatsApp">${I('wa',16,'style="color:#25d366"')}${b.ch.WhatsApp} WhatsApp</span><span title="Email">${I('mail',16,'style="color:#73a0ff"')}${b.ch.Email} Email</span><span title="FitPros app">${I('phone',16,'style="color:var(--ga)"')}${b.ch.FitPros} App</span></div></div></div></section>`}

const VARS={p:['first_name','last_session','next_session','coach_name'],c:['class_name','date','time','coach_name']};
const catSet=a=>a==='c'?CATS_C:CATS;
const tplsOf=a=>T.map((t,k)=>({t,k})).filter(x=>x.k&&x.t[5]!=='x'&&(a==='c')===(x.t[5]==='c'));
const edSig=e=>JSON.stringify([e.name,e.aud,[...e.cats].sort(),e.text]);
const edDirty=()=>{const e=S.editor;return !!e&&edSig(e)!==e.orig};
const edBlank=a=>{const e={i:0,name:'',aud:a,lib:a,cats:[],text:''};e.orig=edSig(e);return e};
const edNone=a=>Object.assign(edBlank(a),{none:true});   // the window with nothing picked
const edLoad=(k,lib)=>{const t=T[k];const e={i:k,lib,name:t[1],aud:t[5]==='c'?'c':'p',cats:[...(t[4]||[])],text:t[3]};e.orig=edSig(e);return e};
const catOf=(cats,a)=>(catSet(a).find(c=>cats.includes(c[0]))||[])[0]||null;   // the first category of this set a template sits in
const edFocus=()=>setTimeout(()=>{const el=document.getElementById('tname');if(el)el.focus()});
/* where "Use" would put the text: the open chat (trainee templates) or the message being written */
function useFit(e){if(S.panel==='new')return (S.sel.size?'c':'p')===e.aud?'Use in message':'';return S.chat&&e.aud==='p'?'Use in chat':''}
function editor(){if(!S.editor)return'';const e=S.editor,isC=e.aud==='c',ok=e.name&&e.text&&e.cats.length,dirty=edDirty(),set=catSet(e.aud),use=e.i&&!dirty?useFit(e):'';
/* the list is the categories; a click on one opens its templates under it. The row's "more" button opens Rename and Delete, so a slip of the pointer costs a menu and nothing else */
const libSet=catSet(e.lib),lib=libSet.map(([key,,name])=>{const list=tplsOf(e.lib).filter(x=>(x.t[4]||[]).includes(key)),on=S.tmOpen===key;
 const mo=e.cmenu===key,row=e.ren&&e.ren.key===key?`<input class="lg-in" id="tcren" value="${esc(e.ren.v)}" maxlength="16" aria-label="Category name">`
  :`<button class="lg-h${on?' on':''}" data-a="tmCat" data-v="${key}" aria-expanded="${on}">${esc(name)}${I('right',15)}</button><button class="lg-x${mo?' on':''}" data-a="catMenu" data-v="${key}" aria-label="Actions for the ${esc(name)} category" aria-haspopup="menu" aria-expanded="${mo}">${I('more',17)}</button>${mo?`<div class="edm lgm" role="menu"><button role="menuitem" data-a="catRen" data-v="${key}">${EDIT}Rename</button>${libSet.length>1?`<button role="menuitem" class="red" data-a="catDel" data-v="${key}">${TRASH}Delete</button>`:''}</div>`:''}`;
 return `<div class="lg"><div class="lg-r${mo?' on':''}">${row}</div>${on?`<div class="lg-l">${list.map(({t,k})=>`<button class="lr${e.i===k?' on':''}" data-a="editTpl" data-i="${k}">${esc(t[1])}</button>`).join('')||'<p class="lr-0">No templates yet</p>'}</div>`:''}</div>`}).join('');
const names=e.cats.map(k=>set.find(c=>c[0]===k)[2]);
/* the fields are marked inside the text itself: a layer under the textarea paints the same text with each {field} tinted */
const hl=esc(e.text).replace(/\{[a-z_]+\}/g,m=>`<mark>${m}</mark>`)+'\n';
const menu=e.menu==='more'?`<div class="edm top" role="menu"><button role="menuitem" data-a="dupTpl">${I('doc',15)}Duplicate</button><button role="menuitem" class="red" data-a="delTpl">${TRASH}Delete</button></div>`
 :e.menu==='var'?`<div class="edm" role="menu">${VARS[e.aud].map(v=>`<button role="menuitem" data-a="tvar" data-v="${v}">${v.replace('_',' ')}</button>`).join('')}</div>`
 :e.menu==='cat'?`<div class="edm cat" role="menu">${set.map(([key,,name])=>`<button role="menuitemcheckbox" aria-checked="${e.cats.includes(key)}" data-a="tcat" data-v="${key}">${esc(name)}${e.cats.includes(key)?I('check',15):''}</button>`).join('')}${e.ncat!=null?`<input class="edm-in" id="tncat" value="${esc(e.ncat)}" maxlength="16" placeholder="Category name" aria-label="New category name">`:set.length<6?`<button class="add" data-a="ncat">${I('plus',14)}New category</button>`:''}</div>`:'';
const askCat=()=>{const key=e.ask.key,nm=libSet.find(c=>c[0]===key)[2],l=tplsOf(e.lib).filter(x=>(x.t[4]||[]).includes(key)),only=l.filter(x=>x.t[4].length===1).length,sh=l.length-only;
 const what=only&&sh?`${only} template${only>1?'s that are':' that is'} only in it will be deleted too. ${sh} that ${sh>1?'are':'is'} also in another category will stay there.`:only?`The ${only>1?only+' templates':'template'} in it will be deleted too.`:sh?`Its ${sh>1?sh+' templates stay in their':'template stays in its'} other category.`:'It has no templates.';
 return `<b>Delete the “${esc(nm)}” category?</b><p>${what} This can’t be undone.</p><div class="ask-r"><button class="btn" data-a="askNo">Cancel</button><button class="btn red" data-a="askYes">Delete</button></div>`};
const ask=e.ask?`<div class="ask"><div class="ask-c" role="alertdialog" aria-label="${e.ask.t==='del'?'Delete template':e.ask.t==='cat'?'Delete category':'Discard changes'}">${e.ask.t==='cat'?askCat():e.ask.t==='del'
 ?`<b>Delete “${esc(T[e.i][1])}”?</b><p>It will be removed from ${names.length?esc(names.join(' and ')):'your templates'}. This can’t be undone.</p><div class="ask-r"><button class="btn" data-a="askNo">Cancel</button><button class="btn red" data-a="askYes">Delete</button></div>`
 :`<b>Discard your changes?</b><p>${e.i?`The edits to “${esc(T[e.i][1])}” haven’t been saved.`:'This new template hasn’t been saved.'}</p><div class="ask-r"><button class="btn" data-a="askNo">Keep editing</button><button class="btn red" data-a="askYes">Discard</button></div>`}</div></div>`:'';
return `<div class="scrim"><div class="modal tm" role="dialog" aria-label="Templates">
<aside class="lib"><div class="sp-h"><button class="ib" data-a="edBack" aria-label="Back to templates">${I('left',18)}</button>Manage templates</div><div class="itabs lib-t">${[['p','Trainees'],['c','Classes']].map(([v,l])=>`<button class="${e.lib===v?'on':''}" data-a="tlib" data-v="${v}">${l}</button>`).join('')}</div>
<div class="lib-s">${lib}</div>
<button class="tmanage lib-new${e.i||e.none?'':' on'}" data-a="libNew">${I('plus',14)}New template</button></aside>
${e.none?`<div class="ed"><p class="ed-0">Select a template to edit it</p></div>`
:`<div class="ed"><div class="ed-h"><input id="tname" class="ed-name" value="${esc(e.name)}" placeholder="Template name" aria-label="Template name" maxlength="40">${e.i?`<button class="xbtn${e.menu==='more'?' on':''}" data-a="edMenu" data-v="more" aria-label="More actions" aria-haspopup="menu" aria-expanded="${e.menu==='more'}">${I('more',17)}</button>`:''}${e.menu==='more'?menu:''}</div>
<div class="ed-box"><div class="ed-hl" id="thl" aria-hidden="true">${hl}</div><textarea id="ttext" aria-label="Message" placeholder="${isC?'Hi everyone, …':'Hi {first_name}, …'}">${esc(e.text)}</textarea></div>
<div class="ed-ft"><span class="ed-m"><button class="tbtn${e.menu==='var'?' on':''}" data-a="edMenu" data-v="var" aria-haspopup="menu" aria-expanded="${e.menu==='var'}">${I('plus',15)}<span>Add a field</span></button>${e.menu==='var'?menu:''}</span>
<span class="ed-m"><button class="tbtn${e.menu==='cat'?' on':''}" data-a="edMenu" data-v="cat" aria-haspopup="menu" aria-expanded="${e.menu==='cat'}"><span>${names.length?esc(names.join(', ')):'Category'}</span>${I('down',15)}</button>${e.menu==='cat'?menu:''}</span>
<span class="grow"></span>${dirty||!e.i
 ?`<button class="btn" data-a="edCancel">Cancel</button><button class="btn g" data-a="saveTpl" ${ok?'':'disabled'}>Save</button>`
 :`${e.i?'<span class="ed-ok">Saved</span>':''}${use?`<button class="btn g" data-a="useEd">${use}</button>`:''}`}</div></div>`}${ask}</div></div>`}

function render(){const keep=document.activeElement&&document.activeElement.id;const pos=keep&&document.activeElement.selectionStart;
const nlEl=document.getElementById('nmlist');const nlTop=nlEl?nlEl.scrollTop:0;const th=document.getElementById('thread');const atBottom=!th||th.scrollTop+th.clientHeight>=th.scrollHeight-20;
app.innerHTML=dash()+rail()+(S.panel==='new'?newPanel():S.panel==='done'?donePanel():chat())+editor()+palPop()+(S.toast?`<div class="toast">${esc(S.toast)}</div>`:'');
if(keep){const el=document.getElementById(keep);if(el){el.focus();try{el.setSelectionRange(pos,pos)}catch(e){}}}
const t=document.getElementById('thread');if(t&&atBottom)t.scrollTop=t.scrollHeight;moveMascot();propiTalk();
S.spFresh=false;S.attFresh=false;S.tplFresh=false;S.nmFresh=false;S.doneFresh=false;S.nFresh=false;S.nJust=null;const dr=document.getElementById('draft');if(dr){dr.style.height='22px';dr.style.height=Math.min(96,dr.scrollHeight)+'px'}const nl=document.getElementById('nmlist');if(nl&&nlTop)nl.scrollTop=nlTop}
/* Propi lives outside the re-rendered app so her animations never restart. She is always drawn from the front.
   Inbox closed: she sits on the edge of the stats card on the right, training.
   Inbox opens:  she peeks around the inbox's edge, waddles along the card edge to the left and sits down.
   Inbox closes: she stands, waddles back right and sits down again. */
stage.innerHTML=`<div id="app"></div><div class="propi-wrap sit" id="mascot">${PROPI.replace('class="propi"','class="propi pfront" aria-hidden="true"')}<div class="pside-w" aria-hidden="true">${PSIDE}</div><button class="say" id="say" data-a="propiSay" aria-live="polite"></button></div>`;
const app=document.getElementById('app'),mascot=document.getElementById('mascot'),sayEl=document.getElementById('say');
/* Propi says one short line: how many trainees need the coach, and again whenever that number changes */
const propiLine=n=>n?`${n===1?'1 trainee needs':n+' trainees need'} you today`:'Everyone’s taken care of. Nice work today.';
let sayT=0,sayN=null;
function say(t,ms){sayEl.textContent=t;sayEl.classList.add('on');clearTimeout(sayT);sayT=setTimeout(()=>sayEl.classList.remove('on'),ms)}
/* a small hop on the spot, then the line */
/* the line under a message the coach just sent: where it was delivered */
const sentTo=c=>c.ch==='WhatsApp'?'Sent to WhatsApp':c.ch==='Email'?'Sent to email':'Sent in the app';
const viaCh=c=>c.ch==='WhatsApp'?'on WhatsApp':c.ch==='Email'?'by email':'in the FitPros app';
function cheer(t,ms=4600){say(t,ms);const el=mascot.querySelector('.pfront');if(!el||reduceMotion||!mascot.classList.contains('sit'))return;
 el.animate([{transform:'translateY(0)'},{transform:'translateY(2px) scale(1.05,.93)',offset:.2},{transform:'translateY(-12px) scale(.96,1.05)',offset:.5},{transform:'translateY(1px) scale(1.04,.95)',offset:.82},{transform:'translateY(0)'}],{duration:560,easing:'cubic-bezier(.3,.7,.4,1)'})}
function propiTalk(){const n=needCount();if(sayN===null){sayN=n;setTimeout(()=>{if(!S.notif&&!S.rail)say(propiLine(needCount()),9000)},1500);return}
 if(n===sayN)return;const less=n<sayN;sayN=n;say(n&&less?`Nice one. ${n===1?'Just 1 more trainee needs':n+' more trainees need'} you.`:propiLine(n),4600)}
/* R is the spot the inbox covers when it opens, so it follows the stage's width */
const SPOT={get R(){return stage.offsetWidth-360},L:355,SIT:40,STAND:28};
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
const MPOS={x:SPOT.R,y:SPOT.SIT};
function applyPos(xDur=0,ease='linear'){mascot.style.transition=`transform ${xDur}s ${ease}`;mascot.style.transform=`translate(${MPOS.x}px,${MPOS.y}px)`}
function goX(x,dur=0,ease='linear'){MPOS.x=x;applyPos(dur,ease)}
function goY(y,dur=.32,ease='cubic-bezier(.3,1.5,.5,1)'){MPOS.y=y;applyPos(dur,ease)}
function pose(...cls){mascot.className='propi-wrap '+cls.join(' ')}
function moveMascot(){const side=S.rail?'left':'right';if(mascot.dataset.side===side)return;const first=!mascot.dataset.side;mascot.dataset.side=side;
 (moveMascot.t||[]).forEach(clearTimeout);moveMascot.t=[];const at=(ms,f)=>moveMascot.t.push(setTimeout(f,ms));
 const home=side==='left'?SPOT.L:SPOT.R;
 if(first||reduceMotion){pose('sit');goX(home);goY(SPOT.SIT);return}
 const RUN=4.6*(SPOT.R-SPOT.L)/1205,EASE='cubic-bezier(.45,0,.55,1)';   // the same pace on a wider stage: 4.6s for the 1205px of a 16:9 one
 const arrive=t=>{                                                             // how a body stops and sits: brake, turn, lower itself, settle
  at(t,()=>pose('brake',side==='left'?'faceL':''));                            // weight rocks back as she stops
  at(t+300,()=>pose('stand'));                                                 // turns to face us
  at(t+520,()=>{pose('sit');goY(SPOT.SIT,.5,'cubic-bezier(.5,0,.35,1)')})};    // bends and lowers onto the edge, legs settle into a dangle
 if(side==='left'){
  pose('stand');goX(SPOT.R);goY(SPOT.STAND);                                   // up, still hidden behind the inbox
  at(250,()=>{pose('peek');goX(SPOT.R-42,.7,'cubic-bezier(.2,.8,.3,1)')});     // leans out around the inbox edge
  at(2050,()=>{pose('stand')});                                                // straightens up
  at(2300,()=>{pose('walk','faceL');goX(SPOT.L,RUN,EASE)});                    // turns to profile and runs left along the card
  arrive(2300+RUN*1000)}
 else{
  pose('stand');goY(SPOT.STAND);
  at(300,()=>{pose('walk');goX(SPOT.R,RUN,EASE)});
  arrive(300+RUN*1000)}}
/* sitting on the right, he keeps his place by the inbox's edge when the window changes */
addEventListener('resize',()=>{if(mascot.dataset.side==='right'&&mascot.classList.contains('sit'))goX(SPOT.R)});
/* the confirmation sinks back into the edge it came from */
function doneOut(){clearTimeout(A.doneT);if(S.panel!=='done')return;const d=stage.querySelector('.dock'),end=()=>{if(S.panel==='done'){A.closePanel();render()}};
 if(!d||noMotion())return end();d.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(22px)'}],{duration:240,easing:'cubic-bezier(.4,0,.9,.4)',fill:'forwards'});setTimeout(end,230)}
function toast(m){S.toast=m;render();clearTimeout(toast.t);toast.t=setTimeout(()=>{S.toast='';render()},2600)}
/* today opens on the next class, with the one before it still in view */
function nmScroll(){const box=document.getElementById('nmlist');if(!box)return;const el=sameDay(S.day,NOW)&&box.querySelector('[data-now="1"]');box.scrollTop=el?el.offsetTop-62:0}

/* ---------- actions ---------- */
const A={
openInbox(){S.rail=true;S.railMode='inbox';S.notif=false;S.menu=false},closeInbox(){S.rail=false;S.chat=null;S.panel=null;S.xcal=false},
mReply(el){const c=cur(),m=c.thread[+el.dataset.k];S.reply[c.id]={who:m[0]==='in'?c.n.split(' ')[0]:'You',text:m[1]};setTimeout(()=>{const d=document.getElementById('draft');if(d)d.focus()})},mReplyNo(){delete S.reply[S.chat]},
mEmoji(el){const k=S.chat+':'+el.dataset.k;S.mact=S.mact&&S.mact.m==='emoji'?{k,m:'react'}:{k,m:'emoji'}},
mReact(el){const k=S.chat+':'+el.dataset.k;S.mact=S.mact&&S.mact.k===k&&S.mact.m==='react'?null:{k,m:'react'}},
mRemind(el){const k=S.chat+':'+el.dataset.k;S.mact=S.mact&&S.mact.k===k&&S.mact.m==='remind'?null:{k,m:'remind'}},
mPick(el){const k=S.chat+':'+el.dataset.k,x=S.mx[k]||(S.mx[k]={});x.r=x.r===el.dataset.e?null:el.dataset.e},
mRemSet(el){const k=S.chat+':'+el.dataset.k;const x=S.mx[k]||(S.mx[k]={}),d=new Date(+el.dataset.t);x.rem=fmtAt(d);x.remAt=d.getTime();setTimeout(()=>{toast('Reminder set');cheer(`Noted. I’ll keep it in your bell for ${x.rem.replace(' · ',', ')}.`)})},
mRemClear(el){const x=S.mx[S.chat+':'+el.dataset.k];if(x)x.rem=null},
mUnread(el){const c=cur(),i=+el.dataset.k;c.un=c.thread.slice(i).filter(m=>m[0]==='in').length||1;S.chat=null;S.railMode='inbox';S.tpl=false;setTimeout(()=>{toast('Marked as unread');cheer(`${c.n.split(' ')[0]} is back on your list for later.`)})},
mFwd(el){const c=cur(),t=c.thread[+el.dataset.k][1];S.fwd={from:c.n.split(' ')[0],text:t};S.panel='new';S.nmFresh=true;S.chat=null;S.railMode='inbox';S.sel.clear();S.selClients.clear();S.nmOut.clear();S.bcText=t;S.nm={q:'',pick:true,tab:'cls'};S.day=addD(NOW,1);S.tpl=false;S.sched=null;S.xcal=false;setTimeout(nmScroll)},
notif(){S.notif=!S.notif;if(S.notif){Object.keys(S.nDone).forEach(k=>{if(S.nDone[k].sent)S.nDone[k]='gone'});S.nFresh=true;S.nEdit=null;S.nOpen=null;sayEl.classList.remove('on')}},
nOpen(el){const id=el.dataset.id;S.nEdit=null;if(S.nOpen===id){S.nOpen=null;return}S.nOpen=id;const n=notes().find(x=>x.id===id);if(n&&!n.msg){S.nEdit=id;S.nText=''}},
nEdit(el){const n=notes().find(x=>x.id===el.dataset.id);S.nEdit=n.id;S.nText=n.msg},nEditNo(){const n=notes().find(x=>x.id===S.nEdit);S.nEdit=null;if(n&&!n.msg)S.nOpen=null},
nSend(el){const id=el.dataset.id,n=notes().find(x=>x.id===id&&!x.sent);if(!n||!n.c)return;const c=n.c,t=(S.nEdit===id?S.nText:n.msg).trim();if(!t)return;c.thread.push(['out',t,'Now · '+sentTo(c)]);c.pv='You: '+t;c.tm='Now';c.un=0;if(n.miss)c.missed=null;S.nDone[id]={sent:true,cid:c.id,g:n.g,p:n.p};S.nOpen=null;S.nEdit=null;S.nJust=id},
nGone(el){S.nDone[el.dataset.id]='gone';if(S.nOpen===el.dataset.id)S.nOpen=null},
propiSay(){sayEl.classList.remove('on');if(!S.notif)A.notif()},pal(){S.palOpen=!S.palOpen},setPal(el){if(S.pal!==el.dataset.v){const p=PALS.find(x=>x[0]===el.dataset.v);setTimeout(()=>cheer(p?`Ooh, ${p[1]}. It suits me, right?`:'Your own colours. They suit me, right?'))};S.pal=el.dataset.v;applyPal()},palNew(){if(S.custs.length>=CUST_MAX)return;S.custs.push({...CUST_START[S.custs.length%CUST_START.length]});S.pal='c'+(S.custs.length-1);applyPal()},palDel(){const i=+S.pal.slice(1);S.custs.splice(i,1);S.pal=S.custs.length?'c'+Math.min(i,S.custs.length-1):'lime';applyPal()},theme(){S.theme=S.theme==='dark'?'light':'dark';applyTheme();const d=S.theme==='dark';setTimeout(()=>cheer(d?'Lights off. Easier on the eyes.':'Lights on. Good morning.'))},menu(){S.menu=!S.menu},
openChat(el){const c=C.find(x=>x.id===el.dataset.id);c.un=0;S.chat=c.id;S.rail=true;S.railMode='client';S.edit=null;S.min=false;S.tpl=false;S.folder=0;S.panel=null;S.sched=null;S.schedPop=false;S.notif=false;S.menu=false;S.xcal=false},
backInbox(){S.railMode='inbox';S.edit=null},
addItem(el){S.edit={sec:el.dataset.s,i:-1,text:''}},editItem(el){const i=+el.dataset.i;S.edit={sec:el.dataset.s,i,text:info(cur())[el.dataset.s][i].t}},cancelItem(){S.edit=null},
saveItem(){const E=S.edit;if(!E)return;const L=info(cur())[E.sec];const t=E.text.trim();if(t){if(E.i<0)L.unshift({t,at:stamp()});else Object.assign(L[E.i],{t,at:stamp(),ed:true,src:null})}S.edit=null},
delItem(el){info(cur())[el.dataset.s].splice(+el.dataset.i,1);S.edit=null},closeChat(){S.chat=null;S.railMode='inbox';S.tpl=false},minChat(){S.min=!S.min;S.tpl=false;S.schedPop=false},
tpl(){S.tpl=!S.tpl;S.tplFresh=S.tpl;S.tplTab=null;S.schedPop=false},tplTab(el){S.tplTab=el.dataset.v},folder(el){S.folder=+el.dataset.i},
useTpl(el){let txt=T[+el.dataset.i][3];if(S.panel==='new'){if(S.sel.size===1){}S.bcText=T[+el.dataset.i][5]?txt:txt.replace(/^Hi /,'Hi {first_name}, ');setTimeout(()=>{const b=document.getElementById('bc');if(b)b.focus()})}else S.draft[S.chat]=fillT(txt,cur());S.tpl=false},
useSuggest(){const c=C.find(x=>x.id===S.chat),g=suggestFor(c);if(g)S.draft[c.id]=g.text;setTimeout(()=>{const d=document.getElementById('draft');if(d){d.focus();d.setSelectionRange(d.value.length,d.value.length)}})},
schedPop(){S.schedPop=!S.schedPop;S.spFresh=S.schedPop;S.tpl=false;S.pick={mode:'list',d:S.schedAt?new Date(S.schedAt.getFullYear(),S.schedAt.getMonth(),S.schedAt.getDate()).getTime():null,t:S.schedAt?`${p2(S.schedAt.getHours())}:${p2(S.schedAt.getMinutes())}`:null,m:0}},
pickSched(el){const d=new Date(+el.dataset.t);S.schedAt=d;S.sched=fmtAt(d);S.schedPop=false},
pickMode(el){S.pick.mode=el.dataset.v;if(el.dataset.v==='custom'&&!S.pick.d)A.pickDay({dataset:{t:addD(NOW,1).getTime()}})},pickDay(el){S.pick.d=+el.dataset.t;const D=new Date(S.pick.d);if(!S.pick.t||atTime(D,S.pick.t)<=NOW){S.pick.t=null;for(let h=8;h<=21&&!S.pick.t;h++)for(const m of ['00','30']){const v=`${p2(h)}:${m}`;if(atTime(D,v)>NOW){S.pick.t=v;break}}}},pickTime(el){S.pick.t=el.dataset.v},pickMonth(el){S.pick.m=Math.max(0,S.pick.m+ +el.dataset.d)},
inboxTab(el){S.inboxTab=el.dataset.v},
cancelSched(el){const it=S.scheduled.find(x=>x.id===el.dataset.id);if(!it)return;S.scheduled=S.scheduled.filter(x=>x!==it);
 if(it.kind==='chat'){const c=C.find(x=>x.id===it.cid);c.thread=c.thread.filter(m=>m[4]!==it.id);if(!S.draft[c.id])S.draft[c.id]=it.text;c.pv='Draft: '+it.text}else{const b=S.broadcasts.find(x=>x.sid===it.id);if(b)S.broadcasts=S.broadcasts.filter(x=>x!==b);C.forEach(c=>{const n=c.thread.length;c.thread=c.thread.filter(m=>m[4]!==it.id);if(c.thread.length<n&&it.prev&&it.prev[c.id])[c.pv,c.tm]=it.prev[c.id]})}
 toast('Scheduled message cancelled'+(it.kind==='chat'?' · moved back to draft':''))},
sendNow(el){const it=S.scheduled.find(x=>x.id===el.dataset.id);if(!it)return;S.scheduled=S.scheduled.filter(x=>x!==it);
 if(it.kind==='chat'){const c=C.find(x=>x.id===it.cid);const m=c.thread.find(m=>m[4]===it.id);if(m){m[2]='Now · '+sentTo(c);m[3]=null;if(m[6])m[6].forEach((a,k)=>attLive(c,a,k>0))}c.pv='You: '+(it.text||'Sent '+attNames(m[6]));c.tm='Now'}else{const b=S.broadcasts.find(x=>x.sid===it.id);if(b){b.pv=b.pv.replace('Scheduled · ','');b.tm='Now'}C.forEach(c=>{const m=c.thread.find(m=>m[4]===it.id);if(m){m[2]='Now · '+sentTo(c);m[3]=null;c.pv='You: '+m[1];c.tm='Now'}})}
 toast('Sent')},
pickCustom(){if(S.pick.d&&S.pick.t){const d=atTime(new Date(S.pick.d),S.pick.t);S.schedAt=d;S.sched=fmtAt(d)}S.schedPop=false},
clearSched(){S.sched=null;S.schedAt=null},
attPop(){S.attPop=!S.attPop;S.attFresh=S.attPop;S.attPrev=null;const a=atts();if(S.attPop&&a.length)S.attTab=a[0].ty},attTab(el){S.attTab=el.dataset.v;S.attPrev=null},attPrev(el){S.attPrev=+el.dataset.i;S.attFresh=false},attPrevNo(){S.attPrev=null},
attPick(el){const k=attKey(),i=+el.dataset.i,a=S.att[k]||(S.att[k]=[]),j=a.findIndex(x=>x.ty===S.attTab&&x.i===i);j<0?a.push({ty:S.attTab,i,st:0}):a.splice(j,1);if(!a.length)delete S.att[k];S.attPrev=null;S.attFresh=false},
attNo(el){const k=attKey(),a=S.att[k]||[];a.splice(+el.dataset.k,1);if(!a.length)delete S.att[k]},
attAns(el){const a=cur().thread[+el.dataset.k][6][+el.dataset.j];a.open=!a.open},
send(){const c=C.find(x=>x.id===S.chat);const t=(S.draft[c.id]||'').trim(),at=(S.att[c.id]||[]).length?S.att[c.id]:null,pv=t||(at?'Sent '+attNames(at):'');if(!pv)return;
 if(c.missed)c.missed=null;
 if(S.sched){const id='s'+Date.now();c.thread.push(['out',t,`Scheduled · ${S.sched}`,'sched',id]);S.scheduled.push({id,kind:'chat',cid:c.id,to:c.n,text:t,label:S.sched,at:S.schedAt});c.pv='Scheduled: '+pv;const fn=c.n.split(' ')[0],lab=S.sched.replace(' · ',', ');setTimeout(()=>cheer(`I’ll hold it for ${fn} until ${lab}.`))}
 else{c.thread.push(['out',t,'Now · '+sentTo(c)]);c.pv='You: '+pv}
 if(at){c.thread[c.thread.length-1][6]=at;delete S.att[c.id];if(!S.sched)at.forEach((a,k)=>attLive(c,a,k>0))}
 const R=S.reply[c.id];if(R){c.thread[c.thread.length-1][5]=R;delete S.reply[c.id]}c.tm='Now';S.draft[c.id]='';S.sched=null;S.schedAt=null},
newMsg(){if(S.panel!=='new'){S.panel='new';S.nmFresh=true;S.chat=null;S.railMode='inbox';S.fwd=null;S.sel.clear();S.selClients.clear();S.nmOut.clear();S.bcText='';S.nm={q:'',pick:true,tab:'cls'};S.day=new Date(NOW);S.tpl=false;S.sched=null;S.xcal=false;setTimeout(nmScroll)}A.nmPick()},nmTab(el){S.nm.tab=el.dataset.v;S.nm.q='';setTimeout(nmScroll);A.nmPick()},
nmPick(){S.nm.pick=true;S.tpl=false;setTimeout(()=>{const el=document.getElementById('nmq');if(el)el.focus()})},nmDone(){if(!nmIdx().size)return;S.nm.pick=false;S.nm.more=false;S.xcal=false;S.nm.q='';setTimeout(()=>{const el=document.getElementById('bc');if(el)el.focus()})},nmRmAll(){S.selClients.clear();A.nmAfter()},nmAfter(){const cov=nmCover();[...S.nmOut].forEach(i=>{if(!cov.has(i))S.nmOut.delete(i)});if(S.panel==='new'&&(S.nm.q||!S.nm.pick&&!nmIdx().size)){S.nm.q='';A.nmPick()}},
nmMore(){S.nm.more=!S.nm.more},nmRmDay(el){dayClasses(new Date(+el.dataset.t)).forEach(c=>S.sel.delete(c.id));A.nmAfter()},
doneClose(){setTimeout(doneOut)},closePanel(){delete S.att.new;S.panel=null;S.fwd=null;S.sel.clear();S.selClients.clear();S.nmOut.clear();S.bcText='';S.tpl=false;S.sched=null;S.xcal=false},
fmenu(){S.fmenu=!S.fmenu},setFilter(el){S.filter=el.dataset.v;S.fmenu=false},
toDay(el){S.day=new Date(+el.dataset.t);setTimeout(nmScroll)},
selCls(el){const id=el.dataset.id;S.sel.has(id)?S.sel.delete(id):S.sel.add(id);A.nmAfter()},
selAll(el){const ids=dayClasses(el&&el.dataset.t?new Date(+el.dataset.t):S.day).filter(c=>!S.xcal||S.filter==='All'||c.cat===S.filter).map(c=>c.id);const all=ids.every(i=>S.sel.has(i));ids.forEach(i=>all?S.sel.delete(i):S.sel.add(i))},
clearSel(){S.sel.clear();S.selClients.clear();S.nmOut.clear();S.nm.more=false},
selClient(el){const i=+el.dataset.i,cov=nmCover().has(i),on=S.selClients.has(i)||cov&&!S.nmOut.has(i);
 if(on){S.selClients.delete(i);if(cov)S.nmOut.add(i)}else if(cov)S.nmOut.delete(i);else S.selClients.add(i);A.nmAfter()},
selAllClients(){if(nmIdx().size===ALL.length){S.sel.clear();S.selClients.clear();S.nmOut.clear()}else{S.nmOut.clear();ALL.forEach((_,i)=>S.selClients.add(i))}},
draftHoliday(){S.notif=false;S.rail=true;S.railMode='inbox';S.chat=null;S.sel.clear();S.selClients=new Set(ALL.map((_,i)=>i));S.panel='new';S.nmFresh=true;S.nm={q:'',pick:false,tab:'tr'};S.day=new Date(NOW);S.bcText=T[5][3]},
sendBc(){const b=nmTo(),text=S.bcText.trim(),at=(S.att.new||[]).length?S.att.new:null;if(!b.people.length||!(text||at))return;const ch={WhatsApp:0,Email:0,FitPros:0};b.people.forEach(p=>ch[p.ch]++);
 /* every recipient gets it in their own private chat; there is no group thread */
 const sid=S.sched?'s'+Date.now():null,inC=b.people.map(p=>C.find(c=>c.n===p.n)).filter(Boolean),one=b.people.length===1?inC[0]:null,prev={};
 inC.forEach((c,k)=>{const t=text.replace(/\{first_name\}/g,c.n.split(' ')[0]),pv=t||'Sent '+attNames(at);prev[c.id]=[c.pv,c.tm];
  if(sid){c.thread.push(['out',t,`Scheduled · ${S.sched}`,'sched',sid]);c.pv='Scheduled: '+pv}else{c.thread.push(['out',t,'Now · '+sentTo(c)]);c.pv='You: '+pv}c.tm='Now';
  if(at){const a=at.map(x=>({...x}));c.thread[c.thread.length-1][6]=a;if(!sid&&(inC.length===1||k%2===0))a.forEach((x,j)=>attLive(c,x,inC.length>1||j>0))}});
 if(one){if(sid)S.scheduled.push({id:sid,kind:'chat',cid:one.id,to:one.n,text:one.thread[one.thread.length-1][1],label:S.sched,at:S.schedAt});else one.missed=null;
  const sc=!!sid;A.closePanel();A.openChat({dataset:{id:one.id}});const fn=one.n.split(' ')[0],lab=S.scheduled.length&&sc?S.scheduled[S.scheduled.length-1].label:'';setTimeout(()=>cheer(sc?`I’ll hold it for ${fn} until ${lab.replace(' · ',', ')}.`:`Sent. ${fn} will get it ${viaCh(one)}.`));return}
 S.done={n:b.people.length,title:b.title,sched:S.sched,ch};S.doneFresh=true;clearTimeout(A.doneT);A.doneT=setTimeout(doneOut,2400);
 if(sid)S.scheduled.push({id:sid,kind:'bc',to:b.title,text,label:S.sched,at:S.schedAt,prev});
 S.broadcasts.unshift({sid,n:b.kind==='classes'?'Sent to classes':'Sent to trainees',pv:(S.sched?'Scheduled · ':'')+b.title+' · '+b.people.length+' private chats',tm:S.sched?S.sched.split(' · ')[0]:'Now',icon:b.kind==='classes'?'cal':'users'});
 const np=b.people.length,lab=(S.sched||'').replace(' · ',', ');setTimeout(()=>cheer(sid?`I’ll send it to all ${np} on ${lab}.`:`Off they go. ${np} people, each in their own chat.`));S.panel='done';S.sel.clear();S.selClients.clear();S.nmOut.clear();S.bcText='';S.sched=null;S.schedAt=null;S.tpl=false},
xcal(){S.xcal=!S.xcal;S.nm.more=false;S.vmenu=false;S.fmenu=false;S.anchor=new Date(S.day)},vmenu(){S.vmenu=!S.vmenu;S.fmenu=false},setView(el){S.xview=el.dataset.v;S.vmenu=false;S.anchor=new Date(NOW)},
shift(el){const d=+el.dataset.d,a=S.anchor;S.anchor=S.xview==='Week'?addD(a,7*d):S.xview==='Month'?new Date(a.getFullYear(),a.getMonth()+d,1):new Date(a.getFullYear()+d,0,1)},
toWeek(el){S.anchor=new Date(+el.dataset.t);S.xview='Week'},toMonth(el){S.anchor=new Date(S.anchor.getFullYear(),+el.dataset.m,1);S.xview='Month'},
newTpl(){S.editor=edNone(S.panel==='new'&&S.sel.size?'c':'p');S.tmOpen=null;S.tpl=false},   // opens neutral: every category closed, no template picked
edLeave(go){const e=S.editor;if(edDirty())e.ask={t:'leave',go};else go()},
libNew(){A.edLeave(()=>{S.editor=edBlank(S.editor.lib);edFocus()})},
editTpl(el){const k=+el.dataset.i;if(k===S.editor.i)return;A.edLeave(()=>{S.editor=edLoad(k,S.editor.lib)})},
edMenu(el){const e=S.editor,v=el.dataset.v;e.menu=e.menu===v?null:v;e.ncat=null},
dupTpl(){const e=S.editor;S.editor={i:0,lib:e.lib,name:(e.name+' copy').slice(0,40),aud:e.aud,cats:[...e.cats],text:e.text,orig:''};edFocus()},
tlib(el){const e=S.editor;e.lib=el.dataset.v;if(!e.i&&!edDirty()){e.aud=e.lib;e.cats=[];e.orig=edSig(e)}S.tmOpen=(e.aud===e.lib&&catOf(e.cats,e.lib))||null},
tmCat(el){const v=el.dataset.v;S.tmOpen=S.tmOpen===v?null:v},catDel(el){S.editor.ask={t:'cat',key:el.dataset.v}},
edCancel(){const e=S.editor;A.edLeave(()=>{S.editor=e.i?edLoad(e.i,e.lib):edNone(e.lib)})},   // Cancel drops the edits and stays in the window
edBack(){A.edLeave(()=>{S.editor=null;S.tpl=true;S.tplFresh=true})},   // one step back: the Templates popover, on the category it was showing
catMenu(el){const e=S.editor,v=el.dataset.v;e.cmenu=e.cmenu===v?null:v},
catRen(el){const e=S.editor,key=el.dataset.v;e.ren={key,v:catSet(e.lib).find(c=>c[0]===key)[2]};setTimeout(()=>{const x=document.getElementById('tcren');if(x){x.focus();x.select()}})},
catRenOk(){const e=S.editor,r=e.ren;e.ren=null;if(!r)return;const n=r.v.trim(),set=catSet(e.lib);if(n&&!set.some(c=>c[0]!==r.key&&c[2].toLowerCase()===n.toLowerCase()))set.find(c=>c[0]===r.key)[2]=n},
ncat(){S.editor.ncat='';setTimeout(()=>{const el=document.getElementById('tncat');if(el)el.focus()})},
ncatAdd(){const e=S.editor,n=(e.ncat||'').trim(),set=catSet(e.aud);e.ncat=null;if(!n)return;const had=set.find(c=>c[2].toLowerCase()===n.toLowerCase());const key=had?had[0]:'u'+Date.now().toString(36);if(!had)set.push([key,'tag',n]);if(!e.cats.includes(key))e.cats.push(key)},
delTpl(){S.editor.ask={t:'del'}},askNo(){S.editor.ask=null},
askYes(){const e=S.editor,a=e.ask;e.ask=null;if(a.t==='del'){T[e.i][5]='x';S.editor=edNone(e.lib);toast('Template deleted')}
 else if(a.t==='cat'){const set=catSet(e.lib),clean=!edDirty();                                  // a template left with no category goes with it
  tplsOf(e.lib).forEach(({t})=>{const c=t[4]||[];if(c.includes(a.key)){c.splice(c.indexOf(a.key),1);if(!c.length)t[5]='x'}});
  set.splice(set.findIndex(c=>c[0]===a.key),1);if(S.tmOpen===a.key)S.tmOpen=null;
  if(e.i&&T[e.i][5]==='x')S.editor=edNone(e.lib);else if(e.aud===e.lib&&e.cats.includes(a.key)){e.cats.splice(e.cats.indexOf(a.key),1);if(clean)e.orig=edSig(e)}
  toast('Category deleted')}
 else a.go()},
useEd(){const i=S.editor.i;S.editor=null;A.useTpl({dataset:{i}})},
closeEditor(){A.edLeave(()=>{S.editor=null})},
tcat(el){const c=S.editor.cats,v=el.dataset.v;c.includes(v)?c.splice(c.indexOf(v),1):c.push(v)},tvar(el){const ta=document.getElementById('ttext');const v=`{${el.dataset.v}}`;const s=ta.selectionStart??S.editor.text.length;S.editor.text=S.editor.text.slice(0,s)+v+S.editor.text.slice(s)},
saveTpl(){const e=S.editor;if(!(e.name&&e.text&&e.cats.length))return;setTimeout(()=>cheer(`Saved. “${e.name}” is ready for next time.`));if(e.i){const t=T[e.i];t[0]=e.name.slice(0,11);t[1]=e.name;t[3]=e.text;t[4]=[...e.cats];t[5]=e.aud==='c'?'c':t[5]==='g'?'g':undefined}else{T.push([e.name.slice(0,11),e.name,'#14ea78',e.text,[...e.cats],...(e.aud==='c'?['c']:[])]);e.i=T.length-1}e.lib=e.aud;e.orig=edSig(e);if(!e.cats.includes(S.tmOpen))S.tmOpen=catOf(e.cats,e.aud);toast('Template saved')}};
/* ---- inbox row <-> trainee panel: the avatar and the name travel between the row and the panel header ---- */
const MO={d:340,e:'cubic-bezier(.22,.9,.24,1)'};let convTop=0;
const noMotion=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function railSnap(a,el){if(noMotion())return null;const rail=stage.querySelector('.rail');if(!rail)return null;
 const open=a==='openChat'&&el.classList.contains('conv'),back=(a==='backInbox'||a==='closeChat'||a==='newMsg')&&!!rail.querySelector('.cx-id');if(!open&&!back)return null;
 const av=open?el.querySelector('.av'):rail.querySelector('.cx-id .av'),nm=open?el.querySelector('b'):rail.querySelector('.cx-id h3');if(!av||!nm)return null;
 const sc=rail.querySelector(open?'.convs':'.cp');if(open)convTop=sc?sc.scrollTop:0;
 const ghost=rail.cloneNode(true);ghost.classList.add('rail-ghost');ghost.removeAttribute('id');ghost.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));ghost.querySelectorAll('[data-a]').forEach(n=>n.removeAttribute('data-a'));
 const gi=open?[...rail.querySelectorAll('.conv')].indexOf(el):-1;
 return {open,id:open?el.dataset.id:S.chat,av:av.getBoundingClientRect(),nm:nm.getBoundingClientRect(),ghost,gi,top:sc?sc.scrollTop:0}}
function railPlay(m){const rail=stage.querySelector('.rail');if(!rail)return;const k=rail.getBoundingClientRect().width/rail.offsetWidth||1;
 let av,nm,rest;
 if(m.open){av=rail.querySelector('.cx-id .av');nm=rail.querySelector('.cx-id h3');rest=[...rail.querySelectorAll('.cp>.top,.cx-id p,.cp>:not(.top):not(.cx-id)')]}
 else{const cv=rail.querySelector('.convs');if(cv)cv.scrollTop=convTop;const row=rail.querySelector(`.conv[data-id="${m.id}"]`);if(!row)return;
  const rr=row.getBoundingClientRect(),cr=cv.getBoundingClientRect();if(rr.bottom<cr.top+4||rr.top>cr.bottom-4)return;
  av=row.querySelector('.av');nm=row.querySelector('b');rest=[...rail.querySelectorAll('.rail-h,.search,.itabs,.conv,.sched-list')].filter(x=>x!==row).concat([...row.querySelectorAll('small,.tm,.cnt')])}
 if(!av||!nm)return;
 /* the old view stays underneath for a moment and fades, minus the two parts that travel */
 const g=m.ghost;rail.prepend(g);const gs=g.querySelector(m.open?'.convs':'.cp');if(gs)gs.scrollTop=m.top;
 const hide=m.open?[...g.querySelectorAll('.conv')][m.gi]:g.querySelector('.cx-id');if(hide)hide.querySelectorAll(m.open?'.av,b':'.av,h3').forEach(n=>n.style.visibility='hidden');
 g.animate([{opacity:1},{opacity:0}],{duration:170,easing:'ease-out',fill:'forwards'}).onfinish=()=>g.remove();
 const fly=(el,from)=>{const to=el.getBoundingClientRect(),s=from.height/to.height;el.style.transformOrigin='0 0';
  el.animate([{transform:`translate(${(from.left-to.left)/k}px,${(from.top-to.top)/k}px) scale(${s})`},{transform:'none'}],{duration:MO.d,easing:MO.e})};
 fly(av,m.av);fly(nm,m.nm);
 rest.forEach((el,i)=>el.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:260,delay:70+Math.min(i,8)*22,easing:'ease-out',fill:'backwards'}))}
/* ---- notifications: a row that opens, closes or turns into "Sent" changes height smoothly, and its reply fades in ---- */
function noteSnap(a){if(noMotion()||!/^n(Open|Send|Edit|EditNo)$/.test(a))return null;const m={};stage.querySelectorAll('.npanel .nt').forEach(li=>m[li.dataset.n]=li.offsetHeight);return m}
function notePlay(m){stage.querySelectorAll('.npanel .nt').forEach(li=>{const from=m[li.dataset.n],to=li.offsetHeight;if(from==null||from===to)return;
 li.style.overflow='hidden';li.animate([{height:from+'px'},{height:to+'px'}],{duration:280,easing:'cubic-bezier(.22,.9,.24,1)'}).onfinish=()=>li.style.overflow='';
 const more=li.querySelector('.nt-more');if(more&&to>from)more.animate([{opacity:0,transform:'translateY(-6px)'},{opacity:1,transform:'none'}],{duration:240,delay:60,easing:'ease-out',fill:'backwards'})})}
/* ---- swipe a message sideways on the trackpad to reply to it ---- */
const SW={el:null,x:0,t:0,lock:0};
function swEnd(){if(SW.el){SW.el.classList.remove('swiping');SW.el.style.removeProperty('--sw')}SW.el=null;SW.x=0}
stage.addEventListener('wheel',e=>{const over=e.target.closest&&e.target.closest('#thread .msg:not(.sched)');
 /* once a swipe has started it keeps the message it started on, even if the bubble slides out from under the pointer */
 const m=SW.el&&SW.el.isConnected&&e.target.closest('#thread')?SW.el:over;if(!m||Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;
 e.preventDefault();/* after a reply the trackpad keeps gliding: ignore it until the gesture has really stopped */
 if(SW.lock){clearTimeout(SW.lt);SW.lt=setTimeout(()=>SW.lock=0,260);return}if(SW.el!==m){swEnd();SW.el=m;m.classList.add('swiping')}
 SW.x+=e.deltaX*.9;const x=Math.min(120,Math.abs(SW.x));m.style.setProperty('--sw',x);clearTimeout(SW.t);
 if(x>=84){SW.lock=1;SW.lt=setTimeout(()=>SW.lock=0,260);const k=m.dataset.k;swEnd();A.mReply({dataset:{k}});render();return}
 SW.t=setTimeout(swEnd,160)},{passive:false});
const KEEP_MENUS=new Set(['menu','notif','fmenu','vmenu','schedPop','tcat','tvar','setFilter','setView','pickMode','pickDay','pickTime','pickMonth']);
let scrimDown=false;stage.addEventListener('mousedown',e=>{scrimDown=e.target.classList.contains('scrim')});   // a drag that starts inside the window and ends outside it is not a click outside
stage.addEventListener('click',e=>{const el=e.target.closest('[data-a]');
 if(!el){if(S.editor&&(S.editor.menu||S.editor.cmenu)&&!e.target.closest('.edm')){S.editor.menu=S.editor.cmenu=null;render();return}
  if(S.editor&&scrimDown&&e.target.classList.contains('scrim')){if(!S.editor.ask)A.closeEditor();render();return}   /* around the templates window: close it, back to the chat */
  if(e.target.closest('.spop')||e.target.closest('.palpop'))return;if(S.mact){S.mact=null;render();return}if(S.palOpen){S.palOpen=false;render();return}if(S.menu||S.fmenu||S.vmenu||S.schedPop||S.attPop||S.tpl||(S.notif&&!e.target.closest('.npanel'))){S.menu=S.fmenu=S.vmenu=S.schedPop=S.attPop=S.tpl=false;if(!e.target.closest('.npanel'))S.notif=false;render();return}if(S.rail&&!S.panel&&!S.editor&&!e.target.closest('.rail,.dock,.xcal,.scrim,.toast,.npanel,#mascot')){A.closeInbox();render()}return}
 const a=el.dataset.a;if(S.editor&&!['edMenu','tcat','ncat'].includes(a))S.editor.menu=null;if(S.editor&&a!=='catMenu')S.editor.cmenu=null;if(a!=='tpl'&&a!=='tplTab')S.tpl=false;if(!['attPop','attTab','attPrev','attPrevNo','attPick'].includes(a))S.attPop=false;if(a!=='mReact'&&a!=='mRemind'&&a!=='mEmoji')S.mact=null;if(a!=='pal'&&a!=='setPal'&&a!=='palNew'&&a!=='palDel')S.palOpen=false;if(!KEEP_MENUS.has(a)){S.menu=false;S.fmenu=false;S.vmenu=false;if(a!=='pickSched'&&a!=='pickCustom')S.schedPop=false}
 if(A[a]){const mo=railSnap(a,el),nm=noteSnap(a);A[a](el);render();if(mo)railPlay(mo);if(nm)notePlay(nm);if(a==='nEdit'||a==='nOpen'){const x=document.getElementById('ntext');if(x){x.focus();x.setSelectionRange(x.value.length,x.value.length)}}if(a==='addItem'||a==='editItem'){const ce=document.getElementById('cedit');if(ce){ce.focus();ce.setSelectionRange(ce.value.length,ce.value.length)}}if(a==='openChat'||a==='send'){const t=document.getElementById('thread');if(t)t.scrollTop=t.scrollHeight}}});
for(const ev of ['mouseover','focusin'])stage.addEventListener(ev,e=>{const b=e.target.closest&&e.target.closest('.tp-cat');if(b)tplShow(b)});
stage.addEventListener('input',e=>{const t=e.target;if(t.id==='ntext'){S.nText=t.value;const b=document.getElementById('nsend');if(b)b.disabled=!t.value.trim();return}
 if(/^pc-[abc]$/.test(t.id)){custOf(S.pal)[t.id.slice(3)]=t.value;applyPal();const [x,y]=palSwNow();stage.querySelectorAll('.sw.on,.palbtn .sw').forEach(el=>{el.style.setProperty('--a',x);el.style.setProperty('--b',y)});return}
 if(t.id==='q'){S.q=t.value;render()}else if(t.id==='cq'){S.cq=t.value;render()}
 else if(t.id==='draft'){S.draft[S.chat]=t.value;const btn=stage.querySelector('[data-a="send"]');btn.disabled=!t.value.trim();btn.parentElement.classList.toggle('on',!!t.value.trim());t.style.height='22px';t.style.height=Math.min(96,t.scrollHeight)+'px'}
 else if(t.id==='nmq'){S.nm.q=t.value;render()}
 else if(t.id==='bc'){S.bcText=t.value;const ok=!!t.value.trim()&&nmIdx().size>0;const btn=stage.querySelector('[data-a="sendBc"]');btn.disabled=!ok;btn.parentElement.classList.toggle('on',ok)}
 else if(t.id==='cedit'){S.edit.text=t.value}
 else if(t.id==='tname'){S.editor.name=t.value;render()}
 else if(t.id==='tncat'){S.editor.ncat=t.value}
 else if(t.id==='tcren'){S.editor.ren.v=t.value}
 else if(t.id==='ttext'){S.editor.text=t.value;render()}});
stage.addEventListener('scroll',e=>{if(e.target.id==='ttext'){const h=document.getElementById('thl');if(h)h.scrollTop=e.target.scrollTop}},true);
stage.addEventListener('focusout',e=>{if(e.target.id==='tncat'&&S.editor&&S.editor.ncat!=null&&e.target.isConnected){A.ncatAdd();render()}
 if(e.target.id==='tcren'&&S.editor&&S.editor.ren&&e.target.isConnected){A.catRenOk();render()}});
stage.addEventListener('change',e=>{if(e.target.id==='ptime'){S.pick.t=e.target.value;render()}if(e.target.id==='pdate'){A.pickDay({dataset:{t:e.target.value}});render()}});
document.addEventListener('keydown',e=>{if(e.target.id==='cedit'&&e.key==='Enter'&&!e.shiftKey){e.preventDefault();A.saveItem();render();return}
 if(e.target.id==='cedit'&&e.key==='Escape'){S.edit=null;render();return}
 if(e.target.id==='nmq'){if(e.key==='Enter'){e.preventDefault();if(!S.nm.q.trim()){A.nmDone();render();return}if(S.nm.q.trim()){const m=nmMatches();if(m[0]&&!nmIdx().has(m[0].i))A.selClient({dataset:{i:m[0].i}});S.nm.q='';render()}return}}
 if(e.target.id==='draft'&&e.key==='Enter'&&!e.shiftKey){e.preventDefault();A.send();render()}
 if(e.target.id==='tcren'&&(e.key==='Enter'||e.key==='Escape')){e.preventDefault();if(e.key==='Escape')S.editor.ren=null;else A.catRenOk();render();return}
 if(e.target.id==='tncat'&&(e.key==='Enter'||e.key==='Escape')){e.preventDefault();if(e.key==='Escape')S.editor.ncat=null;else A.ncatAdd();render();return}
 if(e.key==='Escape'){S.palOpen=false;S.mact=null;S.menu=S.notif=S.fmenu=S.vmenu=S.schedPop=S.attPop=false;if(S.editor){if(S.editor.ask)S.editor.ask=null;else if(S.editor.menu||S.editor.cmenu)S.editor.menu=S.editor.cmenu=null;else A.edBack()}else if(S.tpl)S.tpl=false;render()}
 if(e.key==='Tab'&&S.chat&&!S.draft[S.chat]){const c=C.find(x=>x.id===S.chat);if(suggestFor(c)&&!S.reply[c.id]){e.preventDefault();A.useSuggest();render()}}});
render();
}
