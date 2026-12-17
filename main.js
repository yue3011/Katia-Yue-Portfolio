{
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine=matchMedia("(pointer:fine)").matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=id=>document.getElementById(id);
const fill=(id,html)=>{const el=$(id);if(el)el.innerHTML=html;return el};

/* ===== CONTENIDO EDITABLE ===== */
// proyectos: añade aquí cada proyecto, p. ej. {t:"Nombre",c:"branding",y:"2026",s:"cup"}
const projects=[];
const experience=[
  {y:"2026 | 2025 jun — oct",t:"Operaria de línea",c:"Seat | Cupra",w:"Martorell, Barcelona",d:"Lijado de carrocerías con lijadora eléctrica e inspección de superficies para detectar y corregir defectos antes del proceso de pintura."},
  {y:"2026 abr — jun",t:"Vendedora",c:"La casa de las carcasas",w:"Barcelona",d:"Atención al cliente y venta de fundas, protectores y accesorios para móviles, con asesoramiento según el modelo de cada dispositivo."},
  {y:"2024 nov",t:"Event staff",c:"MIRA, digital arts festival",w:"Barcelona",d:"Atención al público en el puesto de realidad virtual: explicaba el funcionamiento de las gafas VR y el contenido de cada experiencia inmersiva."},
  {y:"2024 jul",t:"Event staff",c:"DAEDO",w:"Barcelona",d:"Control de acceso de los competidores, revisión de las protecciones antes de cada combate y apoyo en el montaje de la instalación."},
  {y:"2022 — 2024 feb",t:"Árbitro",c:"Fed. Catalana de taekwondo",w:"Barcelona",d:"Supervisión del marcador durante los combates para asegurar que el recuento de puntos fuera correcto y conforme al reglamento."}
];
const education=[
  {y:"2023 — actualidad",t:"Grado universitario",c:"Elisava",w:"Barcelona"},
  {y:"2021 — 2023",t:"Bachillerato — Artes",c:"Escola Proa",w:"Barcelona"},
  {y:"2017 — 2021",t:"E.S.O.",c:"Escola Mare de Déu del Carme",w:"Barcelona"}
];
const softSkills=["Creatividad","Perseverancia","Comunicación","Atención","Organización","Gestión del tiempo","Adaptabilidad","Trabajo en equipo"];
const tools=["Adobe Illustrator","Photoshop","InDesign","Figma","After Effects","AutoCAD","Miro"];
const languages=[["Castellano","nativo"],["Catalán","nativo"],["Inglés","intermedio B2"],["Chino","básico A2"]];
const others=[["PRL sector metal","Seat | Cupra"],["Carnet de conducir","B"]];
const links=[];
const terminal=[["$ ","whoami"],["","katia yue — estudiante de diseño"],["$ ","cat estudios.txt"],["","grado universitario @ elisava (2023 — actualidad)"],["$ ","ls ./software"],["","illustrator  photoshop  indesign  figma  after-effects  autocad  miro"]];
const roles=["estudiante de diseño ✿"];
const marquee=["Adobe Illustrator","✳","<i>Photoshop</i>","✿","InDesign","♡","<i>Figma</i>","✦","After Effects","☺","<i>AutoCAD</i>","✳","Miro","♡"];

/* ===== DIBUJOS DE EJEMPLO ===== */
const K="currentColor";
const art={
  cup:`<path d="M140 110 H260 L248 230 H152 Z" fill="none" stroke="${K}" stroke-width="5"/><path d="M260 135 C305 135 305 195 252 198" fill="none" stroke="${K}" stroke-width="5"/><path d="M180 92 C172 76 192 66 184 50 M220 92 C212 76 232 66 224 50" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="184" cy="168" r="4" fill="${K}"/><circle cx="216" cy="168" r="4" fill="${K}"/><path d="M190 182 Q200 190 210 182" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M120 246 H280" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`,
  web:`<rect x="70" y="56" width="260" height="190" rx="10" fill="none" stroke="${K}" stroke-width="5"/><path d="M70 84 H330" stroke="${K}" stroke-width="5"/><circle cx="88" cy="70" r="4" fill="${K}"/><circle cx="102" cy="70" r="4" fill="${K}"/><rect x="92" y="104" width="110" height="14" fill="${K}"/><rect x="92" y="126" width="74" height="7" fill="${K}" opacity=".4"/><rect x="92" y="156" width="66" height="70" fill="none" stroke="${K}" stroke-width="4"/><rect x="168" y="156" width="66" height="70" fill="${K}"/><rect x="244" y="156" width="66" height="70" fill="none" stroke="${K}" stroke-width="4" stroke-dasharray="6 6"/><path d="M265 100 l5 13 13 5 -13 5 -5 13 -5-13 -13-5 13-5z" fill="${K}"/>`,
  pix:(()=>{const m=["0011111100","0111111110","1101111011","1111111111","1110110111","1111001111","0111111110","0010000100"];let s="";m.forEach((r,y)=>[...r].forEach((c,x)=>{if(c==="1")s+=`<rect x="${120+x*16}" y="${80+y*16}" width="16" height="16" fill="${K}"/>`}));return s+`<rect x="100" y="230" width="200" height="6" fill="${K}"/>`})(),
  phone:`<rect x="146" y="34" width="108" height="232" rx="20" fill="none" stroke="${K}" stroke-width="5"/><rect x="182" y="44" width="36" height="8" rx="4" fill="${K}"/><rect x="164" y="70" width="72" height="56" rx="8" fill="${K}"/><rect x="164" y="140" width="72" height="10" rx="5" fill="none" stroke="${K}" stroke-width="3"/><rect x="164" y="160" width="52" height="10" rx="5" fill="none" stroke="${K}" stroke-width="3"/><rect x="164" y="216" width="72" height="28" rx="14" fill="${K}"/>`,
  wave:`<rect x="120" y="36" width="160" height="228" fill="none" stroke="${K}" stroke-width="5"/><circle cx="200" cy="110" r="36" fill="${K}"/><path d="M120 190 C146 166 174 214 200 190 C226 166 254 214 280 190" stroke="${K}" stroke-width="5" fill="none"/><path d="M120 222 C146 198 174 246 200 222 C226 198 254 246 280 222" stroke="${K}" stroke-width="5" fill="none"/>`,
  cloud:`<path d="M112 186 C80 186 80 136 122 136 C128 96 188 92 198 128 C214 96 274 102 274 146 C314 146 314 186 284 186Z" fill="none" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><circle cx="174" cy="158" r="5" fill="${K}"/><circle cx="222" cy="158" r="5" fill="${K}"/><path d="M188 172 Q198 180 208 172" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/><g stroke="${K}" stroke-width="5" stroke-linecap="round"><path d="M154 212 l-8 20"/><path d="M198 212 l-8 20"/><path d="M242 212 l-8 20"/></g>`
};
const dots=`<defs><pattern id="dp" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="currentColor" opacity=".22"/></pattern></defs><rect width="400" height="300" fill="url(#dp)"/>`;
const thumb=p=>`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" style="color:var(--ink)">${dots}${art[p.s]||""}</svg>`;

/* ===== RENDER ===== */
const list=$("list"),fil=$("filters");
if(list&&!projects.length){fil.remove();list.outerHTML=`<div class="empty" data-r><b>próximamente ✿</b><p class="mono">// aquí irán mis proyectos</p></div>`;$("count").textContent="00"}
else if(list){
const cats=["todos",...new Set(projects.map(p=>p.c))];
let cur="todos";
const render=()=>{
  fil.innerHTML=cats.map(c=>`<button type="button" data-c="link" aria-pressed="${c===cur}" data-k="${esc(c)}">${esc(c)}</button>`).join("");
  const ps=projects.filter(p=>cur==="todos"||p.c===cur);
  list.innerHTML=ps.map((p,i)=>`<li class="row" style="animation-delay:${i*.06}s"><a href="#trabajos" data-c="view" data-l="ver ↗" data-i="${projects.indexOf(p)}"><span class="n">(${String(projects.indexOf(p)+1).padStart(2,"0")})</span><h3>${esc(p.t)}</h3><span class="c">${esc(p.c)}</span><span class="y">${esc(p.y)}</span><span class="ar" aria-hidden="true">→</span><div class="mth" aria-hidden="true">${thumb(p)}</div></a></li>`).join("");
  $("count").textContent=String(ps.length).padStart(2,"0");
  list.classList.remove("in");void list.offsetWidth;list.classList.add("in");
};
fil.addEventListener("click",e=>{const b=e.target.closest("button");if(b){cur=b.dataset.k;render()}});
render();
}
const tlRow=(i,k)=>`<li data-r style="transition-delay:${k*.06}s"><span class="yr">${esc(i.y)}</span><div><h3>${esc(i.t)}</h3><span class="co">${esc(i.c)}</span>${i.d?`<p>${esc(i.d)}</p>`:""}</div><span class="mono">${esc(i.w)}</span></li>`;
fill("exp",experience.map(tlRow).join(""));
fill("edu",education.map(tlRow).join(""));
const lvRow=([a,b])=>`<li>${esc(a)}${b?`<span>${esc(b)}</span>`:""}</li>`;
fill("soft",softSkills.map(s=>lvRow([s])).join(""));
fill("tools",tools.map(s=>lvRow([s])).join(""));
fill("lang",languages.map(lvRow).join(""));
fill("other",others.map(lvRow).join(""));
fill("links",links.map(([n,u])=>`<li><a href="${esc(u)}" target="_blank" rel="noopener" data-c="link">${esc(n)}<span aria-hidden="true">↗</span></a></li>`).join(""));
const mqHTML=`<span>${marquee.map(m=>`<b style="font-weight:400">${m}</b>`).join("")}</span>`;
fill("mq",mqHTML.repeat(4));
if($("yr"))$("yr").textContent=new Date().getFullYear();

/* titulares divididos en palabras */
document.querySelectorAll(".split").forEach(el=>{
  const walk=n=>{[...n.childNodes].forEach(c=>{
    if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(w);return}const o=document.createElement("span");o.className="wd";const i=document.createElement("span");i.textContent=w;o.append(i);f.append(o)});c.replaceWith(f)}
    else if(c.nodeType===1&&!c.classList.contains("wd"))walk(c)})};
  walk(el);
  el.querySelectorAll(".wd>span").forEach((s,i)=>s.style.transitionDelay=(i*.045)+"s");
});

/* aparición al hacer scroll */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px"});
document.querySelectorAll("[data-r],.split").forEach(el=>reduce?el.classList.add("in"):io.observe(el));

/* reloj */
const clock=$("clock");
const tickClock=()=>{const t=new Date().toLocaleTimeString("es-ES",{timeZone:"Europe/Madrid",hour12:false});clock.textContent=`barcelona — ${t}`};
if(clock){tickClock();setInterval(tickClock,1000)}

/* terminal */
const pre=$("type");
if(pre){
const full=terminal.map(([p,t])=>p?`<b>${p}</b>${esc(t)}`:`<span class="c">${esc(t)}</span>`).join("\n");
if(reduce)pre.innerHTML=full+'\n<b>$ </b><span class="caret"></span>';
else{let li=0,ch=0;const out=[];
  const step=()=>{
    if(li>=terminal.length){pre.innerHTML=out.join("\n")+'\n<b>$ </b><span class="caret"></span>';return}
    const [p,t]=terminal[li];
    if(!p){out.push(`<span class="c">${esc(t)}</span>`);li++;ch=0;pre.innerHTML=out.join("\n")+'\n<span class="caret"></span>';setTimeout(step,320);return}
    ch++;const line=`<b>${p}</b>${esc(t.slice(0,ch))}`;pre.innerHTML=[...out,line].join("\n")+'<span class="caret"></span>';
    if(ch>=t.length){out.push(line);li++;ch=0;setTimeout(step,380)}else setTimeout(step,50+Math.random()*60)};
  const tio=new IntersectionObserver(es=>{if(es.some(x=>x.isIntersecting)){tio.disconnect();setTimeout(step,300)}},{threshold:.5});tio.observe(pre);}
}

const hero=$("hero");
if(hero){
/* nombre que se decodifica */
const glyph="abcdeghknopqrsuvxyz";
const words=document.querySelectorAll(".name [data-t]");
const settle=w=>w.innerHTML=[...w.dataset.t].map(c=>`<span class="ch">${c}</span>`).join("");
const scramble=el=>{const t=el.dataset.t;let f=0;const done=t.length*5+8;
  const tick=()=>{el.innerHTML=[...t].map((c,i)=>`<span class="ch">${f>=i*5+8?c:glyph[Math.floor(Math.random()*glyph.length)]}</span>`).join("");if(++f<=done)setTimeout(tick,30)};tick()};
words.forEach(settle);
var intro=()=>{if(!reduce)words.forEach((w,i)=>setTimeout(()=>scramble(w),i*320))};
const nameEl=document.querySelector(".name");

/* letras que se apartan del cursor */
if(!reduce&&fine)hero.addEventListener("pointermove",e=>{
  nameEl.querySelectorAll(".ch").forEach(ch=>{const r=ch.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,dx=cx-e.clientX,dy=cy-e.clientY,d=Math.hypot(dx,dy),f=Math.max(0,1-d/260);
    ch.style.transform=f?`translate(${dx/d*f*18}px,${dy/d*f*18}px) rotate(${dx/d*f*6}deg)`:""})});
hero.addEventListener("pointerleave",()=>nameEl.querySelectorAll(".ch").forEach(ch=>ch.style.transform=""));

/* rol que se escribe y se borra */
const roleEl=$("role");
if(roleEl)roleEl.textContent=roles[0];
if(!reduce&&roles.length>1){let ri=0,ci=roles[0].length,del=true;
  const rt=()=>{if(del){ci--;if(ci<=0){del=false;ri=(ri+1)%roles.length}}else{ci++;if(ci>=roles[ri].length){del=true;roleEl.textContent=roles[ri];return setTimeout(rt,1800)}}
    roleEl.textContent=roles[ri].slice(0,Math.max(0,ci));setTimeout(rt,del?32:70)};
  setTimeout(rt,3800);}

/* fondo: campo de caracteres en movimiento */
const cv=$("bg"),cx=cv.getContext("2d");
const set=" ·:+✦♡";let W=0,H=0,dpr=1,mx=-999,my=-999,run=true,ink="#000",lastF=0;
const draw=t=>{const s=W<600?16:20;cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);
  cx.font=`${s*.62}px "DM Mono",monospace`;cx.textAlign="center";cx.textBaseline="middle";cx.fillStyle=ink;const k=t*.0006;
  for(let y=s/2;y<H;y+=s)for(let x=s/2;x<W;x+=s){
    let v=Math.sin(x*.012+k*1.3)+Math.sin(y*.016-k)+Math.sin((x+y)*.008+k*.7);
    const d=Math.hypot(x-mx,y-my);if(d<200)v+=Math.cos(d*.06-t*.006)*(1-d/200)*2.6;
    v=(v+3)/6;const i=Math.max(0,Math.min(set.length-1,Math.floor(v*v*set.length*1.25)));
    if(i){cx.globalAlpha=.1+i*.07;cx.fillText(set[i],x,y)}}cx.globalAlpha=1};
const size=()=>{dpr=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;ink=getComputedStyle(document.body).color;draw(performance.now())};
const loop=t=>{if(!run)return;if(t-lastF>33){lastF=t;draw(t)}requestAnimationFrame(loop)};
const rso=new ResizeObserver(size);rso.observe(cv);
const tmo=new MutationObserver(size);tmo.observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
matchMedia("(prefers-color-scheme: dark)").addEventListener("change",size);
hero.addEventListener("pointermove",e=>{const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
hero.addEventListener("pointerleave",()=>{mx=my=-999});
if(!reduce){const vio=new IntersectionObserver(es=>{const on=es[0].isIntersecting;if(on&&!run){run=true;requestAnimationFrame(loop)}run=on});vio.observe(hero);requestAnimationFrame(loop)}

/* etiquetas arrastrables */
hero.querySelectorAll(".tag").forEach(tag=>{let sx,sy,ox,oy,drag=false;
  tag.addEventListener("pointerdown",e=>{drag=true;tag.setPointerCapture(e.pointerId);tag.classList.add("drag");const r=tag.getBoundingClientRect(),h=hero.getBoundingClientRect();sx=e.clientX;sy=e.clientY;ox=r.left-h.left;oy=r.top-h.top;Object.assign(tag.style,{right:"auto",bottom:"auto",left:ox+"px",top:oy+"px"})});
  tag.addEventListener("pointermove",e=>{if(!drag)return;const h=hero.getBoundingClientRect();tag.style.left=Math.max(0,Math.min(h.width-tag.offsetWidth,ox+e.clientX-sx))+"px";tag.style.top=Math.max(0,Math.min(h.height-tag.offsetHeight,oy+e.clientY-sy))+"px";tag.style.transform=`rotate(${Math.max(-12,Math.min(12,(e.clientX-sx)*.05))}deg)`});
  const up=()=>{drag=false;tag.classList.remove("drag");tag.style.transform=""};tag.addEventListener("pointerup",up);tag.addEventListener("pointercancel",up)});

}
/* marquee que responde al scroll */
const mq=$("mq");let mqX=0,vel=0,lastY=scrollY,mqW=0;
const mqSize=()=>{mqW=mq.firstElementChild.offsetWidth};
if(mq){const mqro=new ResizeObserver(mqSize);mqro.observe(mq)}
/* progreso y velocidad */
const prog=$("prog");
const frame=()=>{const y=scrollY,dy=y-lastY;lastY=y;vel+=(dy-vel)*.1;
  const max=document.documentElement.scrollHeight-innerHeight;if(prog)prog.style.transform=`scaleX(${max>0?y/max:0})`;
  if(!reduce&&mq&&mqW){mqX-=1+Math.abs(vel)*.6*(vel<0?-1:1);if(mqX<=-mqW)mqX+=mqW;if(mqX>0)mqX-=mqW;mq.style.transform=`translateX(${mqX}px) skewX(${Math.max(-12,Math.min(12,-vel*.4))}deg)`}
  requestAnimationFrame(frame)};
requestAnimationFrame(frame);

/* cursor de punto */
const dot=$("dot"),dl=dot.firstElementChild,peek=$("peek");
if(fine){
  document.documentElement.classList.add("cur-on");
  let x=innerWidth/2,y=innerHeight/2,tx=x,ty=y,px=x,py=y,pr=0;
  addEventListener("pointermove",e=>{tx=e.clientX;ty=e.clientY;dot.style.transform=`translate(${tx}px,${ty}px)`;dot.classList.add("on")});
  document.addEventListener("pointerleave",()=>dot.classList.remove("on"));
  addEventListener("pointerdown",()=>dot.classList.add("down"));addEventListener("pointerup",()=>dot.classList.remove("down"));
  document.addEventListener("pointerover",e=>{
    const t=e.target.closest("[data-c]");dot.className="on";dl.textContent="";
    if(t){dot.classList.add(t.dataset.c);if(t.dataset.l)dl.textContent=t.dataset.l}
    else if(e.target.closest("p,h1,h2,h3,dd,pre"))dot.classList.add("text");
    const row=e.target.closest(".row a");
    if(row&&innerWidth>760){const p=projects[+row.dataset.i];peek.innerHTML=thumb(p)+`<span class="lbl">${esc(p.t)} — ${esc(p.y)}</span>`;peek.classList.add("on")}else peek.classList.remove("on");
  });
  const loopC=()=>{
    const vx=tx-px;px+=(tx-px)*.12;py+=(ty-py)*.12;pr+=((Math.max(-14,Math.min(14,vx*.15)))-pr)*.15;
    peek.style.left=px+"px";peek.style.top=py+"px";peek.style.transform=`translate(-50%,-50%) rotate(${pr}deg) scale(${peek.classList.contains("on")?1:.6})`;
    requestAnimationFrame(loopC)};loopC();
  /* botones magnéticos */
  if(!reduce)document.querySelectorAll(".copy,.links a span").forEach(b=>{
    b.addEventListener("pointermove",e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`});
    b.addEventListener("pointerleave",()=>b.style.transform="")});
}

/* copiar email */
const msg=$("copied");
if($("copy"))$("copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("mail").textContent);msg.textContent="copiado ✓"}catch(e){msg.textContent="no se pudo copiar"}setTimeout(()=>msg.textContent="",2000)});

/* portada: no hay scroll, el botón lleva a la siguiente página; si intentas bajar, el botón da un saltito */
const enter=document.querySelector(".enter");
if(enter){let nt=0;
  const nudge=()=>{const n=Date.now();if(n-nt<700)return;nt=n;enter.classList.remove("nudge");void enter.offsetWidth;enter.classList.add("nudge")};
  addEventListener("wheel",e=>{if(e.deltaY>0)nudge()},{passive:true});
  addEventListener("touchmove",nudge,{passive:true});
  addEventListener("keydown",e=>{if(["ArrowDown","PageDown"," ","End"].includes(e.key)&&!e.target.closest("button,a,input")){e.preventDefault();nudge()}});
}

/* transición suave entre páginas */
document.addEventListener("click",e=>{
  const a=e.target.closest("a[href]");if(!a||reduce||e.metaKey||e.ctrlKey||e.shiftKey||a.target)return;
  const u=new URL(a.href,location.href);
  if(u.origin!==location.origin||u.pathname===location.pathname||!/\.html$|\/$/.test(u.pathname))return;
  e.preventDefault();document.body.classList.add("leave");setTimeout(()=>location.href=a.href,320);
});
addEventListener("pageshow",()=>document.body.classList.remove("leave"));

if(hero)intro();

}

