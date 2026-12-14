(()=>{
const S=window.SITE,IM=window.IMAGES,PR=window.SITE_PROJECTS,$=(s,r=document)=>r.querySelector(s);
const g=k=>{try{return localStorage.getItem(k)}catch(e){return null}},st=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let lang=g('lang')||'fa',theme=g('theme')||'dark';
const L=o=>o&&typeof o==='object'&&'fa' in o?o[lang]:o;
const T=()=>S.ui[lang],im=p=>IM.projects[p.id]||{cover:'',gallery:[]};
const ico={sun:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/></svg>',moon:'<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z"/></svg>',dl:'<svg viewBox="0 0 24 24"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 20h16"/></svg>',monitor:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',code:'<svg viewBox="0 0 24 24"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>',rocket:'<svg viewBox="0 0 24 24"><path d="M5 15c-1.5 1-2 4-2 6 2 0 5-.5 6-2M14 4c3-1 6-1 7-1 0 1 0 4-1 7l-7 7-6-6zM15 9h.01"/></svg>',mail:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>'};
function dg(lay){const rtl=lang==='fa',W=760,rh=58,gp=26,lw=120;let o=`<svg class="dg" viewBox="0 0 ${W} ${lay.length*(rh+gp)-gp}" role="img">`;
 lay.forEach(([lb,bx],i)=>{const y=i*(rh+gp),n=bx.length,bw=(W-lw-(n-1)*10)/n;
  o+=`<text class="lbl" x="${rtl?W-4:4}" y="${y+rh/2+4}" text-anchor="${rtl?'end':'start'}">${lb}</text>`;
  bx.forEach((b,j)=>{const x=rtl?W-lw-(j+1)*bw-j*10:lw+j*(bw+10);o+=`<rect x="${x.toFixed(0)}" y="${y}" width="${bw.toFixed(0)}" height="${rh}" rx="8"/><text x="${(x+bw/2).toFixed(0)}" y="${y+rh/2+4}" text-anchor="middle" font-size="${b.length<22?13:11.5}">${b}</text>`});
  if(i<lay.length-1){const cx=rtl?(W-lw)/2:lw+(W-lw)/2;o+=`<path d="M${cx} ${y+rh}v${gp}M${cx-4} ${y+rh+gp-6}l4 6 4-6"/>`}});
 return o+'</svg>'}
function head(){const u=T(),home=location.pathname.endsWith('project.html')?'index.html':'';
 return `<header class="top"><div class="w nb"><a class="lg" href="index.html"><span class="mk">AH</span><b>${u.name}</b></a><nav>${[['',u.home],['#about',u.about],['#skills',u.skills],['#projects',u.projects],['#contact',u.contact]].map(([h,t])=>`<a href="index.html${h}">${t}</a>`).join('')}</nav><div class="ctl"><div class="rw"><button class="rs" id="rs" aria-haspopup="true">${u.resume} ${ico.dl}</button><div class="mn" id="mn" hidden><a href="${(S.resumeUrl||{}).fa||'#'}" download>${u.pdfFa}</a><a href="${(S.resumeUrl||{}).en||'#'}" download>${u.pdfEn}</a></div></div><button class="ib" id="th" aria-label="theme">${theme==='dark'?ico.moon:ico.sun}</button><button class="ib lb" id="lg" aria-label="language">${lang==='fa'?'EN':'FA'}</button></div></div></header>`}
function secT(t){return `<h2 class="st"><span>${t}</span></h2>`}
function home(){const u=T(),h=IM.hero;
 const cards=PR.map(p=>`<a class="pc rv" href="project.html?p=${p.id}"><div class="pt"><span class="tg">${L(p.tag)}</span><h3>${L(p.title)}</h3><p>${L(p.summary)}</p><span class="ln">${u.view} →</span></div><div class="pi" style="${im(p).fit?'background:#fff':''}"><img loading="lazy" style="${im(p).fit?'object-fit:'+im(p).fit:''}" src="${im(p).cover}" alt="${L(p.title)}"></div></a>`).join('');
 return `<main><section class="w hero"><div class="ht rv"><span class="kk">${u.kicker}</span><h1>${u.h1a}<br>${u.h1b}</h1><p class="sb">${u.sub}</p><div class="bt"><a class="b p" href="#projects">${u.viewP} →</a><a class="b" href="#contact">${u.contactMe} ${ico.mail}</a></div><p class="op"><i></i>${u.open}</p></div><div class="devs rv"><div class="dv d1"><img src="${h[0]}" alt=""></div><div class="dv d2"><img src="${h[1]}" alt=""></div><div class="dv d3"><img src="${h[2]}" alt=""></div></div></section>
 <section class="w sec">${secT(u.doT)}<div class="g3">${u.do.map((d,i)=>`<div class="cd rv">${[ico.monitor,ico.code,ico.rocket][i]}<div><h3>${d[0]}</h3><p>${d[1]}</p></div></div>`).join('')}</div></section>
 <section class="w sec" id="projects">${secT(u.projT)}<div class="g2">${cards}</div></section>
 <section class="w sec" id="about">${secT(u.aboutT)}<div class="kv rv">${u.exp.map(e=>`<dt>${e[0]}</dt><dd>${e[1]}</dd>`).join('')}</div><p class="ap rv">${u.approach}</p></section>
 <section class="w sec" id="skills">${secT(u.skillsT)}<div class="kv rv">${u.sk.map(e=>`<dt>${e[0]}</dt><dd class="mono">${e[1]}</dd>`).join('')}</div></section>
 <section class="w sec">${secT(u.paperT)}<div class="cd pp rv"><div><h3 class="mono">Robo2D Soccer Simulation — Team Description Paper</h3><p>${u.paperD}</p><div class="bt"><a class="b p" target="_blank" rel="noopener" href="${S.paperPdf}">${u.dl}</a><a class="b" target="_blank" rel="noopener" href="${S.scholar}">Google Scholar</a></div></div></div></section>
 <section class="w sec ct" id="contact">${secT(u.contact)}<div class="rv"><h2 class="ctt">${u.contactT}</h2><a class="em mono" href="mailto:${S.email}">${S.email}</a><div class="ls"><a class="mono" href="tel:${S.phone}">${S.phone}</a><a target="_blank" rel="noopener" href="${S.telegram}">${u.tg}</a><a target="_blank" rel="noopener" href="${S.karlancer}">${u.kl}</a></div></div></section></main>`}
function project(){const u=T(),id=new URLSearchParams(location.search).get('p'),i=PR.findIndex(p=>p.id===id);
 if(i<0)return `<main class="w sec"><h1>${u.nf}</h1><a class="b p" href="index.html">${u.back}</a></main>`;
 const p=PR[i],m=im(p),pv=PR[(i+PR.length-1)%PR.length],nx=PR[(i+1)%PR.length];document.title=L(p.title)+' | '+u.name;
 const gal=(m.video?`<video controls preload="none" poster="${m.cover}" src="${m.video}"></video>`:'')+(m.gallery||[]).map(s=>`<img loading="lazy" src="${s}" alt="">`).join('');
 return `<main class="w case"><a class="back" href="index.html#projects">← ${u.back}</a><span class="tg" style="margin-inline-start:12px">${L(p.tag)}</span><h1>${L(p.title)}</h1><p class="sb">${L(p.summary)}</p>
 <dl class="meta"><div><dt>${u.role}</dt><dd>${L(p.role)}</dd></div><div><dt>${u.tech}</dt><dd class="mono">${p.tech}</dd></div><div><dt>${u.status}</dt><dd>${L(p.status)}</dd></div>${p.url?`<div><dt>&nbsp;</dt><dd><a class="b p" target="_blank" rel="noopener" href="${p.url}">${L(p.linkLabel)} ↗</a></dd></div>`:''}</dl>
 <div class="cv"><img src="${m.cover}" alt="${L(p.title)}"></div>
 <div class="bd"><h2>${u.ctx}</h2><p>${L(p.context)}</p></div>
 <div class="bd"><h2>${u.built}</h2><ul>${L(p.built).map(x=>`<li>${x}</li>`).join('')}</ul></div>
 <div class="bd"><h2>${u.dec}</h2><ul>${L(p.decisions).map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul></div>
 <div class="bd"><h2>${u.arch}</h2><div>${dg(L(p.layers))}</div></div>
 ${gal?`<div class="bd"><h2>${u.shots}</h2><div class="gal">${gal}</div></div>`:''}
 <div class="nx"><a href="project.html?p=${pv.id}">${lang==='fa'?'→':'←'} ${L(pv.title)}</a><a href="project.html?p=${nx.id}">${L(nx.title)} ${lang==='fa'?'←':'→'}</a></div></main>`}
function render(){const u=T();document.documentElement.lang=lang;document.documentElement.dir=lang==='fa'?'rtl':'ltr';document.documentElement.dataset.theme=theme;
 document.title=u.name+(document.body.dataset.page==='home'?' | '+u.kicker:document.title.split('|')[1]?'':'');
 $('#app').innerHTML=head()+(document.body.dataset.page==='home'?home():project())+`<footer class="w ft">© ${new Date().getFullYear()} ${u.name} · ${u.rights}</footer>`;
 $('#th').onclick=()=>{theme=theme==='dark'?'light':'dark';st('theme',theme);render()};
 $('#lg').onclick=()=>{lang=lang==='fa'?'en':'fa';st('lang',lang);render()};
 const R=S.resumeUrl||{};$('#rs').onclick=e=>{e.stopPropagation();if(R.fa||R.en)$('#mn').hidden=!$('#mn').hidden;else print()};document.onclick=()=>{const m=$('#mn');if(m)m.hidden=true};
 const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.08});document.querySelectorAll('.rv').forEach(e=>io.observe(e));
 document.querySelectorAll('.gal img').forEach(i=>i.onclick=()=>open(i.src,'_blank'))}
render();
})();
