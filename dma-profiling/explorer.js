'use strict';
const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
const icon = name => '<i class="ph-bold ph-' + name + '" aria-hidden="true"></i>';

const by = (array, project) => [...new Set(array.map(project))];
const plain = str => String(str).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"','&quot;');
const brands = {
  google: '<svg viewBox="0 0 24 24"><path fill="#4285f4" d="M22.6 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.94c-.26 1.36-1.04 2.51-2.21 3.29v2.76h3.57c2.09-1.92 3.3-4.75 3.3-8.06Z"/><path fill="#34a853" d="M12 23c2.97 0 5.46-.99 7.29-2.69l-3.57-2.76c-.99.66-2.25 1.05-3.72 1.05-2.86 0-5.29-1.93-6.16-4.53H2.16v2.85A11 11 0 0 0 12 23Z"/><path fill="#fbbc05" d="M5.84 14.07a6.6 6.6 0 0 1 0-4.14V7.08H2.16a11 11 0 0 0 0 9.84Z"/><path fill="#ea4335" d="M12 5.4c1.61 0 3.05.55 4.18 1.63l3.14-3.14A10.54 10.54 0 0 0 12 1a11 11 0 0 0-9.84 6.08l3.68 2.85A6.52 6.52 0 0 1 12 5.4Z"/></svg>',
  amazon: 'a', apple: icon('apple-logo'), booking: 'B.', meta: icon('meta-logo'), tiktok: icon('tiktok-logo'), linkedin: 'in'
};
const brand = key => '<span class="brandicon '+key+'" aria-hidden="true">'+brands[key]+'</span>';
const compact = {activity:'Browsing', search:'Searches', social:'Contacts', outside:'Partner data',
  recommend:'Suggestions', connect:'Find people', ad:'Ad targeting', recruit:'Recruiting', order:'Rank results', offers:'Offers', identity:'Profile', safety:'Safety checks'};
const slots = {input: signals, company: platforms, use: purposes};
const state = {input:'', company:'', use:'', view:'flow'};
const paths = [];
const nodes = [];
const H = 416;

function selected(row, filters) {
  return (!filters.input || row.inputs.includes(filters.input)) &&
    (!filters.company || row.platform === filters.company) && (!filters.use || row.purpose === filters.use);
}
const rowsFor = filters => examples.filter(row => selected(row,filters));
function nextFilters(group,key) {
  const next = {...state, [group]:state[group] === key ? '' : key};
  if (rowsFor(next).length) return next;
  return {company:'', input:'', use:'', view:state.view, [group]:key};
}
function setFilters(filters) {
  Object.assign(state,filters);
  render();
}

function related(row,group,key) {
  return group==='input' ? row.inputs.includes(key) : group==='company' ? row.platform===key : row.purpose===key;
}
function highlight(rows) {
  const active = rows.length !== examples.length;
  for (const {element,group,key} of nodes) {
    const hit = rows.some(r => related(r,group,key));
    element.classList.toggle('current',active && hit);
    element.classList.toggle('faded',active && !hit);
  }
  for (const {element,group,key,company} of paths) {
    const hit = rows.some(r => related(r,group,key) && r.platform===company);
    element.classList.toggle('current',active && hit);
    element.classList.toggle('faded',active && !hit);
  }
}

// Equal-width links represent presence. Separate ports keep shared ends legible.
function buildMap() {
  const connections = [];
  const columns = {};
  for(const [group,labels] of Object.entries(slots)) {
    const keys=Object.keys(labels);
    columns[group] = {};
    for (const [index,key] of keys.entries()) {
      const [name,symbol] = labels[key];
      const button=document.createElement('button');
      const y=(index+.5)*H/keys.length;
      const info={element:button,group,key,y};
      columns[group][key] = info;
      nodes.push(info);
      button.type='button';
      button.className='node '+group;
      button.style.top=(100*y/H)+'%';
      button.style.height=(group==='company'? 78:84)/keys.length+'%';
      const caption = compact[key] ? '<span class="long-label">'+plain(name)+'</span><span class="compact-label">'+compact[key]+'</span>' : '<span>'+plain(name)+'</span>';
      button.innerHTML=(group==='company'?brand(key):icon(symbol))+caption;
      button.setAttribute('aria-label',name);
      button.addEventListener('click',()=>setFilters(nextFilters(group,key)));
      button.addEventListener('pointerenter',e=>{
        if(e.pointerType==='mouse' && state[group]!==key) highlight(rowsFor(nextFilters(group,key)));
      });
      button.addEventListener('pointerleave',()=>highlight(rowsFor(state)));
      $('#'+group).append(button);
    }
  }
  for (const [id,group] of [['left','input'],['right','use']]) {
    const outer=Object.values(columns[group]);
    const centre=Object.values(columns.company);
    for(const a of outer) for(const b of centre) {
      if(examples.some(r=>r.platform===b.key && related(r,group,a.key))) {
        connections.push({id,a,b});
      }
    }
    const pairs=connections.filter(p=>p.id===id);
    const ports=(p,axis)=>{
      const item=p[axis];
      const peers=pairs.filter(q=>q[axis]===item);
      const gap=Math.min(8,35/peers.length);
      item.mark=Math.max(item.mark||18,peers.length*gap+1);
      const height = H*(axis==='a' ? .84 : .78)/(axis==='a'?outer.length:centre.length);
      item.element.style.setProperty('--mark',(item.mark/height*100)+'%');
      return (item.y+(peers.indexOf(p)-(peers.length-1)/2)*gap).toFixed(2);
    };
    for(const p of pairs) {
      let start=ports(p,'a'),end=ports(p,'b');
      if(group==='use') [start,end]=[end,start];
      const element=document.createElementNS('http://www.w3.org/2000/svg','path');
      element.setAttribute('d','M0 '+start+' C133 '+start+' 167 '+end+' 300 '+end);
      element.setAttribute('class','ribbon');
      element.setAttribute('stroke-width','5.2');
      $('#'+id).append(element);
      paths.push({element,group,key:p.a.key,company:p.b.key});
    }
  }
  for(const [key,[name]] of Object.entries(platforms)) $('#platform').add(new Option(name,key));
}

function render() {
  const rows=rowsFor(state);
  const filtered=!!(state.input || state.company || state.use);
  const map=state.view==='flow';
  $('#flow').hidden=!map;
  $('#platform').value=state.company;
  $('#flowButton').setAttribute('aria-pressed',map);
  $('#tableButton').setAttribute('aria-pressed',!map);
  $('.reset').hidden=!filtered;
  $('#guide-text').hidden=!map||filtered;
  $('#evidence').hidden=map&&!filtered;
  const pieces=Object.keys(slots).filter(group=>state[group]).map(group=>slots[group][state[group]][0]);
  const count=rows.length+' example'+(rows.length===1?'':'s');
  $('#selection').textContent=filtered?pieces.join(' · ')+' — '+count:'';
  $('.guide').hidden=!map&&!filtered;
  $('#matches').textContent=filtered?'Matching examples':'All '+count;
  for(const {element,group,key} of nodes) {
    element.classList.toggle('pinned',state[group]===key);
    element.setAttribute('aria-pressed',state[group]===key);
  }
  highlight(rows);
  $('#enter-story').hidden = !state.company;
  if(state.company) $('#enter-story').innerHTML=brand(state.company)+' Follow Luka on '+({apple:'the App Store',meta:'Instagram'}[state.company] || platforms[state.company][0]);
  $('#results').innerHTML='<table><thead><tr><th scope="col">Service</th><th scope="col">Data used</th><th scope="col">How it works</th></tr></thead><tbody>'+
    rows.map(r=>'<tr><td><strong>'+plain(r.service)+'</strong><small>'+plain(purposes[r.purpose][0])+'</small></td><td>'+plain(r.observed)+'</td><td><strong>'+plain(r.method)+'</strong><p>'+plain(r.detail)+'</p></td></tr>').join('')+'</tbody></table>';
}
function csv(lines){
  return lines.map(row=>row.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\r\n')+'\r\n';
}
function download(name,lines) {
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff',csv(lines)],{type:'text/csv;charset=utf-8;'}));
  link.download=name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(()=>URL.revokeObjectURL(link.href),2000);
}
function dataRows(rows) {
  return [['Gatekeeper','Platform','Service','Data categories','Observed data','Method','Purpose','Explanation','Source year','Page or section','Source URL'],
    ...rows.map(r=>[r.gatekeeper,platforms[r.platform][0],r.service,r.inputs.map(i=>signals[i][0]).join(' | '),r.observed,r.method,purposes[r.purpose][0],r.detail,r.year||'Undated',r.pages,r.url])];
}
function sourceRows(list){
  return [['Gatekeeper','Year','Document','Format','Source URL','Coverage'],
    ...list.map(s=>[s.gatekeeper,s.year||'Undated',s.title,s.year?'PDF':'HTML',s.url,s.note])];
}
$('#flowButton').onclick=()=>setFilters({view:'flow'});
$('#tableButton').onclick=()=>setFilters({view:'table'});
$('#platform').onchange=event=>setFilters({input:'',company:event.target.value,use:''});
$('.reset').onclick=()=>setFilters({input:'',company:'',use:''});
$('#export').onclick=()=>download('profiling-examples.csv',dataRows(rowsFor(state)));
const theme=$('#theme');
function applyTheme(dark) {
  if(dark) document.documentElement.dataset.theme='dark';
  else delete document.documentElement.dataset.theme;
  theme.setAttribute('aria-checked',String(dark));
}
applyTheme(document.documentElement.dataset.theme==='dark');
theme.onclick=()=>{
  const dark=document.documentElement.dataset.theme!=='dark';
  applyTheme(dark);
  try{localStorage.setItem('fuso-theme',dark?'dark':'light');}catch{}
};
window.matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',event=>{
  try{if(localStorage.getItem('fuso-theme'))return;}catch{}
  applyTheme(event.matches);
});
const menu=$('.nav-toggle');
function openMenu(open) {
  menu.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open);
  $('.links').classList.toggle('open',open);
}
menu.onclick=()=>openMenu(menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',event=>{if(!menu.contains(event.target))openMenu(false)});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){openMenu(false);menu.focus()}
});
function activeSection(){
  const active=window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-2?'#method':
    $('#method').getBoundingClientRect().top<=125?'#method':
    $('#explorer').getBoundingClientRect().top<=125?'#explorer':'#journeys';
  for(const link of $$('.links a')) {
    if(link.getAttribute('href')===active) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
buildMap();
render();

activeSection();
window.addEventListener('scroll',activeSection,{passive:true});
window.addEventListener('resize',activeSection);
