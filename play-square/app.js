{
const $ = q => document.querySelector(q);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
document.documentElement.style.setProperty('--sadu', `url(${sadu(C.madder, C.night, C.sand, C.ochre)})`);

/* ---------- data: every label is [English, Arabic] ---------- */
const G = { val:['VALORANT','#b8162f'], pubg:['PUBG MOBILE','#a85a12'], fc:['EA SPORTS FC','#0f6f66'], rl:['Rocket League','#2c46b8'], tk:['TEKKEN 8','#7b2d4e'] };
const T = { ns:['Night Souq','سوق الليل'], ww:['Wadi Wolves','ذئاب الوادي'], rp:['Red Palms','النخيل الحمر'], ck:['Coast Kings','ملوك الساحل'], pd:['Pearl Divers','غواصو اللؤلؤ'], dr:['Dune Runners','فرسان الكثبان'], qf:['Qamar Five','خماسي قمر'], sr:['Salt Road','درب الملح'] };
const base = [
 {id:'rnc',g:'val',n:['Riyadh Night Cup','كأس ليل الرياض'],w:['Tonight, 21:00','الليلة، 21:00'],p:20000,cap:8,in:8,sz:5,live:1},
 {id:'dd',g:'pubg',n:['Desert Drop','إنزال الصحراء'],w:['Friday, 21:00','الجمعة، 21:00'],p:15000,cap:16,in:11,sz:4},
 {id:'wo',g:'val',n:["Women's Open",'بطولة السيدات المفتوحة'],w:['Saturday, 20:00','السبت، 20:00'],p:18000,cap:16,in:12,sz:5},
 {id:'fk',g:'fc',n:['Friday Kick-off','ركلة الجمعة'],w:['Friday, 17:00','الجمعة، 17:00'],p:5000,cap:64,in:48,sz:1},
 {id:'bl',g:'rl',n:['Boost League','دوري السرعة'],w:['Sunday, 19:30','الأحد، 19:30'],p:9000,cap:16,in:9,sz:3},
 {id:'mb',g:'tk',n:['Majlis Brawl','نزال المجلس'],w:['Thursday, 22:00','الخميس، 22:00'],p:4000,cap:32,in:32,sz:1}];
const P = [['Nura','نورة',['Captain','القائدة'],1],['Zeyd','زيد',['Duelist','مهاجم'],1],['Lama','لمى',['Controller','تحكم'],1],['Faris','فارس',['Sentinel','دفاع'],0],['Huda','هدى',['Initiator','مبادرة'],1],['Omar','عمر',['Substitute','بديل'],1]];
const MAPS = ['Ascent','Bind','Haven','Split','Lotus'];
const DAYS = [['Thursday','الخميس'],['Friday','الجمعة'],['Saturday','السبت']];
const start = () => ({scr:'home',tid:'rnc',tab:'info',step:0,bans:[],busy:0,a:13,b:8,proof:0,err:0,joined:['rnc'],sheet:0,pick:[],q:'',f:'all',extra:[],org:{n:'',g:'val',cap:16,p:10000,d:1},lang:{web:'en',phone:'ar'},show:'both',nudged:0,toast:0});
let S = start(), L = 0, tt;
const end = Date.now() + 872000;
const t = (en, ar) => L ? ar : en, tr = p => p[L], num = n => n.toLocaleString('en-US');
const sar = n => t(`SAR ${num(n)}`, `${num(n)} ر.س`);
const all = () => [...S.extra, ...base], cur = () => all().find(x => x.id === S.tid) || base[0];
const clock = () => { const s = Math.max(0, Math.round((end - Date.now()) / 1000)); return `${String(s / 60 | 0).padStart(2, 0)}:${String(s % 60).padStart(2, 0)}`; };

/* ---------- small parts ---------- */
const IC = { home:'M3 11 12 4l9 7v9H3z', find:'M4 4h16v5h-4v6h-3v5h-2v-5H8V9H4z', match:'M4 4l16 16M20 4 4 20M3 15l6 6M21 15l-6 6', team:'M8 4h8v7H8zM4 20v-5h16v5', me:'M4 4h16v16H4zM9 8h6v4H9zM7 20v-4h10v4', back:'M20 12H5M11 5l-7 7 7 7', srch:'M4 4h11v11H4zM15 15l6 6', ok:'M4 12l5 5L20 6', add:'M12 4v16M4 12h16' };
const ic = (k, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[k]}"/></svg>`;
const cr = (k, c = 'cr') => `<img class="${c}" src="${crest(T[k][0])}" alt="">`;
const btn = (a, l, c = '', x = '') => `<button type="button" class="b ${c}" data-a="${a}" ${x}>${l}</button>`;
const art = g => `<div class="art" style="--gc:${G[g][1]};background-image:url(${sadu(G[g][1], C.night, C.sand, C.ochre)})"><img src="${sprite(g)}" alt=""></div>`;
const status = x => S.joined.includes(x.id) ? `<span class="tag j">${t('Joined','مشترك')}</span>` : x.in >= x.cap ? `<span class="tag">${t('Full','مكتملة')}</span>` : '';
const size = x => x.sz === 1 ? t('1v1','فردي') : `<bdi>${x.sz}v${x.sz}</bdi>`;
const unit = x => x.sz === 1 ? t('players','لاعبًا') : t('teams', x.cap <= 10 ? 'فرق' : 'فريقًا');
const card = x => `<button type="button" class="card" data-a="open:${x.id}">${art(x.g)}<div class="ct"><h3>${esc(tr(x.n))}</h3><p class="m"><bdi>${G[x.g][0]}</bdi>${t(',','،')} ${size(x)}</p><p class="m">${tr(x.w)}</p><p class="row"><span class="pr x">${sar(x.p)}</span>${status(x)}</p></div></button>`;
const NEXT = () => [t('Check in','سجّل حضورك'), t('Ban maps','احظر الخرائط'), t('Join the lobby','ادخل الغرفة'), t('Report the score','أدخل النتيجة'), t('See the bracket','شاهد جدول البطولة')][Math.min(S.step, 4)];
const won = () => S.a > S.b;

/* ---------- screens ---------- */
const V = {
home: () => `<div class="hero"><div class="in">
  <div class="vs"><div>${cr('ns','')}<span>${tr(T.ns)}</span></div><div>${S.step > 3 ? `<span class="clk"><bdi dir="${L ? 'rtl' : 'ltr'}">${S.a} – ${S.b}</bdi></span>` : `<span class="clk" data-clk dir="ltr">${clock()}</span>`}<span class="m" style="color:inherit">${S.step > 3 ? t('Final score','النتيجة النهائية') : t('until start','على البداية')}</span></div><div>${cr('ww','')}<span>${tr(T.ww)}</span></div></div>
  <p style="text-align:center">${tr(base[0].n)}${t(',','،')} ${t('quarter-final','ربع النهائي')}</p>${btn(S.step > 3 ? 'bracket' : 'go:match', NEXT(), 'w')}</div><div class="band"></div></div>
  <div class="sec"><h2>${t('Open to join','متاحة للاشتراك')}</h2><div class="cards">${all().filter(x => x.in < x.cap).slice(0, 3).map(card).join('')}</div>${btn('go:find', t('See all tournaments','كل البطولات'), 'g')}</div>`,

find: () => `<div class="row"><h2 class="x">${t('Tournaments','البطولات')}</h2>${btn('go:org', ic('add') + t('Create','إنشاء'), 'g')}</div>
  <div class="sec"><label class="srch">${ic('srch')}<input data-i="q" value="${esc(S.q)}" placeholder="${t('Search by name or game','ابحث بالاسم أو اللعبة')}" aria-label="${t('Search tournaments','ابحث في البطولات')}"></label>
  <div class="chips">${[['all',t('All','الكل')],['open',t('Open','متاحة')],...Object.entries(G).map(([k, v]) => [k, v[0]])].map(([k, l]) => `<button type="button" data-a="f:${k}" aria-pressed="${S.f === k}"><bdi>${l}</bdi></button>`).join('')}</div></div>
  ${(r => r.length ? `<div class="cards">${r.map(card).join('')}</div>` : `<div class="box"><h3>${t('No tournaments match','لا توجد بطولات مطابقة')}</h3><p class="m">${t('Try another game, or create your own tournament.','جرّب لعبة أخرى أو أنشئ بطولتك.')}</p>${btn('clear', t('Clear filters','مسح التصفية'))}</div>`)(all().filter(x => (S.f === 'all' || (S.f === 'open' ? x.in < x.cap : x.g === S.f)) && (x.n.join() + G[x.g][0]).toLowerCase().includes(S.q.trim().toLowerCase())))}`,

tour: () => { const x = cur(), j = S.joined.includes(x.id), full = x.in >= x.cap; return `<button type="button" class="back" data-a="go:find">${ic('back','flip')}${t('Tournaments','البطولات')}</button>
  <div class="th">${art(x.g)}<div class="ct"><h2>${esc(tr(x.n))}</h2><p class="m"><bdi>${G[x.g][0]}</bdi>${t(',','،')} ${size(x)}${t(',','،')} ${tr(x.w)} ${t('(Riyadh time)','(بتوقيت الرياض)')}</p>
  ${x.live ? btn('go:match', t('Open your match','افتح مباراتك')) : j ? `<p class="row"><span class="tag j">${t('Joined','مشترك')}</span><span class="m">${t('Check-in opens 30 minutes before start.','يفتح تسجيل الحضور قبل البداية بـ 30 دقيقة.')}</span></p>` : btn('join', full ? t('Tournament is full','البطولة مكتملة') : t('Join tournament','اشترك في البطولة'), '', full ? 'disabled' : '')}</div></div>
  <div class="tabs" role="tablist">${[['info',t('Overview','نظرة عامة')],['br',t('Bracket','الجدول')],['rules',t('Rules','القوانين')]].map(([k, l]) => `<button type="button" role="tab" aria-selected="${S.tab === k}" data-a="tab:${k}">${l}</button>`).join('')}</div>
  ${S.tab === 'br' ? (x.live ? bracket() : `<div class="box"><h3>${t('The bracket is drawn when entries close','يُسحب الجدول عند إغلاق التسجيل')}</h3><p class="m">${x.in} / ${x.cap} ${unit(x)}</p></div>`)
  : S.tab === 'rules' ? `<ul class="list">${[t('Check in on time. Teams that miss check-in are replaced from the waitlist.','سجّل حضورك في الموعد. الفرق المتأخرة تُستبدل من قائمة الانتظار.'), t('Both sides confirm the score. A disagreement goes to an organiser with your screenshots.','يؤكد الطرفان النتيجة. عند الخلاف يراجع المنظم لقطات الشاشة.'), t('Every player needs a linked game ID before the tournament starts.','يجب ربط معرّف اللعبة لكل لاعب قبل بداية البطولة.')].map(r => `<li>${r}</li>`).join('')}</ul>`
  : `<div class="facts"><div><b>${sar(x.p)}</b><span class="m">${t('Prize pool','مجموع الجوائز')}</span></div><div><b>${t('Free','مجانًا')}</b><span class="m">${t('Entry','الاشتراك')}</span></div><div><b>${x.cap}</b><span class="m">${unit(x)}</span></div></div>
   <div class="box"><div class="row"><h3 class="x">${t('Entries','المشاركات')}</h3><span>${x.in} / ${x.cap}</span></div><div class="prog"><i style="width:${x.in / x.cap * 100}%"></i></div></div>
   <div class="list">${[[t('First place','المركز الأول'), .6], [t('Second place','المركز الثاني'), .3], [t('Third place','المركز الثالث'), .1]].map(([l, k]) => `<div class="row"><span class="x">${l}</span><span class="pr">${sar(x.p * k)}</span></div>`).join('')}</div>`}`; },

match: () => { const s = S.step, my = S.bans.length % 2 === 0, left = MAPS.filter(m => !S.bans.includes(m)); return `
  <div class="hero"><div class="in"><div class="vs"><div>${cr('ns','')}<span>${tr(T.ns)}</span></div><div>${s > 3 ? `<span class="clk"><bdi dir="${L ? 'rtl' : 'ltr'}">${S.a} – ${S.b}</bdi></span>` : `<span class="clk" data-clk dir="ltr">${clock()}</span>`}</div><div>${cr('ww','')}<span>${tr(T.ww)}</span></div></div></div><div class="band"></div></div>
  <ol class="st">${[t('Check in','الحضور'), t('Maps','الخرائط'), t('Play','اللعب'), t('Score','النتيجة')].map((l, i) => `<li class="${i < s ? 'd' : i === s ? 'c' : ''}">${l}</li>`).join('')}</ol>
  <div class="c2 sec"><div class="box">${[
  () => `<h2>${t('Your team is ready','فريقك جاهز')}</h2><p>${t('All five players are online. Check in before the timer ends to keep your place.','اللاعبون الخمسة متصلون. سجّل الحضور قبل انتهاء الوقت لتحتفظ بمكانك.')}</p>${btn('checkin', t('Check in','سجّل حضورك'))}`,
  () => `<h2>${my ? t('Ban a map','احظر خريطة') : t('Wadi Wolves are choosing','ذئاب الوادي يختارون')}</h2><p class="m">${t('Teams take turns. The last map left is played.','يتناوب الفريقان، وتُلعب الخريطة الأخيرة المتبقية.')}</p><div class="mp">${MAPS.map(m => { const i = S.bans.indexOf(m); return `<button type="button" data-a="ban:${m}" class="${i >= 0 ? 'off' : ''}" ${i >= 0 || !my ? 'disabled' : ''}><bdi>${m}</bdi><small>${i >= 0 ? (i % 2 ? tr(T.ww) : tr(T.ns)) : my ? t('Ban','حظر') : ''}</small></button>`; }).join('')}</div>`,
  () => `<h2>${t('Lobby is open','الغرفة مفتوحة')}</h2><p>${t('Map','الخريطة')}: <bdi><strong>${left[0]}</strong></bdi></p><div class="code"><span>${t('Lobby code','رمز الغرفة')}</span><b dir="ltr">SQ4 7K9</b>${btn('copy', t('Copy code','نسخ الرمز'), 'g')}</div>${btn('step:3', t('Match finished, report the score','انتهت المباراة، أدخل النتيجة'))}`,
  () => S.busy ? `<h2>${t('Waiting for Wadi Wolves','بانتظار ذئاب الوادي')}</h2><p>${t('They have your score and need to confirm it.','وصلتهم النتيجة وعليهم تأكيدها.')}</p>` : `<h2>${t('What was the score?','كم كانت النتيجة؟')}</h2><div class="vs">${['a', 'b'].map((k, i) => `<div><span>${tr(i ? T.ww : T.ns)}</span><div class="stp" dir="ltr"><button type="button" data-a="sc:${k}:-1" aria-label="${t('Lower','إنقاص')} ${tr(i ? T.ww : T.ns)}">−</button><b>${S[k]}</b><button type="button" data-a="sc:${k}:1" aria-label="${t('Raise','زيادة')} ${tr(i ? T.ww : T.ns)}">+</button></div></div>`).join('<div></div>')}</div>
   ${S.err ? `<p class="err" role="alert">${t('A team needs 13 rounds to win. From 12–12, the winner must lead by 2.','يحتاج الفريق إلى 13 جولة للفوز. بعد التعادل 12–12 يجب الفوز بفارق جولتين.')}</p>` : ''}
   ${btn('proof', S.proof ? ic('ok') + t('Screenshot attached','أُرفقت لقطة الشاشة') : t('Attach screenshot','أرفق لقطة شاشة'), 'g')}${btn('send', t('Send score','أرسل النتيجة'))}`,
  () => `<h2>${won() ? t('You are in the semi-final','تأهلتم إلى نصف النهائي') : t('Your run ends here','انتهى مشواركم هنا')}</h2><p>${won() ? t('Wadi Wolves confirmed the score. Red Palms are next, at 22:15.','أكد ذئاب الوادي النتيجة. المباراة التالية ضد النخيل الحمر، 22:15.') : t('Wadi Wolves confirmed the score. Two more tournaments are open this Friday.','أكد ذئاب الوادي النتيجة. لا تزال بطولتان مفتوحتين يوم الجمعة.')}</p>${btn('bracket', t('See the bracket','شاهد جدول البطولة'))}${btn('replay', t('Replay this match','أعد تجربة المباراة'), 'g')}`][s]()}</div>
  <div class="sec"><h3>${t('Lineup','التشكيلة')}</h3><ul class="list">${P.filter((_, i) => i !== 3).map(p => `<li class="row"><span class="x">${p[L]}<br><span class="m">${tr(p[2])}</span></span><span class="tag ${s ? 'j' : ''}">${s ? t('Checked in','حاضر') : t('Online','متصل')}</span></li>`).join('')}</ul></div></div>`; },

team: () => `<div class="hero"><div class="in"><div class="row">${`<img src="${crest(T.ns[0])}" alt="" style="width:84px;height:84px">`}<div class="x"><h2>${tr(T.ns)}</h2><p>${t('6 players, based in Riyadh','6 لاعبين، الرياض')}</p></div></div></div><div class="band"></div></div>
  <div class="c2 sec"><div class="sec"><h3>${t('Players','اللاعبون')}</h3><ul class="list">${P.map(p => `<li class="row"><span class="x">${p[L]}<br><span class="m">${tr(p[2])}</span></span>${p[3] ? `<span class="m">${t('ID linked','المعرّف مرتبط')}</span>` : S.nudged ? `<span class="tag">${t('Reminder sent','أُرسل التذكير')}</span>` : btn('nudge', t('Remind to link ID','ذكّره بربط المعرّف'), 'g')}</li>`).join('')}</ul></div>
  <div class="box"><h3>${t('Invite a player','ادعُ لاعبًا')}</h3><p class="m">${t('Anyone with this code can ask to join. The captain approves each request.','يمكن لمن لديه الرمز طلب الانضمام، ويوافق القائد على كل طلب.')}</p><div class="code"><b dir="ltr">SOUQ6</b>${btn('copy', t('Copy code','نسخ الرمز'), 'g')}</div></div></div>`,

me: () => `<div class="row"><img src="${crest('Nura')}" alt="" style="width:72px;height:72px"><div class="x"><h2>${t('Nura','نورة')}</h2><p class="m">${t('Captain of Night Souq','قائدة سوق الليل')}</p></div></div>
  <div class="c2 sec"><div class="box"><h3>${t('7 wins in the last 10 matches','7 انتصارات في آخر 10 مباريات')}</h3><div class="wl">${[...'WWLWWWLWLW'].map(r => `<i class="${r === 'W' ? 'w' : ''}">${r === 'W' ? t('W','ف') : t('L','خ')}</i>`).join('')}</div><p class="m">${t('Oldest first','من الأقدم إلى الأحدث')}</p></div>
  <div class="sec"><h3>${t('Trophies','الكؤوس')}</h3><ul class="list">${[[['Jeddah Summer Clash','صدام صيف جدة'], ['Winner','المركز الأول']], [['Campus Cup','كأس الجامعات'], ['Runner-up','المركز الثاني']]].map(([a, b]) => `<li class="row"><img src="${sprite('cup')}" alt="" width="39" height="33"><span class="x">${tr(a)}<br><span class="m">${tr(b)}</span></span></li>`).join('')}</ul></div></div>
  <div class="sec"><h3>${t('Linked game IDs','معرّفات الألعاب المرتبطة')}</h3><ul class="list"><li class="row"><bdi class="x">VALORANT</bdi><bdi dir="ltr">nura#1191</bdi></li><li class="row"><bdi class="x">Rocket League</bdi><bdi dir="ltr">nura_rl</bdi></li></ul></div>`,

org: () => { const o = S.org, r = Math.log2(o.cap); return `<button type="button" class="back" data-a="go:find">${ic('back','flip')}${t('Tournaments','البطولات')}</button><h2>${t('Create a tournament','أنشئ بطولة')}</h2>
  <div class="c2 sec"><div class="sec"><label class="f">${t('Name','الاسم')}<input data-i="org.n" maxlength="32" value="${esc(o.n)}" placeholder="${t('For example, Eastern Open','مثال: بطولة الشرقية')}"></label>
  <label class="f">${t('Game','اللعبة')}<select data-i="org.g">${Object.entries(G).map(([k, v]) => `<option value="${k}" ${o.g === k ? 'selected' : ''}>${v[0]}</option>`).join('')}</select></label>
  <div class="f">${t('Entries','عدد المشاركين')}<div class="chips">${[8, 16, 32, 64].map(n => `<button type="button" data-a="cap:${n}" aria-pressed="${o.cap === n}">${n}</button>`).join('')}</div></div>
  <div class="f">${t('Day','اليوم')}<div class="chips">${DAYS.map((d, i) => `<button type="button" data-a="day:${i}" aria-pressed="${o.d === i}">${tr(d)}</button>`).join('')}</div></div>
  <label class="f">${t('Prize pool (SAR)','مجموع الجوائز (ر.س)')}<input data-i="org.p" inputmode="numeric" maxlength="7" value="${o.p}"></label></div>
  <div class="sec"><h3>${t('How players will see it','كما سيراها اللاعبون')}</h3><div class="card">${art(o.g)}<div class="ct"><h3>${esc(o.n || t('Untitled tournament','بطولة بلا اسم'))}</h3><p class="m">${tr(DAYS[o.d])}${t(',','،')} 20:00</p><p class="pr">${sar(+o.p)}</p></div></div>
  <div class="box"><p>${t(`${o.cap - 1} matches over ${r} rounds.`, `${o.cap - 1} ${o.cap < 12 ? 'مباريات' : 'مباراة'} على ${r} جولات.`)} ${t(`Allow about ${r} hours if each round takes an hour.`, `خصّص نحو ${r} ساعات إذا استغرقت كل جولة ساعة.`)}</p>${btn('publish', t('Publish tournament','انشر البطولة'), '', o.n.trim() ? '' : 'disabled')}${o.n.trim() ? '' : `<p class="m">${t('Add a name to publish.','أضف اسمًا لتتمكن من النشر.')}</p>`}</div></div></div>`; }
};

function bracket() {
  const f = S.step > 3, w = won() ? 'ns' : 'ww';
  const M = (a, b, x, y, me) => `<div class="mt ${me ? 'me' : ''}">${[[a, x, y], [b, y, x]].map(([k, p, q]) => `<div class="${p != null && p > q && Math.max(p, q) >= 13 ? 'wi' : p != null && Math.max(p, q) >= 13 ? 'lo' : ''} ${f && k === w && x == null ? 'new' : ''}">${k ? cr(k, '') : ''}<span>${k ? tr(T[k]) : t('To be decided','يُحدد لاحقًا')}</span><b>${p ?? ''}</b></div>`).join('')}</div>`;
  const R = (h, m) => `<div class="rd"><h3>${h}</h3><div class="ms">${m.join('')}</div></div>`;
  return `<div class="br" tabindex="0" aria-label="${t('Bracket','الجدول')}">${R(t('Quarter-finals','ربع النهائي'), [M('ns', 'ww', f ? S.a : null, f ? S.b : null, 1), M('rp', 'ck', 13, 7), M('pd', 'dr', 11, 13), M('qf', 'sr', 9, 8)])}${R(t('Semi-finals','نصف النهائي'), [M(f ? w : 0, 'rp', null, null, f && won()), M('dr', 0)])}${R(t('Final','النهائي'), [M(0, 0)])}</div>`;
}
function sheet() {
  const x = cur(), n = S.pick.length, bad = S.pick.filter(i => !P[i][3]);
  return `<div class="ov"><div class="shh" role="dialog" aria-modal="true" aria-label="${t('Choose your lineup','اختر التشكيلة')}"><h2>${x.sz === 1 ? t('Who is playing?','من سيلعب؟') : t(`Choose ${x.sz} players`, `اختر ${x.sz} لاعبين`)}</h2>
  <div class="sec" style="gap:3px">${P.map((p, i) => `<button type="button" class="pl" role="checkbox" aria-checked="${S.pick.includes(i)}" data-a="pick:${i}"><span class="bx">${S.pick.includes(i) ? ic('ok') : ''}</span><span class="row x"><span class="x">${p[L]}</span><span class="m">${p[3] ? t('ID linked','المعرّف مرتبط') : t('No game ID','لا يوجد معرّف')}</span></span></button>`).join('')}</div>
  ${bad.length ? `<p class="err">${t('Faris has no linked game ID. Swap in another player to join now.','لم يربط فارس معرّف اللعبة. اختر لاعبًا آخر للاشتراك الآن.')}</p>` : ''}
  ${btn('confirm', n === x.sz ? t('Join tournament','اشترك في البطولة') : t(`${n} of ${x.sz} chosen`, `تم اختيار ${n} من ${x.sz}`), '', n !== x.sz || bad.length ? 'disabled' : '')}${btn('close', t('Cancel','إلغاء'), 'g')}</div></div>`;
}

/* ---------- render both devices from the same state ---------- */
const last = {};
function render() {
  $('#stage').dataset.show = S.show;
  const ae = document.activeElement, host = ae?.closest?.('.app');
  const key = host && (ae.dataset.a ? `[data-a="${ae.dataset.a}"]` : ae.dataset.i ? `[data-i="${ae.dataset.i}"]` : 0), pos = ae?.selectionStart;
  document.querySelectorAll('.app').forEach(el => {
    const d = el.dataset.d; L = S.lang[d] === 'ar' ? 1 : 0;
    el.dir = L ? 'rtl' : 'ltr'; el.lang = L ? 'ar' : 'en';
    const at = S.scr + S.tid + S.tab + S.step, y = last[d] === at ? el.querySelector('.body')?.scrollTop : 0, bx = el.querySelector('.br')?.scrollLeft;
    const on = { tour:'find', org:'find' }[S.scr] || S.scr;
    el.innerHTML = `<div class="sh" ${S.sheet ? 'inert' : ''}><div class="ah"><div class="logo"><i></i>${'Play Square'}</div><button type="button" class="lb" data-a="lang:${d}" lang="${L ? 'en' : 'ar'}">${L ? 'English' : 'العربية'}</button></div><div class="body" tabindex="0" role="region" aria-label="${d === 'web' ? t('Web screen','شاشة الويب') : t('Phone screen','شاشة الجوال')}">${V[S.scr]()}</div>
    <nav class="n" aria-label="${d === 'web' ? t('Web menu','قائمة الويب') : t('Phone menu','قائمة الجوال')}">${[['home',t('Home','الرئيسية')],['find',t('Compete','البطولات')],['match',t('Match','المباراة')],['team',t('Team','الفريق')],['me',t('Profile','حسابي')]].map(([k, l]) => `<button type="button" data-a="go:${k}" ${on === k ? 'aria-current="page"' : ''}>${ic(k)}<span>${l}</span></button>`).join('')}</nav></div>${S.sheet ? sheet() : ''}${S.toast ? `<div class="toast" role="status">${tr(S.toast)}</div>` : ''}`;
    if (y) el.querySelector('.body').scrollTop = y;
    if (bx && last[d] === at) el.querySelector('.br').scrollLeft = bx;
    last[d] = at;
  });
  if (host) { const n = key && host.querySelector(key) || host.querySelector('.ov .pl') || host.querySelector('.th .b') || host.querySelector('.body'); n?.focus({ preventScroll:true }); if (pos != null && n?.setSelectionRange) try { n.setSelectionRange(pos, pos); } catch {} }
  $('#devs').innerHTML = [['both','Both'],['web','Web'],['phone','Phone']].filter(([k]) => k !== 'both' || innerWidth >= 1100).map(([k, l]) => `<button type="button" data-show="${k}" aria-pressed="${S.show === k}">${l}</button>`).join('');
  const lg = S.show === 'both' ? (S.lang.web === S.lang.phone ? S.lang.web : 'mix') : S.lang[S.show];
  $('#lngs').innerHTML = [['mix','One of each'],['en','English'],['ar','العربية']].filter(([k]) => k !== 'mix' || S.show === 'both').map(([k, l]) => `<button type="button" data-lang="${k}" aria-pressed="${lg === k}">${l}</button>`).join('');
}
const say = (en, ar) => { S.toast = [en, ar]; clearTimeout(tt); tt = setTimeout(() => { S.toast = 0; render(); }, 3200); };
const go = s => { S.scr = s; S.sheet = 0; };
const A = {
  go, open: id => { S.tid = id; S.tab = 'info'; go('tour'); }, tab: k => S.tab = k, f: k => S.f = k, clear: () => { S.f = 'all'; S.q = ''; },
  lang: d => S.lang[d] = S.lang[d] === 'ar' ? 'en' : 'ar',
  bracket: () => { S.tid = 'rnc'; S.tab = 'br'; go('tour'); },
  checkin: () => { S.step = 1; say('Night Souq is checked in', 'تم تسجيل حضور سوق الليل'); },
  ban: m => { if (S.bans.length % 2 || S.bans.includes(m)) return; S.bans.push(m); setTimeout(() => { if (S.step !== 1 || !(S.bans.length % 2)) return; S.bans.push(MAPS.filter(x => !S.bans.includes(x))[1]); if (S.bans.length === 4) S.step = 2; render(); }, 900); },
  step: n => S.step = +n,
  sc: (k, d) => { S[k] = Math.max(0, Math.min(30, S[k] + +d)); S.err = 0; }, proof: () => S.proof = 1 - S.proof,
  send: () => { const h = Math.max(S.a, S.b), l = Math.min(S.a, S.b); if (!(h === 13 && l < 12 || h > 13 && h - l === 2)) { S.err = 1; return; } S.busy = 1; setTimeout(() => { if (!S.busy) return; S.busy = 0; S.step = 4; render(); }, 1700); },
  replay: () => Object.assign(S, { step:0, bans:[], a:13, b:8, proof:0, err:0, busy:0 }),
  join: () => { S.pick = P.map((_, i) => i).slice(0, cur().sz); S.sheet = 1; }, close: () => S.sheet = 0,
  pick: i => { i = +i; if (S.pick.includes(i)) S.pick = S.pick.filter(x => x !== i); else if (cur().sz === 1) S.pick = [i]; else if (S.pick.length < cur().sz) S.pick.push(i); },
  confirm: () => { const x = cur(); S.joined.push(x.id); x.in++; S.sheet = 0; say(`You joined ${x.n[0]}`, `اشتركت في ${x.n[1]}`); },
  nudge: () => { S.nudged = 1; say('Reminder sent to Faris', 'أُرسل تذكير إلى فارس'); },
  copy: b => 0,
  cap: n => S.org.cap = +n, day: i => S.org.d = +i,
  publish: () => { const o = S.org, id = 'x' + Date.now(); S.extra.unshift({ id, g:o.g, n:[o.n, o.n], w:DAYS[o.d].map((d, i) => d + (i ? '، ' : ', ') + '20:00'), p:+o.p, cap:o.cap, in:0, sz:{ val:5, pubg:4, rl:3 }[o.g] || 1 }); S.org.n = ''; A.open(id); say('Tournament published', 'نُشرت البطولة'); }
};
const copy = (s, ok) => navigator.clipboard.writeText(s).then(() => ok(1), () => ok(0));
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.show) S.show = b.dataset.show;
  else if (b.dataset.lang) { const k = b.dataset.lang; S.lang = k === 'mix' ? { web:'en', phone:'ar' } : { web:k, phone:k }; }
  else if (b.dataset.s) { A.replay(); const n = +b.dataset.s; S.step = n; if (n > 1) S.bans = ['Bind', 'Haven', 'Split', 'Lotus']; n === 4 ? A.bracket() : go('match'); render(); $('#top').scrollIntoView(); return; }
  else if (b.dataset.a === 'copy') { copy(b.previousElementSibling.textContent, k => { k ? say('Code copied', 'نُسخ الرمز') : say('Copying is blocked here. Select the code instead.', 'النسخ محظور هنا. حدّد الرمز يدويًا.'); render(); }); return; }
  else if (b.dataset.a) { S.toast = 0; const [k, ...r] = b.dataset.a.split(':'); A[k](...r); }
  else return;
  render();
});
document.addEventListener('input', e => { const k = e.target.dataset.i; if (!k) return; let v = e.target.value; if (k === 'org.p') v = +v.replace(/\D/g, '') || 0; k === 'q' ? S.q = v : S.org[k.slice(4)] = v; render(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && S.sheet) { S.sheet = 0; render(); } });
setInterval(() => document.querySelectorAll('[data-clk]').forEach(x => x.textContent = clock()), 1000);

/* ---------- presentation sections ---------- */
$('#steps').innerHTML = [['Check in','One button, one timer. The lineup shows who is ready.'],['Ban maps','Turns are enforced, so there is nothing to argue about later.'],['Join the lobby','The code sits on the match page, large and copyable.'],['Report the score','Impossible scores are caught before they become disputes.'],['See the bracket','Once the other team confirms, the winner moves on.']].map(([a, b], i) => `<button type="button" data-s="${i}"><b>${a}</b><span>${b}</span></button>`).join('');
const im = k => `<img src="${crest(T[k][0])}" width="36" height="36" alt="">`, ar = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7"/></svg>';
$('#pairs').innerHTML = [
 ['Brackets run right to left','Rounds, connectors and scroll direction follow reading order.', `${im('ns')}${ar}${im('ns')}`, `${im('ns')}${ar.replace('class="i"', 'class="i flip"')}${im('ns')}`],
 ['Scores stay beside their team','The team order flips, and each number moves with its team.', `Night Souq <b>13 – 8</b> Wadi Wolves`, `سوق الليل <b><bdi dir="rtl">13 – 8</bdi></b> ذئاب الوادي`],
 ['Codes, tags and timers never flip','Lobby codes and gamer tags are isolated, so punctuation cannot jump sides.', `Code <b>SQ4 7K9</b> nura#1191`, `الرمز <b dir="ltr">SQ4 7K9</b> <bdi dir="ltr">nura#1191</bdi>`],
 ['Copy is written, not translated','Labels use natural Arabic phrasing, with taller lines and no letter spacing.', `Your run ends here`, `انتهى مشواركم هنا`]
].map(([h, p, a, b]) => `<div><h3>${h}</h3><p>${p}</p><div class="ex"><div>${a}</div><div dir="rtl" lang="ar">${b}</div></div></div>`).join('');
const lum = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
const con = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
$('#sw').innerHTML = [['Madder','madder','Brand fields'],['Night','night','App ground'],['Faience','faience','The next action'],['Sand','sand','Text'],['Wine','wine','Surfaces'],['Ochre','ochre','Pattern']].map(([n, k, u]) => { const d = con(C[k], C.sand) > con(C[k], C.night) ? 'sand' : 'night'; return `<div style="background:${C[k]};color:${C[d]};box-shadow:inset 0 0 0 1px #4a1c2e"><b>${n}</b>${C[k]}<br>${u}<br>${con(C[k], C[d]).toFixed(1)}:1 with ${d}</div>`; }).join('');
$('#crs').innerHTML = Object.values(T).map(x => `<img src="${crest(x[0])}" alt="${x[0]} crest" title="${x[0]}">`).join('');
const tok = JSON.stringify({ color:Object.fromEntries(Object.entries(C).map(([k, v]) => [k, { $type:'color', $value:v }])), font:{ display:{ $type:'fontFamily', $value:'Handjet' }, text:{ $type:'fontFamily', $value:'Alexandria' } }, size:{ touchTarget:{ $type:'dimension', $value:'48px' }, webBreakpoint:{ $type:'dimension', $value:'640px' } }, lineHeight:{ latin:{ $type:'number', $value:1.5 }, arabic:{ $type:'number', $value:1.7 } } }, null, 2);
$('#tk').textContent = tok;
$('#cp').onclick = e => copy(tok, k => { e.target.textContent = k ? 'Tokens copied' : 'Select the text to copy'; setTimeout(() => $('#cp').textContent = 'Copy tokens', 2500); });

const fit = () => { if (innerWidth < 1100 && S.show === 'both') { S.show = 'phone'; render(); } };
const boot = d => { if (d?.scr) S = { ...start(), ...d, busy:0, toast:0, sheet:0 }; else if (innerWidth < 1100) { S.show = 'phone'; S.lang.phone = 'en'; } fit(); render(); };
addEventListener('resize', () => { fit(); });
const hot = window.claude?.hot; hot?.snapshot?.(() => S);
hot?.ready ? hot.ready(boot) : boot(hot?.data);
}
