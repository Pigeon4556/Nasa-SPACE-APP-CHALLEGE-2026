/* Rocket Raccoons: interactive 3D hardware models.
 * Three.js r128 is loaded on demand: the vendored copy in lib/ first (works offline at the venue),
 * then three public CDNs in turn as a fallback.
 * Public API: window.RR3D.init(hostElement, storyId)
 */
(function(){
var threeQ=[],threeState=0;
function loadThree(ok,fail){
 if(window.THREE)return ok(window.THREE);
 threeQ.push([ok,fail]);
 if(threeState===1||threeState===2)return;
 threeState=1;
 var urls=[
  'lib/three.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
  'https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js',
  'https://unpkg.com/three@0.128.0/build/three.min.js'
 ];
 var tryNext=function(){
  if(window.THREE){threeState=2;var good=threeQ.splice(0);good.forEach(function(c){c[0](window.THREE)});return;}
  if(!urls.length){threeState=0;var bad=threeQ.splice(0);bad.forEach(function(c){c[1]()});return;}
  var url=urls.shift(),s=document.createElement('script');
  s.src=url;s.async=true;s.setAttribute('data-three','1');
  s.onload=function(){if(window.THREE){threeState=2;var q=threeQ.splice(0);q.forEach(function(c){c[0](window.THREE)});}else tryNext();};
  s.onerror=function(){if(s.parentNode)s.parentNode.removeChild(s);tryNext();};
  document.head.appendChild(s);
 };
 tryNext();
}
function buildPioneer(T){
 var root=new T.Group(),inner=new T.Group();
 var M=function(c,m,r,x){return new T.MeshStandardMaterial(Object.assign({color:c,metalness:m,roughness:r},x||{}))};
 var silver=M(0xb4c0d6,.45,.4,{side:T.DoubleSide}),gold=M(0xd9a647,.5,.38),goldD=M(0x9a7330,.5,.5),grey=M(0xa3a9b4,.45,.45),dark=M(0x1b1f2b,.2,.7),white=M(0xe8ecf5,.2,.5);
 function rod(a,b,r,mat){var d=new T.Vector3().subVectors(b,a),m=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),8),mat);m.position.copy(a).add(b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize());return m}
 var V=function(x,y,z){return new T.Vector3(x,y,z)};
 // dish: paraboloid opening toward +Y
 var R=1.37,D=.5,pts=[],i;for(i=0;i<=28;i++){var r=R*i/28;pts.push(new T.Vector2(r,D*Math.pow(r/R,2)))}
 inner.add(new T.Mesh(new T.LatheGeometry(pts,64),silver));
 var rim=new T.Mesh(new T.TorusGeometry(R,.022,8,64),grey);rim.rotation.x=Math.PI/2;rim.position.y=D;inner.add(rim);
 // dish ribs on the back
 for(i=0;i<8;i++){var a=i/8*Math.PI*2;inner.add(rod(V(Math.cos(a)*.15,-.02,Math.sin(a)*.15),V(Math.cos(a)*R*.98,D*.96-.02,Math.sin(a)*R*.98),.008,grey))}
 // equipment compartment (hexagonal, gold)
 var bus=new T.Mesh(new T.CylinderGeometry(.62,.62,.36,6),gold);bus.position.y=-.3;bus.rotation.y=Math.PI/6;inner.add(bus);
 var plate=new T.Mesh(new T.CylinderGeometry(.5,.5,.04,6),goldD);plate.position.y=-.1;plate.rotation.y=Math.PI/6;inner.add(plate);
 for(i=0;i<6;i++){var ang=i/6*Math.PI*2,ap=.62*Math.cos(Math.PI/6);var pn=new T.Mesh(new T.BoxGeometry(.34,.2,.025),i%2?dark:goldD);pn.position.set(Math.cos(ang)*(ap+.012),-.3,Math.sin(ang)*(ap+.012));pn.rotation.y=-ang+Math.PI/2;inner.add(pn)}
 // small medium-gain horn on a short stalk behind the dish rim
 var horn=new T.Mesh(new T.CylinderGeometry(.03,.11,.28,16,1,true),white);horn.material.side=T.DoubleSide;horn.position.set(0,-.55,-.78);horn.rotation.x=-Math.PI/2.6;inner.add(horn);
 inner.add(rod(V(0,-.35,-.55),V(0,-.5,-.72),.015,grey));
 // feed tripod, feed and omni antenna mast
 var F=R*R/(4*D);
 for(i=0;i<3;i++){var q=i/3*Math.PI*2+Math.PI/6;inner.add(rod(V(Math.cos(q)*R*.99,D,Math.sin(q)*R*.99),V(0,F,0),.012,grey))}
 var feed=new T.Mesh(new T.CylinderGeometry(.14,.05,.14,16),goldD);feed.position.y=F;inner.add(feed);
 inner.add(rod(V(0,F,0),V(0,F+.42,0),.014,grey));
 var omni=new T.Mesh(new T.CylinderGeometry(.09,.03,.1,10),white);omni.position.y=F+.47;inner.add(omni);
 // booms in the plane behind the dish
 var Y=-.3,dir=function(deg){var a=deg*Math.PI/180;return V(Math.cos(a),0,Math.sin(a))};
 function rtgBoom(deg){var d=dir(deg),n=V(0,1,0),s=V(-d.z,0,d.x),k;
  [-1,1].forEach(function(o){inner.add(rod(d.clone().multiplyScalar(.5).add(V(0,Y+o*.07,0)),d.clone().multiplyScalar(3.05).add(V(0,Y+o*.07,0)),.017,gold))});
  for(k=0;k<=6;k++){var p=d.clone().multiplyScalar(.5+k*.425);inner.add(rod(p.clone().add(V(0,Y-.07,0)),p.clone().add(V(0,Y+.07,0)),.01,grey))}
  [-1,1].forEach(function(o){var c=new T.Mesh(new T.CylinderGeometry(.15,.15,.95,20),grey);c.quaternion.setFromUnitVectors(V(0,1,0),d);c.position.copy(d.clone().multiplyScalar(3.55)).add(V(0,Y+o*.19,0));inner.add(c);
   for(var f=0;f<5;f++){var fin=new T.Mesh(new T.CylinderGeometry(.205,.205,.028,20),dark);fin.quaternion.copy(c.quaternion);fin.position.copy(d.clone().multiplyScalar(3.2+f*.16)).add(V(0,Y+o*.19,0));inner.add(fin)}})}
 rtgBoom(60);rtgBoom(-60);
 // sensor (magnetometer) boom
 var md=dir(180);inner.add(rod(md.clone().multiplyScalar(.5).add(V(0,Y,0)),md.clone().multiplyScalar(6).add(V(0,Y,0)),.026,gold));
 var sens=new T.Mesh(new T.CylinderGeometry(.11,.11,.36,16),gold);sens.quaternion.setFromUnitVectors(V(0,1,0),md);sens.position.copy(md.clone().multiplyScalar(6.1)).add(V(0,Y,0));inner.add(sens);
 var mid=new T.Mesh(new T.BoxGeometry(.18,.12,.16),grey);mid.position.copy(md.clone().multiplyScalar(2.2)).add(V(0,Y,0));inner.add(mid);
 inner.position.set(2.0,.15,0);root.add(inner);
 return {root:root,inner:inner}
}

function buildHardware(T,id){
 if(id==='pioneer-10')return buildPioneer(T);
 var root=new T.Group(),g=new T.Group();root.add(g);
 var M=function(c,m,r){return new T.MeshStandardMaterial({color:c,metalness:m===undefined?.4:m,roughness:r===undefined?.4:r})};
 var gold=M(0xe6b64e,.65),gold2=M(0x94672d,.55),silver=M(0xb9c8d8,.7),white=M(0xe8edf5,.25),blue=M(0x287bd0,.45),blue2=M(0x123d83,.45),black=M(0x171d2c,.25),red=M(0xc95735,.4),orange=M(0xef8a37,.45),teal=M(0x36c4c2,.45),glass=M(0x62c8e8,.55,.18);
 var V=(x,y,z)=>new T.Vector3(x,y,z);
 function add(geo,m,x=0,y=0,z=0,rx=0,ry=0,rz=0){var o=new T.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);g.add(o);return o}
 function box(x,y,z,w,h,d,m,rz=0){return add(new T.BoxGeometry(w,h,d),m,x,y,z,0,0,rz)}
 function cyl(x,y,z,rt,rb,h,m,n=16){return add(new T.CylinderGeometry(rt,rb,h,n),m,x,y,z)}
 function rod(a,b,r,m){var d=new T.Vector3().subVectors(b,a),o=add(new T.CylinderGeometry(r,r,d.length(),10),m);o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o}
 function sphere(x,y,z,r,m){return add(new T.SphereGeometry(r,18,12),m,x,y,z)}
 function panel(x,y,z,w,h){
  // Layered photovoltaic panel with individual blue cells, silver bus bars and a rigid frame.
  box(x,y,z,w+.09,h+.09,.075,gold2);box(x,y,z+.045,w,h,.035,blue2);
  var cols=6,rows=4,cw=w/cols,ch=h/rows;
  for(var ci=0;ci<cols;ci++)for(var ri=0;ri<rows;ri++){
   var cell=box(x-w/2+cw*(ci+.5),y-h/2+ch*(ri+.5),z+.068,cw-.018,ch-.018,.012,(ci+ri)%3===0?blue:((ci+ri)%3===1?M(0x1e5da5,.62,.24):M(0x286fbd,.58,.27)));
  }
  for(var i=1;i<cols;i++)box(x-w/2+w*i/cols,y,z+.078,.012,h,.012,silver);
  for(var j=1;j<rows;j++)box(x,y-h/2+h*j/rows,z+.078,w,.012,.012,silver);
  box(x,y-h/2-.035,z+.075,w+.1,.035,.06,silver);box(x,y+h/2+.035,z+.075,w+.1,.035,.06,silver);
 }
 function wheel(x,y,z,r){var o=add(new T.CylinderGeometry(r,r,.22,32),black,x,y,z,0,0,Math.PI/2);o.add(new T.Mesh(new T.TorusGeometry(r*.78,.035,10,32),silver));
  // Raised traction cleats around the tyre circumference.
  for(var ti=0;ti<18;ti++){var a=ti*Math.PI*2/18,cleat=new T.Mesh(new T.BoxGeometry(.055,.07,.24),silver);cleat.position.set(x+Math.cos(a)*r,y+Math.sin(a)*r,z);cleat.rotation.z=a;o.parent.add(cleat)}
  var hub=new T.Mesh(new T.CylinderGeometry(r*.32,r*.32,.235,24),gold2);hub.rotation.z=Math.PI/2;hub.position.set(x,y,z);g.add(hub);var cap=new T.Mesh(new T.CylinderGeometry(r*.16,r*.16,.245,20),silver);cap.rotation.z=Math.PI/2;cap.position.set(x,y,z);g.add(cap)}
 function lander(n=4){
  cyl(0,0,0,.7,.6,.46,gold,10);cyl(0,.27,0,.5,.5,.08,silver,10);
  cyl(0,-.255,0,.48,.48,.035,gold2,10);
  for(var i=0;i<n;i++){var a=i*Math.PI*2/n+.25,dx=Math.cos(a),dz=Math.sin(a);
   rod(V(dx*.38,-.15,dz*.38),V(dx*1.5,-1.05,dz*1.5),.07,silver);
   rod(V(dx*.72,-.52,dz*.72),V(dx*1.42,-.82,dz*1.42),.035,gold2);
   rod(V(dx*1.5,-1.05,dz*1.5),V(dx*1.65,-1.3,dz*1.65),.04,gold);
   cyl(dx*1.65,-1.32,dz*1.65,.25,.25,.06,gold2,24);
   var foot=new T.Mesh(new T.TorusGeometry(.19,.018,8,24),silver);foot.rotation.x=Math.PI/2;foot.position.set(dx*1.65,-1.35,dz*1.65);g.add(foot);
  }
  box(0,.78,0,.85,.55,.72,white);box(0,1.08,.37,.28,.24,.025,glass);
  // Camera windows, thermal blanket seams and top antenna.
  box(-.23,.82,.37,.18,.16,.025,blue);box(.23,.82,.37,.18,.16,.025,blue);
  cyl(0,1.35,0,.18,.18,.3,orange,16);rod(V(0,1.48,0),V(.24,1.82,.08),.014,silver);
 }
 function rover(n=6,r=.26){
  box(0,0,0,1.1,.3,.78,gold);box(0,-.18,0,.78,.08,.55,gold2);
  for(var side of [-1,1])for(var j=0;j<n/2;j++){var x=(j-(n/2-1)/2)*.72;
   wheel(x,-.25,side*.53,r);rod(V(x,-.24,side*.3),V(x*.82,-.04,side*.42),.035,silver);
  }
  rod(V(0,.18,0),V(.08,1.15,0),.04,silver);box(.08,1.22,0,.4,.3,.32,white);
  sphere(.08,1.43,.03,.16,glass);sphere(.08,1.43,.19,.045,white);
  box(-.25,.45,0,.4,.07,.36,orange);panel(-.8,.35,0,.6,.55);
  // Instrument mast crossbar and small sensor housings.
  rod(V(-.18,1.16,0),V(.34,1.16,0),.018,gold2);box(.34,1.16,0,.13,.12,.13,red);
 }
 function craft(){box(0,0,0,.9,.75,.7,gold);panel(-1.25,.12,0,1.45,.95);panel(1.25,.12,0,1.45,.95);rod(V(0,.1,0),V(0,1.35,0),.035,silver);sphere(0,1.45,0,.17,orange);cyl(0,-.52,0,.25,.3,.38,red)}
 var foil=M(0xd9a23f,.85,.28),foil2=M(0xa86f26,.8,.34),myl=M(0xd3dae3,.9,.2),kap=M(0xc9802c,.75,.3),wh2=M(0xf2f4f7,.15,.55),dk=M(0x22262e,.3,.6),sol=M(0x1b2f5c,.6,.2),cel=M(0xaeb8c6,.8,.3),dust=M(0x8a8780,.05,.95),dsh=M(0xeceff3,.4,.4);dsh.side=T.DoubleSide;
function solar(x,y,z,w,l,rx,ry,rz,c,r){c=c||5;r=r||3;var gr=new T.Group(),i,m;gr.add(new T.Mesh(new T.BoxGeometry(w,.035,l),sol));for(i=1;i<c;i++){m=new T.Mesh(new T.BoxGeometry(.012,.045,l),cel);m.position.x=-w/2+w*i/c;gr.add(m)}for(i=1;i<r;i++){m=new T.Mesh(new T.BoxGeometry(w,.045,.012),cel);m.position.z=-l/2+l*i/r;gr.add(m)}gr.position.set(x,y,z);gr.rotation.set(rx||0,ry||0,rz||0);g.add(gr);return gr}
function wheel2(x,y,z,r,w){add(new T.CylinderGeometry(r,r,w,28),dk,x,y,z,Math.PI/2,0,0);add(new T.CylinderGeometry(r*.4,r*.4,w*1.06,16),myl,x,y,z,Math.PI/2,0,0);for(var i=0;i<16;i++){var a=i*Math.PI/8;add(new T.BoxGeometry(.045,.05,w*1.02),cel,x+Math.cos(a)*r,y+Math.sin(a)*r,z,0,0,a)}}
function dish(x,y,z,r,rx,ry,rz){var d=add(new T.CylinderGeometry(r,r*.15,r*.3,32,1,true),dsh,x,y,z,rx,ry,rz);var f=new T.Mesh(new T.CylinderGeometry(.015,.015,r*.9,8),myl);f.position.y=r*.45;d.add(f);var t=new T.Mesh(new T.SphereGeometry(r*.07,10,8),dk);t.position.y=r*.9;d.add(t);return d}
function rtg(x,y,z,len,rz){add(new T.CylinderGeometry(.13,.13,len,16),dk,x,y,z,0,0,rz);for(var k=0;k<7;k++){var o=(k/6-.5)*len*.9;add(new T.CylinderGeometry(.2,.2,.02,18),myl,x+Math.cos(rz)*0+(rz?o:0),y+(rz?0:o),z,0,0,rz)}}
function foot(x,y,z,r){add(new T.CylinderGeometry(r,r*1.15,.05,24),foil2,x,y,z);add(new T.SphereGeometry(r*.35,12,8),myl,x,y+.04,z)}
function legs(n,r0,y0,r1,y1,rad,m){for(var i=0;i<n;i++){var a=i*Math.PI*2/n+Math.PI/n,c=Math.cos(a),s=Math.sin(a);rod(V(c*r0,y0,s*r0),V(c*r1,y1,s*r1),rad,m||myl);rod(V(c*r0*.5,y0+.4,s*r0*.5),V(c*r1*.8,y1+.55,s*r1*.8),rad*.55,dk);foot(c*r1,y1-.02,s*r1,.26)}}
if(id==='apollo-lunar-modules'){
 cyl(0,0,0,1,1,.7,foil,8);cyl(0,-.45,0,.22,.4,.3,dk,16);legs(4,.85,-.1,1.9,-1.15,.06,myl);
 for(var i=0;i<4;i++){var a=i*Math.PI/2+Math.PI/4;box(Math.cos(a)*1.02,.05,Math.sin(a)*1.02,.14,.45,.3,kap)}
 for(var k=0;k<7;k++)box(1.55,-.2-k*.17,.5,.34,.025,.06,myl);rod(V(1.28,-.1,.38),V(1.82,-1.14,.58),.03,myl);
 cyl(0,1.02,0,.82,.74,.95,myl,8);box(0,1.0,.78,.55,.3,.04,dk);box(0,1.3,.58,.3,.22,.03,dsh);
 for(var j=0;j<4;j++){var b=j*Math.PI/2;box(Math.cos(b)*.95,1.05,Math.sin(b)*.95,.16,.16,.16,dk)}
 cyl(0,1.58,0,.28,.3,.12,wh2,16);cyl(.15,1.62,-.35,.22,.22,.04,dsh,20);rod(V(.15,1.64,-.35),V(.15,1.95,-.35),.015,myl);dish(-.4,1.7,-.3,.3,.3,0,.3)}
else if(id==='lunar-roving-vehicles'){
 box(0,0,0,1.9,.1,1.1,myl);box(0,-.12,0,1.6,.06,.5,kap);
 [[-.8,-.62],[.8,-.62],[-.8,.62],[.8,.62]].forEach(function(p){wheel2(p[0],-.2,p[1],.38,.22);box(p[0],.12,p[1]*1.25,.7,.04,.28,wh2)});
 box(-.15,.28,-.2,.5,.34,.04,wh2);box(-.15,.28,.2,.5,.34,.04,wh2);box(-.15,.12,0,.5,.05,.55,dk);
 rod(V(.55,.05,0),V(.55,.62,0),.035,myl);box(.55,.66,0,.04,.04,.4,dk);box(.55,.45,.25,.1,.12,.1,kap);
 rod(V(-.7,.05,.2),V(-.7,.85,.2),.02,myl);dish(-.7,1.0,.2,.34,-.5,0,.2);
 rod(V(.85,.05,-.2),V(.85,.5,-.2),.025,myl);box(.85,.55,-.2,.2,.14,.14,dk);cyl(.85,.55,-.1,.04,.04,.06,dsh,10);
 box(-.75,.14,0,.4,.2,.5,foil);rod(V(.95,.05,.3),V(1.15,.18,.38),.02,dk)}
else if(id==='alsep-science-packages'){
 box(0,0,0,1.5,.09,1.2,dust);box(0,.25,0,.8,.34,.6,foil);box(0,.45,0,.8,.04,.6,myl);rod(V(0,.45,0),V(0,1.1,0),.02,myl);dish(0,1.15,0,.3,.9,0,0);
 rtg(-1.2,.18,-.6,.9,Math.PI/2);rod(V(-.4,.2,-.15),V(-1.0,.1,-.55),.012,dk);
 add(new T.SphereGeometry(.28,20,12,0,Math.PI*2,0,Math.PI/2),foil2,1.15,.05,.4);rod(V(.4,.2,.1),V(.9,.07,.4),.012,dk);
 box(1.1,.2,-.55,.34,.32,.06,myl);for(var i=0;i<4;i++)for(var j=0;j<4;j++)cyl(1.0+i*.065,.3-j*.065,-.515,.018,.018,.02,dk,8).rotation.x=Math.PI/2;rod(V(.4,.15,-.1),V(.95,.15,-.55),.012,dk);
 box(-.5,.07,.5,.3,.14,.2,wh2);box(.1,.05,.55,.12,.1,.12,kap)}
else if(id==='surveyor-landers'){
 for(var i=0;i<3;i++){var a=i*Math.PI*2/3+.5,c=Math.cos(a),s=Math.sin(a);rod(V(c*.3,.15,s*.3),V(c*1.55,-1.1,s*1.55),.045,myl);rod(V(c*.6,-.6,s*.6),V(c*1.3,-.7,s*1.3),.02,dk);foot(c*1.55,-1.12,s*1.55,.25);box(c*.55,-.05,s*.55,.34,.3,.3,i?wh2:kap);add(new T.SphereGeometry(.17,14,10),myl,c*.55,-.5,s*.55)}
 cyl(0,.1,0,.18,.18,.8,myl,12);rod(V(0,.5,0),V(0,1.5,0),.04,myl);solar(0,1.55,0,.85,.85,0,.4,0,4,4);
 rod(V(.1,1.1,0),V(.5,1.3,.1),.015,dk);dish(.5,1.38,.1,.14,-.3,0,-.5);cyl(0,.75,.18,.1,.1,.24,dk,12);box(0,.62,.3,.12,.12,.12,dsh);
 rod(V(-.2,-.1,.3),V(-.9,-.4,.9),.02,myl);box(-.95,-.42,.95,.12,.1,.18,dk);cyl(0,-.6,0,.12,.2,.3,dk,14)}
else if(id==='sojourner-rover'){
 box(0,.05,0,1.1,.36,.7,foil);box(0,.26,0,1.14,.03,.74,dk);solar(0,.31,0,1.06,.66,0,0,0,6,3);
 [[-.5],[0],[.5]].forEach(function(p){[-.5,.5].forEach(function(s){wheel2(p[0],-.3,s,.2,.15);rod(V(p[0],-.3,s*.82),V(p[0]*.7,-.05,s*.35),.025,myl)})});
 rod(V(-.5,-.3,-.5),V(.5,-.3,-.5),.02,myl);rod(V(-.5,-.3,.5),V(.5,-.3,.5),.02,myl);
 rod(V(-.4,.32,.2),V(-.4,.95,.2),.012,dk);rod(V(.45,.32,-.25),V(.45,.7,-.25),.01,dk);box(.55,.15,0,.18,.1,.28,dk);cyl(.58,.3,.16,.05,.05,.1,dsh,10);box(-.58,.05,0,.1,.18,.3,wh2)}
else if(id==='spirit-opportunity'){
 function mer(dx){var q=dx||0;box(q,.15,0,1.5,.4,1.0,foil);solar(q,.42,0,1.7,1.25,0,0,0,7,4);
  [-.6,0,.6].forEach(function(px){[-.78,.78].forEach(function(s){wheel2(q+px,-.4,s,.3,.2);rod(V(q+px,-.4,s*.9),V(q+px*.7,.05,s*.5),.03,myl)})});
  rod(V(q-.6,-.4,-.78),V(q+.6,-.4,-.78),.025,myl);rod(V(q-.6,-.4,.78),V(q+.6,-.4,.78),.025,myl);
  rod(V(q-.5,.45,.3),V(q-.5,1.5,.3),.04,myl);box(q-.5,1.58,.3,.34,.16,.2,dk);add(new T.SphereGeometry(.05,10,8),dsh,q-.6,1.6,.42);add(new T.SphereGeometry(.05,10,8),dsh,q-.4,1.6,.42);
  dish(q+.4,.75,-.25,.32,.2,.3,.25);rod(V(q+.7,.45,.35),V(q+.7,1.1,.35),.012,dk);
  rod(V(q,.1,.5),V(q+.3,-.05,1.15),.04,myl);cyl(q+.3,-.05,1.2,.12,.12,.2,kap,14)}
 mer(-1.3);mer(1.3)}
else if(id==='viking-landers'){
 cyl(0,0,0,1.05,1.05,.5,myl,6);cyl(0,.3,0,.8,.8,.06,wh2,6);legs(3,.9,-.1,1.9,-1.15,.07,myl);
 rtg(-1.35,.35,0,.8,Math.PI/2);rtg(1.35,.35,0,.8,Math.PI/2);rod(V(-1,.3,0),V(-.95,.2,0),.03,dk);
 rod(V(.3,.3,-.2),V(.3,1.1,-.2),.03,myl);dish(.3,1.2,-.2,.45,.3,0,.2);rod(V(-.3,.3,.3),V(-.3,1.35,.3),.02,dk);
 rod(V(.2,.3,.5),V(1.1,.5,1.1),.025,myl);cyl(1.1,.48,1.1,.08,.08,.14,dk,10);
 box(-.5,.45,-.4,.14,.2,.14,dk);box(.5,.45,.55,.14,.2,.14,dk);rod(V(-.8,.3,-.4),V(-1.6,.8,-.9),.02,myl);box(0,-.35,0,.7,.1,.7,kap)}
else if(id==='phoenix-insight'){
 cyl(0,0,0,.85,.85,.16,dk,24);cyl(0,.1,0,.6,.6,.06,foil,24);legs(3,.7,-.05,1.55,-1.0,.06,myl);
 [-1,1].forEach(function(s){var d=add(new T.CylinderGeometry(1.05,1.05,.04,40),sol,s*1.85,.18,0,0,0,s*.12);for(var i=0;i<8;i++)add(new T.BoxGeometry(.012,.045,2.1),cel,s*1.85+Math.cos(i/8*Math.PI*2)*0,.18,0,0,i/8*Math.PI,s*.12);add(new T.CylinderGeometry(1.06,1.06,.05,40,1,true),myl,s*1.85,.18,0,0,0,s*.12)});
 add(new T.SphereGeometry(.45,20,12,0,Math.PI*2,0,Math.PI/2),dsh,1.0,-1.0,.9);rod(V(.3,.05,.4),V(.65,.4,.8),.03,myl);rod(V(.65,.4,.8),V(.9,-.9,.9),.03,myl);cyl(.55,.05,-.4,.12,.12,.2,kap,14);
 rod(V(-.3,.1,-.3),V(-.3,.8,-.3),.015,dk);box(-.3,.85,-.3,.22,.04,.22,dsh)}
else if(id==='ingenuity-helicopter'){
 box(0,0,0,.5,.34,.4,foil);box(0,.05,.21,.34,.18,.02,dk);cyl(0,-.22,0,.07,.07,.14,dk,12);cyl(.1,-.25,.12,.04,.04,.06,dsh,10);
 rod(V(0,.17,0),V(0,1.35,0),.04,dk);
 [[.85,0],[1.1,Math.PI/2]].forEach(function(p){var y=p[0];add(new T.CylinderGeometry(.08,.08,.08,14),myl,0,y,0);for(var b=0;b<2;b++){var a=p[1]+b*Math.PI;box(Math.cos(a)*.62,y+.03,Math.sin(a)*.62,1.2,.012,.12,dk).rotation.y=-a}});
 solar(0,1.42,0,.7,.55,0,0,0,6,4);
 for(var i=0;i<4;i++){var a=i*Math.PI/2+Math.PI/4,c=Math.cos(a),s=Math.sin(a);rod(V(c*.18,-.12,s*.18),V(c*.62,-.95,s*.62),.022,dk);cyl(c*.62,-.97,s*.62,.04,.04,.03,myl,10)}
 rod(V(.2,.17,-.15),V(.35,.55,-.2),.012,myl)}
else if(id==='dawn-spacecraft'){
 box(0,0,0,.9,1.0,.8,foil);box(0,0,.42,.7,.8,.04,myl);dish(0,.75,.2,.62,.15,0,.0);
 [-1,1].forEach(function(s){rod(V(s*.45,0,0),V(s*.8,0,0),.04,myl);for(var k=0;k<4;k++)solar(s*(1.3+k*.95),0,0,.9,1.45,Math.PI/2,0,0,2,4)});
 for(var i=0;i<3;i++){var a=i*Math.PI*2/3,c=Math.cos(a)*.22,s=Math.sin(a)*.22;cyl(c,-.62,s,.12,.18,.2,dk,14);add(new T.ConeGeometry(.1,.4,12),M(0x66b3ff,.1,.3),c,-.9,s,Math.PI,0,0)}
 box(.2,.2,-.45,.22,.22,.22,dk);box(-.2,.2,-.45,.16,.16,.16,wh2);rod(V(.4,.4,-.2),V(.9,.9,-.5),.015,dk)}
else if(id==='near-shoemaker'){
 cyl(0,0,0,.65,.65,.9,foil,8);cyl(0,.5,0,.7,.7,.06,kap,8);dish(0,.62,0,.52,0,0,0);
 [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(function(p){rod(V(p[0]*.55,0,p[1]*.2),V(p[0]*.95,0,p[1]*.2),.03,myl);solar(p[0]*1.55,0,p[1]*.4,1.1,.75,0,0,0,4,3)});
 rod(V(0,-.45,.55),V(0,-.9,1.6),.03,myl);cyl(0,-.95,1.65,.05,.05,.2,dk,10);cyl(0,-.5,0,.14,.26,.28,dk,14);box(.3,.1,.62,.2,.2,.1,dk);
 var er=add(new T.SphereGeometry(1,22,16),dust,0,-2.2,0);er.scale.set(1.9,.8,.95);for(var q=0;q<6;q++)add(new T.SphereGeometry(.18,10,8),M(0x6e6c68,.05,.95),Math.cos(q*1.3)*1.2,-1.95-Math.sin(q*1.7)*.15,Math.sin(q*1.3)*.5)}
else if(id==='kepler-telescope'){
 add(new T.CylinderGeometry(.62,.62,1.7,36,1,true),dsh,0,.5,0);add(new T.CylinderGeometry(.6,.6,.04,36),dk,0,-.35,0);add(new T.TorusGeometry(.62,.025,10,36),myl,0,1.35,0,Math.PI/2,0,0);
 cyl(0,-.6,0,.75,.75,.55,foil,6);cyl(0,-.95,0,.78,.78,.1,kap,6);
 for(var i=0;i<3;i++){var a=i*Math.PI*2/3+.6,c=Math.cos(a),s=Math.sin(a);solar(c*1.6,-.55,s*1.6,1.4,.9,0,-a,.1,4,3);rod(V(c*.7,-.55,s*.7),V(c*1.0,-.55,s*1.0),.04,myl)}
 dish(.1,-1.15,.5,.32,Math.PI-.3,0,0);rod(V(0,-1.0,.4),V(.1,-1.15,.5),.03,myl);box(0,-.5,.8,.2,.28,.14,dk);cyl(0,-.1,0,.45,.45,.04,dk,28)}

else craft();
 // Fit: centre the model on its pivot and scale it to fill about 65% of the (unchanged) frame.
 g.updateMatrixWorld(true);var bb=new T.Box3().setFromObject(g),sz=bb.getSize(new T.Vector3()),ct=bb.getCenter(new T.Vector3());
 g.children.forEach(function(c){c.position.sub(ct)});
 var fit=Math.min(8/Math.max(sz.x,.01),4.5/Math.max(sz.y,.01),4.5/Math.max(sz.z,.01));root.scale.setScalar(Math.max(.8,Math.min(2.6,fit)));
 root.rotation.set(.15,-.35,.05);return {root:root,inner:g}
}
function initModel3D(modelId){
 var host=document.getElementById('p3d');if(!host||host.dataset.init)return;host.dataset.init='1';
 var note=host.querySelector('.m3d-note'),cv=host.querySelector('canvas');
 loadThree(function(T){if(!host.isConnected)return;try{
  var ren=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'});ren.setPixelRatio(Math.min(window.devicePixelRatio||1,2.5));ren.outputEncoding=T.sRGBEncoding;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.12;ren.physicallyCorrectLights=true;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
  var sc=new T.Scene(),cam=new T.PerspectiveCamera(36,1.6,.1,200);cam.position.set(0,.25,11.8);
  sc.add(new T.HemisphereLight(0xc7ddff,0x17101a,1.25));var amb=new T.AmbientLight(0x8b9bc4,.42);sc.add(amb);
  var sun=new T.DirectionalLight(0xffe7c2,3.2);sun.position.set(6,8,9);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sc.add(sun);
  var fill=new T.DirectionalLight(0x5b9cff,1.65);fill.position.set(-7,-2,4);sc.add(fill);
  var rim=new T.DirectionalLight(0xff9b62,1.5);rim.position.set(5,7,-5);sc.add(rim);
  var soft=new T.PointLight(0x78d9ff,.8,18);soft.position.set(-2,1,5);sc.add(soft);
  var sp=buildHardware(T,modelId),model=sp.root,spin=sp.inner;sc.add(model);
  // Smooth, high-quality shading and physically plausible surface response on every component.
  model.traverse(function(o){if(o.isMesh){o.castShadow=true;o.receiveShadow=true;if(o.material){o.material.needsUpdate=true;if(o.material.roughness!==undefined)o.material.roughness=Math.max(.2,Math.min(.78,o.material.roughness));}}});
  var st=[];for(var k=0;k<340;k++){var u=Math.random()*Math.PI*2,v=Math.acos(2*Math.random()-1),rr=28+Math.random()*35;st.push(rr*Math.sin(v)*Math.cos(u),rr*Math.cos(v),rr*Math.sin(v)*Math.sin(u))}
  var sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(st,3));sc.add(new T.Points(sg,new T.PointsMaterial({color:0xdce8ff,size:.22,sizeAttenuation:true,transparent:true,opacity:.82})));
  // Subtle photographic-style depth: a faint blue atmospheric halo behind the hardware.
  var halo=new T.Mesh(new T.SphereGeometry(3.9,32,24),new T.MeshBasicMaterial({color:0x173b78,transparent:true,opacity:.055,side:T.BackSide,depthWrite:false}));sc.add(halo);
  var home={x:.18,y:-.35,z:.05};model.rotation.order='YXZ';model.rotation.set(home.x,home.y,home.z);
  var spinOn=!(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches),drag=null,visible=true,last=performance.now(),spinBtn=host.querySelector('[data-m3d=spin]');
  function paint(){spinBtn.textContent=spinOn?'Pause spin':'Resume spin';spinBtn.setAttribute('aria-pressed',spinOn)}paint();
  spinBtn.addEventListener('click',function(){spinOn=!spinOn;paint()});host.querySelector('[data-m3d=reset]').addEventListener('click',function(){model.rotation.set(home.x,home.y,home.z)});
  cv.addEventListener('pointerdown',function(e){drag={x:e.clientX,y:e.clientY};try{cv.setPointerCapture(e.pointerId)}catch(x){}cv.classList.add('grab')});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag={x:e.clientX,y:e.clientY};model.rotation.y+=dx*.008;if(e.pointerType==='mouse')model.rotation.x=Math.max(-1.4,Math.min(1.9,model.rotation.x+dy*.006))});
  var done=function(){drag=null;cv.classList.remove('grab')};cv.addEventListener('pointerup',done);cv.addEventListener('pointercancel',done);
  cv.addEventListener('keydown',function(e){var a=.12;if(e.key==='ArrowLeft')model.rotation.y-=a;else if(e.key==='ArrowRight')model.rotation.y+=a;else if(e.key==='ArrowUp')model.rotation.x-=a;else if(e.key==='ArrowDown')model.rotation.x+=a;else return;e.preventDefault()});
  function size(){var w=cv.clientWidth||600,h=cv.clientHeight||380;ren.setSize(w,h,false);cam.aspect=w/h;cam.position.z=w/h<1.2?15.8:(w/h<1.5?13.8:11.8);cam.updateProjectionMatrix()}
  size();addEventListener('resize',size);if(window.ResizeObserver)new ResizeObserver(size).observe(cv);if(window.IntersectionObserver)new IntersectionObserver(function(en){visible=en[0].isIntersecting}).observe(host);
  note.hidden=true;(function loop(now){if(!host.isConnected){ren.dispose();removeEventListener('resize',size);return}requestAnimationFrame(loop);if(!visible)return;var dt=Math.min(.05,(now-last)/1000);last=now;if(spinOn&&!drag)spin.rotation.y+=dt*.35;ren.render(sc,cam)})(last)
 }catch(err){note.textContent='The 3D model could not start on this device.'}},function(){note.textContent='The 3D model needs an internet connection to load.'})
}

// Text alternative for each model: the parts buildHardware()/buildPioneer() actually draw.
var PARTS={
 'apollo-lunar-modules':'a gold-foil descent stage with its engine bell, four landing legs with round footpads, a ladder, the silver upper crew cabin with windows and thruster blocks, a top hatch and a dish antenna',
 'lunar-roving-vehicles':'a flat open chassis, four mesh wheels with fenders, two seats, a control console, a dish antenna on a mast, a TV camera and a gold-foil equipment box',
 'alsep-science-packages':'a gold-foil central station with an antenna mast and dish, a finned nuclear generator, a dome-covered sensor, a detector panel and small instruments linked by cables',
 'surveyor-landers':'three long legs with footpads, a central mast topped by a square solar panel, a small dish antenna, a TV camera, equipment boxes and the soil-sampler arm',
 'sojourner-rover':'a gold-foil body with a solar panel on top, six wheels on rocker suspension, an antenna and front cameras',
 'spirit-opportunity':'the two twin rovers, each with a solar-panel deck, six wheels, a camera mast with twin eyes, a dish antenna and a robotic arm',
 'viking-landers':'a six-sided body on three legs, two finned nuclear generators, a dish antenna, a weather boom, the soil-sampler arm and camera housings',
 'phoenix-insight':'a round deck on three legs, two round fan-shaped solar arrays, a robotic arm, a dome-covered seismometer and a mast',
 'ingenuity-helicopter':'a small gold-foil body, two stacked pairs of rotor blades on a mast, a solar panel on top, four thin landing legs and a camera',
 'dawn-spacecraft':'a boxy gold-foil body, a large dish antenna, two long solar wings made of four panels each, and three ion thrusters with blue glow',
 'near-shoemaker':'an eight-sided gold-foil body, a dish antenna on top, four solar panels, an instrument boom and the asteroid Eros below',
 'kepler-telescope':'a tall white telescope tube, a six-sided spacecraft body, three solar panels and a dish antenna',
 'pioneer-10':'a large dish antenna with its feed tripod, a six-sided gold equipment compartment, two booms carrying finned nuclear generators and a long magnetometer boom'
};
window.RR3D={init:initModel3D,loadThree:loadThree,buildHardware:buildHardware,parts:function(id){return PARTS[id]||''}};
})();
