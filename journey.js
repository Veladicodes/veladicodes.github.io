;(()=>{
const steps=(id,fn)=>{
 const buttons=all(id+' button')
 buttons.forEach((b,i)=>b.onclick=()=>{
  buttons.forEach(x=>x.setAttribute('aria-pressed',x===b))
  fn(i)
 })
 buttons[0].click()
}
steps('#workflow',i=>{
 $('#build').src=i?'assets/form.png':'assets/wireline.png'
 $('#build').alt=i?'Archived assessment form':'Wireline internship homepage'
 $('#wireNote').textContent=['Archived homepage · The original entry point for assessment requests.','Archived form · A client could describe a network and attach a file.','Workflow illustration · The server checked file signatures and a 10 MB limit before accepting uploads.','Workflow illustration · A Telegram notification went to the team after each submission. No live requests here.'][i]
 $('#office figure').dataset.step=i
})
steps('#filter',i=>{
 let count=0,total=0
 all('#dial [data-word]').forEach((el,j)=>{
  const [,clips,hits]=signs[j]
  const show=i===0||i===(hits===clips?1:hits===0?3:2)
  el.classList.toggle('dim',!show)
  if(show){count++;total+=clips}
 })
 $('#readout').textContent=$('#filterStats').textContent=count+' signs · '+total+' test clips'
})
toggle('#strategy',(wait,el)=>{
 $('#timeline').classList.toggle('wait',wait)
 $('#alertNote').textContent=wait?'Hypothetical · Waiting would add the generation step before notification. No end-to-end latency was measured here.':'Implemented order · Only plan generation is timed here.'
 el.textContent=wait?'Send the alert first ↺':'What if the alert waited?'
})
toggle('#metric',(attacks,el)=>{
 $('#accuracy').textContent=attacks?'77.78% attack recall':'95.91% accuracy'
 $('#fraction').textContent=attacks?'14,729 detected / 18,937 attacks':'101,232 correct / 105,547 flows'
 el.textContent=attacks?'Count all traffic ↺':'Count only attacks →'
})
steps('#screens',i=>$('#screenShot').dataset.mode=i?'feed':'overview')
const reviewModes=[
 ['121 scams in 147 reviews','The other 26 were genuine jobs. Roughly four in five reviews identified a scam.',121,26,'Scams caught','False alarms'],
 ['52 missed out of 3,429','These jobs passed screening. The 52 scams account for about 30% of all fraud in the test.',52,3377,'Missed scams','Genuine jobs'],
 ['173 scams missed','Hypothetical baseline. All 3,576 listings pass without review, including every scam.',173,3403,'Missed scams','Genuine jobs']
]
steps('#policies',i=>{
 const [heading,body,a,b,labelA,labelB]=reviewModes[i]
 $('#burden').textContent=heading
 $('#cost').textContent=body
 $('#distribution').style.setProperty('--portion',100*a/(a+b)+'%')
 $('#legend').innerHTML='<span>'+labelA+'<b>'+a.toLocaleString('en-US')+'</b></span><span>'+labelB+'<b>'+b.toLocaleString('en-US')+'</b></span>'
 $('.totals').hidden=i===2
})
const peak=Math.max(...recordings.map(r=>r.total))
const timing=r=>'<strong>'+r.total.toFixed(3)+' ms</strong><p>'+r.query+'</p><small>'+r.id+' · '+(r.match?'Validated':'Mismatch')+'</small>'
let ids=recordings.map((r,i)=>i)
function trace(){
 const a=+$('#traceA').value,b=+$('#traceB').value
 $('#firstRun').innerHTML=timing(recordings[a])
 $('#secondRun').innerHTML=timing(recordings[b])
 $('#runLink').href='#case-replay?run='+a+'&vs='+b
 all('#spark button').forEach(el=>el.className=+el.value===a?'a':+el.value===b?'b':'')
}
function sortRuns(sorted=false){
 const a=$('#traceA').value||'0',b=$('#traceB').value||'43'
 ids.sort((x,y)=>sorted?recordings[y].total-recordings[x].total:x-y)
 const opts=ids.map(i=>'<option value="'+i+'">'+(i+1)+' / '+recordings[i].id.replaceAll('_',' ')+'</option>').join('')
 $('#traceA').innerHTML=$('#traceB').innerHTML=opts
 $('#traceA').value=a;$('#traceB').value=b
 $('#spark').innerHTML=ids.map(i=>'<button aria-label="Run '+(i+1)+'" value="'+i+'" style="--h:'+Math.max(4,recordings[i].total/peak*100)+'%"></button>').join('')
 trace()
}
$('#spark').onclick=e=>{if(e.target.tagName==='BUTTON'){$('#traceA').value=e.target.value;trace()}}
$('#traceA').onchange=$('#traceB').onchange=trace
toggle('#sort',(s,el)=>{sortRuns(s);el.textContent=s?'Use recorded order ↺':'Sort by duration ↓'})
sortRuns()
function voice(){
 const i=$('#cnn').selectedIndex,score=[90,88,89][i]
 $('#spectrum').innerHTML=[score,92].map((n,j)=>'<div><b>'+(j?'Ensemble':$('#cnn').value)+' · '+n+'%</b><div>'+Array.from({length:100},(_,k)=>'<i style="--n:'+(20+Math.abs(Math.sin(k*.23)*Math.cos(k*.07))*80)+'%;opacity:'+(k<n?1:.16)+'"></i>').join('')+'</div></div>').join('')
 $('#gain').textContent='Ensemble gain · '+(92-score)+' points'
}
$('#cnn').onchange=voice
voice()
let seen
try{seen=new Set(JSON.parse(localStorage.getItem('adithya.work8')||'[]'))}catch{seen=new Set()}
function count(){
 $('#count').textContent=seen.size+' of 8 opened on this browser'
 $('#discover').textContent=seen.size===8?'Revisit a random project ↗':'Try an unexplored project ↗'
}
count()
function onCase(index){
 seen.add(index);count()
 try{localStorage.setItem('adithya.work8',JSON.stringify([...seen]))}catch{}
 const params=new URLSearchParams(location.hash.split('?')[1])
 const a=Number(params.get('run')),b=Number(params.get('vs'))
 if($('#word')){
  const word=$('#word')
  if(params.has('sign')&&signs.some(row=>row[0]===params.get('sign'))){
   word.value=signs.findIndex(row=>row[0]===params.get('sign'))
   word.onchange()
  }
  const syncWord=()=>{
   history.replaceState(null,'','#case-echo?sign='+encodeURIComponent(signs[word.value][0]))
   $('#copy').textContent='Copy link'
   $('#shared')?.remove()
  }
  word.addEventListener('change',syncWord)
  if(+word.value>0)syncWord()
 }
 if($('#run')){
  const linked=params.has('run')&&Number.isInteger(a)&&recordings[a]
  const other=params.has('vs')&&Number.isInteger(b)&&recordings[b]?b:+$('#traceB').value
  $('#run').value=linked?a:$('#traceA').value
  $('#traceB').value=other
  $('#run').onchange()
  $('#timing').insertAdjacentHTML('afterend','<div class="paired">Compared with '+timing(recordings[other])+'</div>')
  const sync=()=>{
   $('#traceA').value=$('#run').value
   trace()
   history.replaceState(null,'',$('#runLink').getAttribute('href'))
   $('#copy').textContent='Copy link'
   $('#shared')?.remove()
  }
  $('#run').addEventListener('change',sync)
  sync()
 }
 $('#copy').textContent='Copy link'
 if($('#shared'))$('#shared').remove()
 const strip=$('.profileRidge')
 const start=index*53
 strip.style.background='linear-gradient('+ (110+index*12)+'deg,#f8ba87,#9fc9eb)'
 strip.innerHTML='<svg viewBox="0 0 600 55" preserveAspectRatio="none"><path fill="#243660" d="M0 55 '+Array.from({length:121},(_,j)=>'L'+j*5+' '+(35+10*Math.sin(start+j*.07)+7*Math.cos(start+j*.26)+3*Math.sin(j*3.1))).join(' ')+' L600 55Z"/></svg>'
}
addEventListener('caseview',e=>onCase(e.detail))
if(dialog.open)onCase(menu.findIndex(x=>location.hash.split('?')[0]==='#case-'+x[0]))
$('#discover').onclick=()=>{
 let choices=menu.filter((x,i)=>!seen.has(i))
 if(!choices.length)choices=menu
 returnY=scrollY;origin=$('#discover');initial=false
 location.hash='case-'+choices[Math.floor(Math.random()*choices.length)][0]
}
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(location.href);$('#copy').textContent=location.protocol==='file:'?'Local link copied':'Copied'}
 catch{
  if(!$('#shared'))$('#detail').insertAdjacentHTML('afterbegin','<input id="shared" aria-label="Project link" readonly>')
  $('#shared').value=location.href;$('#shared').select()
 }
}
$('#jump').onclick=e=>{
 e.preventDefault()
 origin=null;returnY=null;initial=false
 history.replaceState(null,'','#work');route()
 $('#work').scrollIntoView()
}
})()
;(()=>{
const root=document.documentElement,world=$('#world'),canvas=$('#panorama'),g=canvas.getContext('2d')
const stars=$('#stars'),menuBox=$('#styles'),theme=$('#theme')
const chapters=all('#industry,.stop,#work,#about')
const colors=['#28375c','#562e48','#064551','#633442','#4f3935','#163861','#5b2e39','#1e315f','#48366c','#1f3656','#603447']
const lights=['#ff9b6c','#ffcb96','#93ffda','#ff875c','#ffce76','#87caff','#ffab83','#b7baff','#f7b0ff','#a9defc','#ffb380']
let w,h,pixel,points=[],pending=false
const clamp01=n=>Math.max(0,Math.min(1,n))
function blend(a,b,t){
 const vals=[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t))
 return 'rgb('+vals.join(',')+')'
}
const mountains=[]
function geometry(){
 w=innerWidth;h=innerHeight
 pixel=Math.min(1.5,devicePixelRatio)
 const sw=stars.width=w,sh=stars.height=h
 const sky=stars.getContext('2d')
 let seed=575
 function random(){seed=seed*16807%2147483647;return seed/2147483647}
 for(let i=0;i<w*h/5200;i++){
  sky.fillStyle='rgba(255,247,215,'+(.14+random()*.46)+')'
  sky.beginPath();sky.arc(random()*sw,random()*sh,random()**3*1.25+.35,0,Math.PI*2);sky.fill()
 }
 const H=Math.max(175,h*.42)
 canvas.width=w*pixel;canvas.height=H*pixel
 mountains.length=0
 for(let j=0;j<4;j++){
  const m=document.createElement('canvas'),W=m.width=Math.min(7800,Math.ceil(w*pixel*(2+j*.97)))
  m.height=canvas.height
  const c=m.getContext('2d'),height=m.height
  const noise=Array.from({length:7},(_,n)=>Array.from({length:Math.ceil(W/Math.pow(2,n+1))+2},()=>random()-.5))
  function ridge(x){
   let r=.36+j*.15+.105*Math.cos(x/(w*pixel)*7.4+j*12)+.08*Math.sin(x/(w*pixel)*14.1+j*4)
   noise.forEach((a,k)=>{
    const u=x/2**(k+1),f=u%1,i=Math.floor(u)
    r+=((1-f)*a[i]+f*a[i+1])*.006*1.75**k
   })
   return height*r
  }
  const shade=c.createLinearGradient(0,0,0,height)
  shade.addColorStop(0,['#6575a3','#364775','#1a2e53','#0b1c31'][j]);shade.addColorStop(1,['#253454','#152345','#0c1832','#040c19'][j])
  c.fillStyle=shade;c.beginPath();c.moveTo(0,height)
  for(let x=0;x<W;x+=2)c.lineTo(x,ridge(x))
  c.lineTo(W,height);c.fill()
  if(j>=2)for(let x=0;x<W;x+=1+random()*5){
   const y=ridge(x),size=height*(.02+random()**2*.105)
   c.beginPath();c.moveTo(x,y-size);c.lineTo(x+size*.18,y+5);c.lineTo(x-size*.18,y+5);c.fill()
  }
  if(j===2){
   for(let x=40;x<W-40;x+=W/13){
    const s=.45+random(),y=ridge(x),k=height*.16*s
    c.fillStyle='#101d34';c.fillRect(x-2,y-k,4,k+5);c.fillRect(x-10,y-k+8,20,12)
    c.fillStyle='#ffbb74';c.fillRect(x-7,y-k+10,14,5);c.fillRect(x-1,y-k-6,2,3)
    for(let i=0;i<12;i++){
     const X=x+random()*35-15
     c.fillRect(X,ridge(X)+random()*14,2,2)
    }
   }
  }
  mountains.push(m)
 }
 measure()
}
function measure(){
 points=chapters.map(el=>el.getBoundingClientRect().top+scrollY+Math.min(h*.38,el.offsetHeight*.45))
 if(points[4]===points[5])points[5]+=Math.min(h*.5,chapters[5].offsetHeight*.48)
 render()
}
const landmark=document.createElement('div')
landmark.id='landmark';world.append(landmark)
const scenes=[
 '<path d="M6 97V57h21v40h8V32h22v65h10V47h16v50Z"/><path class="glint" d="M39 39h14v4H39zm0 10h14v4H39z"/>',
 '<path d="M-100 38Q0 115 38 20Q90 104 190 18M33 95l5-75 7 75M23 20h30" fill="none" stroke-width="3"/><circle class="glint" cx="38" cy="17" r="3"/>',
 '<path d="M12 36Q35 92 73 25Z M32 94l9-38 12 38Z"/><path d="M41 48L34 28"/><path class="ray" d="M6 22Q16 3 38 6 M1 16Q14 -7 39 -2"/>',
 '<g transform="translate(0,-8)"><path d="M31 38h36l-9 12H40Z M15 30L49 45 85 30M2 28H28M70 28H98" stroke-width="4"/><circle class="glint" cx="50" cy="45" r="3"/><path class="ray" d="M42 53 23 85 M59 53 77 85"/></g>',
 '<path d="M8 94V46l20-13 19 13v48M55 94V39q13-23 26 0v55Z"/><path class="glint" d="M21 52h14v12H21Z"/>',
 '<path d="M18 95 49 11 80 95M32 59l38 24M68 59 29 83M40 32l20 26M58 32 38 58" fill="none" stroke-width="3"/><circle class="glint" cx="49" cy="10" r="3"/><path class="ray" d="M37 3q-10 8 0 16M61 3q10 8 0 16"/>',
 '<path d="M25 94 38 33H57L72 94M31 32V19L47 7 64 19V32Z"/><path class="glint" d="M37 21h21v8H37Z"/><path class="ray" d="M34 23 -40 5 M34 25 -60 30"/>',
 '<circle cx="48" cy="51" r="37" fill="none" stroke-width="4"/><path d="M16 98 48 51 80 98M48 14v74M11 50h74M21 24l54 54M21 78l54-54" fill="none" stroke-width="2"/><circle class="glint" cx="48" cy="51" r="4"/>',
 '<path d="M15 94V28M33 94V14M51 94V37M69 94V22M87 94V45" stroke-width="8"/><path class="ray" d="M3 20Q26 -15 72 8"/>'
]
let current=-1
const siteHeader=$('header')
let lastHeaderY=0
siteHeader.addEventListener('focusin',()=>siteHeader.classList.remove('away'))
function updateHeader(y){
 if(y>0 && Math.abs(y-lastHeaderY)<5)return
 const hide=y>0 && y>lastHeaderY
 lastHeaderY=y
 if(hide && !menuBox.hidden)show(false)
 siteHeader.classList.toggle('away',hide)
}
function render(){
 pending=false
 const y=scrollY,limit=Math.max(1,document.documentElement.scrollHeight-h)
 updateHeader(Math.max(0,Math.min(y,limit)))
 const p=clamp01(y/limit),center=y+h*.42
 let i=0
 while(i+1<points.length&&center>points[i+1])i++
 const next=Math.min(points.length-1,i+1)
 let t=clamp01((center-points[i])/(points[next]-points[i]||1))
 t=t*t*(3-2*t)
 if(motion.matches)t=Math.round(t)
 const q=motion.matches?.28:p
 const id=i+(t>.5?1:0)
 if(current!==id){
  current=id
  landmark.innerHTML='<svg viewBox="0 0 100 100" fill="currentColor" stroke="currentColor" stroke-width="2">'+scenes[id%scenes.length]+'</svg>'
 }
 landmark.style.transform='translateX('+(motion.matches?0:Math.sin(p*23)*20-15)+'%) translateY('+(motion.matches?0:Math.pow(Math.sin(t*Math.PI),4)*125)+'%)'
 const accent=blend(lights[i],lights[next],t)
 root.style.setProperty('--glow',accent)
 world.style.setProperty('--skyline',blend(colors[i],colors[next],t))
 world.style.setProperty('--focus',(50+40*Math.cos(q*15))+'%')
 $('#moon').style.transform='translate3d('+((w-55)*(.5+.445*Math.cos(q*9)))+'px,'+((.16+.08*Math.sin(q*15))*h)+'px,0)'
 stars.style.transform='translateY('+(-8*q)+'%)'
 const W=canvas.width,H=canvas.height
 g.clearRect(0,0,W,H)
 mountains.forEach(m=>g.drawImage(m,Math.floor((m.width-W)*q),0,W,H,0,0,W,H))
 g.globalCompositeOperation='source-atop';g.fillStyle=accent;g.globalAlpha=.1;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1
 canvas.style.height=(motion.matches?26:22+22*clamp01(1-(limit-y)/h))+'vh'
 world.style.opacity=clamp01(y/(h*.36))
}
function request(){if(!pending){pending=true;requestAnimationFrame(render)}}
function choose(value){
 root.dataset.skin=value
 all('button[data-skin]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.skin===value))
 try{localStorage.setItem('adithya.theme',value)}catch{}
}
let saved='atlas'
try{saved=localStorage.getItem('adithya.theme')||'atlas'}catch{}
choose(saved)
function show(on){menuBox.hidden=!on;theme.setAttribute('aria-expanded',on)}
theme.onclick=()=>show(menuBox.hidden)
all('button[data-skin]').forEach(b=>b.onclick=()=>{choose(b.dataset.skin);show(false);theme.focus({preventScroll:true})})
document.addEventListener('click',e=>{if(!menuBox.contains(e.target)&&e.target!==theme)show(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menuBox.hidden){show(false);theme.focus()}})
addEventListener('scroll',request,{passive:true})
let timer
addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(geometry,120)})
motion.addEventListener('change',request)
new ResizeObserver(measure).observe(document.querySelector('main'))
geometry()
})()
