const timeline = [
  {year:2025, title:'Lead Designer at Acme'},
  {year:2022, title:'Senior UX at Nova Labs'},
  {year:2018, title:'Product Designer, freelancer'}
];
const list = document.getElementById('timeline-list');
timeline.forEach(ev=>{const li=document.createElement('li');li.innerHTML=`<strong>${ev.year}</strong> — ${ev.title}`;list.appendChild(li)});
const skills = ['UX Design','Prototyping','Illustration','Figma','Research'];
const skillsEl = document.getElementById('skills');skills.forEach(s=>{const sp = document.createElement('span');sp.textContent=s;skillsEl.appendChild(sp)});
