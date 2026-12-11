{ // theme, motion, filters and card tilt
const root=document.documentElement,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const save=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},load=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const sys=matchMedia('(prefers-color-scheme:dark)'),dark=()=>root.dataset.theme?root.dataset.theme==='dark':sys.matches;
let still=load('motion')==='off'||(load('motion')!=='on'&&matchMedia('(prefers-reduced-motion:reduce)').matches);
const A=(()=>{try{return JSON.parse(load('a11y')||'{}')}catch(e){return{}}})();
const apply=()=>{['size','font','contrast','links','spacing'].forEach(k=>{if(A[k]&&A[k]!=='0')root.dataset[k]=A[k];else delete root.dataset[k]});
  if(A.font==='easy'&&!$('#easyfont')){const l=document.createElement('link');l.id='easyfont';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&display=swap';document.head.append(l)}};
const setStill=()=>{root.classList.toggle('still',still);$$('video[loop]').forEach(v=>still?v.pause():v.play().catch(()=>{}))};
const sync=()=>$$('[data-set]').forEach(b=>{const k=b.dataset.set,cur=k==='theme'?(root.dataset.theme||'auto'):k==='motion'?(still?'off':'on'):(A[k]||'0');b.setAttribute('aria-pressed',cur===b.dataset.v)});
$$('[data-set]').forEach(b=>b.onclick=()=>{const k=b.dataset.set,v=b.dataset.v;
  if(k==='theme'){const go=()=>{if(v==='auto')delete root.dataset.theme;else root.dataset.theme=v;save('theme',v==='auto'?'':v)};document.startViewTransition?document.startViewTransition(go):go()}
  else if(k==='motion'){still=v==='off';save('motion',v);setStill();window.dispatchEvent(new Event('motion'))}
  else{A[k]=v;save('a11y',JSON.stringify(A));apply()}
  sync()});
$('#reset').onclick=()=>{Object.keys(A).forEach(k=>delete A[k]);save('a11y','{}');save('theme','');delete root.dataset.theme;still=matchMedia('(prefers-reduced-motion:reduce)').matches;save('motion','');setStill();apply();sync();window.dispatchEvent(new Event('motion'))};
apply();setStill();sync();sys.addEventListener('change',sync);
// pop-up menus
const pops=$$('.pop'),shut=()=>pops.forEach(p=>{p.querySelector('.menu').hidden=true;p.querySelector('.ib').setAttribute('aria-expanded','false')});
pops.forEach(p=>{const b=p.querySelector('.ib'),mn=p.querySelector('.menu');b.onclick=()=>{const open=mn.hidden;shut();if(open){mn.hidden=false;b.setAttribute('aria-expanded','true');(mn.querySelector('[aria-pressed=true]')||mn.querySelector('button')).focus()}}});
document.addEventListener('click',e=>{if(!e.target.closest('.pop'))shut()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const o=pops.find(p=>!p.querySelector('.menu').hidden);if(o){shut();o.querySelector('.ib').focus()}}});
// language: Google Translate loads only after a visitor picks a language
const gt=(document.cookie.match(/googtrans=\/en\/([^;]+)/)||[])[1]||'en';
$('#langcode').textContent=gt.slice(0,2).toUpperCase();$$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===gt));
const ck=v=>{const end=v?'':';max-age=0';document.cookie='googtrans='+v+';path=/'+end;if(location.hostname.includes('.'))document.cookie='googtrans='+v+';path=/;domain=.'+location.hostname+end};
$$('[data-lang]').forEach(b=>b.onclick=()=>{const l=b.dataset.lang;if(l==='en'){ck('');ck('')}else ck('/en/'+l);location.reload()});
if(gt!=='en'){root.lang=gt;window.gtInit=()=>{try{new google.translate.TranslateElement({pageLanguage:'en',autoDisplay:false},'gt')}catch(e){}};const sc=document.createElement('script');sc.src='https://translate.google.com/translate_a/element.js?cb=gtInit';document.body.append(sc)}
$$('.chips button').forEach(b=>b.onclick=()=>{const f=b.dataset.f;$$('.chips button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  const go=()=>{$('.cards').classList.toggle('only',f!=='all');$$('.card').forEach(c=>c.hidden=f!=='all'&&c.dataset.k!==f)};go()});
if(matchMedia('(hover:hover)').matches)$$('.card').forEach(c=>c.addEventListener('pointermove',e=>{if(still)return;const r=c.getBoundingClientRect();
  c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px');c.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*7+'deg');c.style.setProperty('--rx',-((e.clientY-r.top)/r.height-.5)*7+'deg')}));
const tl=$$('.toc a');if(tl.length){const on=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){tl.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}}),{rootMargin:'-80px 0px -70%'});$$('article h2[id]').forEach(h=>on.observe(h))}
const secs=$$('main section[id]');if(secs.length){const spy=new IntersectionObserver(es=>es.forEach(e=>{const a=$('.lk a[href$="#'+e.target.id+'"]');if(a)a.classList.toggle('on',e.isIntersecting)}),{rootMargin:'-45% 0px -50%'});secs.forEach(s=>spy.observe(s))}

// The letter Z: points and triangles from Rani's Unity project (Model.cs)
const V=[[-2,3,-1],[3,3,-1],[-3,2,-1],[1,2,-1],[-1,-2,-1],[2,-2,-1],[-3,-3,-1],[3,-3,-1],[-2,3,1],[3,3,1],[-3,2,1],[1,2,1],[-1,-2,1],[2,-2,1],[-3,-3,1],[3,-3,1]];
const BLUE=[0,.6,.89],GREEN=[.13,.64,.28],RED=[.72,.13,.24],LIME=[.96,.78,.1];
const F=[[0,2,3],[0,3,1],[1,3,4],[3,6,4],[4,6,7],[4,7,5],[8,11,10],[8,9,11],[9,12,11],[11,12,14],[12,15,14],[12,13,15],[6,14,15],[6,15,7],[0,1,8],[8,1,9],[1,4,12],[1,12,9],[11,14,6],[11,6,3],[2,10,11],[2,11,3],[12,4,5],[12,5,13],[8,10,2],[8,2,0],[5,7,15],[5,15,13]];
const hex=k=>{const h=getComputedStyle(root).getPropertyValue(k).trim();return[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255)};
const colour=orig=>{const a=orig?[BLUE,GREEN,RED,LIME]:[hex('--z1'),hex('--z3'),hex('--z2'),hex('--z3')];return i=>i<12?a[0]:i<16||(i>19&&i<24)?a[1]:i<20?a[2]:a[3]};
const ink3=()=>{const s=document.createElement('span');s.style.color='var(--floor)';document.body.append(s);const c=getComputedStyle(s).color.match(/[\d.]+/g).slice(0,3).map(x=>x/255);s.remove();return c};let floorInk=null;
const sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function letter(cv){const col=colour('orig'in cv.dataset);
 const gl=cv.getContext('webgl',{antialias:true,alpha:true});if(!gl){cv.style.display='none';return}
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},pr=gl.createProgram();
 gl.attachShader(pr,sh(gl.VERTEX_SHADER,`attribute vec3 p,n,c;uniform vec2 r,off;uniform float asp,sc,pt,fl,t;varying vec3 vn,vc,vp;varying float f;
 vec3 rot(vec3 v){float a=cos(r.y),b=sin(r.y);v=vec3(a*v.x+b*v.z,v.y,a*v.z-b*v.x);a=cos(r.x);b=sin(r.x);return vec3(v.x,a*v.y-b*v.z,b*v.y+a*v.z);}
 void main(){vec3 q=fl>.5?vec3(p.x,-4.6,-p.z):rot(p);vn=rot(n);vc=c;vec3 w=q-vec3(0.,0.,14.);vp=w;f=smoothstep(42.,10.,-w.z);
 vec2 s=w.xy*2.3*sc;gl_Position=vec4(s.x/asp+off.x*-w.z,s.y+off.y*-w.z,-w.z*1.0513-4.1026,-w.z);gl_PointSize=pt;}`));
 gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision highp float;varying vec3 vn,vc,vp;varying float f;uniform float lit,fl;uniform vec3 ink;
 void main(){if(fl>.5){gl_FragColor=vec4(ink*f*.45,f*.45);return;}vec3 n=normalize(vn);if(dot(n,vp)>0.)n=-n;float d=max(dot(n,normalize(vec3(-.45,.75,.8))),0.);
 vec3 c=lit<.5?ink:lit<1.5?vc:vc*(.62+.55*d)+pow(d,14.)*.22;gl_FragColor=vec4(c,1.);}`));
 gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))console.error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
 const U={};['r','off','asp','sc','pt','fl','t','lit','ink'].forEach(k=>U[k]=gl.getUniformLocation(pr,k));
 const buf=a=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.DYNAMIC_DRAW);return{b,n:a.length/9}};
 const tri=[],lin=[];F.forEach((f,i)=>{const [a,b,c]=f.map(k=>V[k]),n=cross(sub(b,a),sub(c,a));[a,b,c].forEach(v=>tri.push(...v,...n,...col(i)));[[a,b],[b,c],[c,a]].forEach(e=>e.forEach(v=>lin.push(...v,...n,...col(i))))});
 const T=buf(tri),L=buf(lin),O=buf(V.flatMap(v=>[...v,0,0,1,0,0,0])),G=gl.createBuffer(),N=26*2+22*2;
 const floor=z=>{const a=[];const add=(x,k)=>a.push(x,0,k,0,0,1,0,0,0);for(let i=-12;i<14;i++){const x=i*3-1.5;add(x,-9);add(x,34)}for(let i=0;i<22;i++){const k=-9+i*2+z;add(-40,k);add(40,k)}return new Float32Array(a)};
 ['p','n','c'].forEach((k,i)=>gl.bindAttribLocation&&0);
 const draw=(b,n,mode)=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);['p','n','c'].forEach((k,i)=>{const l=gl.getAttribLocation(pr,k);if(l<0)return;gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,3,gl.FLOAT,false,36,i*12)});gl.drawArrays(mode,0,n)};
 gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 let rx=.28,ry=-.5,vy=.55,vx=0,mode=3,down=null,last=0,seen=true,clock=0,raf=0;const hasFloor='floor'in cv.dataset;
 const frame=ts=>{raf=0;const dt=Math.min(.05,(ts-last)/1000||0);last=ts;
  if(!down&&!still){ry+=vy*dt;rx+=vx*dt;vy+=(.55-vy)*dt*1.2;vx*=1-dt*2;rx+=(.28-rx)*dt*.6;clock+=dt}
  const d=Math.min(devicePixelRatio||1,2),w=cv.clientWidth,h=cv.clientHeight;if(cv.width!==(w*d|0)||cv.height!==(h*d|0)){cv.width=w*d;cv.height=h*d}
  gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  const wide=w>760,ink=floorInk||(floorInk=ink3());gl.uniform3fv(U.ink,ink);gl.uniform1f(U.asp,w/h);gl.uniform1f(U.pt,9*d);gl.uniform2f(U.r,rx,ry);
  if(hasFloor){gl.uniform2f(U.off,0,-.05);gl.uniform1f(U.sc,1);gl.uniform1f(U.fl,1);gl.depthMask(false);gl.bindBuffer(gl.ARRAY_BUFFER,G);gl.bufferData(gl.ARRAY_BUFFER,floor(-(clock*1.3%2)),gl.DYNAMIC_DRAW);draw(G,N,gl.LINES);gl.depthMask(true)}
  gl.uniform1f(U.fl,0);gl.uniform2f(U.off,hasFloor&&wide?.56:0,hasFloor?(wide?.06:-.24):0);gl.uniform1f(U.sc,hasFloor?(wide?Math.min(1.1,w/h*.58):Math.min(.52,w/h*.95)):Math.min(1.1,w/h*.8));
  gl.uniform1f(U.lit,mode<2?0:mode-1);if(mode===0)draw(O.b,16,gl.POINTS);else if(mode===1)draw(L.b,L.n,gl.LINES);else draw(T.b,T.n,gl.TRIANGLES);
  if(seen&&(!still||down))kick()};
 const kick=()=>{if(!raf)raf=requestAnimationFrame(frame)};
 cv.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY,e.timeStamp];cv.setPointerCapture(e.pointerId);kick()});
 cv.addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-down[0],dy=e.clientY-down[1],t=Math.max(8,e.timeStamp-down[2])/1000;ry+=dx*.01;rx+=dy*.01;vy=Math.max(-7,Math.min(7,dx*.01/t));vx=Math.max(-5,Math.min(5,dy*.01/t));down=[e.clientX,e.clientY,e.timeStamp];kick()});
 ['pointerup','pointercancel'].forEach(k=>cv.addEventListener(k,()=>{down=null;kick()}));
 const box=cv.closest('header,article')||document;box.querySelectorAll('.modes button').forEach(b=>b.onclick=()=>{mode=+b.dataset.m;box.querySelectorAll('.modes button').forEach(x=>x.setAttribute('aria-pressed',x===b));kick()});
 new IntersectionObserver(es=>{seen=es[0].isIntersecting;if(seen)kick()}).observe(cv);new ResizeObserver(kick).observe(cv);
 window.addEventListener('motion',kick);new MutationObserver(()=>{floorInk=null;kick()}).observe(root,{attributes:true});kick();
}
$$('.z3d').forEach(letter);
}
