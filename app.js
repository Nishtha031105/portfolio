const D = window.PORTFOLIO;
const COLORS = ['#ffd6e7','#d7ecff','#fff3a8','#c9f2dc','#e6d9ff','#ffe0c2'];
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const chips = (a, cls='chip') => a.map(t => `<span class="${cls}">${esc(t)}</span>`).join('');
const head = (t, s) => `<h2>${t}</h2><p class="sub">${s}</p>`;

const SECTIONS = [
  { id:'hello', label:'Hello!', color:'#ffd6e7', render: () => `
    <div class="hero">
      <div class="hero-text">
        <p class="hello">✎ Welcome to my slambook</p>
        <h1>Hi, I'm <mark>${esc(D.nickname)}</mark>.</h1>
        <p class="hand" style="font-size:30px;margin-bottom:12px">${esc(D.role)}</p>
        <p class="lede">${esc(D.tagline)}</p>
        <div class="cta">
          <a class="btn primary" href="#projects">See my work</a>
          <a class="btn" href="#contact">Sign my slambook</a>
        </div>
      </div>
      <div class="polas">
        <div class="pola p1"><i class="tape"></i><img src="${D.photos.main}" alt="Portrait of ${esc(D.name)}"><span>that's me :)</span></div>
        <div class="pola p2"><img src="${D.photos.second}" alt="${esc(D.name)} smiling"><span>${esc(D.location)}</span></div>
      </div>
    </div>
    <div class="slam">${D.slam.map(([q,a]) => `<div class="qa"><div class="q">${esc(q)}</div><div class="a">${esc(a)}</div></div>`).join('')}</div>`},

  { id:'experience', label:'Experience', color:'#d7ecff', render: () =>
    head("Where I've worked",'Experience') +
    D.experience.map(e => `<article class="entry"><h3>${esc(e.title)} <mark>@ ${esc(e.company)}</mark></h3>
      <p class="when">${esc(e.when)}</p><ul>${e.points.map(p=>`<li>${esc(p)}</li>`).join('')}</ul>
      <div class="chips">${chips(e.tags||[])}</div></article>`).join('')},

  { id:'projects', label:'Projects', color:'#fff3a8', render: () =>
    head("Things I've made",'Projects') +
    `<div class="grid">${D.projects.map((p,i)=>`<article class="card" style="--c:${p.color||COLORS[i%COLORS.length]}">
      <i class="tape"></i><span class="emoji">${p.emoji||'✨'}</span><h3>${esc(p.name)}</h3><p>${esc(p.blurb)}</p>
      <ul>${(p.points||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
      <div class="chips">${chips(p.stack||[])}</div>
      ${p.link?`<a class="btn" href="${esc(p.link)}" target="_blank" rel="noopener">View on GitHub ↗</a>`:''}</article>`).join('')}</div>`},

  { id:'skills', label:'Skills', color:'#c9f2dc', render: () =>
    head('My toolkit','Skills') +
    Object.entries(D.skills).map(([g,list],gi)=>`<div class="skillrow"><h3>${esc(g)}</h3><div class="stickers">${
      list.map((s,i)=>`<span class="sticker" style="--c:${COLORS[(gi+i)%COLORS.length]}">${esc(s)}</span>`).join('')}</div></div>`).join('')},

  { id:'wins', label:'Wins', color:'#e6d9ff', render: () =>
    head('Gold stars','Achievements') +
    `<div class="wins">${D.achievements.map(a=>`<div class="win"><span class="ic">${a.icon}</span><div><h3>${esc(a.title)}</h3><p>${esc(a.text)}</p></div></div>`).join('')}</div>`},

  { id:'contact', label:'Sign it', color:'#ffe0c2', render: () => `
    ${head('Sign my slambook','Contact')}
    <form id="sign">
      <label>Your name<input name="n" required autocomplete="name"></label>
      <label>Your email<input name="e" type="email" required autocomplete="email"></label>
      <label>Leave a note<textarea name="m" required placeholder="Say hi, pitch a project, or tell me my best quality…"></textarea></label>
      <button class="btn primary" type="submit">Send it ✎</button>
    </form>
    <p class="note">This opens your email app with the note filled in, addressed to ${esc(D.links.email)}.</p>
    <div class="social">
      <a class="btn" href="${D.links.github}" target="_blank" rel="noopener">GitHub</a>
      <a class="btn" href="${D.links.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
      <a class="btn" href="${D.links.codeforces}" target="_blank" rel="noopener">Codeforces</a>
      <a class="btn" href="${D.links.leetcode}" target="_blank" rel="noopener">LeetCode</a>
    </div>`}
];

const tabs = document.getElementById('tabs'), page = document.getElementById('page');
tabs.innerHTML = SECTIONS.map(s=>`<button class="tab" data-id="${s.id}" style="--c:${s.color}">${esc(s.label)}</button>`).join('');
tabs.onclick = e => { const b = e.target.closest('.tab'); if (b) location.hash = b.dataset.id; };

function show(){
  const s = SECTIONS.find(x => x.id === location.hash.slice(1)) || SECTIONS[0];
  page.style.animation = 'none'; page.offsetHeight; page.style.animation = '';
  page.innerHTML = s.render();
  tabs.querySelectorAll('.tab').forEach(t => {
    if (t.dataset.id === s.id) t.setAttribute('aria-current','page'); else t.removeAttribute('aria-current');
  });
  document.title = `${s.label} — ${D.name}`;
  window.scrollTo(0,0);
  const f = document.getElementById('sign');
  if (f) f.onsubmit = ev => { ev.preventDefault(); const v = new FormData(f);
    location.href = `mailto:${D.links.email}?subject=${encodeURIComponent('Slambook note from '+v.get('n'))}&body=${encodeURIComponent(v.get('m')+'\n\n— '+v.get('n')+' ('+v.get('e')+')')}`; };
}
addEventListener('hashchange', show); show();