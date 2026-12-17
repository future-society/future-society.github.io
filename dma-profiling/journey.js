'use strict';
const session = {key:'meta', n:0, changed:false};
const story = $('#journeys'), pin=$('.pinned-story'), profile=$('#profile');
const apps=$('.app-choices'), ticks=$('#ticks');
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
const moveTo = y => window.scrollTo({top:Math.max(0,y),behavior:'instant'});
const storyStart = () => story.getBoundingClientRect().top+window.scrollY-$('nav').getBoundingClientRect().height;
const stride = () => Math.max(1,(story.offsetHeight-pin.offsetHeight)/(tripLength-1));
const scrollStep = () => Math.max(0,Math.min(tripLength-1,Math.round((window.scrollY-storyStart())/stride())));
const titleText = step => step[0].replace('|','');
const recordPairs = step => [0,3,6].map(i=>step[2].slice(i,i+3));
const nextKey = key=>storyKeys[(storyKeys.indexOf(key)+1)%storyKeys.length];
const anchorPositions = {
  meta:[.80,.61,.80,.74,.49], tiktok:[.87,.65,.41,.68,.81], booking:[.30,.39,.54,.25,.66],
  google:[.64,.38,.63,.47,.63], amazon:[.27,.45,.78,.28,.52], apple:[.42,.60,.47,.61,.41], linkedin:[.71,.42,.68,.29,.45]
};
function pulse(el,frames,duration=360,delay=0) {
  if(!reduceMotion.matches && el.animate) {
    el.getAnimations().forEach(a=>a.cancel());
    el.animate(frames,{duration,delay,easing:'cubic-bezier(.18,.7,.23,1)',fill:'backwards'});
  }
}
function connect(){
  const area=$('.stage').getBoundingClientRect();
  const phone=$('.device').getBoundingClientRect();
  const notification=$('.insights').getBoundingClientRect();
  const x=phone.right-area.left, end=notification.left-area.left;
  const y=phone.top-area.top+phone.height*anchorPositions[session.key][session.n];
  const ey=notification.top-area.top+$('#capture').offsetHeight*.34;
  const mid=(x+end)/2;
  const path=`M${x},${y} C${mid+20},${y} ${mid-20},${ey} ${end},${ey}`;
  $$('#connector path').forEach(p=>p.setAttribute('d',path));
  $$('#connector circle').forEach((circle,i)=>{
    circle.setAttribute('cx',i?end:x);
    circle.setAttribute('cy',i?ey:y);
  });
}
function updateProfile() {
  const {key,n,changed}=session;
  const data=traceAt(key,n,changed);
  const count=data.length;
  $('#profile-count').textContent=count;
  $('#profile-app').textContent=journeys[key].name+' · '+count+' '+(count===1?'event':'events');
  $('#history-list').innerHTML=data.map((step,i)=>`<article class="history-row">
    <button data-frame="${i}"><b>${i+1}</b><span>${titleText(step)}</span>${icon('caret-right')}</button>
    <p>${recordPairs(step).map(([,k,v])=>`<span>${k}: <b>${v}</b></span>`).join('')}</p>
    <p><strong>Possible inference</strong> ${step[3]}</p></article>`).join('');
  $('#open-profile').setAttribute('aria-label','View Luka’s '+journeys[key].name+' profile, '+count+' recorded '+(count===1?'event':'events'));
}
function showFrame(n,transition='scroll') {
  const direction=n<session.n?-1:1;
  session.n=n;
  const {key,changed}=session;
  const trip=journeys[key], canChange=n===trip.choice;
  const current=stepAt(key,n,changed);
  const [first,last]=current[0].split('|');
  $('#story-text').innerHTML=`<h1>${first}<span>${last}</span></h1><p>${current[1]}</p>`;
  const experiment=$('#experiment');
  experiment.hidden=!canChange;
  experiment.innerHTML=icon(changed?'arrow-clockwise':'arrow-counter-clockwise')+(changed?trip.restore:trip.change);
  $('#tap').setAttribute('aria-label',canChange?experiment.textContent:n===tripLength-1?'View journey summary':'Next step');
  $('.screen').innerHTML=phoneMarkup(key,n,changed);
  $('#capture').innerHTML=`<div class="capture-head">${logo(key)} <b>${trip.name}</b><span>Simulation</span></div>
    <div class="observed"><h3>${icon('database')} Data captured</h3>
    <dl>${recordPairs(current).map(([ico,k,v])=>`<div><dt>${icon(ico)}${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>
    <div class="inference"><h3>${icon('brain')} Possible inference</h3><p>${current[3]}</p></div>`;
  updateProfile();
  $('#position').textContent=`${n+1} / ${tripLength}`;
  $$('#ticks button').forEach((el,i)=>{
    el.classList.toggle('passed',i<n);
    el.setAttribute('aria-pressed',String(i===n));
    el.setAttribute('aria-label',`Step ${i+1}. ${titleText(stepAt(key,i,changed))}`);
  });
  $('#prev').disabled=n===0;
  const lastFrame=n===tripLength-1;
  $('#next').textContent=lastFrame?'See recap':'Next step';
  $('.scroll-hint span').textContent=lastFrame?'Scroll for recap':'Scroll to continue';
  $('#finish-title').textContent=trip.name+' at a glance';
  $('#finish-text').textContent=outcomes[key][Number(changed)];
  const other=nextKey(key);
  $('#another').innerHTML=logo(other)+' Try '+journeys[other].name;
  connect();
  pulse($('.pulse'),[{strokeDashoffset:1.2,opacity:1},{strokeDashoffset:0,opacity:1},{strokeDashoffset:-1,opacity:0}],550);
  pulse($('#capture'),[{opacity:.18,transform:'translateY(14px) scale(.975)'},{opacity:1,transform:'none'}],380,60);
  pulse($('#story-text'),[{opacity:.4,transform:`translateY(${8*direction}px)`},{opacity:1,transform:'none'}],280);
  if(transition==='scroll'){
    const frame = $('.mock');
    const elements=Array.from(frame.children).filter(el=> !el.matches('.status-bar,.home-stroke,.ig-head,.stories,.ig-bar,.tt-bar,.generic-bar,.bk-head,.az-head,.az-bar,.in-head'));
    const distance=key==='tiktok'?direction*88:direction*16;
    elements.forEach(el=>pulse(el,[{opacity:.32,translate:`0 ${distance}%`},{opacity:1,translate:'0 0'}],340));
  }
}
function goToStep(i) {
  const n=Math.max(0,Math.min(tripLength-1,i));
  moveTo(storyStart()+n*stride());
  showFrame(n);
}
function switchApp(key) {
  session.key=key;
  session.changed=false;
  const button=$('#app-'+key);
  $$('.app-choices button').forEach(el=>el.setAttribute('aria-pressed',String(el===button)));
  apps.scrollLeft=button.offsetLeft-(apps.clientWidth-button.offsetWidth)/2;
  moveTo(storyStart());
  showFrame(0,'switch');
}
function forward(){
  if(session.n===tripLength-1){
    moveTo($('#finish').getBoundingClientRect().top+window.scrollY-$('nav').offsetHeight);
    $('#summary').focus({preventScroll:true});
  }else goToStep(session.n+1);
}
function toggleChoice(){
  session.changed=!session.changed;
  showFrame(session.n,'choice');
}
function openProfile(){
  profile.showModal();
  profile.scrollTop=0;
  document.documentElement.classList.add('profile-open');
}
profile.addEventListener('close',()=>document.documentElement.classList.remove('profile-open'));
profile.addEventListener('click',e=>{
  if(e.target===profile){
    const bounds=profile.getBoundingClientRect();
    if(e.clientX<bounds.left||e.clientX>bounds.right||e.clientY<bounds.top||e.clientY>bounds.bottom)profile.close();
  }
});
$('#open-profile').onclick=openProfile;
$('#summary').onclick=openProfile;
$('#close-profile').onclick=()=>profile.close();
$('#history-list').onclick=e=>{
  const btn=e.target.closest('button');
  if(!btn) return;
  profile.close();
  goToStep(Number(btn.getAttribute('data-frame')));
  $('#next').focus({preventScroll:true});
};
$('#experiment').onclick=toggleChoice;
$('#tap').onclick=()=>session.n===journeys[session.key].choice?toggleChoice():forward();
$('#prev').onclick=()=>goToStep(session.n-1);
$('#next').onclick=forward;
$('.scroll-hint').onclick=forward;
$('#another').onclick=()=>switchApp(nextKey(session.key));
$('#replay').onclick=()=>switchApp(session.key);
$('#enter-story').onclick=()=>switchApp(state.company);
for (const key of storyKeys){
  const btn=document.createElement('button');
  btn.id='app-'+key;
  btn.innerHTML=logo(key)+'<span>'+journeys[key].name+'</span>';
  btn.setAttribute('aria-pressed',String(key===session.key));
  btn.onclick=()=>switchApp(key);
  apps.append(btn);
}
for(let i=0;i<tripLength;i++){
  const btn=document.createElement('button');
  btn.onclick=()=>goToStep(i);
  ticks.append(btn);
}
$('.pulse').setAttribute('pathLength','1');
function readScroll(){
  const n=scrollStep();
  if(n!==session.n)showFrame(n);
}
let queued=false;
window.addEventListener('scroll',()=>{
  if(queued)return;
  queued=true;
  window.requestAnimationFrame(()=>{queued=false;readScroll()});
},{passive:true});
window.addEventListener('resize',()=>{readScroll();connect()});
window.addEventListener('pageshow',()=>{readScroll();connect()});
window.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||profile.open||window.scrollY>storyStart()+4*stride()+5)return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault();
    const delta=e.key==='ArrowRight'?1:-1;
    if(apps.contains(document.activeElement)){
      const nextApp=storyKeys[(storyKeys.indexOf(session.key)+delta+storyKeys.length)%storyKeys.length];
      switchApp(nextApp);$('#app-'+nextApp).focus({preventScroll:true});
    } else if(delta>0)forward(); else goToStep(session.n-1);
  }
});
showFrame(scrollStep(),'initial');
if(document.fonts)document.fonts.ready.then(connect);
