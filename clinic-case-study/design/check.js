// Pictures plus checks: width, tap size, axe accessibility. node check.js <project> <png folder>
const {chromium}=require('playwright'),fs=require('fs');const [,,src,out]=process.argv,AXE=process.env.AXE;
(async()=>{const c=JSON.parse(fs.readFileSync(src+'/canvas.json')),b=await chromium.launch(),q=[...c.order];let bad=0;
const work=async()=>{while(q.length){const f=q.shift(),o=c.boards[f];const h=fs.readFileSync(src+'/'+f,'utf8').replace(/<script src="\.\/support.*?<\/script>/,'').replace(/<\/?helmet>/g,'').replace(/<\/?x-dc>/g,'');
const p=await b.newPage({viewport:{width:o.w,height:o.h},deviceScaleFactor:2});await p.setContent(h,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
await p.screenshot({path:out+'/'+f.replace('.dc.html','.png'),fullPage:true});const m=[];if(/style=|class=|<\/|None|undefined/.test(await p.evaluate(()=>document.body.innerText)))m.push('code showing');
for(const w of [o.w,768,390,320]){await p.setViewportSize({width:w,height:o.h});const r=await p.evaluate(()=>[document.documentElement.scrollWidth,document.body.scrollHeight,[...document.querySelectorAll('a,button,input:not([type=radio]):not([type=checkbox]),label.pick')].filter(e=>{const r=e.getBoundingClientRect();return r.height<43.5}).length]);if(r[0]>w)m.push(`wide ${w}:${r[0]}`);if(r[2])m.push(`small tap ${w}:${r[2]}`);if(w==o.w&&Math.abs(r[1]-o.h)>1)m.push(`height ${r[1]} frame ${o.h}`)}
await p.setViewportSize({width:o.w,height:o.h});await p.addScriptTag({path:AXE});const a=await p.evaluate(()=>axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa']}).then(r=>r.violations.map(v=>v.id+' x'+v.nodes.length+' '+v.nodes[0].html.slice(0,140))));
if(m.length||a.length){bad++;console.log(f,m.join('; '),a.join(' | '))}await p.close()}};
await Promise.all([1,2,3,4].map(work));console.log('boards with something to fix:',bad);await b.close()})()
