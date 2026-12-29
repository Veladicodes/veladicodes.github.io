const $=s=>document.querySelector(s)
const all=s=>[...document.querySelectorAll(s)]
const num=i=>String(i+1).padStart(2,'0')
const menu=[
 ['echo','EchoGesture','159 correct predictions across 258 clips','EchoGesture_Peratral','I built an offline sign recognizer for a 100-word WLASL proxy vocabulary. MediaPipe landmarks feed a quantized graph network. The model’s first choice was right 61.63% of the time, below my 70% goal. Its top five included the right sign 84.9% of the time.','I used 600 calibration clips to bring ONNX quantization loss down from 1.48 to 0.30 percentage points. The bigger weakness was low light, where landmark tracking broke down. One streaming step took 40.94 ms at p95 on a laptop CPU.'],
 ['office','Wireline','28 assessment requests · Internship',null,'I noticed the company had no website while running cables in Coimbatore. I proposed one to the managing director, built eight pages in Next.js and deployed them behind Nginx on an Ubuntu server in the office.','I checked uploaded files, sent the team a Telegram alert for each submission and set up daily backups. The site received 28 requests for network assessments.'],
 ['retail','RetailSense','100 products · 13-week forecasting test','retailsense','I compared 22 model configurations and an ensemble against four baselines. To catch data leakage, I changed the sales for a week and checked that its input features stayed the same.','I’d use the model when planning individual products. For total weekly demand I’d start with the baseline. These numbers come from a 13-week holdout that I kept out of model selection.'],
 ['network','Intrusion detection','14,729 attacks detected · 4,208 missed','Real-Time-GPU-Based-Intrusive-Detection-System','I designed the inference pipeline around Redis Streams so another worker could claim unfinished records after an idle timeout. I batched up to 32 records with a 50 ms wait limit.','GPU inference took about 38 ms at p95, excluding time in the queue. The classifier reached 95.91% accuracy on the held-out CICIDS2017 sample. The counts show why that score alone is insufficient.'],
 ['drone','Drone fire detection','Alert delivery before AI generation','cloud-rag-drone-fire-detection','In my prototype the gateway sends an alert as soon as the detector flags fire or smoke. Retrieval and plan generation happen afterwards. A slow model shouldn’t hold up the initial notification.','The detector reached 0.733 mAP at IoU 0.5 on 90 FireNet validation images, below the 0.88 target. Gemini plan generation averaged about 3.9 seconds across three samples. Those small tests don’t establish field reliability.'],
 ['fraud','Job fraud detection','121 scams caught · 52 missed','Realtime-Fake-Job-Predictor','My first Random Forest raised no false alarms but caught just 60.2% of scams. I weighted the rare class and tested cutoffs from 0.05 to 0.95 on validation data. A cutoff of 0.28 gave the best F1 score. I used that same threshold for batch scoring and the API.','On 3,576 held-out listings the model flagged 147 jobs. Of those, 121 were scams and 26 were genuine. Of the 3,429 jobs it cleared, 52 were scams. That’s the trade-off behind the 75.62% F1 score.'],
 ['replay','Agent replay','44 regenerated traces validated','deterministic-agent-orchestration-mega-ai','I built four rule-based agents to split a question, retrieve evidence, check it and write an answer. Every stored trace failed validation. One timestamp used a space between date and time. The validator expected a T.','I changed the writer to ISO format and regenerated the traces. All 44 passed. Search was simulated, so matching the replay says nothing about the correctness of the answer.'],
 ['voice','Speech emotion','Three CNNs · 92% validation accuracy','Emotion-Detection-with-Voice','I converted voice clips into mel spectrograms, then used three image classifiers to recognize seven emotion labels. I trained on about 12,000 recordings from RAVDESS, TESS and CREMA-D.','The ensemble improved on the strongest individual network by two percentage points on the 20% validation split. Those labels describe the recordings. They don’t tell me how a person actually feels.']
]
$('#rows').innerHTML=menu.map(([id,title,result],i)=>`<a class="row" href="#case-${id}"><small>${num(i)}</small><strong>${title}</strong><em>${result}</em><b>↗</b></a>`).join('')
const img=(file,desc)=>`<img src="assets/${file}" alt="${desc}"><a href="assets/${file}">Full original ↗</a>`
const options=items=>items.map((s,i)=>`<option value="${i}">${s}</option>`).join('')
const bars=(name,labels,values,max=110)=>`<div class="bars"><b>${name}</b>${values.map((v,i)=>`<div><span>${labels[i]}</span><u><i style="--w:${v/max*100}%"></i></u><b>${v}%</b></div>`).join('')}</div>`
const forecast=total=>bars(total?'Total demand by week':'Individual products by week',['Model','Baseline'],total?[19.8,14.2]:[85.3,108])
$('#chart').innerHTML=forecast(false)
const ring=signs.map(([name,count,hits],i)=>{
 let svg=`<g transform="rotate(${i*3.6})" data-word="${i}"><rect x="-6" y="-209" width="12" height="115" fill="transparent"/>`
 for(let j=0;j<count;j++){
  const len=93/count
  svg+=`<rect x="-2.7" y="${-199+j*len}" width="5.4" height="${len-3}" rx="2.7" class="clip ${j<hits?'hit':''}" fill="${j<hits?'#bff778':'#ff7e4e'}"/>`
 }
 return svg+`<path d="M0 -205v${i%5===0?-10:-4}" stroke="#fff" opacity=".7"/></g>`
}).join('')
const hand=[[-7,68],[-30,42],[-50,23],[-67,7],[-77,-11],[-31,0],[-39,-26],[-43,-47],[-46,-65],[-9,-7],[-11,-37],[-12,-61],[-13,-80],[11,-4],[17,-32],[20,-52],[22,-70],[30,5],[42,-16],[52,-32],[59,-46]]
const points=hand.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.6" fill="#fffcee"/>`).join('')
$('#wheel').innerHTML=`<svg viewBox="-260 -240 520 480"><g id="dial">${ring}</g><g transform="rotate(12)" pointer-events="none"><path d="M-7 68 -30 42 -50 23 -67 7 -77 -11 M-7 68 -31 0 -39 -26 -43 -47 -46 -65 M-31 0 -9 -7 -11 -37 -12 -61 -13 -80 M-9 -7 11 -4 17 -32 20 -52 22 -70 M11 -4 30 5 42 -16 52 -32 59 -46 M30 5 -7 68" stroke="#fffcee" stroke-width="1.8" fill="none"/>${points}</g></svg>`
$('#wheel').onpointermove=e=>{
 const word=e.target.closest('[data-word]')
 if(!word||word.classList.contains('dim'))return
 const [label,count,hits]=signs[word.dataset.word]
 $('#readout').textContent=label+' · '+hits+' of '+count+' correct'
}
$('#wheel').onpointerleave=()=>$('#readout').textContent=$('#filterStats').textContent
function evidence(key){
 switch(key){
 case 'echo': return '<label for="word">Inspect a sign &nbsp;</label><select id="word">'+options(signs.map(s=>s[0]))+'</select><p id="result"></p>'+img('hud.png','EchoGesture interface waiting for hands')+'<p class="caption">Original HUD in its waiting state. The cover diagram uses my per-class results. The hand illustration is schematic.</p><a href="https://github.com/Veladicodes/EchoGesture_Peratral/blob/main/outputs/per_class_accuracy.csv">Per-sign data ↗</a>'
 case 'office':return '<button id="swap">Show assessment form ↗</button><img id="wire" src="assets/wireline.png" alt="Wireline internship build"><p class="caption">Captured locally from June 2026 commit a075dfb. Wireline later redesigned its site.</p><a href="https://wireline.in/">Current website ↗</a>'
 case 'retail':return '<button id="period">Show weekly totals →</button><div id="comparison">'+forecast(false)+'</div><p class="caption">Mean absolute percentage error (MAPE). Lower is better. Chart drawn from the published results.</p>'
 case 'drone':return img('fire.jpg','Original detector predictions with confidence labels')+'<p class="caption">Sample predictions from the project evaluation.</p>'
 case 'fraud':return '<div class="tall" tabindex="0"><img src="assets/correction-dashboard-v2.png" alt="Original fraud correction dashboard"></div><p class="caption">Original review dashboard. Kafka receives new postings and Spark scores them every five seconds. A reviewer can override a prediction while processing continues. Corrections leave an audit trail.</p><a href="assets/correction-dashboard-v2.png">Full dashboard ↗</a>'
 case 'replay':return '<label for="run">Recorded run &nbsp;</label><select id="run">'+options(recordings.map((r,i)=>'Query '+(i+1)))+'</select><p id="timing"></p>'
 case 'network':return img('confusion_matrix_full.png','Original held-out classification counts')+'<p class="caption">This matrix measures classification, not crash recovery.</p>'
 case 'voice':return bars('Validation accuracy',['EffNet','VGG16','DenseNet','Ensemble'],[90,88,89,92],100)
 }
}
let selectedSign=null
$('#wheel').onclick=e=>{
 const g=e.target.closest('[data-word]')
 if(!g||g.classList.contains('dim'))return
 selectedSign=g.dataset.word
 returnY=scrollY
 origin=$('#one a')
 initial=false
 location.hash='case-echo'
}
function controls(){
 if($('#word')){
  const change=()=>{const [name,total,correct]=signs[$('#word').value];$('#result').textContent=name+' · '+correct+' of '+total+' first predictions correct.'}
  if(selectedSign!==null){$('#word').value=selectedSign;selectedSign=null}
  $('#word').onchange=change;change()
 }
 if($('#run')){
  const change=()=>{const r=recordings[$('#run').value];$('#timing').textContent=r.id+' · '+r.query+' · '+r.total.toFixed(3)+' ms · '+(r.match?'Validated':'Mismatch')}
  $('#run').onchange=change;change()
 }
 if($('#swap'))$('#swap').onclick=()=>{
  const form=$('#wire').src.endsWith('wireline.png')
  $('#wire').src=form?'assets/form.png':'assets/wireline.png'
  $('#swap').textContent=form?'Show homepage ↗':'Show assessment form ↗'
 }
 if($('#period')){
  let total=false
  $('#period').onclick=()=>{total=!total;$('#comparison').innerHTML=forecast(total);$('#period').textContent=total?'Show individual products →':'Show weekly totals →'}
 }

}
const dialog=$('dialog')
let origin,initial=false,returnY=null
function route(){
 const index=menu.findIndex(x=>location.hash.split('?')[0]==='#case-'+x[0])
 if(index<0){
  if(dialog.open)dialog.close()
  origin?.focus({preventScroll:true})
  if(returnY!==null)scrollTo({top:returnY,behavior:"instant"})
  returnY=null
  origin=null
  return
 }
 const [key,title,result,repo,story,lesson]=menu[index]
 $('#folio').textContent=num(index)+' / 08   ·   '+title
 $('#detail').innerHTML=`<div class="profileRidge" aria-hidden="true"></div><h2 id="title">${title}</h2><p class="caseResult">${result}</p><p class="tech">${technologies[index]}</p>${repo?'<a href="https://github.com/Veladicodes/'+repo+'">Project repository ↗</a>':''}<p>${story}</p><div class="evidence">${evidence(key)}</div><p>${lesson}</p>`
 controls()
 window.dispatchEvent(new CustomEvent('caseview',{detail:index}))
 const next=menu[(index+1)%menu.length]
 $('#next').textContent='Next · '+next[1]+' →'
 $('#next').onclick=()=>{history.replaceState(null,'','#case-'+next[0]);route()}
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
 $('#close').focus({preventScroll:true})
}
function closeCase(){
 if(initial){history.replaceState(null,'',location.pathname.startsWith('/')&&location.protocol!=='file:'?location.pathname:'#home');initial=false;route()}
 else history.back()
}
dialog.oncancel=e=>{e.preventDefault();closeCase()}
$('#close').onclick=closeCase
dialog.onclick=e=>{if(e.clientX<dialog.getBoundingClientRect().left)closeCase()}
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#case-"]')
 if(link){returnY=scrollY;origin=link;initial=false}
})
addEventListener('hashchange',route)
const technologies=['MediaPipe · INT8 · ONNX Runtime','Next.js · Ubuntu · Nginx','SQL · Airflow · XGBoost · LightGBM','FastAPI · Redis Streams · XGBoost','YOLOv8n · FAISS · Gemini Flash','Kafka · Spark · Random Forest','Python · Rule-based agents','PyTorch · Librosa · FastAPI']
initial=location.hash.startsWith('#case-')
route()
const summaries=[
 'Offline sign recognition on a laptop CPU',
 'A website I pitched, built and deployed in the office',
 'Weekly demand forecasts for 100 retail products',
 'A GPU classifier with a Redis-backed queue',
 'A detector that alerts before generating a response plan',
 'A review dashboard for suspicious job listings',
 'A validator for every step in a four-agent pipeline',
 'Three networks trained on speech spectrograms'
]
all('.row strong').forEach((el,i)=>{
 const line=document.createElement('span')
 line.className='summary';line.textContent=summaries[i];el.append(line)
})
function toggle(id,change){
 const el=$(id)
 let on=false
 el.onclick=()=>{on=!on;el.setAttribute('aria-pressed',on);change(on,el)}
}
toggle('#after',(on,el)=>{
 $('#duration').textContent=on?'After · about 11 min per batch':'Before · about 18 min per batch'
 $('.speed i').style.width=on?'61.11%':'100%'
 el.textContent=on?'Show original runtime ↺':'Show revised runtime →'
})
toggle('#compare',(on,el)=>{
 $('#chart').innerHTML=forecast(on)
 el.textContent=on?'Stock individual products →':'Plan weekly volume →'
 $('#winner').textContent=on?'For weekly totals, the baseline wins by 5.6 percentage points.':'For stocking individual products, the model wins by 22.7 percentage points.'
})
const messages=[
 ['ready','Worker A reads a batch. Redis keeps it pending until the worker acknowledges it.','Simulate worker failure →'],
 ['failed','Worker A has stopped. The batch stays pending. After the idle timeout another worker can claim it.','Reclaim the batch →'],
 ['claimed','Worker B uses XAUTOCLAIM, processes the records and acknowledges them. Redis clears the pending entry.','Reset illustration ↺']
]
let state=0
$('#fault').onclick=()=>{
 const [mode,text,action]=messages[state=(state+1)%3]
 $('#worker').dataset.mode=mode
 $('#state').textContent=text
 $('#fault').textContent=action
}
const motion=matchMedia('(prefers-reduced-motion:reduce)')
const scene=$('#landscape'),sun=$('#sun')
const layers=Array.from({length:6},()=>scene.appendChild(document.createElement('canvas')))
let width,height,phone,offset=0,aim=0,frame=0
function paint(){
 width=scene.clientWidth;height=scene.clientHeight;phone=width<=700
 const w=width*1.06,h=height,d=Math.min(2,devicePixelRatio)
 let seed=2039
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const shades=['#f8b377','#df8562','#9d6071','#484778','#20335c','#091734']
 const line=(ctx,x,y,a,b)=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke()}
 layers.forEach((c,k)=>{
  c.width=w*d;c.height=h*d
  const g=c.getContext('2d')
  g.scale(d,d)
  const noise=Array.from({length:7},(_,j)=>Array.from({length:Math.ceil(12*2**j)+2},()=>rand()-.5))
  function ridge(x){
   let val=0
   const u=x/w
   noise.forEach((a,j)=>{
    const f=u*(a.length-2),n=Math.floor(f),s=f-n
    val+=(a[n]*(1-s)+a[n+1]*s)*.072*Math.pow(.56,j)
   })
   const peak=Math.exp(-(((u-.88+.052*k)/.22)**2))
   const land=phone?.746+.045*k-.115*peak+.046*Math.sin(9*u+2*k):.80+.036*k-(.38-.046*k)*peak-.28*(1-k*.14)*Math.max(0,u-.4)+.032*Math.sin(17*u+k*2)
   return (land+val*(phone?.65:1))*h
  }
  g.fillStyle=shades[k];g.beginPath();g.moveTo(0,h)
  for(let x=0;x<w;x+=1)g.lineTo(x,ridge(x))
  g.lineTo(w,h);g.fill()
  if(k<5){
   g.strokeStyle='rgba(255,233,176,.15)'
   for(let j=0;j<w*3;j++){
    const x=rand()*w,y=ridge(x)+rand()*h*.19
    line(g,x,y,x+rand()*3,y+.3)
   }
  }
  if(k===4||k===5){
   for(let x=1;x<w-1;x+=rand()*3+1){
    const y=ridge(x),s=(.1+rand()**3)*h*(k===4?.041:.077)
    g.beginPath()
    g.moveTo(x,y-s)
    for(let j=1;j<=5;j++){
     g.lineTo(x+s*.035*j,y-s+j*s*.21)
     g.lineTo(x+s*.014*j,y-s+j*s*.2)
    }
    g.lineTo(x-s*.15,y+3);g.fill()
   }
  }
  if(k===3){
   const x=w*.815,y=ridge(x)+3,size=Math.min(w/1200,h/600)
   g.save();g.translate(x,y);g.scale(size,size)
   g.strokeStyle=shades[k];g.lineWidth=2
   for(const dir of [-1,1]){
    line(g,dir*18,12,dir*11,-68)
    line(g,dir*17,-4,dir*-12,-56)
    line(g,dir*14,-36,dir*-11,-64)
   }
   g.fillRect(-25,-72,50,6);g.fillRect(-17,-90,34,19)
   g.beginPath();g.moveTo(-24,-90);g.lineTo(0,-103);g.lineTo(24,-90);g.fill()
   g.fillStyle='#ffd286'
   for(let j=0;j<4;j++)g.fillRect(-14+8*j,-88,5,10)
   line(g,9,-92,9,-135);line(g,4,-128,15,-128)
   g.restore()
  }
  if(k===0){
   g.strokeStyle='#173253'
   for(let i=0;i<7;i++){
    const x=w*(.54+rand()*.13),y=h*((phone?.65:.24)+rand()*.11),s=(.003+rand()*.004)*w
    g.lineWidth=Math.max(.8,s*.18)
    g.beginPath();g.moveTo(x-s,y);g.quadraticCurveTo(x-s*.35,y,x,y+s*.5);g.quadraticCurveTo(x+s*.35,y-s*.4,x+s,y-s*.2);g.stroke()
   }
  }
 })
 move()
}
function move(){
 frame=0
 const y=Math.min(scrollY,height),still=motion.matches
 offset+=.09*(aim-offset)
 layers.forEach((el,i)=>el.style.transform=still?'none':'translate3d('+offset*i*width*.003+'px,'+y*(5-i)*.071+'px,0)')
 sun.style.transform=still?'none':'translateY('+y*.25+'px)'
 document.documentElement.style.setProperty('--progress',scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))
 if(!still&&Math.abs(aim-offset)>.005)queue()
}
function queue(){if(!frame)frame=requestAnimationFrame(move)}
$('#dawn').onpointermove=e=>{if(!motion.matches){aim=2*e.clientX/width-1;queue()}}
$('#dawn').onpointerleave=()=>{aim=0;queue()}
addEventListener('scroll',queue,{passive:true})
motion.addEventListener('change',queue)
new ResizeObserver(paint).observe(scene)
paint()