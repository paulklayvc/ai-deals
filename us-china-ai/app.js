

'use strict';
const $=id=>document.getElementById(id)
const f=(n,d=2,min=0)=>n==null?'—':Number(n).toLocaleString('en-US',{maximumFractionDigits:d,minimumFractionDigits:min})
const html=(id,s)=>$(id).innerHTML=s
const clean=s=>String(s??'').replace(/[<>"'&]/g,k=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'})[k])
const labels=['US','China']
const keys=['us','cn']
const colors=['#2360f5','#ea3d32']
const icons={
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 layers:'<path d="m12 3 10 5-10 5L2 8Z M2 12l10 5 10-5M2 16l10 5 10-5"/>',
 flask:'<path d="M8 3h8m-6 0v7l-6 9q-.6 2 2 2h12q2.5 0 2-2l-6-9V3M7 15c3-3 6 2 10 0"/>',
 chip:'<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6" rx=".8"/><path d="M9 2v3m6-3v3m-6 14v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/>',
 wallet:'<path d="M3 8V6l14-3v5M3 8h16q2 0 2 2v8q0 2-2 2H5q-2 0-2-2ZM21 12h-4a2 2 0 0 0 0 4h4"/>',
 globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 12h18"/>',
 factory:'<path d="M3 21V4h4v9l7-5v5l7-5v13zM7 17h1m4 0h1m4 0h1"/>',
 doc:'<path d="M6 3h8l5 5v13H5V3h1m7 0v6h6M8 13h8m-8 4h5"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
 calendar:'<rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M8 3v4m8-4v4M3.5 10h17M8 14h.4m3.6 0h.4m3.6 0h.4M8 17h.4m3.6 0h.4"/>',
 search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
 info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 16v-5m0-3v-.2"/>',
 line:'<path d="M3 4v16h18M6 14l5-6 4 4 6-7"/>',
 bars:'<path d="M3 4v16h18M8 16v-5m5 5V5m5 11V8"/>',
 table:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M10 10v10"/>',
 play:'<path d="M7.5 5v14l11-7z" fill="currentColor" stroke-width="2.5"/>',
 pause:'<path d="M8 5v14m8-14v14" stroke-width="4"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 book:'<path d="M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1zm0 0v14"/>',
 bolt:'<path d="M14 2 4 14h7l-1 8 10-12h-7z"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 sliders:'<path d="M3 8h4m4 0h10M3 16h10m4 0h4"/><circle cx="9" cy="8" r="2"/><circle cx="15" cy="16" r="2"/>'
}
const ic=(k,n=18)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k]}</svg>`
const star=(x,y,r,a=0)=>`<polygon points="${Array.from({length:10},(_,i)=>{let l=i%2?r*.382:r,theta=i*Math.PI/5+a-Math.PI/2;return [+(x+l*Math.cos(theta)).toFixed(2),+(y+l*Math.sin(theta)).toFixed(2)].join(',')}).join(' ')}"/>`
const flags=[
 `<svg class="flag" aria-hidden="true" viewBox="0 0 99 66" fill="white"><path fill="#C92238" d="M0 0h99v66H0z"/>${range(0,5).map(i=>`<rect y="${(i*2+1)*66/13}" width="99" height="${66/13}"/>`).join('')}<path fill="#213D82" d="M0 0h45v35.54H0z"/>${range(0,8).map(i=>range(0,5-i%2).map(j=>star(4+(i%2)*3.7+j*7.4,3.3+i*3.6,1.9)).join('')).join('')}</svg>`,
 `<svg class="flag" aria-hidden="true" viewBox="0 0 30 20" fill="#ffdf29"><path fill="#e3332b" d="M0 0h30v20H0z"/>${star(5,5,3)+star(10,2,1,-2)+star(12,4,1,-1.7)+star(12,7,1,-1.2)+star(10,9,1,-.8)}</svg>`]
const months='January February March April May June July August September October November December'.split(' ')
const shortM=months.map(a=>a.slice(0,3))
function date(s,short=false){
 const lookup={'13.12.26':short?'Dec 13, 2026':'Dec 13, 2026','02–07.2026':'Feb–Jul 2026','12.25–11.26':'Dec 2025–Nov 2026','2022–06.2026':'2022–Jun 2026','2010–24':'2010–2024'}
 if(lookup[s])return lookup[s]
 if(/^\d{2}\.\d{4}$/.test(s))return shortM[+s.slice(0,2)-1]+' '+s.slice(-4)
 if(!/^\d{4}-\d{2}$/.test(s))return s
 const i=+s.slice(-2)-1
 return short?shortM[i]+' ’'+s.slice(2,4):months[i]+' '+s.slice(0,4)
}
const csvDate=s=>/^\d{4}-\d{2}$/.test(s)?s:s==='13.12.26'?'2026-12-13':date(s)
const miniDate=s=>/^\d{4}-\d{2}$/.test(s)?shortM[+s.slice(-2)-1]+' '+s.slice(0,4):date(s,true)
const fval=(m,n,mini=false)=>`${m.approx?'≈':''}${f(n,m.decimal??2,mini?0:m.decimal??0)}${m.pct?'%':m.ratio?'×':''}`
const unroll=str=>[...new Set(str.split(' ').filter(Boolean))]
const sourceLabel=m=>m.source||sources[unroll(m.ids)[0]].title.split(' · ')[0]
const tag=(i,n)=>`<span class="${keys[i]} tinted" aria-label="${labels[i]} ${n}"><i></i>${n}</span>`
const seg=(id,items,val)=>`<div class="seg" id="${id}">${items.map(([a,b,c])=>`<button data-seg="${a}" aria-pressed="${a===val}" title="${b}" aria-label="${b}">${c||b}</button>`).join('')}</div>`
const select=(id,opts,val,label)=>`<div class="sel"><select id="${id}" aria-label="${label}">${opts.map(([k,a])=>`<option value="${k}" ${val==k?'selected':''}>${clean(a)}</option>`).join('')}</select>${ic('down',16)}</div>`
const act=(id,desc,icon)=>`<button id="${id}" class="icon" title="${desc}" aria-label="${desc}">${ic(icon,20)}</button>`
const refs=(ids,name)=>`<button class="source" data-refs="${ids}">${ic('book',17)}<span>${name||unroll(ids).map(k=>sources[k].title.split(' · ')[0]).filter((s,i,a)=>a.indexOf(s)===i).slice(0,2).join(' · ')}</span></button>`
const lead=(s,sub)=>`<div class="topline"><h1>${s}</h1>${sub||`<span class="stamp">${ic('calendar')}Data as of Dec 13, 2026</span>`}</div>`
function download(name,rows,original=false){
 let csv=rows.map(rec=>rec.map(v=>{let s=v==null?'':String(v)

 if(/^[=+@\-\t\r]/.test(s)&&typeof v==='string'&&!/^-?\d+(\.\d+)?$/.test(s))s="'"+s
 return '"'+s.replaceAll('"','""')+'"'}).join(',')).join('\r\n')
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}));a.download=name+'.csv';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}
function modal(title,content){
 html('modal',`<div class="modalhead"><h2 id="modalHeading">${title}</h2>${act('closeDialog','Close','close')}</div><div class="modalbody">${content}</div>`)
 $('closeDialog').onclick=()=>$('dialog').close()
 if(!$('dialog').open)$('dialog').showModal()
 $('dialog').scrollTop=0
}
function sourceCard(i){
 const s=sources[i];return `<article class="refCard"><div class="meta">${i} &nbsp;·&nbsp; ${clean(s.origin)}</div><h3><a href="${clean(s.url)}" target="_blank" rel="noopener noreferrer">${clean(s.title)}</a></h3><p>${clean(s.note)}</p><div class="meta">${clean(s.loc)}</div></article>`
}
const listRefs=ids=>unroll(ids).map(sourceCard).join('')
let page='compare',theme='key',key='downloads',mode='line',pos,limit=0,playing,withoutQ=false,focusTheme='key',scen='robots',dataView='refs',viewRows=[],resize,renderScenario
const mNow=()=>library[key]
function rowsFor(m){
 let rows=m.rows
 if(withoutQ&&m.key==='downloads')rows=rows.map(r=>{
 const [q,rest]=qwenShares[r[3]-199]
 return [r[0],+(r[1]*100/(100-q)).toFixed(1),rest,r[3]]
 })
 return rows
}
const isSingle=m=>m.rows.length===1||m.choices
function gap(m,r){
 const v=Math.abs(r[1]-r[2]),a=r[1]>r[2]?0:1,rel=Math.max(r[1],r[2])/Math.min(r[1],r[2])
 if(v<.00001)return ['Tied','0']
 return [labels[a]+' leads',m.pct?f(v)+' pp':m.pts?f(v)+(Math.abs(v-1)<.00001?' point':' points'):f(rel,2)+'×']
}
function curve(a){
 if(a.length<3)return 'M'+a.map(p=>p.join(' ')).join(' L')
 const s=a.slice(1).map((p,i)=>(p[1]-a[i][1])/(p[0]-a[i][0]))
 const k=a.map((p,i)=>!i?s[0]:i===a.length-1?s.at(-1):s[i]*s[i-1]<=0?0:2*s[i]*s[i-1]/(s[i]+s[i-1]))
 return 'M'+a[0].join(' ')+a.slice(1).map(([x,y],j)=>{const [x0,y0]=a[j],h=(x-x0)/3;return `C${x0+h} ${y0+k[j]*h} ${x-h} ${y-k[j+1]*h} ${x} ${y}`}).join('')
}
function spark(m,r){
 const rows=rowsFor(m),s=isSingle(m)
 let min=s?0:Math.min(...rows.flatMap(r=>r.slice(1,3))),max=s?Math.max(r[1],r[2]):Math.max(...rows.flatMap(r=>r.slice(1,3)))
 return `<svg class="spark" viewBox="0 0 90 38" aria-hidden="true">${colors.map((co,i)=>{
 if(s)return `<rect y="${9+i*14}" x="3" height="6" rx="2" width="${84*r[i+1]/max}" fill="${co}"/>`
 let dots=rows.map((r,j)=>[3+84*j/(rows.length-1),33-(r[i+1]-min)/(max-min||1)*28])
 return `<path d="${curve(dots)}" fill="none" stroke="${co}" stroke-width="2" stroke-linecap="round"/><circle cx="87" cy="${dots.at(-1)[1]}" r="2.5" fill="${co}"/>`
 }).join('')}</svg>`
}
function pickMenu(list){
 return list.map(id=>{const m=library[id],rows=rowsFor(m),r=rows[id===key&&m.choices?pos:m.first??rows.length-1],sfx=m.key==='private'||m.key==='rd'||m.key==='vc'?'B':m.key==='robots'?'k':''
 const stamp=miniDate(raw[r[3]][2])
 const mini=v=>m.key==='rd'&&v>=1000?'$'+f(v/1000,3)+'T':(sfx==='B'?'$':'')+fval(m,v,true)+sfx
 return `<button class="metric" data-metric="${id}" aria-pressed="${id===key}"><span class="ministat"><strong>${m.short}</strong><span>${tag(0,mini(r[1]))}${tag(1,mini(r[2]))}</span></span><span class="minigraph">${spark(m,r)}<small>${stamp}</small></span></button>`
 }).join('')
}
function metricSearch(){
 modal('Choose a metric',`<div class="search">${ic('search')}<input type="search" id="lookup" autocomplete="off" placeholder="Try robots or chips" aria-label="Find a metric"></div><div id="matches"></div>`)
 const go=()=>{const q=norm($('lookup').value)
 const matches=themes.slice(1).sort((a,b)=>Number(b[0]===theme)-Number(a[0]===theme)).map(([id,t,icon,l])=>{let data=l.split(' ').filter(k=>norm([t,library[k].short,library[k].title,library[k].unit,sourceLabel(library[k])].join(' ')).includes(q));return !data.length?'':`<h3 class="group">${t}</h3>`+pickMenu(data)}).join('')
 html('matches',matches||'<p class="empty">No matches. Try another search.</p>')}
 $('lookup').oninput=go;go();if(matchMedia('(min-width:961px)').matches)$('lookup').focus()
}
const norm=v=>String(v).toLowerCase().replace(/[-–‐‑]/g,' ').replace(/\s+/g,' ').trim()
function choose(id,group){
 const t=themes.find(a=>a[0]===group&&a[3].split(' ').includes(id))||themes.slice(1).find(a=>a[3].split(' ').includes(id))
 goTo(`compare/${t[0]}/${id}`)
}
function compare(){
 let m=mNow(),t=themes.find(a=>a[0]===theme)
 html('main',lead('The AI race: US vs. China')+`<div class="filters" id="cats">${themes.map(([id,n,icon,l])=>`<button class="chip" data-cat="${id}" aria-pressed="${theme===id}">${ic(icon)}${n}</button>`).join('')}</div>
 <div class="dashboard">
 <div class="primary">
 <button class="picker soft" data-search="1"><span>${ic('sliders')}${m.short}</span>Choose ${ic('down')}</button>
 <section class="panel core" id="chart"></section>
 <div id="analysis"></div></div>
 <aside class="panel browse"><div class="browseHead"><h2>${theme==='key'?'Key metrics':t[1]}</h2><button class="icon" data-search="1" aria-label="Find a metric" title="Search all metrics">${ic('search',20)}</button></div>
 <div id="metrics">${pickMenu(t[3].split(' '))}</div><button class="all" data-search="1">${ic('grid',16)}All metrics <span>${Object.keys(library).length}</span></button></aside></div>`)
 $('cats').querySelector('[aria-pressed=true]').scrollIntoView({block:'nearest',inline:'nearest'})
 renderMain()
 renderAnalysis()
}
function renderMain(){
 const m=mNow(),single=isSingle(m),rows=rowsFor(m)
 viewRows=limit?rows.slice(-limit):rows
 if(pos===undefined||pos>=viewRows.length)pos=m.first??viewRows.length-1
 const rr=viewRows[pos]
 let opts=single?[['bars','Compare',ic('bars')],['table','Table',ic('table')]]:[['line','Line chart',ic('line')],['bars','Bar chart',ic('bars')],['table','Table',ic('table')]]
 if(!opts.find(a=>a[0]===mode))mode=opts[0][0]
 html('chart',`<div class="chartHead"><div><div class="row"><h2>${m.title}</h2><button class="icon small" id="help" aria-label="About this metric" title="About this metric">${ic('info',18)}</button></div><div class="meta unit">${m.unit}${single?' · '+date(raw[rr[3]][2]):mode==='table'?'<span id="rowDate"></span>':''}${withoutQ?' · excluding Qwen':''}</div></div><div class="charttools">${seg('view',opts,mode)}</div></div>
 ${m.choices?select('choice',rows.map((r,j)=>[j,r[0]]),pos,'Choose a category'):''}
 <div class="stats" id="stats"></div>
 <div class="graph" id="plot"></div>
 <div id="timeline">${single||mode==='table'?'':`<div class="timebar"><button id="play" class="icon" aria-label="Play timeline">${ic('play',15)}</button><input id="scrub" aria-label="Choose a date" type="range" min="0" max="${viewRows.length-1}" step="1" value="${pos}"><output id="time" for="scrub"></output></div>`}</div>
 <div class="sourceRow">${refs(m.ids,'Source · '+sourceLabel(m))}<div class="row">
 ${rows.length>4&&!m.choices?select('span',m.monthly?[[0,'All time'],[13,'Past year'],[7,'6 months']]:[[0,'All time'],[5,'5 years'],[3,'3 years']],limit,'Date range'):''}
 ${act('csv','Download this chart’s data as CSV','download')}</div></div>`)
 $('help').onclick=()=>modal(m.title,`<p>${m.detail}</p><p class="meta">${m.unit}</p>${listRefs(m.ids)}`)
 $('view').onclick=e=>{let b=e.target.closest('button');if(!b)return;stop();mode=b.dataset.seg;renderMain()}
 if($('span'))$('span').onchange=e=>{stop();limit=+e.target.value;pos=undefined;renderMain()}
 if($('choice'))$('choice').onchange=e=>{pos=+e.target.value;renderMain();refreshMetrics()}
 $('csv').onclick=()=>download('US-China-AI-'+key+(withoutQ?'-no-Qwen':''),[['Metric','Period','US','China','Unit','Source','URL'],...viewRows.map(r=>[m.title+(withoutQ?' excluding Qwen':'')+(m.choices?' · '+r[0]:''),csvDate(raw[r[3]][2]),r[1],r[2],m.unit,raw[r[3]][8],raw[r[3]][8].split(' ').map(k=>sources[k].url).join(' ')])])
 if($('scrub')){$('scrub').oninput=e=>{stop();showPos(+e.target.value)};$('play').onclick=play}
 showPos(pos,false);paint()
}
function refreshMetrics(){html('metrics',pickMenu(themes.find(a=>a[0]===theme)[3].split(' ')))}
let chosenPos=0
function showPos(j,marker=true,commit=true){
 if(commit)chosenPos=j
 pos=j;const m=mNow(),r=viewRows[j],g=gap(m,r)
 html('stats',labels.map((n,i)=>`<div class="stat"><label>${flags[i]}${n}</label><b class="${keys[i]}">${fval(m,r[i+1])}</b></div>`).join('')+`<div class="stat diff"><label>${g[0]}</label><b>${g[1]}</b></div>`)
 if($('scrub')){
 $('scrub').value=pos
 $('scrub').setAttribute('aria-valuetext',date(r[0]))
 $('scrub').style.setProperty('--pos',j*100/(viewRows.length-1)+'%')
 $('time').textContent=date(r[0])
 }
 if($('rowDate'))$('rowDate').textContent=' · '+date(r[0])
 if(marker&&$('dotGroup'))drawMarks(j)
 if(key==='times'&&$('pair'))$('pair').textContent=raw[r[3]][9].split(' Both dates')[0]
}
function stop(){if(playing)clearInterval(playing);playing=null;if($('play')){$('play').innerHTML=ic('play',15);$('play').setAttribute('aria-label','Play timeline')}}
function play(){
 if(playing)return stop()
 if(pos===viewRows.length-1)showPos(0)
 $('play').innerHTML=ic('pause',15);$('play').setAttribute('aria-label','Pause')
 playing=setInterval(()=>{if(pos<viewRows.length-1)showPos(pos+1);if(pos===viewRows.length-1)stop()},viewRows.length>10?620:1150)
}
let drawMarks


function paint(){
 const el=$('plot');if(!el)return
 const m=mNow(),r=viewRows[pos],n=viewRows.length
 el.onpointerleave=el.onpointermove=el.onpointerdown=null;el.removeAttribute('tabindex');el.onkeydown=null
 if(mode==='table'){
 el.className='graph list'
 el.innerHTML=`<table><thead><tr><th>${m.choices?'Category':'Period'}</th><th class="us">US</th><th class="cn">China</th><th>Gap</th></tr></thead><tbody>${viewRows.map((a,i)=>`<tr data-row="${i}" class="${i===pos?'current':''}"><td><button>${m.choices?a[0]:date(a[0])}</button></td><td>${fval(m,a[1])}</td><td>${fval(m,a[2])}</td><td>${gap(m,a)[1]}</td></tr>`).join('')}</tbody></table>`
 el.onclick=e=>{let tr=e.target.closest('tr[data-row]');if(!tr)return;el.querySelector('.current')?.classList.remove('current');tr.classList.add('current');showPos(+tr.dataset.row);if(m.choices){$('choice').value=pos;refreshMetrics()}}
 return
 }
 el.onclick=null
 if(isSingle(m)){
 el.className='graph snap'
 const max=m.pct?100:Math.max(r[1],r[2])
 const pair=m.key==='tests'?[pos>3?'GPT-6.3 Astra Max':'Claude Fable 5.2','Kimi K3.1 Pro']:m.pair||labels
 html('plot',labels.map((n,i)=>`<div class="barName"><b>${pair[i]}</b><b class="${keys[i]}">${fval(m,r[i+1])}</b></div><div class="barline"><div style="width:${r[i+1]*100/max}%;background:${colors[i]}"></div></div>`).join('')+`<div class="meta">${m.pct?'Scale from 0 to 100%':'Both bars start at zero'} · ${m.choices?r[0]:date(r[0])}</div>`)
 return
 }
 el.className='graph drawing'
 const w=el.clientWidth,H=el.clientHeight
 if(!w||!H)return
 const lo=(mode==='line'&&m.min)||0,vv=viewRows.flatMap(r=>r.slice(1,3)),largest=Math.max(...vv)
 const approx=(largest-lo)/4,mag=10**Math.floor(Math.log10(approx)),step=[1,1.2,1.5,2,2.5,3,4,5,6,8,10].find(i=>i*mag>=approx)*mag
 const ticks=4,top=14,y0=H-35,small=w<540,label=x=>f(x,2)+(m.pct?'%':m.ratio?'×':'')
 const left=Math.max(small?28:34,label(step*ticks+lo).length*7.7+12,label(lo+step).length*7.7+10),right=w-(small?22:52)
 const xstep=(right-left)/(mode==='line'?n-1:n)
 const x=j=>left+(j+(mode==='line'?0:.5))*xstep
 const y=v=>y0-(v-lo)/(step*ticks)*(y0-top)
 const svgText=(x,y,t,cls='',anchor='middle')=>`<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${t}</text>`
 let g=`<defs>${colors.map((c,i)=>`<linearGradient id="tint${i}" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="${c}" stop-opacity="0.105"/><stop offset="100%" stop-color="${c}" stop-opacity="0"/></linearGradient>`).join('')}</defs>`
 for(let j=0;j<=ticks;j++){let v=lo+step*j;g+=`<path d="M${left},${y(v)} H${right}" stroke="#dce1e8" ${j?'stroke-dasharray="3 4"':''}/>`+svgText(left-10,y(v)+4,label(v),'','end')}
 const count=Math.max(2,Math.min(n,Math.floor((right-left)/(m.monthly?(small?70:93):55))+1))
 for(let i=0;i<count;i++){let j=Math.round(i*(n-1)/(count-1));g+=svgText(x(j),H-8,date(viewRows[j][0],true))}
 if(mode==='line'){
 let lines=''
 colors.forEach((c,i)=>{
 let coords=viewRows.map((r,j)=>[x(j),y(r[1+i])]),d=curve(coords)
 g+=`<path d="${d} L${right},${y0} L${left},${y0}Z" fill="url(#tint${i})"/>`
 lines+=`<path d="${d}" fill="none" stroke="${c}" stroke-width="${small?2.7:3.2}" stroke-linecap="round"/>`
 if(n<11)lines+=coords.map(([a,b])=>`<circle cx="${a}" cy="${b}" fill="${c}" stroke="#fff" stroke-width="1.5" r="4.3"/>`).join('')
 })
 g+=lines
 if(!small){
 let a=y(viewRows.at(-1)[1]),b=y(viewRows.at(-1)[2]);if(Math.abs(a-b)<19){let mid=(a+b)/2;a=mid+(a>b?10:-10);b=mid+(a>mid?-10:10)}
 g+=svgText(right+12,a+5,'US','us','start')+svgText(right+12,b+5,'China','cn','start')
 }
 }else{
 const bw=Math.min(34,.36*xstep)
 g+=viewRows.map((r,j)=>colors.map((c,i)=>`<rect x="${x(j)+(i?1:-bw-1)}" y="${y(r[1+i])}" width="${bw}" height="${y0-y(r[1+i])}" rx="${Math.min(3,bw/3)}" fill="${c}"/>`).join('')).join('')
 }
 el.innerHTML=`<svg width="${w}" height="${H}" role="img" aria-label="${m.title}. US in blue, China in red.">${g}<g id="dotGroup"></g></svg>`
 drawMarks=j=>{
 const r=viewRows[j]
 html('dotGroup',(mode==='bars'?`<rect x="${x(j)-xstep*.48}" y="${top}" width="${xstep*.96}" height="${y0-top}" fill="#101620" opacity=".07" rx="4"/>`:
 `${j!==n-1?`<path stroke="#919BA9" stroke-dasharray="4 4" d="M${x(j)},${top}V${y0}"/>`:''}`+colors.map((c,i)=>`<circle cx="${x(j)}" cy="${y(r[i+1])}" r="8" fill="${c}" opacity=".13"/><circle cx="${x(j)}" cy="${y(r[i+1])}" r="5" fill="${c}" stroke="white" stroke-width="1.8"/>`).join('')))
 }
 drawMarks(pos)
 const follow=(e,commit)=>{const j=Math.min(n-1,Math.max(0,Math.round((e.clientX-el.getBoundingClientRect().left-x(0))/xstep)));if(j!==pos||commit)showPos(j,true,commit)}
 el.onpointermove=e=>{if(!playing&&(e.pointerType==='mouse'||e.buttons))follow(e,!!e.buttons)}
 el.onpointerleave=()=>{if(!playing&&pos!==chosenPos)showPos(chosenPos)}
 el.onpointerdown=e=>{stop();follow(e,true)}
 el.tabIndex=0;el.setAttribute('aria-label','Use the left and right arrow keys to move through time')
 el.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){stop();e.preventDefault();showPos(Math.min(n-1,Math.max(0,pos+(e.key==='ArrowRight'?1:-1))))}}
}
function renderAnalysis(){
 const m=mNow()
 const toggle=key==='downloads'?`<button role="switch" id="exclude" aria-checked="${withoutQ}"><span></span>Exclude Qwen</button>`:''
 const story=withoutQ?'Take Qwen out of the October 2026 sample and the lead flips. US models account for about 66.4% of the remaining downloads and Chinese models for 28.7%.':m.answer
 const action=[m.alt?`<button class="soft" data-alt="${m.alt}">${ic('layers')}${library[m.alt].short}</button>`:'',m.scenario?`<a href="#scenarios/${m.scenario}" class="soft">${ic('sliders')}${m.scenario==='science'?'Choose fields':'Test a 2030 scenario'}</a>`:''].join('')
 html('analysis',`<section class="panel insight"><div class="sBetween"><h2>${m.question}</h2>${toggle}</div>${key==='times'?`<p id="pair" class="selectedPair">${raw[viewRows[pos][3]][9].split(' Both dates')[0]}</p>`:''}<p>${story}</p>${action?`<div class="actions">${action}</div>`:''}<details><summary>How this is calculated${ic('down')}</summary><p>${m.detail}${key==='downloads'?' The switch removes Qwen downloads from every month and recalculates both shares. The US figure is approximate because the source rounds the data. Other countries account for the remainder.':''}</p>${refs(m.ids,'Sources and methods')}</details></section>`)
 if($('exclude'))$('exclude').onclick=()=>{stop();withoutQ=!withoutQ;pos=undefined;renderMain();renderAnalysis();refreshMetrics();$('exclude').focus({preventScroll:true})}
}
function burger(flag){
 $('nav').classList.toggle('open',flag);$('menu').setAttribute('aria-expanded',String(flag));html('menu',ic(flag?'close':'menu',22))
}
$('menu').onclick=()=>burger(!$('nav').classList.contains('open'))
burger(false);html('dl',ic('download'))
function goTo(h){if(location.hash==='#'+h)route();else location.hash=h}
function route(){
 stop();$('dialog').close();burger(false)
 const [p,id,k]=location.hash.slice(1).split('/'),change=page!==p
 page=['scenarios','sources','method'].includes(p)?p:'compare'
 document.querySelectorAll('nav a').forEach(el=>{if(el.hash==='#'+page)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')})
 if(page==='compare'){
 const t=themes.find(a=>a[0]===id)||themes[0];theme=t[0];key=t[3].split(' ').includes(k)?k:t[3].split(' ')[0]
 pos=mNow().choices?mNow().first??0:mNow().rows.length-1
 limit=0;withoutQ=false;mode=isSingle(mNow())?'bars':'line';compare()
 }else if(page==='scenarios'){scen=['compute','robots','science','energy'].includes(id)?id:'robots';scenarios()}
 else if(page==='sources'){dataView=['data','refs','audit'].includes(id)?id:'refs';sourcesPage()}
 else method()
 document.title=({compare:theme==='key'&&key==='downloads'?'The AI race: US vs. China':mNow().title,scenarios:'Scenarios',sources:'Data & sources',method:'Methodology'})[page]+' · Paul Klay'
 if(change||window.scrollY>135)window.scrollTo(0,0)
}
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-refs],[data-cat],[data-metric],[data-alt],[data-search]')
 if(!e.composedPath().includes($('menu')))burger(false)
 if(e.target===$('dialog')&&!e.target.closest('#modal')){const b=$('dialog').getBoundingClientRect();if(e.clientX<b.left||e.clientY<b.top||e.clientY>b.bottom||e.clientX>b.right)$('dialog').close()}
 if(!a)return
 stop()
 const d=a.dataset
 if(d.refs)modal('Chart sources',listRefs(d.refs))
 if(d.cat)choose(themes.find(t=>t[0]===d.cat)[3].split(' ')[0],d.cat)
 if(d.metric)choose(d.metric,theme)
 if(d.alt)choose(d.alt,theme)
 if(d.search)metricSearch()
})
window.addEventListener('resize',()=>{clearTimeout(resize);resize=setTimeout(()=>{if($('plot'))paint();if(page==='scenarios')renderScenario?.()},90)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')burger(false)})
window.onhashchange=route


const scenariosList=[
 ['robots','Robot density','factory','Could China catch up by 2030?','Industrial robots in use per 10,000 manufacturing workers','R4 R6','IFR · World Robotics'],
 ['compute','Chip access','chip','How much could export controls widen the gap?','Compute available to US organizations divided by compute available to Chinese organizations, including rentals','C2 C4','Pilz and Khan · CTS'],
 ['energy','Data center power','bolt','How much electricity will data centers use?','Annual electricity use across all data centers, in terawatt-hours','C3','IEA · Energy and AI'],
 ['science','Research output','flask','Which fields account for the gap?','Papers published in Nature Index journals in 2025','N0 N1 N2 N3 N4 N5 N6 N7 N8','Nature Index']
]
const simModes=['Rules in place in November 2026','7 additional restrictions','17 additional restrictions']
const simCountries=(a,b,d=0)=>`<div class="simCards">${[a,b].map((v,i)=>`<div class="stat"><label>${flags[i]} ${labels[i]}</label><b class="${keys[i]}">${f(v,d)}</b></div>`).join('')}</div>`
const control=(id,i,min,max,base)=>`<label class="control ${keys[i]}">${labels[i]}<strong id="val${id}"></strong><input type="range" min="${min}" max="${max}" step="0.1" value="${base}" id="${id}" aria-label="Annual growth, ${labels[i]}"><span>${min}%</span><span>${max}%</span></label>`
function scenarios(){
 const item=scenariosList.find(a=>a[0]===scen),science=scen==='science',chip=scen==='compute',robot=scen==='robots'
 const gov=chip?`<h3>Export controls</h3><div id="gov">${simModes.map((s,i)=>`<label class="policy"><input name="gov" type="radio" value="${i}" ${!i?'checked':''}>${s}</label>`).join('')}</div><p id="assumption"></p>`:science?`<h3>Research fields</h3><div id="fields">${Object.keys(fields).map((s,i)=>`<label><input type="checkbox" value="${i}" checked>${s}</label>`).join('')}</div><button class="soft" id="skip">Exclude chemistry and applied sciences</button>`:`<h3>Annual growth rate</h3>${control('u',0,0,robot?20:35,robot?5:13.7)}${control('c',1,0,robot?40:45,robot?15:18.8)}<div class="noteBox" id="target"></div>`
 html('main',lead('What changes the outcome?',`<span class="stamp">${ic('sliders')}Adjust the assumptions</span>`)+
 `<div class="filters">${scenariosList.map(([id,n,icon])=>`<a href="#scenarios/${id}" class="chip" aria-pressed="${scen===id}">${ic(icon)}${n}</a>`).join('')}</div>
 <div class="scenario">
 <section class="panel simMain"><h2>${item[3]}</h2><p class="meta">${item[4]}</p>
 ${science?seg('account',[['share','Fractional credit'],['count','Paper count']],'share'):''}
 <div id="res" aria-live="polite"></div><div id="simPlot" class="simPlot"></div>
 <div class="sourceRow">${refs(item[5],item[6])}${act('simCSV','Download the results as CSV','download')}</div></section>
 <div class="panel simOpts"><div id="smallResult" aria-hidden="true"></div>${gov}<button id="restart" class="restore">${science?'Select all fields':'Reset'}</button></div>
 <div class="panel insight"><h2>${science?'How the two counts differ':'Assumptions'}</h2><div id="take"></div><a href="#compare/${robot?'industry/density':chip?'compute/compute':science?'science/impact':'compute/energy'}" class="link">View the underlying data</a></div>
 </div>`)
 $('main').querySelector('[aria-pressed=true]').scrollIntoView({block:'nearest',inline:'nearest'})
 const u=$('u'),c=$('c'),boxes=[...document.querySelectorAll('#fields input')],radios=[...document.querySelectorAll('#gov input')]
 let share=true
 const render=()=>{
 let fileRows=[]
 if(science){
 let subjects=Object.keys(fields).filter((_,i)=>boxes[i].checked),k=share?2:4
 const sum=j=>subjects.reduce((n,t)=>n+fields[t][k+j],0)
 let a=sum(0),b=sum(1)
 if(share&&(subjects.length===7||subjects.length===5&&[0,4].every(n=>!boxes[n].checked)))b+=.01
 const ratio=f(Math.max(a,b)/Math.min(a,b))
 const both=subjects.length>0,unit=share?'article equivalents':'articles',outcome=both?(a===b?'Both countries are tied':(a>b?'The US':'China')+' leads by a factor of '+ratio):'Select at least one field'
 html('res',`<div class="kicker">${subjects.length} of 7 fields · ${unit}</div>${simCountries(a,b,share?2:0)}<strong class="status">${outcome}</strong>`)
 const high=Math.max(1,...subjects.flatMap(t=>fields[t].slice(k,k+2)))
 html('simPlot',subjects.map(t=>`<div class="subject"><strong>${t}</strong><div>${[0,1].map(i=>`<div class="microbar"><s style="width:${100*fields[t][k+i]/high}%;background:${colors[i]}"></s></div>`).join('')}</div><b class="us">${f(fields[t][k],2)}</b><b class="cn">${f(fields[t][k+1],2)}</b></div>`).join(''))
 html('take','<p>'+(share?'Fractional credit (Share) splits each paper among the authors and their institutions. With all seven fields included, chemistry and applied sciences account for 94.6% of China’s lead.':'The paper count gives each country one credit per paper if at least one author works there. A joint paper can count for both countries. Exclude chemistry and applied sciences and the US takes the lead by this measure.')+'</p><p>Nature Index covers research across disciplines, including work unrelated to AI. Rounding leaves China’s seven field scores 0.01 short of the published figure. The full comparison and the preset that excludes two fields use the published total.</p>')
 fileRows=[['Field · 2025',`US · ${unit}`,`China · ${unit}`,'Method'],...subjects.map(t=>[t,fields[t][k],fields[t][k+1],share?'Share':'Count']),['Total',+a.toFixed(2),+b.toFixed(2),share?'Share':'Count']]
 $('simCSV').disabled=!both
 }else if(chip){
 const j=radios.findIndex(el=>el.checked)
 const path=[112,113,114,115,...[[116,117,118,119],[120,122,124,126],[121,123,125,127]][j]].map(i=>[+raw[i][2],raw[i][3]])
 const band=['4.1–9.2','8–20','39–109'][j]
 html('res',`<div class="kicker">US compute relative to China</div><div class="simCards"><div class="stat"><label>2025 estimate</label><b>${f(path[2][1])}×</b></div><div class="stat"><label>2030 scenario</label><b class="us">${f(path.at(-1)[1])}×</b></div></div><strong class="status">2030 range of ${band}×</strong>`)
 html('assumption',['China expands domestic production. In this scenario the US lead peaks in 2028 and then narrows.','New controls cover manufacturing equipment and memory supplies. By 2030, China produces about 31% of the advanced chips it would make under the baseline rules.','The most restrictive scenario assumes China stops making advanced logic chips and high-bandwidth memory by the end of 2027.'][j])
 simLine(path,2,true)
 html('take','<p>The dashed line starts in 2026. The range spans the 10th to 90th percentiles within each scenario. The model gives no odds for any policy change.</p><p>Pilz and Khan estimate how much 8-bit compute organizations can access, including capacity rented abroad. The ratio can’t tell us how many years it would take China to catch up.</p>')
 fileRows=[['Year','US-to-China ratio','Type','Scenario'],...path.map(([y,n])=>[y,n,y>2025?'Scenario':'Estimate',simModes[j]])]
 }else{
 const growth=[+u.value,+c.value],base=robot?[323,193]:[224,117]
 const baseRates=base.map((v,i)=>robot?1:Math.pow([426,277][i]/v,.2))
 const rates=growth.map((g,i)=>!robot&&g===[13.7,18.8][i]?baseRates[i]:1+g/100)
 const path=range(0,5).map(j=>[2025+j,...base.map((v,i)=>v*rates[i]**j)])
 const a=path[5][1],b=path[5][2],limit=((a/base[1])**.2-1)*100,pass=path.find(r=>r[2]>=r[1])
 html('valu',f(growth[0],1)+'%');html('valc',f(growth[1],1)+'%')
 html('res',`<div class="kicker">2030 estimate · ${robot?'robots per 10,000 workers':'TWh'}</div>${simCountries(a,b,1)}<strong class="status">${pass?'China takes the lead in '+pass[0]:'The US stays ahead through 2030'}</strong>`)
 html('target',`To catch up by 2030, China would need annual growth of <b>${f(limit)}%</b>.`)
 simLine(path,0,false)
 html('take',robot?'<p>In 2025, the US had 323 robots per 10,000 manufacturing workers. China had 193. The starting rates of 5% and 15% are examples. Try 19.8% for China, its average annual growth over the previous five years.</p><p>Each rate compounds annually. Robot density can rise as factories add robots or as employment falls. The figures include conventional automation.</p>':
 '<p>In the IEA baseline, US demand rises from 224 to 426 TWh. China’s rises from 117 to 277 TWh. The ratio falls from 1.91 to 1.54, even as the difference grows from 107 to 149 TWh.</p><p>The sliders show rounded rates. At the default settings the chart uses the exact compound rates implied by the IEA’s 2025 estimates and 2030 projections. Intermediate years are calculated. The figures cover all data center workloads, including those unrelated to AI.</p>')
 fileRows=[['Year','US','China','Type','Unit','US growth, %','China growth, %'],...path.map(([y,v,z])=>[y,+v.toFixed(2),+z.toFixed(2),y===2025?'Baseline':'Scenario',robot?'Robots per 10,000 workers':'TWh',...(y===2025?['','']:rates.map(r=>+((r-1)*100).toFixed(5)))])]
 }
 $('smallResult').innerHTML=$('res').innerHTML
 $('simCSV').onclick=()=>download('US-China-AI-'+scen,fileRows)
 }
 if(science){
 $('account').onclick=e=>{const t=e.target.closest('button');if(!t)return;share=t.dataset.seg==='share';$('account').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===t)));render()}
 $('skip').onclick=()=>{boxes.forEach((b,j)=>b.checked=j!==0&&j!==4);render()}
 boxes.forEach(b=>b.onchange=render)
 }else if(chip){radios.forEach(b=>b.onchange=render)}
 else{u.oninput=c.oninput=render}
 $('restart').onclick=()=>{if(science)boxes.forEach(b=>b.checked=true);else if(chip)radios[0].checked=true;else{u.value=u.defaultValue;c.value=c.defaultValue}render()}
 renderScenario=render;render()
}
function simLine(path,obs,ratio){
 const w=$('simPlot').clientWidth,h=242,y0=h-32,top=18,right=w-21,left=38
 const cap=Math.max(...path.flatMap(row=>row.slice(1))),step=cap>500?Math.ceil(cap/400)*100:cap>80?Math.ceil(cap/100)*25:Math.ceil(cap/4)
 const x=j=>left+(right-left)*j/(path.length-1)
 const y=v=>y0-(y0-top)*v/(step*4)
 let g=''
 for(let i=0;i<5;i++){const Y=y(i*step);g+=`<path d="M${left} ${Y}H${right}" stroke="#dce1e8" stroke-dasharray="4 4"/><text x="${left-8}" y="${Y+4}" text-anchor="end">${i*step}${ratio?'×':''}</text>`}
 path.forEach((r,j)=>{
 if(w>=460||j===0||j===path.length-1||j%2&&j<path.length-2)g+=`<text x="${x(j)}" y="${y0+24}" text-anchor="middle">${r[0]}</text>`
 r.slice(1).forEach((v,i)=>{
 if(j)g+=`<path d="M${x(j-1)} ${y(path[j-1][i+1])}L${x(j)} ${y(v)}" fill="none" stroke="${colors[i]}" stroke-width="3" ${j>obs?'stroke-dasharray="6 5"':''}/>`
 g+=`<circle cx="${x(j)}" cy="${y(v)}" r="4.3" stroke="${colors[i]}" stroke-width="2" fill="${j>obs?'white':colors[i]}"><title>${r[0]} · ${ratio?'US / China':labels[i]} · ${f(v,1)}</title></circle>`
 })
 })
 html('simPlot',`<svg width="${w}" height="${h}" aria-label="Estimates through 2030">${g}</svg><div class="meta">Dashed lines show projections</div>`)
}


function sourcesPage(){
 const isData=dataView==='data',isAudit=dataView==='audit'
 html('main',lead('Data & sources')+`<div class="filters">${[['refs','Sources','book',Object.keys(sources).length],['data','Data','table',raw.length],['audit','Evidence check','doc',audit.length]].map(([k,t,i,n])=>`<a href="#sources/${k}" class="chip" aria-pressed="${k===dataView}">${ic(i)}${t} · ${n}</a>`).join('')}</div>
 <section class="panel ledger"><h2>${isData?'Data by metric':isAudit?'How strong is the evidence?':'Source directory'}</h2><p class="pageSub">${isData?'Select a source code to check a figure. A dash means the source provides no value for that country or period.':isAudit?'Of 25 references checked across 13 findings, 18 support a finding directly and seven offer partial support. Ten findings rely on a single underlying dataset.':'Each entry links to the original publication and tells you where to find the figures. Several publications may draw on the same dataset.'}</p>
 <div class="dbTools"><div class="search">${ic('search')}<input type="search" id="query" placeholder="${isAudit?'Search findings':'Search by name or source code'}" aria-label="Search"></div>
 ${isData?select('category',[['','All topics'],...[...new Set(raw.map(r=>r[0]))].map(t=>[t,t])],'','Topic'):!isAudit?select('category',[['','All sources'],...([...new Set(Object.values(sources).map(s=>s.origin))].sort((a,b)=>a.localeCompare(b,'en')).map(t=>[t,t]))],'','Source'):''}
 <button class="soft" id="export">${ic('download')}Download CSV</button></div>
 <div class="meta" id="count"></div><div id="results"></div><div id="pager"></div>
 </section>
 <div class="panel insight"><h2>Epoch AI model archive</h2><p>The January 6, 2026 archive covers 496 model entries. Dates, interval bounds and missing values match the original file. Luke Emberson, Epoch AI · <a class="link" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a></p><div class="actions"><button id="epoch" class="soft">${ic('download')}Download archive CSV</button>${refs('D1 D15','Archive sources')}</div></div>`)
 $('epoch').onclick=()=>download('Epoch-AI-2026-01-06',archive,true)
 let curr=1
 function results(){
 const q=norm($('query').value.trim()),cat=$('category')?.value||'',size=isData?25:10,exact=/^[a-z]\d+$/i.test(q)
 const list=isData?raw:isAudit?audit:Object.entries(sources).map(([k,r])=>[k,r.title,r.origin,r.loc,r.note,r.url])
 const filtered=list.filter(r=>{
 if(cat&&cat!==r[isData?0:2])return false
 if(exact)return norm(isData?r[8]:isAudit?r[1]+' '+r[2]:r[0]).split(' ').includes(q)
 return q.split(/\s+/).every(v=>norm(r.join(' ')).includes(v))
 })
 const start=(curr-1)*size,buf=filtered.slice(start,start+size)
 html('count',filtered.length?`Showing ${start+1}–${start+buf.length} of ${filtered.length}`:'No matches. Try another search.')
 html('results',!buf.length?'':isData?`<div class="database"><table><thead><tr><th>Metric</th><th>Period</th><th class="us num">US</th><th class="cn num">China</th><th class="num">World</th><th>Source</th><th>Notes</th></tr></thead><tbody>${buf.map(r=>`<tr><td><strong>${clean(r[1])}</strong><div class="meta">${clean(r[6])}</div></td><td>${date(r[2])}<div class="meta">${r[7]}</div></td>${r.slice(3,6).map((v,i)=>`<td class="num" data-tag="${labels[i]||'World'}">${f(v,3)}</td>`).join('')}<td><button class="link" data-refs="${r[8]}">${r[8]}</button></td><td>${clean(r[9])}</td></tr>`).join('')}</tbody></table></div>`:isAudit?buf.map(([q,b,c,d])=>`<article class="refCard"><h3>${clean(q)}</h3><p>${clean(d)}</p><div class="row">${refs(b,'Direct · '+b)}${c?refs(c,'Partial · '+c):''}</div></article>`).join(''):buf.map(([i])=>sourceCard(i)).join(''))
 const pages=Math.ceil(filtered.length/size)
 html('pager',pages>1?`<button id="prev" class="soft" ${curr===1?'disabled':''}>Previous</button><span>${curr} / ${pages}</span><button id="next" class="soft" ${curr===pages?'disabled':''}>Next</button>`:'')
 if($('next')){const move=d=>{curr+=d;results();$('count').scrollIntoView({block:'start'})};$('next').onclick=()=>move(1);$('prev').onclick=()=>move(-1)}
 $('export').disabled=!filtered.length
 $('export').onclick=()=>download('US-China-AI-'+dataView,[isData?['Topic','Metric','Period','US','China','World','Unit','Type','Source','Notes']:isAudit?['Finding','Direct support','Partial support','Limitations']:['Code','Title','Publisher','Location','Notes','URL'],...filtered.map(r=>isData?[r[0],r[1],csvDate(r[2]),...r.slice(3)]:r)])
 }
 $('query').oninput=()=>{curr=1;results()};if($('category'))$('category').onchange=$('query').oninput;results()
 $('main').querySelector('[aria-pressed=true]').scrollIntoView({block:'nearest',inline:'nearest'})
}
function method(){
 html('main',lead('How the comparison works')+`<div class="method">
 <div class="panel prose"><h2>Why there’s no overall score</h2>
 <p>A lab can build a leading model in one country, run it on servers in another and sell it worldwide. Each metric answers a different question. A single ranking would depend on how much weight you give model scores, spending and adoption.</p>
 <h3>Reading the charts</h3>
 <p>The list shows the latest comparable figures. Blue represents the US and red represents China. Hover over the chart or drag the slider to see earlier values. Click a point to keep that date selected. Lines connect observations. When there’s only one date, use the bars or the table.</p>
 <p>For percentages, the gap is in percentage points (pp). For test scores, it’s the difference in points. For amounts and counts, it’s the larger value divided by the smaller one. In the compute access chart, China is the baseline at 1×.</p>
 <h3>Why the dates vary</h3>
 <p>I used the latest comparable figures available on December 13, 2026. Some series go back to 2018. I kept different versions of model benchmarks separate and left missing observations blank. Live rankings may have changed since then.</p>
 <h3>What counts as US or Chinese?</h3>
 <p>For models, I use the developer’s location. For papers, I use the authors’ institutional affiliations. Robots count where factories install them. Education and employment appear separately. A founder’s background tells you little about who controls a company. Page 20 of the report looks at ownership.</p>
 <h3>How sensitive is the result?</h3>
 <p>Try changing the <a href="#scenarios/science">way you count papers</a>, excluding Qwen from <a href="#compare/use/downloads">model downloads</a> or comparing <a href="#compare/industry/robots">new robot installations</a> with <a href="#compare/industry/density">robots per worker</a>. A change in the leader tells you which part of the comparison matters.</p>
 <p>These indicators describe activity. They can’t establish how much of a change AI caused. The 2030 scenarios show what would follow from the assumptions you choose.</p></div>
 <aside class="panel prose"><h2>Check the numbers</h2>
 <div class="methodLinks"><a href="#sources/data">285 observations</a><a href="#sources">120 source entries</a><a href="#sources/audit">13 findings reviewed</a><a href="#scenarios">2030 scenarios</a></div>
 <a href="US-China-AI.pdf?v=2" class="soft" download>${ic('download')}Full report · 24 pages</a>
 <h3>Design references</h3><div class="methodLinks"><a href="https://ourworldindata.org/redesigning-our-interactive-data-visualizations" target="_blank" rel="noopener">Our World in Data</a><a href="https://hai.stanford.edu/ai-index/global-vibrancy-tool" target="_blank" rel="noopener">Stanford Global AI Vibrancy Tool</a><a href="https://oecd.ai/en/ai-index/simulator" target="_blank" rel="noopener">OECD.AI Index Simulator</a></div></aside></div>`)
}
route()

