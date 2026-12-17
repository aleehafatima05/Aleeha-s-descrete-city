const acts=[
 [0,'city','A city made of choices','Discrete City','Fly down the avenue. Inside each building, a different rule changes what happens.'],
 [7,'logic','Logic workshop','One rule changes the answer','Two inputs enter the machine. XOR gives 0 for 1 and 1. AND gives 1 for the same inputs.'],
 [15,'sets','Set foundry','What belongs where?','A copper circle belongs to the copper set and the circle set. It lands in their overlap.'],
 [23,'relations','Relation archives','Follow the links','A person has a skill. A project requires that skill. Put the two links together to find a match.'],
 [31,'probability','Chance pavilion','Count the outcomes','In this example three of five outcomes are blue. With a uniform draw, the chance of blue is 3 in 5.'],
 [39,'graphs','Transit control','One closure changes the route','When a link closes, the network must find another path or report that the destination is unreachable.']
];
const $=id=>document.getElementById(id);
const progressState=new Set();
let learner;
const progressKey='ge105.city.progress';
try{
 for(const name of JSON.parse(localStorage.getItem(progressKey)||'[]'))progressState.add(name);
 learner=localStorage.getItem('ge105.city.learner');
 if(!learner){learner=Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('');localStorage.setItem('ge105.city.learner',learner);}
}catch{}
const serverMode=Boolean(learner && /^https?:$/.test(location.protocol) && document.querySelector('meta[name="city-progress-backend"][content="enabled"]'));
let backendReady=false;
function progress(){
 $('progress').textContent=progressState.size+' / 5 districts explored · '+(backendReady?'SQLite progress connected':'Progress on this browser');
 try{localStorage.setItem(progressKey,JSON.stringify([...progressState]));}catch{}
}
async function syncProgress(key){
 if(!serverMode)return;
 try{
  const r=await fetch(key?'/api/progress':'/api/progress/'+learner,key?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({learner,district:key})}:{});
  if(!r.ok)return;
  const data=await r.json();for(const name of data.visited)progressState.add(name);
  backendReady=true;progress();
 }catch{}
}


const video=$('hero-film'),portrait=matchMedia('(max-width: 700px) and (orientation: portrait)'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
let activeLab=1,userPaused=reduce.matches,inView=true;
let format='';
video.volume=.72;
const autoSoundKey='ge105.city.auto-sound';
let autoSound=false;
try{autoSound=localStorage.getItem(autoSoundKey)==='on';}catch{}
video.defaultMuted=true;
video.muted=true;
function reflectAutoSound(){
 $('auto-sound').setAttribute('aria-pressed',String(autoSound));
 $('auto-sound').title=autoSound?'Auto sound enabled':'Auto sound disabled';
}
reflectAutoSound();
$('auto-sound').onclick=()=>{
 autoSound=!autoSound;
 try{localStorage.setItem(autoSoundKey,autoSound?'on':'off');}catch{}
 video.muted=!autoSound;
 reflectAutoSound();
 reflectPlayback();
 if(autoSound){userPaused=false;attemptPlayback();}
};

function reflectPlayback(){
 $('play').textContent=video.paused?'Play':'Pause';
 $('play').setAttribute('aria-label',video.paused?'Play intro':'Pause intro');
 $('sound').title=video.muted?'Unmute intro':'Mute intro';
 $('sound').setAttribute('aria-pressed',String(!video.muted));
}
function attemptPlayback(){
 if(userPaused||!inView||document.hidden)return;
 video.play().catch(error=>{
  if(error.name==='NotAllowedError'&&!video.muted&&!userPaused&&inView){
   video.muted=true;
   reflectPlayback();
   video.play().catch(reflectPlayback);
  }else reflectPlayback();
 });
}
const sources={mobile:'assets/video/city-mobile.mp4',desktop:'assets/video/city-desktop.mp4'};
let fallbackUsed=false;
let pendingTime=0;
function loadFormat(next, position=0){
 format=next;
 pendingTime=position;
 video.src=sources[next];
 video.load();
 attemptPlayback();
}
function chooseFormat(){
 const next=portrait.matches?'mobile':'desktop';
 if(format===next)return;
 fallbackUsed=false;
 loadFormat(next,video.currentTime||0);
}
video.addEventListener('loadedmetadata',()=>{
 if(pendingTime>0){video.currentTime=Math.min(pendingTime,video.duration-.05);pendingTime=0;}
});
video.addEventListener('error',()=>{
 if(!fallbackUsed){fallbackUsed=true;loadFormat(format==='mobile'?'desktop':'mobile',pendingTime||video.currentTime||0);}
 else {userPaused=true;reflectPlayback();$('play').textContent='Retry video';}
});
video.onplay=video.onpause=video.onvolumechange=reflectPlayback;
reflectPlayback();
chooseFormat();
if(portrait.addEventListener)portrait.addEventListener('change',chooseFormat);
else portrait.addListener(chooseFormat);
reduce.addEventListener('change',event=>{
 if(event.matches){userPaused=true;video.pause();}
});
$('play').onclick=()=>{
 if(video.error){userPaused=false;fallbackUsed=false;loadFormat(portrait.matches?'mobile':'desktop');return;}
 userPaused=!video.paused;
 if(userPaused)video.pause();else attemptPlayback();
};
$('sound').onclick=()=>{video.muted=!video.muted;reflectPlayback();if(!video.muted){userPaused=false;attemptPlayback();}};
$('replay').onclick=()=>{pendingTime=0;video.currentTime=0;userPaused=false;attemptPlayback();};
$('skip-film').onclick=()=>video.pause();
$('visit').onclick=()=>{
 video.pause();openLab(activeLab);
 $('districts').scrollIntoView({behavior:reduce.matches?'auto':'smooth'});
};
if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{
 inView=entry.isIntersecting;if(inView)attemptPlayback();else video.pause();
},{threshold:.35}).observe(video);
document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause();else attemptPlayback();});
function el(tag,text,cls){const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;}
function control(text,fn,selected){
 const n=el('button',text,'btn option');n.type='button';if(selected!==undefined)n.setAttribute('aria-pressed',String(selected));n.onclick=fn;return n;
}
function out(){const node=el('output','','status');node.setAttribute('aria-live','polite');$('lab').append(node);return node;}
function append(...nodes){$('lab').append(...nodes);}
function logic(){
 let a=1,b=1,mode='XOR';const row=el('div','','row'),gate=el('div','','row');
 append(el('p','Change a bit or swap the gate. Both input states are discrete choices: 0 or 1.'),row,gate);
 const status=out(),table=el('table','','matrix');append(table);
 function render(){
  const calculate=(x,y)=>mode==='XOR'?x^y:mode==='AND'?x&y:x|y;
  row.replaceChildren(control('Input A = '+a,()=>{a^=1;render();},Boolean(a)),control('Input B = '+b,()=>{b^=1;render();},Boolean(b)));
  gate.replaceChildren(...['XOR','AND','OR'].map(k=>control(k,()=>{mode=k;render();},mode===k)));
  status.textContent=mode+'('+a+', '+b+') = '+calculate(a,b)+'\n'+({XOR:'Exactly one input must be 1.',AND:'Both inputs must be 1.',OR:'At least one input must be 1.'}[mode]);
  table.replaceChildren();const header=table.createTHead().insertRow();
  for(const title of ['A','B',mode]){const th=el('th',title);th.scope='col';header.append(th);}
  const body=table.createTBody();for(const [x,y] of [[0,0],[0,1],[1,0],[1,1]]){
   const tr=body.insertRow();if(x===a&&y===b)tr.style.background='#32534f';
   for(const n of [x,y,calculate(x,y)])tr.insertCell().textContent=n;
  }
 }render();
}
function sets(){
 let copper=true,circle=true;const row=el('div','','row');
 append(el('p','Give this object a material and shape. Its properties decide which collection it belongs to.'),row);
 const status=out();
 function render(){
  row.replaceChildren(control(copper?'Copper':'Ceramic',()=>{copper=!copper;render();},copper),control(circle?'Circle':'Square',()=>{circle=!circle;render();},circle));
  const belongs=[copper?'Copper set':'',circle?'Circle set':''].filter(Boolean);
  status.textContent='Membership: '+(belongs.join(' and ')||'neither set')+'\nIntersection: '+(copper&&circle?'yes, it satisfies both rules.':'no, both rules must hold.');
 }render();
}
function relations(){
 let person=true,project=true;const row=el('div','','row');append(el('p','Follow two separate relations: Aleeha knows Python, and Python is used in the Forecasting project.'),row);
 const status=out();function render(){
  row.replaceChildren(control('Aleeha → Python',()=>{person=!person;render();},person),control('Python → Forecasting',()=>{project=!project;render();},project));
  status.textContent=person&&project?'Aleeha → Python → Forecasting\nThe two links compose into a project match.':'No match through Python.\nComposition needs both links with the same middle item.';
 }render();
}
function probability(){
 let blue=3,white=2,draws=0,hits=0;const row=el('div','','row'),tokens=el('div','','tokens'),experiment=el('div','','row');
 append(el('p','The draw is uniform and the ball is replaced after each draw. Change the bowl and compare theoretical and observed probability.'),row,tokens,experiment);
 const status=out();
 function render(note=''){
  row.replaceChildren(control('Add blue',()=>{if(blue+white<12){blue++;draws=0;hits=0;render();}}),control('Add ivory',()=>{if(blue+white<12){white++;draws=0;hits=0;render();}}),control('Reset bowl',()=>{blue=3;white=2;draws=0;hits=0;render();}));
  tokens.replaceChildren(...Array.from({length:blue+white},(_,i)=>el('span','',i<blue?'token blue':'token')));
  tokens.setAttribute('aria-label',blue+' blue and '+white+' ivory balls');
  status.textContent='P(blue) = '+blue+'/'+(blue+white)+' = '+(100*blue/(blue+white)).toFixed(1)+'%\nObserved: '+(draws?hits+'/'+draws:'no draws yet')+(note?'\n'+note:'');
 }
 function sample(count){
  let drawnBlue=false;for(let i=0;i<count;i++){drawnBlue=Math.random()*(blue+white)<blue;if(drawnBlue)hits++;draws++;}
  render(count===1?'Drew '+(drawnBlue?'blue.':'ivory.'):'Ran '+count+' draws.');
 }
 experiment.append(control('Draw one',()=>sample(1)),control('Run 50 draws',()=>sample(50)));render();
}
function graphRoute(edges,start,finish){
 const queue=[[start]],seen=new Set([start]);
 while(queue.length){const path=queue.shift(),last=path.at(-1);if(last===finish)return path;
  for(const [a,b] of edges){const next=a===last?b:b===last?a:null;if(next&&!seen.has(next)){seen.add(next);queue.push([...path,next]);}}
 }return null;
}
function graphs(){
 const edges=[['A','B'],['B','D'],['A','C'],['C','D']],active=edges.map(()=>true);
 const row=el('div','','row');append(el('p','Switch a rail link off to simulate a closure. The network searches for a route with the fewest links from A to D.'),row);
 const canvas=el('canvas','','graph-board');
 canvas.width=560;canvas.height=250;canvas.setAttribute('aria-label','Rail graph with A, B, C, D and active links');
 append(canvas);
 const status=out();
 function render(){
  row.replaceChildren(...edges.map(([a,b],i)=>control(a+'–'+b+(active[i]?' open':' closed'),()=>{active[i]=!active[i];render();},active[i])));
  const path=graphRoute(edges.filter((_,i)=>active[i]),'A','D');
  const g=canvas.getContext('2d'),xy={A:[65,125],B:[280,55],C:[280,196],D:[495,125]};
  g.clearRect(0,0,560,250);
  edges.forEach(([a,b],i)=>{
   const hit=path?.some((v,j)=>j>0&&((v===b&&path[j-1]===a)||(v===a&&path[j-1]===b)));
   g.strokeStyle=active[i]?(hit?'#96efd2':'#708b94'):'#e98177';g.lineWidth=hit?6:3;
   g.setLineDash(active[i]?[]:[8,7]);g.beginPath();g.moveTo(...xy[a]);g.lineTo(...xy[b]);g.stroke();g.setLineDash([]);
  });
  for(const [name,[x,y]] of Object.entries(xy)){
   g.beginPath();g.arc(x,y,21,0,Math.PI*2);g.fillStyle='#305362';g.fill();g.strokeStyle='#d7eee9';g.stroke();
   g.fillStyle='#fff2dd';g.font='700 19px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(name,x,y);
  }
  status.textContent=path?'Route: '+path.join(' → ')+'\n'+(path.length-1)+' links. Each open rail is a graph edge.':'No route. A and D are in separate connected components.';
 }render();
}
const labs=[null,logic,sets,relations,probability,graphs];
function openLab(index,record=true){
 activeLab=index;const [,key,label,title]=acts[index];
 $('lab').replaceChildren(el('p',label,'chapter'),el('h3',title));
 [...$('tabs').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i+1===index)));
 labs[index]();
 if(record){progressState.add(key);progress();syncProgress(key);}

}
acts.slice(1).forEach((act,i)=>$('tabs').append(control(act[2],()=>openLab(i+1),i===0)));
document.querySelectorAll('[data-stop]').forEach(button=>button.onclick=()=>{
 const time=Number(button.dataset.stop);
 if(video.readyState>=1)video.currentTime=time;else pendingTime=time;
 video.closest('.film').scrollIntoView({behavior:reduce.matches?'auto':'smooth'});
 userPaused=false;
 attemptPlayback();
});
document.querySelectorAll('[data-room]').forEach(button=>button.onclick=()=>openLab(Number(button.dataset.room)));
openLab(activeLab,false);progress();syncProgress();
