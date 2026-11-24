/* Rocket Raccoons: main app.
 * Starfield + cursor, Explore globe, story menu, hash routing and story rendering,
 * Comet the raccoon guide (tour + read-aloud), UI sounds.
 * Content comes from data/stories.js and data/videos.js; 3D models from js/models.js.
 */
(function(){
// 3D starfield, planets parallax, cursor magic
var c=document.getElementById('sky'),x=c.getContext('2d'),W,H,dpr=Math.min(devicePixelRatio||1,2),rm=matchMedia('(prefers-reduced-motion:reduce)').matches,
st=[],pt=[],mx=0,my=0,gx=0,gy=0,px=-9999,py=-9999,cx=0,cy=0,sc=0,ls=0,vel=0,sh=null,lh=null,PAL=['#cfe8ff','#ffffff','#ffd9a8','#aab8ff'],SP=['#bfe9ff','#ffb25c','#ffffff','#8c9bff'],
pls=[].slice.call(document.querySelectorAll('.pl')),cu=document.createElement('div'),de=document.documentElement;
cu.id='cur';document.body.appendChild(cu);
function size(){W=c.width=innerWidth*dpr;H=c.height=innerHeight*dpr;st=[];var n=Math.min(520,innerWidth*innerHeight/3800|0);for(var i=0;i<n;i++)st.push({x:(Math.random()-.5)*2.4,y:(Math.random()-.5)*2.4,z:Math.random()*.95+.05,t:Math.random()*6.28,c:PAL[Math.random()*4|0]})}
size();addEventListener('resize',size);
function burst(X,Y,n,sp){for(var i=0;i<n;i++){var a=Math.random()*6.28,v=(.4+Math.random())*sp*dpr;pt.push({x:X,y:Y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:50,m:50,r:(.8+Math.random()*1.8)*dpr,c:SP[Math.random()*4|0]})}}
addEventListener('pointermove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;px=e.clientX*dpr;py=e.clientY*dpr;cx=e.clientX;cy=e.clientY;de.style.setProperty('--mx',mx.toFixed(3));de.style.setProperty('--my',my.toFixed(3));if(!rm&&e.pointerType==='mouse'){burst(px,py,1,.7);if(rm)cu.style.transform='translate('+cx+'px,'+cy+'px)'}});
addEventListener('pointerdown',function(e){if(!rm)burst(e.clientX*dpr,e.clientY*dpr,34,4.5)});
document.addEventListener('pointerover',function(e){var t=e.target.closest&&e.target.closest('a,button,.mi,.tabs button');cu.classList.toggle('h',!!t);if(t&&t!==lh&&!rm)burst(e.clientX*dpr,e.clientY*dpr,18,2.8);lh=t});
addEventListener('scroll',function(){vel=Math.min(.02,vel+Math.abs(scrollY-ls)*.00004);ls=scrollY;sc=scrollY},{passive:true});
function frame(){x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);gx+=(mx-gx)*.06;gy+=(my-gy)*.06;vel*=.93;var k=W*.28,R=140*dpr,lines=[];
for(var i=0;i<st.length;i++){var s=st[i];if(!rm)s.z-=.0006+vel;
var sx=W/2+(s.x-gx*.22)*k/s.z,sy=H/2+(s.y-gy*.22-sc*.0004)*k/s.z;
if(s.z<.06||sx<-50||sx>W+50||sy<-50||sy>H+50){s.z=rm?Math.random()*.9+.1:1;s.x=(Math.random()-.5)*2.4;s.y=(Math.random()-.5)*2.4;continue}
var r=((1.15-s.z)*1.9+.3)*dpr,a=(.25+.75*(1-s.z))*(.72+.28*Math.sin(performance.now()/600+s.t)),d=Math.hypot(sx-px,sy-py);
if(d<R){var f=1-d/R;r*=1+f*1.6;a=1;sx+=(sx-px)/d*f*16*dpr;sy+=(sy-py)/d*f*16*dpr;lines.push([sx,sy,f])}
x.globalAlpha=Math.min(1,a);x.fillStyle=s.c;
if(vel>.003){var z2=Math.min(1.4,s.z+vel*9);x.strokeStyle=s.c;x.lineWidth=r;x.beginPath();x.moveTo(W/2+(s.x-gx*.22)*k/z2,H/2+(s.y-gy*.22-sc*.0004)*k/z2);x.lineTo(sx,sy);x.stroke()}
x.beginPath();x.arc(sx,sy,r,0,6.28);x.fill()}
x.lineWidth=dpr;for(var j=0;j<lines.length;j++){x.globalAlpha=lines[j][2]*.5;x.strokeStyle='#bfe9ff';x.beginPath();x.moveTo(px,py);x.lineTo(lines[j][0],lines[j][1]);x.stroke()}
x.globalCompositeOperation='lighter';
for(var p=pt.length-1;p>=0;p--){var q2=pt[p];q2.x+=q2.vx;q2.y+=q2.vy;q2.vx*=.96;q2.vy*=.96;if(--q2.l<=0){pt.splice(p,1);continue}x.globalAlpha=q2.l/q2.m;x.fillStyle=q2.c;x.beginPath();x.arc(q2.x,q2.y,q2.r*(q2.l/q2.m+.3),0,6.28);x.fill()}
x.globalCompositeOperation='source-over';
if(!rm){if(!sh&&Math.random()<.004)sh={x:Math.random()*W*.7,y:Math.random()*H*.35,l:0};
if(sh){sh.l+=16*dpr;var hx=sh.x+sh.l*.85,hy=sh.y+sh.l*.5,g=x.createLinearGradient(hx,hy,hx-150*dpr,hy-88*dpr);g.addColorStop(0,'#fff');g.addColorStop(1,'#fff0');x.globalAlpha=Math.max(0,1-sh.l/(W*.5));x.strokeStyle=g;x.lineWidth=2.2*dpr;x.beginPath();x.moveTo(hx,hy);x.lineTo(hx-150*dpr,hy-88*dpr);x.stroke();if(sh.l>W*.5)sh=null}}
pls.forEach(function(e){var d=+e.dataset.d;e.style.setProperty('--tx',(-gx*d*60).toFixed(1)+'px');e.style.setProperty('--ty',(-gy*d*45-sc*d*.07).toFixed(1)+'px')});
cu.style.transform='translate('+cx+'px,'+cy+'px)';
if(!rm)requestAnimationFrame(frame)}
frame();
// reveal
var io=new IntersectionObserver(function(e){e.forEach(function(i){if(i.isIntersecting){i.target.classList.add('in');io.unobserve(i.target)}})},{threshold:.18});
document.querySelectorAll('.rv').forEach(function(e){io.observe(e)});
// realistic planets: procedural texture wrapped on a lit sphere
var TW=768,TH=384,TX={},S=320,R=S/2,P=null,rot=0,kind=null,raf=0,last=0,cv=document.getElementById('orbc'),IM=null;
function rng(s){return function(){s=s*16807%2147483647;return s/2147483647}}
function sm(a,b,x){var t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)}
function mkTex(k){var rd=rng(k==='moon'?7:21),G=[];
for(var o=0;o<6;o++){var f=4<<o,a=new Float32Array(f*(f/2+2));for(var i=0;i<a.length;i++)a[i]=rd();G.push(a)}
function fb(u,v,n0,n1){var s=0,t=0,a=.5;for(var o=n0;o<n1;o++){var f=4<<o,cx=u*f,cy=v*f/2,x0=Math.floor(cx),y0=Math.floor(cy),fx=cx-x0,fy=cy-y0,g=G[o];fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);var xa=x0%f,xb=(x0+1)%f,r0=y0*f,r1=(y0+1)*f;s+=((g[r0+xa]*(1-fx)+g[r0+xb]*fx)*(1-fy)+(g[r1+xa]*(1-fx)+g[r1+xb]*fx)*fy)*a;t+=a;a*=.5}return s/t}
var M=new Float32Array(TW*TH),nc=k==='moon'?380:110;
for(var i=0;i<nc;i++){var cu=rd()*TW,cvv=(.12+rd()*.76)*TH,rr=k==='moon'?2+Math.pow(rd(),3.2)*30:2+Math.pow(rd(),3)*16,sx=1/Math.max(.3,Math.sin(Math.PI*cvv/TH));
for(var dy=-Math.ceil(rr*1.2);dy<=rr*1.2;dy++){var yy=Math.round(cvv+dy);if(yy<0||yy>=TH)continue;
for(var dx=-Math.ceil(rr*sx*1.2);dx<=rr*sx*1.2;dx++){var d=Math.sqrt(dx*dx/(sx*sx)+dy*dy)/rr;if(d>1.2)continue;
var m=(d<.9?-.1*(1-d*.4):0)+.22*Math.exp(-Math.pow((d-.98)/.1,2))+(d>1?.04*(1.2-d)/.2:0);m-=(d<1?dx/sx/rr*.05:0);
var xx=(((Math.round(cu+dx))%TW)+TW)%TW;M[yy*TW+xx]+=m}}}
var T=new Uint8ClampedArray(TW*TH*4);
for(var y=0;y<TH;y++){var v=y/TH;for(var x=0;x<TW;x++){var u=x/TW,n=fb(u,v,0,6),low=fb(u,v,0,2),i4=(y*TW+x)*4,mm=Math.max(-.5,Math.min(.5,M[y*TW+x])),r,g,b;
if(k==='moon'){var mare=sm(.36,.5,low),L=(.4+(n-.5)*.75)*(.55+.45*mare)*(1+mm)*255;r=L;g=L*.985;b=L*.94}
else{var tt=sm(.3,.72,n);r=122+95*tt;g=48+93*tt;b=26+66*tt;var dk=(1-sm(.38,.52,low))*.7;r+=(70-r)*dk;g+=(34-g)*dk;b+=(24-b)*dk;
var lat=Math.abs(v-.5)*2,cap=sm(.86,.92,lat+(n-.5)*.14);r+=(240-r)*cap;g+=(240-g)*cap;b+=(245-b)*cap;var f2=1+mm*.8;r*=f2;g*=f2;b*=f2}
T[i4]=r;T[i4+1]=g;T[i4+2]=b;T[i4+3]=255}}
return T}
function mkSph(){var n=S*S,l=Math.sqrt(.55*.55+.35*.35+.75*.75),L0=-.55/l,L1=-.35/l,L2=.75/l;
P={row:new Uint16Array(n),lon:new Float32Array(n),sh:new Float32Array(n),al:new Float32Array(n),rim:new Float32Array(n)};
for(var y=0;y<S;y++)for(var x=0;x<S;x++){var nx=(x+.5-R)/R,ny=(y+.5-R)/R,r2=nx*nx+ny*ny,i=y*S+x;if(r2>=1)continue;var z=Math.sqrt(1-r2);
P.al[i]=Math.min(1,(1-Math.sqrt(r2))*R*.8);P.row[i]=Math.min(TH-1,Math.floor((.5-Math.asin(-ny)/Math.PI)*TH));P.lon[i]=Math.atan2(nx,z);
var dd=Math.max(0,nx*L0+ny*L1+z*L2);P.sh[i]=Math.pow(dd,.85)*.96+.035;P.rim[i]=Math.pow(1-z,3)}}
function draw(){var T=TX[kind],c=cv.getContext('2d');if(!IM)IM=c.createImageData(S,S);var d=IM.data,mars=kind==='mars',tp=Math.PI*2,n=S*S;
for(var i=0;i<n;i++){var al=P.al[i],o=i*4;if(!al){d[o+3]=0;continue}var u=(P.lon[i]+rot)/tp+.5;u-=Math.floor(u);var ti=(P.row[i]*TW+((u*TW)|0))*4,s=P.sh[i],rm2=mars?P.rim[i]*.4*(.3+s):0;
d[o]=T[ti]*s+255*rm2;d[o+1]=T[ti+1]*s+150*rm2;d[o+2]=T[ti+2]*s+90*rm2;d[o+3]=255*al}
c.putImageData(IM,0,0);placeSites()}
// The globe turns slowly. It holds still while the pointer is over it or a dot has focus, and turns to face a focused dot.
var goal=null,hold=false;function wrapPi(a){return a-Math.PI*2*Math.floor((a+Math.PI)/(Math.PI*2))}
function loop(t){raf=0;if(!kind)return;if(t-last>33){last=t;if(goal!==null){var dd=wrapPi(goal-rot);if(Math.abs(dd)<.004){rot=goal;goal=null}else rot+=dd*.14}else if(!hold)rot+=.0035;rot=wrapPi(rot);draw()}raf=requestAnimationFrame(loop)}
function setWorld(k){goal=null;if(k==='deep'){kind=null;cv.style.display='none';return}
if(!TX[k])TX[k]=mkTex(k);if(!P)mkSph();kind=k;cv.style.display='block';draw();if(!rm&&!raf)raf=requestAnimationFrame(loop)}
// ===== Content: everything below renders from data/stories.js and data/videos.js =====
var STORIES=window.RR_STORIES||[],WORLDS=window.RR_WORLDS||{},VIDEOS=window.RR_VIDEOS||{};
function h(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function storyById(id){for(var i=0;i<STORIES.length;i++)if(STORIES[i].id===id)return STORIES[i];return null}
// worlds
var tabs=document.querySelectorAll('.tabs button'),orb=document.getElementById('orb'),p=document.getElementById('panel'),
stage=document.getElementById('stage'),sitesEl=document.getElementById('sites'),stripEl=document.getElementById('strip'),SITES=[];
var C={moon:'#bfe9ff',mars:'#e0643c',deep:'#8c9bff'},N={moon:'The Moon',mars:'Mars',deep:'Deep space'},
A={moon:'linear-gradient(160deg,#1a1d33,#05060d)',mars:'linear-gradient(160deg,#3a1208,#05060d)',deep:'linear-gradient(160deg,#10164a,#05060d)'};
function fmtCoord(c){return Math.abs(c.lat)+'° '+(c.lat<0?'S':'N')+', '+Math.abs(c.lon)+'° '+(c.lon<0?'W':'E')}
// Landing-site dots: every story site in this world with known coordinates (coords: null gets no dot).
function renderSites(k){SITES=[];var html='';
STORIES.forEach(function(t){if(t.world!==k)return;(t.sites||[]).forEach(function(st){if(!st.coords)return;
 SITES.push({lat:st.coords.lat*Math.PI/180,lon:st.coords.lon*Math.PI/180});
 html+='<li><a class="site" href="#'+t.id+'"><span class="site-label">'+h(st.name)+'<small>'+fmtCoord(st.coords)+'</small></span><span class="vh"> — open the story</span></a></li>'})});
sitesEl.innerHTML=html;sitesEl.setAttribute('aria-label','Landing sites on '+(k==='moon'?'the Moon':'Mars'));
[].forEach.call(sitesEl.querySelectorAll('.site'),function(a,i){SITES[i].el=a})}
// Project each site with the same rotation the texture uses (texture longitude = screen longitude + rot).
function placeSites(){var pts=SITES.map(function(st){var th=st.lon-rot,cl=Math.cos(st.lat);return{x:cl*Math.sin(th),y:-Math.sin(st.lat),z:cl*Math.cos(th)}}),gap=.07,i,j;
// sites only metres apart (Intrepid and Surveyor 3) would sit on the same pixel: nudge them apart so each can be clicked
for(i=0;i<pts.length;i++)for(j=i+1;j<pts.length;j++){var dx=pts[j].x-pts[i].x,dy=pts[j].y-pts[i].y;if(dx*dx+dy*dy<gap*gap){var mx=(pts[i].x+pts[j].x)/2,my=(pts[i].y+pts[j].y)/2;pts[i].x=mx-gap/2;pts[j].x=mx+gap/2;pts[i].y=pts[j].y=my}}
pts.forEach(function(q,i){var el=SITES[i].el;el.style.left=(50+q.x*50).toFixed(2)+'%';el.style.top=(50+q.y*50).toFixed(2)+'%';el.classList.toggle('far',q.z<.1);el.classList.toggle('lab-l',q.x>.3);el.classList.toggle('lab-r',q.x<-.3)})}
sitesEl.addEventListener('focusin',function(e){var a=e.target.closest('.site');if(!a)return;for(var i=0;i<SITES.length;i++)if(SITES[i].el===a){hold=true;if(rm||!raf){rot=wrapPi(SITES[i].lon);draw()}else goal=wrapPi(SITES[i].lon)}});
sitesEl.addEventListener('focusout',function(){hold=false});
orb.addEventListener('pointerenter',function(){hold=true});orb.addEventListener('pointerleave',function(){if(!sitesEl.contains(document.activeElement))hold=false});
// Deep space has no globe: a simple distance strip from the Sun outward (not to scale).
function stripKm(id){var L=window.RR_LIVE,k=L&&L.stories[id]&&L.stories[id][0];if(!k)return'';var g=L.targets[k],x=(Date.now()/864e5+2440587.5-g.t0)/g.step,i=Math.max(0,Math.min(g.earth.length-1,Math.round(x))),km=g.earth[i];
return'<small class="strip-km">'+(km>=1e9?(km/1e9).toFixed(1)+' billion':Math.round(km/1e6)+' million')+' km away</small>'}
function renderStrip(){var L=(WORLDS.deep&&WORLDS.deep.strip)||[],pos=[24,42,64,92];
stripEl.innerHTML='<p class="strip-title">From the Sun outward <span>· not to scale</span></p><div class="strip-track"><span class="strip-sun" aria-hidden="true"></span><span class="strip-belt" aria-hidden="true"></span><span class="strip-break" aria-hidden="true"></span><span class="strip-arrow" aria-hidden="true"></span>'+
'<span class="strip-mark" style="--x:'+pos[0]+'%" aria-hidden="true">Earth</span><span class="strip-mark belt" style="--x:61%" aria-hidden="true">Asteroid belt</span>'+
'<ol>'+L.map(function(m,i){return'<li class="'+(i%2?'lo':'hi')+(m.offScale?' off':'')+'" style="--x:'+(pos[i]||90)+'%"><a href="#'+m.id+'"><b>'+h(m.name)+'</b><small>'+h(m.where)+(m.offScale?' →':'')+'</small>'+stripKm(m.id)+'</a></li>'}).join('')+'</ol></div>';
stripEl.setAttribute('aria-label','Deep space machines, from the Sun outward. Not to scale.');stripEl.setAttribute('role','group')}
renderStrip();
function show(k){var d=WORLDS[k],deep=k==='deep';orb.className='orb w-'+k+(deep?'':' tex');stage.classList.toggle('is-deep',deep);stripEl.hidden=!deep;orb.hidden=deep;
if(!deep)renderSites(k);else{sitesEl.innerHTML='';SITES=[]}
setWorld(k);p.style.animation='none';p.offsetHeight;p.style.animation='';
p.innerHTML='<h3>'+h(d.name)+'</h3><p>'+h(d.blurb)+'</p><ul class="chips">'+d.machines.map(function(m){return'<li><a href="#'+m.id+'" aria-label="Open the story: '+h(m.label)+'">'+h(m.label)+'<span aria-hidden="true"> →</span></a></li>'}).join('')+'</ul>';
tabs.forEach(function(b){b.setAttribute('aria-selected',b.dataset.w===k)})}
tabs.forEach(function(b){b.addEventListener('click',function(){show(b.dataset.w)})});show('moon');
// Status badges: where each machine is today.
var STATUS={resting:'Resting',orbiting:'Orbiting',travelling:'Still travelling'};
// How long each machine has been out there, counted from the date in data/stories.js.
function daysSince(d){return Math.max(0,Math.floor((Date.now()-Date.parse(d+'T00:00:00Z'))/864e5))}
function waitedHTML(t){if(!t.since)return'';var n=daysSince(t.since),verb={resting:'Waiting',orbiting:'Out',travelling:'Travelling'}[t.status]||'Out';
return'<p class="waited"><span class="waited-n">'+n.toLocaleString('en-US')+'</span> days '+verb.toLowerCase()+' '+h(t.sinceWhere)+'<small> · about '+Math.floor(n/365.25)+' years, counting every day</small></p>'}
// Mission check: one question per story. A right answer earns an explorer badge (remembered on this device).
function earned(){try{return JSON.parse(localStorage.getItem('rr-badges')||'[]')}catch(e){return[]}}
function earn(id){var b=earned();if(b.indexOf(id)<0){b.push(id);try{localStorage.setItem('rr-badges',JSON.stringify(b))}catch(e){}}renderProgress()}
// The real thing: one photo from NASA's image library, with its credit.
function photoHTML(t){var f=t.photo;if(!f)return'';return'<figure class="photo"><span class="photo-k">The real thing</span><a href="'+h(f.link)+'" target="_blank" rel="noopener noreferrer"><img src="'+h(f.src)+'" alt="'+h(f.caption)+'" loading="lazy" decoding="async"></a><figcaption>'+h(f.caption)+' <small>Image: '+h(f.credit)+'</small></figcaption></figure>'}
function quizHTML(t){var z=t.quiz;if(!z)return'';return'<h2>Mission check</h2><div class="quiz" data-id="'+t.id+'"><p class="quiz-q" id="quiz-q">'+h(z.q)+'</p><div class="quiz-a" role="group" aria-labelledby="quiz-q">'+
z.a.map(function(a,i){return'<button type="button" data-i="'+i+'">'+h(a)+'</button>'}).join('')+'</div><p class="quiz-why" role="status" aria-live="polite"></p></div>'}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.quiz-a button');if(!b)return;var box=b.closest('.quiz'),t=storyById(box.dataset.id),ok=+b.dataset.i===t.quiz.ok,why=box.querySelector('.quiz-why');
[].forEach.call(box.querySelectorAll('.quiz-a button'),function(x){x.classList.toggle('right',+x.dataset.i===t.quiz.ok&&ok);x.classList.toggle('wrong',x===b&&!ok);if(ok)x.disabled=true});
why.textContent=ok?'Correct! '+t.quiz.why+' You earned the '+t.title+' explorer badge.':'Not quite. Try again!';if(ok)earn(t.id)});
function renderProgress(){var b=earned(),el=document.getElementById('badge-progress');if(el)el.innerHTML='<b>'+b.length+'</b> of '+STORIES.length+' explorer badges earned'+(b.length===STORIES.length?' · You explored them all, space cadet!':' · answer each story’s Mission check to earn one');
[].forEach.call(document.querySelectorAll('#menu .mi'),function(a){a.classList.toggle('done',b.indexOf(a.getAttribute('href').slice(1))>-1)})}
function badgesHTML(t,long){var b='<span class="badge st-'+t.status+'"><span class="vh">Status: </span>'+STATUS[t.status]+'</span>';
if(t.stillInUse)b+='<span class="badge st-in-use"'+(long?'':' title="Still in use: '+h(t.stillInUse)+'"')+'>Still in use'+(long?': '+h(t.stillInUse):'<span class="vh">: '+h(t.stillInUse)+'</span>')+'</span>';
return'<span class="badges">'+b+'</span>'}
document.getElementById('menu').innerHTML=STORIES.map(function(t){return'<a class="mi" href="#'+t.id+'" style="--c:'+C[t.world]+'"><span class="tag">'+N[t.world]+'</span><div><h3>'+h(t.title)+'</h3><p>'+h(t.tagline)+'</p>'+badgesHTML(t)+'</div><span class="go" aria-hidden="true">→</span></a>'}).join('');
renderProgress();
(function(){var ul=document.getElementById('sources');if(ul)ul.innerHTML=STORIES.map(function(t){return'<li><b>'+h(t.title)+'</b> · '+t.resources.map(function(u){return'<a href="'+h(u)+'" target="_blank" rel="noopener noreferrer">'+h(u.replace(/^https?:\/\//,''))+'</a>'}).join(', ')+'</li>'}).join('')+'<li><b>Live positions</b> · <a href="https://ssd.jpl.nasa.gov/horizons/" target="_blank" rel="noopener noreferrer">ssd.jpl.nasa.gov/horizons</a> (NASA JPL Horizons trajectory data)</li>'})();
(function(){var el=document.getElementById('hero-days');if(!el)return;var n=STORIES.reduce(function(a,t){return a+(t.since?daysSince(t.since):0)},0);el.textContent=n.toLocaleString('en-US')})();
// Timeline: 1966 to this year, each machine at its landing or arrival year, stacked in lanes so labels never overlap.
var tlEl=document.getElementById('tl'),Y0=1966,Y1=Math.max(new Date().getFullYear(),2026);
(function(){var items=[];STORIES.forEach(function(t){(t.timeline||[]).forEach(function(e){items.push({t:t,y:e.year,l:e.label})})});items.sort(function(a,b){return a.y-b.y});
var ticks='';for(var y=1970;y<Y1;y+=10)ticks+='<li class="tl-tick" aria-hidden="true" style="--x:'+((y-Y0)/(Y1-Y0)*100).toFixed(2)+'%">'+y+'</li>';
tlEl.innerHTML='<li class="tl-tick end" aria-hidden="true" style="--x:0%">'+Y0+'</li>'+ticks+'<li class="tl-tick end today" aria-hidden="true" style="--x:100%">Today</li>'+
items.map(function(it){var x=(it.y-Y0)/(Y1-Y0)*100;return'<li class="tl-item'+(x>78?' flip':'')+'" style="--x:'+x.toFixed(2)+'%;--c:'+C[it.t.world]+'"><a href="#'+it.t.id+'"><b>'+it.y+'</b> '+h(it.l)+'</a></li>'}).join('')})();
function layoutTimeline(){var els=[].slice.call(tlEl.querySelectorAll('.tl-item')),W=tlEl.clientWidth,lanes=[],LH=46;
els.forEach(function(el){var x=parseFloat(el.style.getPropertyValue('--x'))/100*W,w=el.firstChild.offsetWidth+14,l0=el.classList.contains('flip')?x-w:x,l1=l0+w,k=0;
while(lanes[k]!==undefined&&lanes[k]>l0)k++;lanes[k]=l1;el.style.setProperty('--lane',k)});
tlEl.style.setProperty('--lanes',Math.max(1,lanes.length));tlEl.style.setProperty('--lh',LH+'px')}
layoutTimeline();addEventListener('resize',layoutTimeline);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(layoutTimeline);
var vh=document.getElementById('v-home'),vs=document.getElementById('v-story'),storyEl=document.getElementById('story');

// Interactive 3D model block. The canvas's text alternative lists the parts the model shows (js/models.js).
function modelHTML(t){var parts=window.RR3D&&RR3D.parts(t.id);return'<div class="model3d" id="p3d"><h2 class="model-heading">'+h(t.title)+'</h2><p class="model-subtitle">Interactive mission hardware · rotate to explore</p><div class="m3d-stage"><canvas class="m3d-canvas" tabindex="0" role="img" aria-label="Interactive 3D model of '+h(t.title)+(parts?'. It shows '+h(parts):'')+'. Drag, or use the arrow keys, to rotate."></canvas><span class="m3d-chip" aria-hidden="true">INTERACTIVE 3D MODEL</span><p class="m3d-note" role="status">Loading 3D model…</p><span class="m3d-hint" aria-hidden="true">Drag to rotate</span><div class="m3d-btns"><button type="button" data-m3d="spin" aria-pressed="true">Pause spin</button><button type="button" data-m3d="reset">Reset view</button></div></div><ul class="m3d-legend"><li>Colour-coded mission hardware</li><li>Metallic structure &amp; instruments</li><li>Interactive 360° view</li></ul></div>'}
// "How it worked" / "What it taught us" fact cards.
function factsHTML(items){return'<ul class="facts">'+(items||[]).map(function(f){return'<li>'+(f.label?'<strong>'+h(f.label)+':</strong> ':'')+h(f.text)+'</li>'}).join('')+'</ul>'}
// Story paragraphs: a string, or {speaker,text} for stories told by two machines.
function paraHTML(x){return typeof x==='string'?'<p>'+h(x)+'</p>':'<p><strong class="speaker">'+h(x.speaker)+':</strong> '+h(x.text)+'</p>'}
// Comet's animated story film (Pioneer 10). Scene artwork is in css/site.css (.film-*); the lines come from story.film.
var FILM_HTML='<div class="pioneer-film" id="pioneer-film"><div class="film-scene" id="pioneer-scene" data-scene="0"><div class="film-stars"></div><div class="film-earth"></div><div class="film-jupiter"></div><div class="film-probe"><span></span><i></i></div><div class="film-raccoon"><svg viewBox="0 0 100 112" aria-label="Comet the raccoon robot"><path d="M23 36L12 8 38 24M77 36L88 8 62 24" fill="#8c96b8" stroke="#dce5ff" stroke-width="4"/><circle cx="50" cy="48" r="32" fill="#9aa3c7" stroke="#dce5ff" stroke-width="4"/><ellipse cx="37" cy="46" rx="12" ry="9" fill="#171c39"/><ellipse cx="63" cy="46" rx="12" ry="9" fill="#171c39"/><circle cx="39" cy="45" r="3" fill="#fff"/><circle cx="65" cy="45" r="3" fill="#fff"/><ellipse cx="50" cy="60" rx="13" ry="9" fill="#f4f5fb"/><path class="film-mouth" d="M45 61Q50 68 55 61" fill="none" stroke="#141a35" stroke-width="3" stroke-linecap="round"/><rect x="25" y="80" width="50" height="28" rx="10" fill="#e8ecff"/><rect x="39" y="88" width="22" height="12" rx="3" fill="#101630"/><circle cx="45" cy="94" r="2" fill="#ffb25c"/><circle cx="55" cy="94" r="2" fill="#bfe9ff"/></svg></div><div class="film-label" id="pioneer-caption">Comet is ready to tell you about a little spacecraft with a very long journey.</div><div class="film-progress"><span id="pioneer-progress"></span></div></div><div class="film-controls"><button type="button" id="pioneer-film-play">▶ Play story film</button><button type="button" id="pioneer-film-stop">■ Stop</button><span>Animated story · narrated by Comet</span></div></div>';
// Watch block, driven by data/videos.js: a video file, an HTML cinematic, or "Video coming soon".
function watchHTML(t){var v=VIDEOS[t.id],desc=v&&v.description?'<p class="video-desc">'+h(v.description)+'</p>':'';
if(v&&v.cinematic)return'<div class="video falcon-cinematic"><button type="button" class="falcon-fullscreen" aria-label="Open '+h(v.title||t.title)+' in full screen" title="Open full screen">\u26f6 Full screen</button><iframe title="'+h(v.title||t.title+' cinematic')+'" src="'+h(v.cinematic)+'" loading="lazy" allow="autoplay; fullscreen"></iframe></div>'+desc;
if(v&&v.src){var ar=String(v.aspect||'16:9').split(':'),w=+ar[0]||16,ht=+ar[1]||9,tall=ht>w;
 return'<div class="video video-player'+(tall?' vertical':'')+'" style="--ar:'+w+'/'+ht+';--r:'+(w/ht).toFixed(4)+'"><video controls playsinline preload="none"'+(v.poster?' poster="'+h(v.poster)+'"':'')+' aria-label="'+h(t.title)+' video"><source src="'+h(v.src)+'" type="video/mp4">'+
 (v.captions?'<track kind="captions" srclang="en" label="English" src="'+h(v.captions)+'" default>':'')+'Your browser does not support embedded video.</video><button class="video-fullscreen" type="button" aria-label="Open video full screen" title="Full screen">\u26f6</button></div>'+desc}
return'<div class="video"><button class="play" type="button" aria-disabled="true" aria-label="Video coming soon"></button><p>Video coming soon</p></div>'}
function resHTML(t){var L=t.resources;if(!L||!L.length)return'';return'<div class="res"><h3>Resource link'+(L.length>1?'s':'')+'</h3><ul>'+L.map(function(u){return'<li><a href="'+h(u)+'" target="_blank" rel="noopener noreferrer">'+h(u)+'</a></li>'}).join('')+'</ul></div>'}
// Where is it right now? Real positions from NASA JPL Horizons (data/live.js), interpolated so they tick every second.
var LIVE=window.RR_LIVE||null,LIVE_WHO={moon:'The Moon',mars:'Mars',ceres:'Ceres, the dwarf planet Dawn circles,',eros:'Eros, the asteroid NEAR rests on,',kepler:'Kepler',pioneer10:'Pioneer 10',pioneer11:'Pioneer 11'};
function liveAt(k,what){var g=LIVE.targets[k],a=g[what],x=(Date.now()/864e5+2440587.5-g.t0)/g.step,i=Math.max(0,Math.min(a.length-2,Math.floor(x))),f=Math.max(0,Math.min(1,x-i));return a[i]+(a[i+1]-a[i])*f}
function lightText(s){if(s<120)return s.toFixed(1)+' seconds';if(s<7200)return Math.round(s/60)+' minutes';var hh=Math.floor(s/3600),mm=Math.round(s%3600/60);return hh+' hours '+mm+' minutes'}
function carYears(km){var y=km/100/24/365.25;return y<1?Math.round(km/100/24)+' days':Math.round(y).toLocaleString('en-US')+' years'}
function liveHTML(t){if(!LIVE||!LIVE.stories[t.id])return'';var ks=LIVE.stories[t.id],deep=t.world==='deep';
var rows=ks.map(function(k){var km=liveAt(k,'earth'),far=k.indexOf('pioneer')===0;
return'<div class="live-row"><p class="live-line">'+LIVE_WHO[k]+' is '+(far?'':'about ')+'<b class="live-n" data-live="'+k+'" data-what="earth">'+Math.round(km).toLocaleString('en-US')+'</b> km from Earth right now.</p>'+
(far?'<p class="live-sub">That is <b data-live="'+k+'" data-what="sun">'+Math.round(liveAt(k,'sun')).toLocaleString('en-US')+'</b> km from the Sun, and it is still moving outward at '+liveAt(k,'sunSpeed').toFixed(1)+' km/s.</p>':'')+
'<p class="live-sub">A radio hello from Earth takes <b>'+lightText(km/299792.458)+'</b> to get there. In a car on the highway (100 km/h) you would need about '+carYears(km)+'.</p>'+
'<button class="hello" type="button" data-k="'+k+'"><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 19a10 10 0 0 1 0-14M9 15.5a5 5 0 0 1 0-7M19 5a10 10 0 0 1 0 14M15 8.5a5 5 0 0 1 0 7"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg> Send a radio hello to '+(k==='moon'||k==='mars'||k==='ceres'||k==='eros'?h(LIVE_WHO[k].split(',')[0].replace(/^The /,'the ')):LIVE_WHO[k])+'</button><div class="hello-out" aria-live="polite"></div></div>'}).join('');
return'<section class="live" aria-labelledby="live-h"><span class="live-k"><i aria-hidden="true"></i>Live · NASA JPL Horizons</span><h2 id="live-h">Where is it right now?</h2>'+rows+
'<p class="live-src">Distances are worked out every second from <a href="'+LIVE.url+'" target="_blank" rel="noopener">NASA JPL Horizons</a> trajectory data (fetched '+h(LIVE.fetched)+'), measured centre to centre.</p></section>'}
function liveTick(){if(!LIVE)return;document.querySelectorAll('[data-live]').forEach(function(e){e.textContent=Math.round(liveAt(e.dataset.live,e.dataset.what)).toLocaleString('en-US')})}
liveTick();setInterval(liveTick,1000);if(!LIVE){var hl=document.querySelector('.hero-live');if(hl)hl.hidden=true}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.hello');if(!b||!LIVE)return;
var k=b.dataset.k,s=liveAt(k,'earth')/299792.458,t0=Date.now(),out=b.nextElementSibling,end=new Date(t0+s*1000);
var when=s<120?'':' It will arrive at '+end.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})+(end.toDateString()!==new Date().toDateString()?' tomorrow':'')+', your time.';
out.innerHTML='<div class="hello-bar"><i></i></div><p>Your hello is flying at the speed of light.'+when+'</p>';var bar=out.querySelector('i');b.disabled=true;
(function step(){if(!out.isConnected)return;var f=Math.min(1,(Date.now()-t0)/1000/s);bar.style.width=(f*100).toFixed(2)+'%';
if(f<1)return setTimeout(step,s<120?50:1000);out.querySelector('p').textContent='It arrived! Your hello reached '+LIVE_WHO[k].split(',')[0].replace(/^The /,'the ')+' after '+lightText(s)+'.';b.disabled=false})()});
function storyHTML(t,pv,nx){
return'<section class="sp" style="--c:'+C[t.world]+';--art:'+A[t.world]+'"><a class="back" href="#stories">Back to all stories</a><h1>'+h(t.title)+'</h1><span class="tag">'+N[t.world]+'</span>'+badgesHTML(t,true)+waitedHTML(t)+modelHTML(t)+
'<div class="body"><div class="story-copy">'+t.paragraphs.map(paraHTML).join('')+'</div>'+photoHTML(t)+
'<p class="source-note">'+h(t.location)+'</p>'+liveHTML(t)+
'<h2>How it worked</h2>'+factsHTML(t.howItWorked)+
'<h2>What it taught us</h2>'+factsHTML(t.whatItTaught)+quizHTML(t)+
(t.film?'<h2>Watch Comet tell the story</h2>'+FILM_HTML:'')+
'<h2>Watch</h2>'+watchHTML(t)+'</div>'+resHTML(t)+
'<div class="pn"><span>'+(pv?'<a href="#'+pv.id+'"><small>Previous</small>'+h(pv.title)+'</a>':'')+'</span><span>'+(nx?'<a href="#'+nx.id+'"><small>Next</small>'+h(nx.title)+'</a>':'')+'</span></div></section>'}
function route(){var hs=location.hash.slice(1),i=STORIES.findIndex(function(t){return t.id===hs});
if(i>-1){var t=STORIES[i];vh.hidden=true;vs.hidden=false;storyEl.innerHTML=storyHTML(t,STORIES[i-1],STORIES[i+1]);
document.title=t.title+' | Rocket Raccoons';scrollTo(0,0);if(window.RR3D)RR3D.init(t.id)}
else{vs.hidden=true;vh.hidden=false;document.title='Rocket Raccoons';layoutTimeline();var e=hs&&document.getElementById(hs);if(e)e.scrollIntoView();else scrollTo(0,0)}}
var bot=document.getElementById('bot'),bub=document.getElementById('bub'),cur=null,activeStopIndex=-1,tt,ft,arrivalTimer,storyPromptTimer=null,storyWasVisible=false,storyPromptOpen=false,storyDeclined=false,resumePoint=null,currentUnitIndex=-1,currentWordIndex=0,lx=0,q=function(s){return document.querySelector(s)};
function stops(){
if(!vs.hidden){
 var out=[{el:q('#story .sp'),x:'r',y:62,t:"Welcome to this story! I will ride along as you scroll."}];
 // Stop for the interactive 3D model section (sits between the title and the story text).
 var m3=q('#story .model3d'),h1=q('#story h1');
 if(m3)out.push({el:m3,x:'r',y:55,t:"Here is the 3D model"+(h1?" of "+h1.textContent.trim():"")+". Drag it to spin it around and look closely at the little details. You can also press Reset view to start again."});
 // Treat each visible story paragraph as its own stop. Comet speaks that stop once,
 // then waits silently until the next paragraph or section reaches the reading line.
 var paras=[].slice.call(document.querySelectorAll('#story .story-copy p'));
 paras.forEach(function(el,i){out.push({el:el,x:'r',y:50,t:el.textContent.trim()})});
 // After the story text, Comet only introduces each section in a sentence (it does not read the cards aloud).
 var intro={'where is it right now?':'Look, this number is live! It shows how far away it is right now. Try sending it a radio hello.','how it worked':'This part is about how the machine worked, piece by piece.','what it taught us':'This part shows what scientists learned from this mission.','mission check':'Mission check! Answer my question to earn an explorer badge.','watch comet tell the story':'Here is my little animated film. Press play and I will tell this story myself!','watch':'And here is the mission video. Press play, and I will be quiet while you watch!'};
 [].forEach.call(document.querySelectorAll('#story .body h2'),function(el){var k=el.textContent.trim().toLowerCase();out.push({el:el,x:'r',y:55,t:intro[k]||(el.textContent.trim()+'. Here is the next part of the mission.')})});
 var pn=q('#story .pn');if(pn)out.push({el:pn,x:'r',y:60,t:"Ready for another one? Use Next, or head back to the menu."});
 return out
}
return[
{el:q('#top'),x:'r',y:64,t:"Hi, I am Comet, a raccoon astronaut! Scroll and I will show you around the machines left behind."},
{el:q('#worlds'),x:'l',y:56,t:"This is Explore. Tap the Moon, Mars or Deep space to see what was left behind in each place. Pick a world and I will show you what is still out there."},
{el:q('#inside'),x:'r',y:50,t:"Inside you will find stories told by the machines, mission films, and the science they made possible."},
{el:q('#stories'),x:'r',y:62,t:"The story menu! Every row opens its own page. Pick one and I will come with you."},
{el:q('#why'),x:'l',y:52,t:"And this is why we made Rocket Raccoons: so every kid can hear these machines tell their own stories."},
{el:q('footer'),x:'r',y:46,t:"That is the end of this page. Come back any time!"}
]}

function place(s,first){var nx=s.x==='l'?16:innerWidth-100,ny=Math.max(110,innerHeight*s.y/100-40);
if(!first){bot.classList.add('fly');bot.style.setProperty('--tilt',(nx>lx?14:nx<lx?-14:0)+'deg');clearTimeout(ft);ft=setTimeout(function(){bot.classList.remove('fly');bot.style.setProperty('--tilt','0deg')},1800)}
lx=nx;bot.className=(bot.classList.contains('fly')?'fly ':'')+s.x;bot.style.left=nx+'px';bot.style.top=ny+'px'}
function say(t){bub.classList.remove('reader-prompt');chirp();clearInterval(tt);bub.textContent='';bub.classList.add('on');bot.classList.remove('wave');void bot.offsetWidth;bot.classList.add('wave');
if(hasTTS&&voiceOn){hush();setMood('excited');var v=moodVoice('playful');speak(t,v.p,v.r,null,null,sess)}
if(rm){bub.textContent=t;return}var i=0;tt=setInterval(function(){bub.textContent=t.slice(0,++i);if(i>=t.length){clearInterval(tt);tt=setTimeout(function(){bub.classList.remove('on')},7600)}},22)}
function storyTextVisible(){var copy=q('#story .story-copy');if(!copy)return false;var r=copy.getBoundingClientRect();return r.top<innerHeight*.84&&r.bottom>innerHeight*.12}
function maybeAskStory(){
if(vs.hidden||!hasTTS||bot.hidden)return false;
var copy=q('#story .story-copy');if(!copy)return false;
var visible=storyTextVisible();
if(!visible){
 storyWasVisible=false;storyDeclined=false;clearTimeout(storyPromptTimer);storyPromptTimer=null;
 // Once the story text has left the viewport, dismiss the reading invitation
 // and hand Comet back to the regular page-by-page tour.
 if(storyPromptOpen||bub.classList.contains('reader-prompt')){
  storyPromptOpen=false;lock=false;clearTimeout(tt);clearInterval(tt);
  bub.classList.remove('on','reader-prompt');bub.textContent='';cur=null;
 }
 return false
}
clearTimeout(arrivalTimer);
if(!storyWasVisible){storyWasVisible=true;clearTimeout(storyPromptTimer);storyPromptTimer=setTimeout(function(){storyPromptTimer=null;if(!reading&&!lock&&!storyPromptOpen&&storyTextVisible())ask()},430)}
return true
}
function upd(){if(lock)return;var S=stops(),candidate=0;for(var i=0;i<S.length;i++){if(S[i].el&&S[i].el.getBoundingClientRect().top<=innerHeight*.55)candidate=i}
if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)candidate=S.length-1;
/* Speak once whenever the active stop changes. Small scrolls inside the same stop do not repeat it; returning to an earlier stop counts as entering it again and plays its script again. */if(candidate!==activeStopIndex){activeStopIndex=candidate;var c=S[activeStopIndex];if(c&&c!==cur){clearTimeout(arrivalTimer);cur=c;place(c);/* Wait 0.6 seconds after reaching the selected section/paragraph. */arrivalTimer=setTimeout(function(){if(cur===c&&!reading&&!lock)say(c.t)},600)}}}
var sp=false;addEventListener('scroll',function(){if(!sp){sp=true;requestAnimationFrame(function(){sp=false;if(!bot.hidden){upd();maybeAskStory()}})}},{passive:true});
addEventListener('resize',function(){if(cur)place(cur,true)});
addEventListener('hashchange',function(){clearTimeout(arrivalTimer);cur=null;activeStopIndex=-1;if(hasTTS){sess++;hush()}setTimeout(function(){upd();maybeAskStory()},350)});
document.getElementById('botb').addEventListener('click',function(){if(cur)say(cur.t)});
document.getElementById('botx').addEventListener('click',function(){clearTimeout(arrivalTimer);clearTimeout(storyPromptTimer);storyPromptTimer=null;clearTimeout(ht);clearInterval(tt);if(hasTTS){sess++;hush()}try{if(typeof stopPioneerFilm==='function')stopPioneerFilm()}catch(e){}if(reading){if(currentUnitIndex>=0)resumePoint={i:currentUnitIndex,word:currentWordIndex};endR()}storyPromptOpen=false;lock=false;bub.classList.remove('on','reader-prompt','reader-text');bot.classList.remove('talk');bot.hidden=true;document.getElementById('botshow').hidden=false});
document.getElementById('botshow').addEventListener('click',function(){bot.hidden=false;this.hidden=true;cur=null;activeStopIndex=-1;storyDeclined=false;storyWasVisible=false;if(!maybeAskStory())upd()});
// ===== Comet reads stories aloud =====
// Everything Comet says outside the stories. tools/narration.py records these too.
var SAY={"paused": "Story paused. Do you want to resume or end the story?", "ended": "Okay, story ended. Ask me again any time!", "complete": "Story complete! You made it all the way out there with me, space cadet. I am giving you an imaginary gold star.", "ask": "Ready for story time? I will read the story aloud for you!", "askResume": "Want to continue from the spot where we paused?", "stopHere": "Paused at this spot, captain. We can pick up right here!", "stopAll": "All stopped, captain. Your story is ready when you are.", "welcomeBack": "Welcome back, space cadet! Let us pick up right where we paused.", "hello": "Hello! I am Comet, as you already know. Let’s read this story together!", "normalVoice": "This is my normal voice."};
var lock=false,reading=false,sess=0,units=[],ht,jc=0,ic=0,cc=0,hasTTS='speechSynthesis' in window&&'SpeechSynthesisUtterance' in window,voice=null,AC=null,gz=document.getElementById('gaze'),
J=["Why did the Moon skip dessert? Because it was already full!","What is a raccoon astronaut's favorite key on the keyboard? The space bar!","How does the solar system hold up its pants? With an asteroid belt!","Why did the robot go on vacation? It needed to recharge its batteries!","What do you call a tired rocket? Ex-hausted!"],
I=["Ooh, are you still with me? Good listening, space cadet!","Pay attention, this next bit is one of my favorites!","Hmm, interesting, right? Machines can be pretty brave.","Wow, my antenna is tingling. Something exciting is coming up!"];
// Comet's voice. Default: the clearest natural English voice on this device. "Robot voice" switches to a
// novelty robotic voice where one exists (Zarvox, Trinoids, Cellos… on macOS) and restores Comet's bouncy pitch.
var robotOn=false,voiceNatural=null,voiceRobot=null;try{robotOn=localStorage.getItem('rr-robot-voice')==='1'}catch(e){}
var NOVELTY=/Zarvox|Trinoids|Cellos|Albert|Whisper|Bad News|Bahh|Bells|Boing|Bubbles|Deranged|Good News|Hysterical|Jester|Organ|Superstar|Wobble|Fred|Ralph|Junior|Kathy|Princess|Grandma|Grandpa|Rocko|Shelley|Flo|Eddy|Reed|Sandy/i;
function voiceScore(x){var n=x.name,sc=0;
 if(/natural|neural|premium|enhanced/i.test(n))sc+=40;
 if(/Google (US|UK) English/i.test(n))sc+=30;
 if(/Samantha|Ava|Allison|Susan|Zoe|Daniel|Karen|Moira|Tessa|Serena|Kate|Oliver|Aria|Jenny|Guy|Libby|Sonia|Ryan|Natasha|William|Alex\b|Zira|David|Mark/i.test(n))sc+=20;
 if(/en[-_]US/i.test(x.lang))sc+=6;else if(/en[-_](GB|AU|IE|CA|NZ)/i.test(x.lang))sc+=4;
 if(x.localService)sc+=1;return sc}
function pick(){
 var v=speechSynthesis.getVoices().filter(function(x){return /^en(?:-|_)/i.test(x.lang)});
 voiceRobot=v.filter(function(x){return /Zarvox|Trinoids|Cellos|Albert|Fred|Ralph/i.test(x.name)})[0]||null;
 voiceNatural=v.filter(function(x){return !NOVELTY.test(x.name)}).sort(function(a,b){return voiceScore(b)-voiceScore(a)})[0]||v[0]||null;
 voice=robotOn&&voiceRobot?voiceRobot:voiceNatural
}
if(hasTTS){pick();speechSynthesis.onvoiceschanged=pick}
function boop(f){if(!snd||!audioUnlocked)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();var t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='square';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*2,t+.12);g.gain.setValueAtTime(.06,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g);g.connect(AC.destination);o.start();o.stop(t+.17)}catch(e){}}
function bubbleAction(fn){return function(ev){var had=bub.contains(document.activeElement);fn(ev);if(!had)return;
setTimeout(function(){var a=document.activeElement;if(a&&a!==document.body&&a.isConnected&&!(bub.contains(a)&&!bub.classList.contains('on')))return;
var first=bub.classList.contains('on')&&bub.querySelector('button');(first||document.getElementById('botb')).focus({preventScroll:true})},0)}}
function B(m,btns){bub.classList.remove('reader-prompt','reader-text');clearInterval(tt);clearTimeout(ht);bub.textContent='';var s=document.createElement('span');s.textContent=m;bub.appendChild(s);bub.appendChild(document.createElement('br'));(btns||[]).forEach(function(b){var e=document.createElement('button');e.textContent=b[0];if(b[2])e.className='y';e.onclick=bubbleAction(b[1]);bub.appendChild(e)});bub.classList.add('on');
if(!reading&&hasTTS&&voiceOn){hush();setMood('excited');var v=moodVoice('playful');speak(m,v.p,v.r,null,null,sess)}}
function esc(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
// Smooth reading: speak whole phrases (up to ~24 words, split at natural punctuation) instead of tiny 6-word pieces.
function cutAt(words,a){var n=words.length,b=Math.min(a+24,n);if(b>=n)return n;for(var j=b-1;j>=a+8;j--){if(/[,;:)\u2014\u2013]$/.test(words[j].t)||/\u2014$/.test(words[j].t))return j+1}return b}
// Split into sentences only at . ! ? followed by a space and a capital (or the end), so "21.55 kg" and "U.S. spacecraft" stay whole.
function sentences(t){var out=[],re=/[.!?]+["'”’)\]]*(?=\s+[A-Z“"'‘(]|\s*$)/g,last=0,m;while((m=re.exec(t))){var end=m.index+m[0].length;out.push(t.slice(last,end));last=end;if(!m[0].length)re.lastIndex++}if(last<t.length)out.push(t.slice(last));return out.length?out:[t]}
// Wraps every word in a .w span for highlighting. A leading speaker label ("Spirit:") keeps its styling.
function wrap(el){var t=el.textContent,sp=el.querySelector('.speaker'),spWords=sp?sp.textContent.split(/\s+/).filter(Boolean).length:0,parts=sentences(t),out=[];el.innerHTML='';parts.forEach(function(part){if(!part.trim())return;var words=[],re=/\S+/g,m;while((m=re.exec(part)))words.push({t:m[0],i:m.index});for(var a=0,b=0;a<words.length;a=b){b=cutAt(words,a);var from=a===0?0:words[a].i,to=b<words.length?words[b].i:part.length,chunk=part.slice(from,to),box=document.createElement('span');box.className='story-sentence';var h='',l=0,ix=[];chunk.replace(/\S+/g,function(w,i){h+=esc(chunk.slice(l,i))+'<span class="w">'+esc(w)+'</span>';ix.push(i);l=i+w.length});h+=esc(chunk.slice(l));box.innerHTML=h;el.appendChild(box);out.push({t:chunk,ix:ix,w:box.querySelectorAll('.w')})}});
if(spWords){var ws=el.querySelectorAll('.w');for(var k=0;k<spWords&&k<ws.length;k++)ws[k].classList.add('speaker')}return out}
// ===== Recorded narration =====
// tools/narration.py records every phrase Comet says (Kokoro neural voice) into audio/<key>.mp3 and lists them in
// audio/manifest.js. A phrase is exactly one reading chunk: a sentence, or a piece of at most ~24 words.
// Anything without a recording falls back to the browser voice; "Robot voice" always uses the browser.
var CLIPS=window.RR_AUDIO||{},narrEl=new Audio(),narrJob=0,narrTimer=0;narrEl.preload='auto';
function phraseKey(t){t=t.replace(/\s+/g,' ').trim();var x=0x811c9dc5;for(var i=0;i<t.length;i++){x^=t.charCodeAt(i);x=Math.imul(x,0x01000193)>>>0}return('0000000'+x.toString(16)).slice(-8)}
function phrases(t){var out=[];sentences(t).forEach(function(part){if(!part.trim()){if(out.length)out[out.length-1]+=part;return}var words=[],re=/\S+/g,m;while((m=re.exec(part)))words.push({t:m[0],i:m.index});
 for(var a=0,b=0;a<words.length;a=b){b=cutAt(words,a);out.push(part.slice(a===0?0:words[a].i,b<words.length?words[b].i:part.length))}});return out}
function hasClips(t){if(robotOn)return false;var ps=phrases(t);return ps.length>0&&ps.every(function(p){return CLIPS[phraseKey(p)]})}
function clipSrc(p){return'audio/'+phraseKey(p)+'.mp3'}
function playClips(t,ob,done,id){var ps=phrases(t),job=++narrJob,i=0,base=0;
 function step(){clearInterval(narrTimer);if(job!==narrJob)return;
  if(i>=ps.length){bot.classList.remove('talk');if(id===sess&&done)done();return}
  var p=ps[i],len=p.length,start=base,dur=CLIPS[phraseKey(p)],moved=false,adv=function(){if(job!==narrJob||moved)return;moved=true;clearInterval(narrTimer);base+=len;i++;step()};
  narrEl.onended=adv;narrEl.onerror=adv;narrEl.src=clipSrc(p);
  if(ps[i+1]){var pre=new Audio();pre.preload='auto';pre.src=clipSrc(ps[i+1])}
  bot.classList.add('talk');
  var pr=narrEl.play();if(pr&&pr.catch)pr.catch(function(){if(job===narrJob)setTimeout(adv,dur*1000)}); // autoplay blocked: keep pace silently
  if(ob)narrTimer=setInterval(function(){if(job!==narrJob){clearInterval(narrTimer);return}var d=narrEl.duration||dur;if(d)ob({charIndex:start+Math.floor(len*Math.min(1,narrEl.currentTime/d))})},90)}
 step()}
// Stop whatever Comet is saying: a recording or the browser voice.
function hush(){narrJob++;clearInterval(narrTimer);cancelAnimationFrame(followAnim);try{narrEl.pause()}catch(e){}if(hasTTS)window.speechSynthesis.cancel();bot.classList.remove('talk')}
function talking(){return!narrEl.paused||(hasTTS&&window.speechSynthesis.speaking)}
function speak(t,pi,ra,ob,done,id){
if(bot.hidden)return;
if(hasClips(t)){playClips(t,ob,done,id);return}
var u=new SpeechSynthesisUtterance(t);if(voice){u.voice=voice;u.lang=voice.lang||'en-US'}else u.lang='en-US';
// Comet's signature delivery is cheerful, curious and animated, with a friendly robotic bounce.
 // Natural voices sound best close to their normal pitch and speed; the robot keeps Comet's full bounce.
 if(!robotOn){pi=1+(pi-1)*.35;ra=Math.min(ra,1.05)}
 u.pitch=Math.max(.7,Math.min(2,pi));u.rate=ra;u.volume=1;if(ob)u.onboundary=ob;
var f=function(){bot.classList.remove('talk');if(id===sess&&done)done()};u.onend=f;u.onerror=f;bot.classList.add('talk');speechSynthesis.speak(u)
}
function setMood(m){bot.classList.remove('mood-excited','mood-wonder','mood-sad','mood-playful','mood-warm');bot.classList.add('mood-'+(m||'warm'))}
function moodFor(text){
var t=(text||'').toLowerCase();
// Endings first: a paragraph that mentions a machine going quiet is read gently, even if it also celebrates.
if(/last signal|last message|final (signal|message)|no reply|silent|silenced|faded|grew weaker|into the dark|goodbye|alone|quietly|could not|couldn't|lost|vanished|ran dry|ran out|went dark|drained|trapped|stuck|swallowed|damaged|rough landing|hardest part/.test(t))return'sad';
if(/golden plaque|hello from|hope|beautiful|stars|two million years|look up tonight|somewhere out there|museum with no walls|mysterious|big question|time capsules/.test(t))return'wonder';
if(/jupiter|asteroid|launch|first close|flew past|crossed|enormous|giant|explor|adventure|working for decades|first|record|bounce|blasted|landed|flight/.test(t))return'excited';
return'excited'
}
function readVoice(m){return m==='sad'?{p:1.0,r:.92}:m==='wonder'?{p:1.2,r:.98}:{p:1.3,r:1.0}}
function moodVoice(m){return m==='sad'?{p:1.02,r:.94}:m==='wonder'?{p:1.38,r:1.08}:m==='excited'?{p:1.62,r:1.2}:m==='playful'?{p:1.52,r:1.18}:{p:1.38,r:1.12}}

// While Comet reads, it scrolls to follow the words, unless you are scrolling the page yourself.
var userScrollUntil=0,followAnim=0;function userScrolled(){if(!reading)return;userScrollUntil=Date.now()+6000;cancelAnimationFrame(followAnim)}
// Comet's follow-scroll is animated here, frame by frame, so your own scrolling can stop it at once.
function jumpTo(y){try{scrollTo({top:y,behavior:'instant'})}catch(e){scrollTo(0,y)}}
function followTo(y){cancelAnimationFrame(followAnim);if(rm){jumpTo(y);return}var y0=scrollY,t0=performance.now();
(function step(now){var k=Math.min(1,(now-t0)/450),e=k<.5?2*k*k:1-Math.pow(2-2*k,2)/2;jumpTo(y0+(y-y0)*e);if(k<1)followAnim=requestAnimationFrame(step)})(t0)}
['wheel','touchmove'].forEach(function(e){addEventListener(e,userScrolled,{passive:true})});
addEventListener('keydown',function(e){if(/^(ArrowUp|ArrowDown|PageUp|PageDown|Home|End| )$/.test(e.key)&&!/INPUT|TEXTAREA/.test(e.target.tagName))userScrolled()});
function look(el){var r=el.getBoundingClientRect(),b=bot.getBoundingClientRect(),dx=r.left+r.width/2-(b.left+42),dy=r.top+r.height/2-(b.top+30),n=Math.hypot(dx,dy)||1;gz.style.transform='translate('+(dx/n*5.2)+'px,'+(dy/n*3.2)+'px)';bot.style.setProperty('--tilt',(dx<0?-12:12)+'deg');
if(reading&&Date.now()>userScrollUntil&&(r.top<innerHeight*.2||r.bottom>innerHeight*.7))followTo(scrollY+r.top-innerHeight*.4);
if(innerWidth>=820)bot.style.top=Math.min(innerHeight-150,Math.max(110,r.top-30))+'px'}
function ctl(){return[['Pause',pauseR]]}
function pauseR(){if(!reading)return;resumePoint={i:Math.max(0,currentUnitIndex),word:Math.max(0,currentWordIndex)};sess++;hush();endR();lock=true;storyPromptOpen=true;setMood('warm');B(SAY.paused,[['Resume',function(){storyPromptOpen=false;lock=true;start(resumePoint,true)},true],['End story',endStory]]);bub.classList.add('reader-prompt')}
function endStory(){sess++;hush();resumePoint=null;currentUnitIndex=-1;currentWordIndex=0;storyPromptOpen=false;storyDeclined=true;endR();B(SAY.ended);clearTimeout(ht);ht=setTimeout(function(){bub.classList.remove('on','reader-prompt')},4000)}
function read(i,id,wordStart){if(hasClips(units[i].t))wordStart=0;var un=units[i],startWord=Math.max(0,Math.min(wordStart||0,Math.max(0,un.w.length-1))),baseChar=un.ix[startWord]||0,k=startWord-1,got=0,fb,feel=moodFor(un.t),v=readVoice(feel),adv=function(n){if(id!==sess||!reading){clearInterval(fb);return}if(n>=0&&n<un.w.length&&n!==k){if(un.w[k])un.w[k].classList.remove('on');k=n;currentUnitIndex=i;currentWordIndex=n;resumePoint={i:i,word:n};un.w[n].classList.add('on');look(un.w[n])}};
currentUnitIndex=i;currentWordIndex=startWord;resumePoint={i:i,word:startWord};
setMood(feel);B(un.t,ctl());bub.classList.add('reader-text');adv(startWord);
speak(un.t.slice(baseChar),v.p,v.r,function(e){got=1;var n=startWord;for(var j=startWord;j<un.ix.length;j++)if(un.ix[j]-baseChar<=e.charIndex)n=j;adv(n)},function(){clearInterval(fb);if(un.w[k])un.w[k].classList.remove('on');next(i+1,id,0)},id);
fb=setInterval(function(){if(!got&&!speechSynthesis.paused)adv(k+1)},400)}
function chat(cb,id){var joke=cc++%2===0,m=joke?J[jc++%J.length]+" Hehe! Okay, back to our story!":I[ic++%I.length],feel=joke?'playful':'warm',v=moodVoice(feel);setMood(feel);gz.style.transform='';bot.style.setProperty('--tilt','0deg');B(m,ctl());boop(joke?560:390);speak(m,v.p,v.r,null,cb,id)}
function next(i,id,wordStart){if(id!==sess)return;if(i>=units.length)return finish(id);currentUnitIndex=i;currentWordIndex=wordStart||0;resumePoint={i:i,word:wordStart||0};read(i,id,wordStart||0)}
function finish(id){if(id!==sess)return;resumePoint=null;currentUnitIndex=-1;currentWordIndex=0;endR();setMood('wonder');B(SAY.complete);boop(680)}
function endR(){reading=false;lock=false;bot.classList.remove('reading-mode','talk');bot.style.transition='';gz.style.transform='';bot.style.setProperty('--tilt','0deg');setMood('warm');document.querySelectorAll('.w.on').forEach(function(e){e.classList.remove('on')});clearTimeout(ht);ht=setTimeout(function(){bub.classList.remove('on')},5000);cur=null}
function stopR(){
if(reading&&currentUnitIndex>=0)resumePoint={i:currentUnitIndex,word:currentWordIndex};
sess++;hush();endR();setMood('excited');
B(resumePoint?SAY.stopHere:SAY.stopAll);
setTimeout(function(){if(!vs.hidden&&!bot.hidden&&storyTextVisible()&&!reading&&!storyPromptOpen)ask()},260)
}
function dock(y){bot.className='fly r';bot.style.left=(innerWidth-100)+'px';bot.style.top=y+'px';lx=innerWidth-100;setTimeout(function(){bot.classList.remove('fly')},1800)}
function start(from,quiet){var point=from||resumePoint,beginAt=point?{i:point.i,word:point.word||0}:null;resumePoint=null;var id=++sess;hush();clearTimeout(storyPromptTimer);storyPromptTimer=null;storyPromptOpen=false;reading=true;lock=true;currentUnitIndex=beginAt?beginAt.i:-1;currentWordIndex=beginAt?beginAt.word:0;resumePoint=beginAt?{i:beginAt.i,word:beginAt.word}:null;bot.classList.add('reading-mode');setMood('excited');
// Read only the marked story narrative. Titles, headings, explanations and video text are left out.
var copy=q('#story .story-copy'),els=copy?[].slice.call(copy.children):[];if(copy&&!els.length)els=[copy];
units=els.reduce(function(all,el){return all.concat(wrap(el))},[]);
bot.style.transition='top .9s ease,left 1.2s ease';dock(innerWidth<820?innerHeight-150:200);
if(quiet&&units.length){next(beginAt.i,id,beginAt.word);return}
var intro=beginAt?SAY.welcomeBack:SAY.hello;
B(intro,ctl());boop(520);var introVoice=moodVoice('excited');setMood('excited');speak(intro,introVoice.p,introVoice.r,null,function(){if(units.length)next(beginAt?beginAt.i:0,id,beginAt?beginAt.word:0);else endR()},id)}
function ask(){if(!hasTTS||vs.hidden||bot.hidden||reading||storyPromptOpen||storyDeclined||!storyTextVisible())return;storyPromptOpen=true;lock=true;chirp();clearTimeout(tt);clearInterval(tt);dock(Math.max(130,innerHeight*.5));
var hasResume=!!resumePoint,question=hasResume?SAY.askResume:SAY.ask;
B(question,[hasResume?'Yes, continue':'Yes, read to me','Not right now'].map(function(label,i){return [label,i===0?function(){storyPromptOpen=false;start(hasResume?resumePoint:null)}:function(){sess++;hush();storyPromptOpen=false;storyDeclined=true;resumePoint=null;lock=false;bub.classList.remove('on','reader-prompt');bot.classList.remove('talk');cur=null},i===0]}));
bub.classList.add('reader-prompt')
}
// A small, self-contained animated story film. Comet narrates each scene with the selected character voice.
var pioneerFilmLines=(storyById('pioneer-10')||{}).film||[],filmIndex=0,filmSession=0;
function pioneerFilmStep(id){if(id!==filmSession)return;var scene=document.getElementById('pioneer-scene'),cap=document.getElementById('pioneer-caption'),prog=document.getElementById('pioneer-progress'),btn=document.getElementById('pioneer-film-play');if(!scene)return;scene.dataset.scene=String(filmIndex);cap.textContent=pioneerFilmLines[filmIndex];prog.style.width=((filmIndex+1)/pioneerFilmLines.length*100)+'%';scene.classList.add('narrating');var feel=moodFor(pioneerFilmLines[filmIndex]),v=moodVoice(feel);setMood(feel);speak(pioneerFilmLines[filmIndex],v.p,v.r,null,function(){scene.classList.remove('narrating');filmIndex++;if(filmIndex<pioneerFilmLines.length){pioneerFilmStep(id)}else{setMood('wonder');btn.textContent='↻ Replay story film';btn.dataset.playing='no';cap.textContent='The end! Pioneer 10 is still on its way. Thanks for travelling with Comet!'}},id)}
function playPioneerFilm(){if(!hasTTS){var cap=document.getElementById('pioneer-caption');if(cap)cap.textContent='This browser does not support speech playback, but the animated scenes are still available.';return}var btn=document.getElementById('pioneer-film-play');if(btn.dataset.playing==='yes')return;filmIndex=0;filmSession=++sess;hush();btn.dataset.playing='yes';btn.textContent='Playing…';pioneerFilmStep(filmSession)}
function stopPioneerFilm(){filmSession=++sess;if(hasTTS)hush();setMood('warm');var btn=document.getElementById('pioneer-film-play'),scene=document.getElementById('pioneer-scene'),cap=document.getElementById('pioneer-caption'),prog=document.getElementById('pioneer-progress');if(btn){btn.dataset.playing='no';btn.textContent='▶ Play story film'}if(scene){scene.classList.remove('narrating');scene.dataset.scene='0'}if(cap)cap.textContent='Comet is ready to tell you about a little spacecraft with a very long journey.';if(prog)prog.style.width='0%'}
document.addEventListener('click',function(e){if(e.target.closest('#pioneer-film-play'))playPioneerFilm();if(e.target.closest('#pioneer-film-stop'))stopPioneerFilm()});
addEventListener('hashchange',function(){clearTimeout(storyPromptTimer);storyPromptTimer=null;storyWasVisible=false;storyDeclined=false;storyPromptOpen=false;resumePoint=null;currentUnitIndex=-1;currentWordIndex=0;if(hasTTS){sess++;hush()}if(reading)endR();lock=false;setTimeout(upd,350)});
// ===== soft UI sounds (all through one quiet master gain) =====
var snd=true,voiceOn=true,M=null,lastH=null,lastT=0,sb=document.getElementById('snd'),vb=document.getElementById('voice'),audioUnlocked=false;
var rb=document.getElementById('robot');
// Keep Voice and Robot voice a small gap to the right of Sound, whatever the label widths. On a narrow
// phone, Robot voice moves up above Sound instead of running off the screen.
function placeVoice(){var r=sb.getBoundingClientRect();if(!r.width)return;vb.style.left=Math.round(r.right+10)+'px';
var v=vb.getBoundingClientRect(),w=rb.getBoundingClientRect().width;
if(v.right+10+w<=innerWidth-12){rb.style.left=Math.round(v.right+10)+'px';rb.style.bottom=''}else{rb.style.left=r.left+'px';rb.style.bottom=Math.round(innerHeight-r.top+10)+'px'}}
placeVoice();addEventListener('load',placeVoice);addEventListener('resize',placeVoice);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(placeVoice);if(window.ResizeObserver){var ro=new ResizeObserver(placeVoice);ro.observe(sb);ro.observe(vb)}
// Always start enabled when this file is opened. Do not inherit an old "off" choice.
function paint(){
 sb.textContent=!snd?'Sound off':(audioUnlocked?'Sound on':'Sound on · tap once');
 sb.setAttribute('aria-pressed',snd);
}
paint();
function ac(){
 if(!AC){var Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)throw new Error('Web Audio is not supported');AC=new Ctx()}
 if(!M){var cp=AC.createDynamicsCompressor();M=AC.createGain();M.gain.value=.85;M.connect(cp);cp.connect(AC.destination)}
 if(AC.state==='suspended')AC.resume().catch(function(){});
 return AC
}
function unlockAudio(){
 if(!snd||audioUnlocked)return;
 try{
  var a=ac();
  var ready=a.state==='running'?Promise.resolve():a.resume();
  ready.then(function(){
   if(!snd)return;
   audioUnlocked=true;paint();
   // A short confirmation tone proves that the browser audio output is unlocked.
   tone(880,.12,'sine',.035);
  }).catch(function(){paint()});
 }catch(e){paint()}
}
// Browsers block audible autoplay. Unlock on the first real user gesture,
// then all hover, click, navigation and story sound effects can play normally.
['pointerdown','touchstart','keydown'].forEach(function(evt){
 document.addEventListener(evt,unlockAudio,{passive:true});
});
function tone(f,d,ty,v,dl,to){if(!snd||!audioUnlocked)return;try{var a=ac(),t=a.currentTime+(dl||0),o=a.createOscillator(),g=a.createGain();o.type=ty||'sine';o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(M);o.start(t);o.stop(t+d+.02)}catch(e){}}
function whoosh(up){if(!snd||!audioUnlocked)return;try{var a=ac(),n=a.sampleRate*.6|0,b=a.createBuffer(1,n,a.sampleRate),D=b.getChannelData(0),i;for(i=0;i<n;i++)D[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n);
var s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain(),t=a.currentTime;s.buffer=b;f.type='bandpass';f.Q.value=1.1;f.frequency.setValueAtTime(up?300:2200,t);f.frequency.exponentialRampToValueAtTime(up?2200:300,t+.55);g.gain.value=.06;s.connect(f);f.connect(g);g.connect(M);s.start(t)}catch(e){}}
var SFX={hover:function(){tone(1250,.05,'sine',.02)},row:function(){tone(520,.1,'triangle',.035);tone(780,.1,'triangle',.025,.045)},click:function(){tone(660,.08,'sine',.045);tone(990,.11,'sine',.035,.05)},
tab:function(w){var f={moon:700,mars:440,deep:330}[w]||500;tone(f,.14,'triangle',.045);tone(f*1.5,.2,'sine',.03,.06);tone(f*2,.26,'sine',.015,.12)},
open:function(){whoosh(1);tone(880,.3,'sine',.035,.38);tone(1320,.4,'sine',.025,.46)},back:function(){whoosh(0);tone(440,.2,'triangle',.03,.1)},launch:function(){whoosh(1);tone(523,.2,'sine',.04);tone(784,.3,'sine',.035,.1)},chirp:function(){tone(900,.07,'sine',.035,0,1400);tone(1200,.09,'sine',.03,.08,1800)}};
function chirp(){SFX.chirp()}
document.addEventListener('pointerover',function(e){if(e.pointerType!=='mouse'||reading)return;var t=e.target.closest&&e.target.closest('a,button,.mi');if(!t||t===lastH||t.id==='snd')return;var n=performance.now();if(n-lastT<70)return;lastT=n;lastH=t;t.classList.contains('mi')?SFX.row():SFX.hover()});
document.addEventListener('pointerout',function(e){if(e.target===lastH)lastH=null});
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('a,button');if(!t||t.id==='snd'||t.closest('#bub'))return;
if(t.classList.contains('mi'))SFX.open();else if(t.closest('.tabs'))SFX.tab(t.dataset.w);else if(t.classList.contains('back')||t.closest('.pn'))SFX.back();else if(t.classList.contains('cta'))SFX.launch();else if(t.id==='botb')SFX.chirp();else SFX.click()});
sb.addEventListener('click',function(){
 snd=!snd;
 paint();
 if(snd){unlockAudio();if(audioUnlocked)SFX.click()}
});
function paintVoice(){
 vb.textContent=voiceOn?'Voice on':'Voice off';
 vb.setAttribute('aria-pressed',voiceOn);
}
paintVoice();
function paintRobot(){rb.setAttribute('aria-pressed',robotOn)}
paintRobot();
rb.addEventListener('click',function(){
 robotOn=!robotOn;paintRobot();
 try{localStorage.setItem('rr-robot-voice',robotOn?'1':'0')}catch(e){}
 if(hasTTS){pick();if(voiceOn&&!reading&&!talking()){var v=moodVoice('playful');speak(robotOn?'Beep boop! Robot voice on.':SAY.normalVoice,v.p,v.r,null,null,sess)}}
});
vb.addEventListener('click',function(){
 voiceOn=!voiceOn;
 paintVoice();
 if(!voiceOn&&hasTTS){
  hush();
  if(reading)stopR();
  bot.classList.remove('talk');
 }
});
// Safety net: if the browser or preview window ignores #hash links, open the story/menu directly.
document.addEventListener('click',function(e){var l=e.target.closest&&e.target.closest('a[href^="#"]');if(!l)return;var h=l.getAttribute('href').slice(1);
setTimeout(function(){try{if(location.hash.slice(1)!==h)location.hash=h}catch(x){}var story=STORIES.some(function(t){return t.id===h});if(story===vs.hidden)route()},180)});

// Full-screen control for the Apollo 15 cinematic on story page 2.
document.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('.falcon-fullscreen');
 if(!b)return;
 var frame=b.parentElement&&b.parentElement.querySelector('iframe');
 var target=frame||b.parentElement;
 if(!target)return;
 var req=target.requestFullscreen||target.webkitRequestFullscreen||target.mozRequestFullScreen;
 if(req){try{var result=req.call(target);if(result&&result.catch)result.catch(function(){if(b.parentElement&&b.parentElement.requestFullscreen)b.parentElement.requestFullscreen().catch(function(){});});}catch(err){if(b.parentElement&&b.parentElement.requestFullscreen)b.parentElement.requestFullscreen().catch(function(){});}}
 else if(b.parentElement&&b.parentElement.requestFullscreen){b.parentElement.requestFullscreen().catch(function(){});}
});
// The 30-second trailer opens in a dialog from the hero.
(function(){var d=document.getElementById('trailer'),o=document.getElementById('trailer-open');if(!d||!o)return;var v=d.querySelector('video');
o.addEventListener('click',function(){if(d.showModal)d.showModal();else d.setAttribute('open','');v.play().catch(function(){})});
function close(){v.pause();if(d.close)d.close();else d.removeAttribute('open');o.focus()}
document.getElementById('trailer-close').addEventListener('click',close);d.addEventListener('click',function(e){if(e.target===d)close()});d.addEventListener('close',function(){v.pause()})})();
// When a story video starts, Comet goes quiet (and pauses the story if it was reading one).
document.addEventListener('play',function(e){if(e.target.tagName!=='VIDEO')return;if(reading)pauseR();else hush()},true);
window.RRComet={phraseKey:phraseKey,phrases:phrases,
 // every phrase Comet can say on the current view (tour stops, story text, prompts, Pioneer's film)
 lines:function(){var L=stops().map(function(x){return x.t}).concat(Object.keys(SAY).map(function(k){return SAY[k]}),pioneerFilmLines);var out=[];
  L.forEach(function(t){phrases(t).forEach(function(p){var k=phraseKey(p);if(!out.some(function(o){return o.key===k}))out.push({key:k,text:p.replace(/\s+/g,' ').trim()})})});return out},
 missing:function(){return this.lines().filter(function(o){return!CLIPS[o.key]}).map(function(o){return o.text})}};
var f0=stops()[0];place(f0,true);
addEventListener('hashchange',route);route();setTimeout(function(){cur=null;upd()},430);
})();

// Full-screen control for embedded <video> players.
document.addEventListener('click',function(e){
  var b=e.target.closest('.video-fullscreen');
  if(!b)return;
  var wrap=b.closest('.video-player'),v=wrap&&wrap.querySelector('video');
  if(!wrap||!v)return;
  if(document.fullscreenElement){
    if(document.exitFullscreen)document.exitFullscreen();
    return;
  }
  if(wrap.requestFullscreen){wrap.requestFullscreen().catch(function(){if(v.webkitEnterFullscreen)v.webkitEnterFullscreen();});}
  else if(v.webkitEnterFullscreen){v.webkitEnterFullscreen();}
});
