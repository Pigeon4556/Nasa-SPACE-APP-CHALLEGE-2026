// ===== Realistic backdrop painter (visual only): Milky Way, star field and shaded planets =====
(function(){
var host=document.getElementById('space');if(!host||!document.createElement('canvas').getContext)return;
var small=Math.min(innerWidth,innerHeight)<700;
function RNG(s){return function(){s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
var PERM=new Uint8Array(512),VAL=new Float32Array(256);
(function(){var r=RNG(1977),i,j,t;for(i=0;i<256;i++){PERM[i]=i;VAL[i]=r()}for(i=255;i>0;i--){j=r()*(i+1)|0;t=PERM[i];PERM[i]=PERM[j];PERM[j]=t}for(i=0;i<256;i++)PERM[i+256]=PERM[i]})();
function vn(x,y){var xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi;xi&=255;yi&=255;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);
 var a=VAL[PERM[PERM[xi]+yi]],b=VAL[PERM[PERM[xi+1]+yi]],c=VAL[PERM[PERM[xi]+yi+1]],d=VAL[PERM[PERM[xi+1]+yi+1]];
 return a+(b-a)*fx+(c-a)*fy+(a-b-c+d)*fx*fy}
function fbm(x,y,o){var s=0,a=.5,t=0;for(var i=0;i<o;i++){s+=vn(x,y)*a;t+=a;a*=.5;x=x*2.03+17.1;y=y*2.03+9.7}return s/t}
function sm(a,b,x){var t=(x-a)/(b-a);t=t<0?0:t>1?1:t;return t*t*(3-2*t)}
function ramp(st,k){k=k<0?0:k>1?1:k;for(var i=1;i<st.length;i++){if(k<=st[i][0]){var a=st[i-1],b=st[i],f=(k-a[0])/((b[0]-a[0])||1);return[a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f,a[3]+(b[3]-a[3])*f]}}var l=st[st.length-1];return[l[1],l[2],l[3]]}

// ---------- sky ----------
var cv=document.createElement('canvas');cv.id='deep';host.insertBefore(cv,host.firstChild);
var lastW=0,lastH=0,TH=.5,CT=Math.cos(TH),ST2=Math.sin(TH);
function across(px,py){return px*ST2+py*CT-.03}
function paintSky(){
 var dpr=Math.min(window.devicePixelRatio||1,1.5),W=Math.round(innerWidth*1.06*dpr),H=Math.round(innerHeight*1.06*dpr);
 lastW=innerWidth;lastH=innerHeight;cv.width=W;cv.height=H;
 var g=cv.getContext('2d'),asp=W/H,cw=small?300:520,ch=Math.max(2,Math.round(cw/asp)),off=document.createElement('canvas');off.width=cw;off.height=ch;
 var og=off.getContext('2d'),im=og.createImageData(cw,ch),d=im.data,dn=RNG(42),x,y,o=0;
 for(y=0;y<ch;y++)for(x=0;x<cw;x++,o+=4){
  var px=(x/cw-.5)*asp,py=y/ch-.5,t=px*CT-py*ST2,
  w1=fbm(px*1.3+3.1,py*1.3+7.7,4),w2=fbm(px*2.7+11.3,py*2.7+1.9,5),w3=fbm(px*6.1+5.5,py*6.1+9.2,4),
  sd=across(px,py)+(w1-.5)*.22,core=Math.exp(-Math.pow((t-.55)/.6,2)),wid=.1+.1*core,q=sd*sd/(wid*wid),
  band=Math.exp(-q),halo=Math.exp(-q/9),
  m=band*(.22+1.15*w2)*(.38+.8*core)+halo*.1*(.5+core),
  rd=1-Math.abs(2*fbm(px*3.3+20.1+w1*.8,py*3.3+4.4,5)-1),dust=sm(.6,.92,rd)*Math.exp(-q/.6);
  m*=(1-.82*dust)*(.72+.56*w3);m=1-Math.exp(-m*.62);
  var warm=core*band,r=3+m*(120+96*warm),gg=4+m*(128+56*warm),b=9+m*(170-44*warm),
  dx1=px+.3*asp,dy1=py+.27,e1=Math.exp(-(dx1*dx1+dy1*dy1)/.05)*sm(.4,.72,w2)*(.6+.8*w3),
  dx2=px-.1*asp,dy2=py-.36,e2=Math.exp(-(dx2*dx2+dy2*dy2)/.07)*sm(.42,.74,fbm(px*2.4+31,py*2.4+12,4))*(.6+.8*w3);
  r+=e1*46+e2*8;gg+=e1*10+e2*30;b+=e1*22+e2*38;b+=9*sm(.05,.5,py);
  var n=(dn()-.5)*2.4;d[o]=r+n;d[o+1]=gg+n;d[o+2]=b+n;d[o+3]=255}
 og.putImageData(im,0,0);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(off,0,0,W,H);
 // field stars: many faint, few bright, with realistic colour temperatures
 var rs=RNG(7),COL=['#ffffff','#e6eeff','#cfdcff','#b9ccff','#fff4e0','#ffe6c2','#ffd2a3','#ffffff','#e6eeff'],n1=Math.round(innerWidth*innerHeight/480),i,b2,sz,X,Y;
 for(i=0;i<n1;i++){X=rs()*W;Y=rs()*H;b2=Math.pow(rs(),5);sz=(.55+b2*1.25)*dpr*.8;g.globalAlpha=.16+.84*b2;g.fillStyle=COL[rs()*COL.length|0];
  if(sz<1.4)g.fillRect(X,Y,sz,sz);else{g.beginPath();g.arc(X,Y,sz*.6,0,6.2832);g.fill()}}
 // unresolved stars crowding the galactic plane
 for(i=0;i<n1*2.2;i++){X=rs()*W;Y=rs()*H;var a2=across((X/W-.5)*asp,Y/H-.5),pr=Math.exp(-a2*a2/.02),al=rs();if(rs()>pr)continue;g.globalAlpha=.1+.4*al*al;g.fillStyle=COL[rs()*COL.length|0];sz=(.45+rs()*.5)*dpr*.8;g.fillRect(X,Y,sz,sz)}
 // a distant galaxy
 g.save();g.translate(W*.61,H*.24);g.rotate(.7);g.scale(1,.34);var gr=g.createRadialGradient(0,0,0,0,0,24*dpr);gr.addColorStop(0,'rgba(235,238,255,.5)');gr.addColorStop(.18,'rgba(200,212,255,.2)');gr.addColorStop(1,'rgba(200,212,255,0)');g.globalAlpha=1;g.fillStyle=gr;g.beginPath();g.arc(0,0,24*dpr,0,6.2832);g.fill();g.restore();
 // bright foreground stars with soft bloom; the brightest get diffraction spikes
 g.globalCompositeOperation='lighter';
 for(i=0;i<(small?10:18);i++){X=rs()*W;Y=rs()*H;var c=COL[rs()*COL.length|0],rad=(5+rs()*11)*dpr,bl=g.createRadialGradient(X,Y,0,X,Y,rad);
  bl.addColorStop(0,'rgba(255,255,255,.55)');bl.addColorStop(.12,'rgba(210,225,255,.2)');bl.addColorStop(1,'rgba(160,190,255,0)');g.globalAlpha=1;g.fillStyle=bl;g.beginPath();g.arc(X,Y,rad,0,6.2832);g.fill();
  if(i<6){var L=rad*2.6,sg=g.createRadialGradient(X,Y,0,X,Y,L);sg.addColorStop(0,'rgba(255,255,255,.5)');sg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=sg;g.fillRect(X-L,Y-.5*dpr,2*L,dpr);g.fillRect(X-.5*dpr,Y-L,dpr,2*L)}
  g.fillStyle=c;g.beginPath();g.arc(X,Y,1.15*dpr,0,6.2832);g.fill()}
 g.globalCompositeOperation='source-over';g.globalAlpha=1;cv.classList.add('on')}
try{paintSky()}catch(e){cv.style.display='none'}
var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){if(innerWidth!==lastW||Math.abs(innerHeight-lastH)>140){try{paintSky()}catch(e){}}},260)});

// ---------- planets: lit spheres with procedural surfaces ----------
var L0=-.55,L1=-.52,L2=.66,LL=Math.sqrt(L0*L0+L1*L1+L2*L2);L0/=LL;L1/=LL;L2/=LL;
var GAS=[[0,118,80,46],[.3,178,132,82],[.48,214,180,128],[.62,238,220,180],[.8,198,156,102],[1,246,236,210]],
ICE=[[0,36,84,178],[.45,70,138,214],[.75,128,196,236],[1,186,228,246]],
MARS=[[0,150,66,36],[.5,196,104,60],[1,232,164,112]];
function planet(sel,S,kind,roll,pitch){
 var el=document.querySelector(sel);if(!el)return;var ic=el.querySelector('i');if(!ic)return;
 var c=document.createElement('canvas');c.width=c.height=S;var g=c.getContext('2d'),im=g.createImageData(S,S),d=im.data,R=S/2,cr=Math.cos(roll),sr=Math.sin(roll),cp=Math.cos(pitch),sp=Math.sin(pitch),rc=RNG(kind.length*31+S),CR=[],i;
 if(kind==='rock')for(i=0;i<34;i++)CR.push([(rc()-.5)*.86,.1+rc()*.8,.012+Math.pow(rc(),2.6)*.07]);
 for(var y=0;y<S;y++)for(var x=0;x<S;x++){
  var nx=(x+.5-R)/R,ny=(y+.5-R)/R,r2=nx*nx+ny*ny,o=(y*S+x)*4;if(r2>=1)continue;
  var z=Math.sqrt(1-r2),tx=nx*cr+ny*sr,ty=-nx*sr+ny*cr,yy=ty*cp-z*sp,zz=ty*sp+z*cp,lat=Math.asin(yy<-1?-1:yy>1?1:yy),u=Math.atan2(tx,zz)/Math.PI,v=lat/Math.PI+.5,
  ndl=nx*L0+ny*L1+z*L2,pos=ndl>0?ndl:0,col,lit,rim=Math.pow(1-z,2.6),rr=0,rg=0,rb=0;
  if(kind==='gas'){
   var wv=v+.02*(fbm(u*5+2,v*9,3)-.5),k=fbm(1.7,wv*24,3)*.78+fbm(u*7+wv*3,wv*74,3)*.22;col=ramp(GAS,(k-.27)/.46);
   var pd=1-.34*sm(.55,1,Math.abs(lat)/1.5708);col[0]*=pd;col[1]*=pd;col[2]*=pd*.98;
   lit=sm(-.1,.22,ndl)*(.1+.9*Math.pow(pos,.8))*(.55+.45*Math.sqrt(z));rr=255;rg=226;rb=180;rim*=.2*sm(0,.4,ndl)}
  else if(kind==='ice'){
   var wi=v+.012*(fbm(u*4+8,v*7,3)-.5),ki=.5+.2*Math.sin(wi*26)+.5*(fbm(u*3+wi*2,wi*18,4)-.5);col=ramp(ICE,ki);
   lit=sm(-.14,.26,ndl)*(.1+.9*Math.pow(pos,.75))*(.5+.5*Math.sqrt(z));rr=150;rg=214;rb=255;rim*=.5*sm(-.05,.4,ndl)}
  else if(kind==='mars'){
   var n=fbm(u*4.2+3,v*4.2+1,5),low=fbm(u*1.9+9,v*1.9+4,3);col=ramp(MARS,(n-.25)/.5);var dk=(1-sm(.36,.5,low))*.62;col[0]+=(92-col[0])*dk;col[1]+=(44-col[1])*dk;col[2]+=(30-col[2])*dk;
   var cap=sm(.8,.88,Math.abs(lat)/1.5708+(n-.5)*.16);col[0]+=(240-col[0])*cap;col[1]+=(238-col[1])*cap;col[2]+=(240-col[2])*cap;
   lit=sm(-.04,.12,ndl)*(.06+.94*Math.pow(pos,.85));rr=255;rg=170;rb=120;rim*=.3*sm(0,.35,ndl)}
  else{
   var nr=fbm(u*7+2,v*7+5,5),mare=sm(.36,.52,fbm(u*2.1+5,v*2.1+3,3)),h=0,cl=Math.cos(lat)||.01;
   for(i=0;i<CR.length;i++){var q=CR[i],dx=(u-q[0])*cl*2,dy=v-q[1],dd=Math.sqrt(dx*dx+dy*dy)/q[2];if(dd>1.3)continue;h+=(dd<.86?-.13+dx/q[2]*.07:0)+.2*Math.exp(-Math.pow((dd-.96)/.11,2))}
   var A=(.5+(nr-.5)*.7)*(.58+.42*mare)*(1+h)*255;col=[A,A*.985,A*.95];lit=.015+.985*Math.pow(pos,.9);rim=0}
  var al=(1-Math.sqrt(r2))*R;al=al>1?1:al;
  d[o]=col[0]*lit+rr*rim;d[o+1]=col[1]*lit+rg*rim;d[o+2]=col[2]*lit+rb*rim;d[o+3]=255*al}
 g.putImageData(im,0,0);ic.appendChild(c);el.classList.add('tex')}
var jobs=[['.p1',small?300:520,'gas',-14*Math.PI/180,.25],['.p2',small?150:230,'ice',.42,.3],['.p4',small?130:200,'mars',.3,.2],['.p3',small?100:150,'rock',.2,0]];
(function nextJob(){var j=jobs.shift();if(!j)return;setTimeout(function(){try{planet(j[0],j[1],j[2],j[3],j[4])}catch(e){}nextJob()},40)})();
})();
