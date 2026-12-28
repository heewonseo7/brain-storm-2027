const one = s => document.querySelector(s);
const all = s => Array.from(document.querySelectorAll(s));
const bar=one('.top'), menu=one('.menu');
function showMenu(open) {
  bar.classList.toggle('open',open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick=()=>showMenu(!bar.classList.contains('open'));
document.addEventListener('click',e=>{ if (!menu.contains(e.target)) showMenu(false) });
document.addEventListener('keydown',e=>{ if(e.key==='Escape' && bar.classList.contains('open')){showMenu(false);menu.focus();} });
document.addEventListener('focusin',e=>{ if (!bar.contains(e.target)) showMenu(false) });
window.addEventListener('resize',()=>showMenu(false));
const links=all('nav a'), sections=links.map(a=>one(a.hash));
function scrollState() {
  bar.classList.toggle('scrolled',scrollY>25);
  const current=sections.findIndex(s=>s.getBoundingClientRect().top<=155 && s.getBoundingClientRect().bottom>155);
  links.forEach((a,i)=>{ if(i===current) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current') });
}
addEventListener('scroll',scrollState,{passive:true});
scrollState();
const snow=one('.snow'),toggle=one('.snow-switch');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function setSnow(enabled){
  toggle.setAttribute('aria-pressed',String(enabled));
  toggle.title=enabled?'Turn snowfall off':'Turn snowfall on';
  snow.classList.toggle('off',!enabled);
}
for(let i=0;i<60;i++){
  let dot=document.createElement('b');
  dot.style.cssText='left:'+Math.random()*105+'%;--size:'+(1+Math.random()*3.9)+'px;--speed:'+(Math.random()*12+13)+'s;--delay:-'+Math.random()*25+'s';
  snow.append(dot);
}
setSnow(!reduced.matches);
toggle.onclick=()=>setSnow(snow.classList.contains('off'));
reduced.addEventListener('change',()=>setSnow(!reduced.matches));
const tabs=all('[role=tab]');
function chooseDay(el){
  tabs.forEach(t=>{
    const selected=t===el;
    t.setAttribute('aria-selected',String(selected));
    t.tabIndex=selected?0:-1;
    document.getElementById(t.getAttribute('aria-controls')).hidden=!selected;
  });
}
tabs.forEach(tab=>{
  tab.onclick=()=>chooseDay(tab);
  tab.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
    e.preventDefault();
    const t=e.key==='Home'?tabs[0]:e.key==='End'?tabs[1]:tabs[1-tabs.indexOf(tab)];
    chooseDay(t);t.focus();
  };
});
const questions=[one('#question').textContent,
 'Would you rather find a pattern in brain activity or design what it controls?',
 'What’s one everyday task you’d like to make easier for someone who can’t use their hands?',
 'What would you like to learn this weekend, and what could you teach the team?',
 'What would be the most fun thing to show in a two-minute demo?'];
let q=0;
one('#next').onclick=()=>{ q=(q+1)%questions.length;one('#question').textContent=questions[q]; };
one('#save').onclick=()=>{
  const stamps=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Brain Storm//Boston 2027//EN','CALSCALE:GREGORIAN'];
  const now=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+Z/,'Z');
  const times=[['20270219T140000Z','20270220T020000Z'],['20270220T140000Z','20270220T213000Z']];
  times.forEach(([start,end],i)=>{
    stamps.push('BEGIN:VEVENT','UID:brainstorm-boston-2027-day'+(i+1)+'@brainstormhackathon.com',
    'DTSTAMP:'+now,'DTSTART:'+start,'DTEND:'+end,
    'SUMMARY:Brain Storm BCI Hackathon 2027 - Day '+(i+1),
    'LOCATION:Boston\\, MA','DESCRIPTION:Registration required. Venue sent to confirmed guests.',
    'URL:https://luma.com/dipuv6g8','END:VEVENT');
  });
  stamps.push('END:VCALENDAR','');
  const a=document.createElement('a');
  const url=URL.createObjectURL(new Blob([stamps.join('\r\n')],{type:'text/calendar;charset=utf-8'}));
  a.href=url;a.download='Brain-Storm-2027.ics';document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),8000);
};
// Decorative signal traces, synthesized for the track illustration.
const signal=one('#signal');
for(let k=-2;k<=2;k++){
  let d='';
  for(let x=0;x<=560;x++){
    const t=x-273+6*k;
    const s=Math.sin(t*.19+k)*.54+Math.sin(t*.46)*.25+Math.cos(t*.077-k)*.28+Math.sin(t*.86)*.11;
    const amp=4.6+(66-20*Math.abs(k))*Math.exp(-t*t/3100)+9*Math.exp(-(t-112)*(t-112)/1900);
    const y=90+27*k+amp*s+2*Math.cos(t*.033);
    d+=(x?'L':'M')+x+','+y.toFixed(2);
  }
  let p=document.createElementNS('http://www.w3.org/2000/svg','path');
  p.setAttribute('d',d);p.setAttribute('stroke',k?'#389ed0':'#142e45');
  p.setAttribute('opacity',k?1-.3*Math.abs(k):1);p.setAttribute('stroke-width',k?1.5:2.35);
  signal.append(p);
}
