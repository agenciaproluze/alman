if(!document.documentElement.classList.contains('nogl')){
const T=THREE,OR=0xff5500,SI=0xc4c8cf;
const LOW=innerWidth<800||(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4;
const R=new T.WebGLRenderer({canvas:document.getElementById('c'),antialias:!LOW,powerPreference:'high-performance'});
R.setPixelRatio(Math.min(devicePixelRatio,LOW?1.1:1.75));R.shadowMap.enabled=!LOW;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=.7;R.outputEncoding=T.sRGBEncoding;
const S=new T.Scene(),cam=new T.PerspectiveCamera(60,1,.1,400);
S.background=new T.Color(0x050506);S.fog=new T.Fog(0x050506,25,150);
{const es=new T.Scene(),pn=(w,h,x,y,z,rx,ry,c)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color().setRGB(c[0],c[1],c[2]),side:T.DoubleSide}));m.position.set(x,y,z);m.rotation.set(rx,ry,0);es.add(m)};
es.add(new T.Mesh(new T.BoxGeometry(60,30,60),new T.MeshBasicMaterial({color:0x1a1d24,side:T.BackSide})));
pn(40,10,0,14.5,0,Math.PI/2,0,[2.2,2.2,2.2]);pn(30,8,-29.5,6,0,0,Math.PI/2,[2.6,.9,.1]);pn(30,8,29.5,6,0,0,Math.PI/2,[.4,.6,1.1]);pn(30,8,0,6,29.5,0,0,[1,1,1]);
const pm=new T.PMREMGenerator(R);S.environment=pm.fromScene(es,.04).texture;pm.dispose()}
const M=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.5,metalness:.3,envMapIntensity:.35},o));
const add=(g,m,x,y,z,p=S,sh=1)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=!!sh;p.add(o);return o};
const B=(w,h,d,m,x,y,z,p)=>add(new T.BoxGeometry(w,h,d),m,x,y,z,p);
const flat=(w,d,m,x,y,z,p)=>{const o=add(new T.PlaneGeometry(w,d),m,x,y,z,p,0);o.rotation.x=-Math.PI/2;o.receiveShadow=true;return o};
const lts=[];const L=(c,i,d,x,y,z)=>{const l=new T.PointLight(c,i,d,1);l.position.set(x,y,z);l.userData.i=i;lts.push(l);S.add(l)};
const mSil=M(SI,{metalness:.7,roughness:.3}),mDk=M(0x101114,{roughness:.6}),mOr=M(OR,{emissive:OR,emissiveIntensity:1.8}),mWh=M(0xa8a196,{roughness:.8,metalness:0}),mGl=M(0x9ec7d8,{transparent:true,opacity:.22,roughness:.1,depthWrite:false}),wood=M(0x6b4a2f,{roughness:.7});
const amb=new T.AmbientLight(0xffffff,.12),hemi=new T.HemisphereLight(0xbfd0ff,0x1a1208,.2);S.add(amb,hemi);
const sun=new T.DirectionalLight(0xffe2b8,0);sun.castShadow=!LOW;sun.shadow.mapSize.set(1024,1024);
const sc=sun.shadow.camera;sc.left=sc.bottom=-30;sc.right=sc.top=30;sc.far=220;sun.target.position.set(0,0,-90);S.add(sun,sun.target);
const sunM=new T.Mesh(new T.SphereGeometry(6,16,16),new T.MeshBasicMaterial({color:0xffd9a0,fog:false}));S.add(sunM);
flat(600,600,M(0x0b0b0d,{roughness:.85}),0,0,-100);
const grid=new T.GridHelper(120,60,OR,0x333338);grid.position.set(0,.02,-30);grid.material.transparent=true;grid.material.opacity=.35;S.add(grid);
const dash=(w,h,x,y,z,ry,s)=>{const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d');g.fillStyle='#07070a';g.fillRect(0,0,512,256);g.fillStyle='#7c8087';for(let i=0;i<9;i++){const v=30+((i*53+s*29)%110);g.fillRect(24+i*52,236-v,30,v)}g.strokeStyle='#ff5500';g.lineWidth=4;g.beginPath();for(let i=0;i<=20;i++){const X=20+i*24,Y=120-Math.sin(i*.6+s)*40-i*3;i?g.lineTo(X,Y):g.moveTo(X,Y)}g.stroke();const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:new T.CanvasTexture(c)}));m.position.set(x,y,z);m.rotation.y=ry||0;S.add(m)};

/* 1. Executive room */
flat(34,26,M(0x14151a,{roughness:.25,metalness:.6}),0,.01,0);
B(11,.14,3.4,mSil,0,.95,-1);B(.3,.95,2.6,mDk,-4,.47,-1);B(.3,.95,2.6,mDk,4,.47,-1);B(10.6,.03,.06,mOr,0,.88,.7);
for(const s of [-1,1])for(let i=0;i<5;i++){const x=-4+i*2,z=-1+s*2.3;B(.9,.14,.9,mDk,x,.55,z);B(.9,.9,.12,mDk,x,1,z+s*.45)}
add(new T.PlaneGeometry(34,6),M(0x9ec7d8,{transparent:true,opacity:.04,roughness:.1,metalness:0,envMapIntensity:.05,depthWrite:false}),0,3,-12,S,0);B(34,.05,.05,mOr,0,6,-12,S);B(34,.05,.05,mOr,0,.06,-12,S);
dash(5,2.5,-9,3,-11.7,0,1);dash(5,2.5,-14,3,-11.7,0,2);dash(5,2.5,9,3,-11.7,0,3);dash(5,2.5,14,3,-11.7,0,4);
add(new T.TorusGeometry(3.4,.06,8,64),mOr,0,2,-13,S,0);
for(let i=0;i<(LOW?12:26);i++){const h=4+Math.random()*16,x=(i%2?1:-1)*(10+Math.random()*30),z=-16-Math.random()*22;B(2+Math.random()*2.5,h,2.5,mDk,x,h/2,z,S);if(i%3==0)B(.1,h*.7,.05,mOr,x,h/2,z+1.3,S)}
L(0xffb48a,1.6,30,0,4,2);L(OR,1.2,25,0,3,-12);

/* 2. Data field */
const net=new T.Group();net.position.set(0,3.6,-37);S.add(net);
const pp=[];for(let i=0;i<(LOW?70:150);i++)pp.push(new T.Vector3((Math.random()-.5)*22,(Math.random()-.5)*7,(Math.random()-.5)*30));
const lp=[];pp.forEach((a,i)=>pp.forEach((b,j)=>{if(j>i&&a.distanceTo(b)<5.5)lp.push(a.x,a.y,a.z,b.x,b.y,b.z)}));
net.add(new T.LineSegments(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(lp,3)),new T.LineBasicMaterial({color:SI,transparent:true,opacity:.28})));
net.add(new T.Points(new T.BufferGeometry().setFromPoints(pp),new T.PointsMaterial({color:OR,size:.3})));

/* 3. Luxury villa */
const V=new T.Group();V.position.set(0,0,-90);S.add(V);
B(22,.3,20,M(0x2a2a2e),0,.15,0,V);B(15.6,.1,13.6,M(0x4a4038,{roughness:.35,metalness:.1}),0,.33,0,V);
B(6.5,3.2,.3,mWh,-4.75,1.9,7,V);B(6.5,3.2,.3,mWh,4.75,1.9,7,V);B(3,.6,.3,mWh,0,3.2,7,V);
B(.15,2.6,.4,wood,-1.5,1.6,7,V);B(.15,2.6,.4,wood,1.5,1.6,7,V);
B(5,3.2,.3,mWh,-5.5,1.9,-7,V);B(5,3.2,.3,mWh,5.5,1.9,-7,V);B(6,.6,.3,mWh,0,3.2,-7,V);
add(new T.BoxGeometry(.1,3.2,14),mGl,-8,1.9,0,V,0);B(.3,3.2,14,mWh,8,1.9,0,V);
B(17,.35,15,mDk,0,3.7,0,V);B(12,3,8,mDk,0,5.4,-1,V);
add(new T.PlaneGeometry(10,2.2),M(0xffc890,{emissive:0xffb070,emissiveIntensity:.9}),0,5.4,3.05,V,0);
B(9.6,.2,5.6,mWh,15,.2,-1,V);flat(9,5,M(0x2a6f8f,{emissive:0x1b5a78,emissiveIntensity:.7,roughness:.1}),15,.32,-1,V);
B(4.2,.55,1.5,M(0x2b2b30),3.5,.65,-4,V);B(4.2,.9,.3,M(0x2b2b30),3.5,1.2,-4.7,V);
B(1.2,.25,1,M(OR,{roughness:.9}),2.4,1.05,-4,V);B(2,.4,1,mSil,3.5,.55,-1.8,V);flat(5,3.5,M(0x1c1c20),3.5,.39,-2.5,V);
add(new T.CylinderGeometry(.04,.04,2.2,8),mSil,6,1.4,-5,V);add(new T.SphereGeometry(.35,12,12),M(0xffd9a0,{emissive:0xffb070,emissiveIntensity:1.5}),6,2.6,-5,V,0);
B(3.5,1,1.2,mWh,-4,.9,-3,V);B(3.7,.08,1.4,mDk,-4,1.43,-3,V);
dash(5,2.6,7.8,2,-92,-Math.PI/2,5);
L(0xffb070,1.6,16,0,3,-90);
for(let i=0;i<12;i++){const x=(i%2?24+i:-(14+i*1.5)),z=-90+(i*7%26)-13;add(new T.CylinderGeometry(.15,.2,1.6,6),mDk,x,.8,z);add(new T.ConeGeometry(1.6,5,7),M(0x1a231c,{roughness:1}),x,3.6,z)}
flat(4,26,M(0x1e1e22,{roughness:.5}),0,.02,-70);
for(let i=0;i<6;i++)for(const s of [-1,1])add(new T.CylinderGeometry(.08,.08,.5,8),mOr,s*2.4,.25,-60-i*4.5,S,0);

/* 4. Car showroom */
const SR=new T.Group();SR.position.set(0,0,-155);S.add(SR);
B(26,.2,20,M(0x0e0e11,{roughness:.2,metalness:.7}),0,.1,0,SR);B(26,.3,20,mDk,0,4.6,0,SR);
for(let i=-3;i<=3;i++)B(.2,.05,18,mOr,i*3.5,4.42,0,SR);
for(const s of [-1,1]){B(.1,4.6,20,mGl,s*13,2.4,0,SR);B(.1,.1,20,mOr,s*13,.25,0,SR);B(9,4.6,.3,mDk,s*8.5,2.4,10,SR);B(9,4.6,.3,mDk,s*8.5,2.4,-10,SR)}
B(8,.8,.3,mDk,0,4.2,10,SR);B(8,.8,.3,mDk,0,4.2,-10,SR);B(6,.25,.1,mOr,0,4.2,10.2,SR);
const car=(col,x,z,ry,p)=>{const g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry;p.add(g);
add(new T.BoxGeometry(4.4,.7,1.9),M(col,{metalness:.8,roughness:.22}),0,.7,0,g);add(new T.BoxGeometry(2.3,.62,1.65),M(0x15181d,{roughness:.1,metalness:.9}),-.3,1.3,0,g);
for(const [a,b] of [[1.4,.95],[1.4,-.95],[-1.4,.95],[-1.4,-.95]]){add(new T.CylinderGeometry(.42,.42,.3,20),M(0x050505),a,.42,b,g).rotation.x=Math.PI/2;add(new T.CylinderGeometry(.25,.25,.32,16),mSil,a,.42,b,g).rotation.x=Math.PI/2}
for(const s of [-.6,.6]){add(new T.BoxGeometry(.06,.14,.5),M(0xffffff,{emissive:0xfff0d0,emissiveIntensity:2}),2.2,.8,s,g,0);add(new T.BoxGeometry(.06,.12,.5),M(0xff2a00,{emissive:0xff2a00,emissiveIntensity:1.5}),-2.2,.85,s,g,0)}return g};
const turn=new T.Group();turn.position.y=.2;SR.add(turn);
add(new T.CylinderGeometry(3.4,3.4,.2,48),mDk,0,.1,0,turn);add(new T.TorusGeometry(3.4,.04,8,64),mOr,0,.22,0,turn,0).rotation.x=Math.PI/2;car(SI,0,0,0,turn).position.y=.2;
car(0x0b0b0d,-8,-4,.5,SR).position.y=.2;car(OR,8,-4,-.5,SR).position.y=.2;
L(0xfff0e0,1.5,24,0,4,-155);L(OR,1.2,24,0,3,-148);

/* 4a. Law firm */
const LW=new T.Group();LW.position.set(0,0,-205);S.add(LW);
const fc=document.createElement('canvas');fc.width=fc.height=256;const fg=fc.getContext('2d');for(let i=0;i<8;i++)for(let j=0;j<8;j++){fg.fillStyle=(i+j)%2?'#1b1a1d':'#2a2826';fg.fillRect(i*32,j*32,32,32)}
const ft=new T.CanvasTexture(fc);ft.wrapS=ft.wrapT=T.RepeatWrapping;ft.repeat.set(7,7);
flat(26,28,M(0xffffff,{map:ft,roughness:.3,metalness:.1}),0,.02,0,LW);
flat(3,26,M(0x3a1208,{roughness:.95,metalness:0}),0,.035,0,LW);for(const s of [-1,1])B(.08,.02,26,mOr,s*1.55,.04,0,LW);
const mSt=M(0x9b9388,{roughness:.55,metalness:0}),CS=LOW?20:40,mGl2=M(0xffb070,{emissive:0xffa050,emissiveIntensity:1.1});
for(let i=0;i<5;i++)for(const s of [-1,1]){const x=s*7,z=-9+i*4.5;
add(new T.CylinderGeometry(.95,1,.5,CS),mSt,x,.25,z,LW);add(new T.CylinderGeometry(.7,.82,.35,CS),mSt,x,.68,z,LW);
add(new T.CylinderGeometry(.5,.6,8,CS),mSt,x,4.85,z,LW);
add(new T.CylinderGeometry(.74,.52,.5,CS),mSt,x,9.15,z,LW);B(1.5,.3,1.5,mSt,x,9.55,z,LW)}
for(const s of [-1,1])B(1.7,.7,28,mSt,s*7,10.05,0,LW);
for(let k=0;k<7;k++)B(16,.4,.5,mSt,0,9.85,-12+k*4,LW);
B(16,.3,28,M(0x1a1815,{roughness:.9}),0,10.3,0,LW);
for(let i=0;i<3;i++)for(let k=0;k<6;k++)B(3,.05,2.6,mGl2,-5+i*5,9.64,-10+k*4,LW);
for(const s of [-1,1]){const x=s*4.8;B(1.6,.1,6,wood,x,.9,-3,LW);for(const dz of [-2.6,2.6])for(const dx of [-.7,.7])B(.1,.9,.1,mDk,x+dx,.45,-3+dz,LW);
add(new T.CylinderGeometry(.03,.03,.5,8),mSil,x,1.2,-1.5,LW,0);add(new T.ConeGeometry(.28,.3,16,1,true),mGl2,x,1.55,-1.5,LW,0);
for(let b=0;b<5;b++)B(.3,.08+.02*b,.4,M([0x7a1f1f,0x1f3a5a,0xc4c8cf,0x2a2a2a,0xff5500][b],{roughness:.7}),x+(b-2)*.25,.99+.04*b,-4,LW)}
const beamG=new T.Group();beamG.position.set(0,5,0);LW.add(beamG);
add(new T.CylinderGeometry(.12,.2,5,10),mSil,0,2.5,0,LW);B(5,.12,.12,mSil,0,0,0,beamG);
for(const s of [-1,1]){add(new T.CylinderGeometry(.9,.9,.08,20),mOr,s*2.4,-1.4,0,beamG,0);B(.02,1.4,.02,mSil,s*2.4,-.7,0,beamG)}
const docs=new T.Group();docs.position.y=3.5;LW.add(docs);
for(let i=0;i<8;i++){const a=i/8*6.283,d=add(new T.PlaneGeometry(1.2,1.6),new T.MeshBasicMaterial({color:0xdcdde0,side:T.DoubleSide}),Math.cos(a)*4,Math.sin(i*2)*1.2,Math.sin(a)*4,docs,0);d.rotation.y=-a}
L(0xffc08a,1.3,16,-4,6,-211);L(0xffc08a,1.3,16,4,6,-199);L(OR,1,18,0,3,-205);
/* 4b. Accounting */
const AC=new T.Group();AC.position.set(0,0,-250);S.add(AC);
flat(30,30,M(0x121216,{roughness:.2,metalness:.7}),0,.02,0,AC);
const bars=[];for(let i=0;i<5;i++)for(let j=0;j<5;j++){const b=B(1.2,1,1.2,(i+j)%3?mSil:mOr,(i-2)*3,.5,(j-2)*3,AC);b.userData.h=1+((i*7+j*3)%5)*1.2;bars.push(b)}
L(0xfff0e0,1.4,26,0,6,-250);
/* 4c. Construction */
const CN=new T.Group();CN.position.set(0,0,-292);S.add(CN);
for(let f=0;f<4;f++){for(const x of [-5,5])for(const z of [-4,4])B(.4,3,.4,mDk,x,1.5+f*3,z,CN);if(f)B(11,.3,9,mSil,0,f*3,0,CN)}
B(.8,24,.8,mOr,12,12,-3,CN);
const JG=new T.Group();JG.position.set(12,24.5,-3);CN.add(JG);
B(20,.6,.6,mOr,-4,0,0,JG);B(2,1.5,1.5,mDk,7,-.5,0,JG);B(.05,10,.05,mSil,-10,-5,0,JG);B(.6,.6,.6,mSil,-10,-10.2,0,JG);
L(OR,1.4,30,0,8,-292);
/* 4d. Logistics */
const LG=new T.Group();LG.position.set(0,0,-335);S.add(LG);
const cm=[mOr,mSil,mDk,M(0x2a2f3a)];
for(const s of [-1,1])for(let k=0;k<6;k++)for(let c=0;c<2;c++){const x=s*(8+c*3),z=-16+k*6.5;B(2.4,2.6,6,cm[(k+c)%4],x,1.3,z,LG);if((k+c)%2)B(2.4,2.6,6,cm[(k*3+c)%4],x,3.9,z,LG)}
const trk=[];for(let i=0;i<4;i++){const g=new T.Group(),d=i%2?1:-1;g.position.x=d*3;g.userData={o:i*10,d};B(2.4,2.6,7,mSil,0,1.6,0,g);B(2.2,2,2,mOr,0,1.2,4.6,g);if(d<0)g.rotation.y=Math.PI;LG.add(g);trk.push(g)}
const GB=new T.Group();GB.position.set(0,9,0);LG.add(GB);
GB.add(new T.Mesh(new T.SphereGeometry(4,18,12),new T.MeshBasicMaterial({color:SI,wireframe:true,transparent:true,opacity:.3})));
const gp=[];for(let i=0;i<60;i++){const u=Math.random()*6.283,v=Math.acos(2*Math.random()-1);gp.push(new T.Vector3(Math.sin(v)*Math.cos(u)*4,Math.cos(v)*4,Math.sin(v)*Math.sin(u)*4))}
GB.add(new T.Points(new T.BufferGeometry().setFromPoints(gp),new T.PointsMaterial({color:OR,size:.35})));
L(0xffffff,1.3,30,0,6,-335);
function anim(t){beamG.rotation.z=.08*Math.sin(t*.8);docs.rotation.y=t*.3;bars.forEach((b,i)=>{const h=b.userData.h*(1+.3*Math.sin(t*.9+i));b.scale.y=h;b.position.y=h/2});JG.rotation.y=Math.sin(t*.2)*.6;GB.rotation.y=t*.2;trk.forEach(k=>{k.position.z=(((t*6+k.userData.o)%40)-20)*k.userData.d})}
/* Stars and dust */
const stp=[];for(let i=0;i<(LOW?150:400);i++){const u=Math.random()*6.283,v=Math.random()*1.4,d=180+Math.random()*120;stp.push(new T.Vector3(Math.cos(u)*Math.sin(v)*d,Math.cos(v)*d,Math.sin(u)*Math.sin(v)*d))}
const stars=new T.Points(new T.BufferGeometry().setFromPoints(stp),new T.PointsMaterial({color:0xffffff,size:1.6,sizeAttenuation:false,fog:false,transparent:true}));S.add(stars);
const dp=[];for(let i=0;i<(LOW?150:350);i++)dp.push(new T.Vector3((Math.random()-.5)*40,Math.random()*9,10-Math.random()*400));
S.add(new T.Points(new T.BufferGeometry().setFromPoints(dp),new T.PointsMaterial({color:0xffa070,size:.07,transparent:true,opacity:.6})));
/* 5. Method: the owner's mind */
const BR=new T.Group(),TG=new T.Group();BR.position.set(0,2.2,-400);TG.position.copy(BR.position);S.add(BR,TG);
const bp=[];for(let i=0;i<(LOW?220:480);i++){const u=Math.random()*6.283,v=Math.acos(2*Math.random()-1),r=.85+Math.random()*.3,sx=Math.sin(v)*Math.cos(u);bp.push(new T.Vector3(sx*3.2*r+Math.sign(sx)*.2,Math.cos(v)*2.3*r,Math.sin(v)*Math.sin(u)*2.8*r))}
const bl=[];bp.forEach((a,i)=>bp.forEach((b,j)=>{if(j>i&&a.distanceTo(b)<1)bl.push(a.x,a.y,a.z,b.x,b.y,b.z)}));
BR.add(new T.LineSegments(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(bl,3)),new T.LineBasicMaterial({color:SI,transparent:true,opacity:.35})));
BR.add(new T.Points(new T.BufferGeometry().setFromPoints(bp),new T.PointsMaterial({color:OR,size:.14})));
const TH=[[0,.18],[.2,.38],[.4,.62],[.64,.8],[.82,1]],nrn=[];
[12,90,170,260,380].forEach(k=>{const v=bp[k];nrn.push(v);const g=new T.Group();g.position.copy(v);BR.add(g);add(new T.SphereGeometry(.2,16,16),mOr,0,0,0,g,0);add(new T.SphereGeometry(.55,16,16),new T.MeshBasicMaterial({color:OR,transparent:true,opacity:.16,depthWrite:false}),0,0,0,g,0);const dl=[];for(let i=0;i<14;i++){const a=Math.random()*6.283,b=Math.acos(2*Math.random()-1),l=.6+Math.random()*.8;dl.push(0,0,0,Math.sin(b)*Math.cos(a)*l,Math.cos(b)*l,Math.sin(b)*Math.sin(a)*l)}g.add(new T.LineSegments(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(dl,3)),new T.LineBasicMaterial({color:OR,transparent:true,opacity:.7})))});
const tools=['CRM','Sales funnel','Meta ads','WhatsApp','Content','Video'],tn=[],tl=[],tp=[];
tools.forEach((n,i)=>{const a=i/6*6.283,x=Math.cos(a)*7.5,y=Math.sin(i*1.7)*1.5,z=Math.sin(a)*7.5;const o=add(new T.OctahedronGeometry(.5),mOr,x,y,z,TG,0);tn.push(o);tp.push(0,0,0,x,y,z);
const d=document.createElement('div');d.className='tg';d.setAttribute('aria-hidden','true');d.textContent=n;document.body.appendChild(d);tl.push(d)});
TG.add(new T.LineSegments(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(tp,3)),new T.LineBasicMaterial({color:OR,transparent:true,opacity:.6})));
L(OR,2,30,0,2,-390);

/* Camera path: 13 keyframes spread evenly over scroll */
const P=[[0,1.7,10],[0,1.6,3.5],[0,1.7,-26],[5,2.4,-52],[1.5,1.7,-70],[0,1.6,-79],[-1.5,1.6,-88],[0,1.6,-100],[5,1.9,-132],[3,1.6,-148],[-3.5,1.5,-158],[0,1.8,-178],[0,1.8,-190],[3,2,-214],[1.5,2.4,-232],[1.5,2.6,-250],[0,1.7,-272],[0,1.7,-300],[0,2,-318],[0,2.2,-345],[0,2,-372],[0,2,-378],[0,2.1,-384]];
const Tg=[[0,1.7,0],[0,1.6,-8],[0,1.8,-42],[0,2,-90],[0,2,-90],[0,1.6,-95],[3,1.4,-95],[0,1.8,-125],[0,1.2,-156],[0,.8,-155],[0,.9,-155],[0,2.5,-195],[0,3.2,-205],[0,3,-232],[0,2.5,-246],[0,3,-268],[0,6,-292],[0,2,-325],[0,6,-335],[0,2,-380],[0,2.2,-400],[0,2.2,-400],[0,2.2,-400]];
const cP=new T.CatmullRomCurve3(P.map(a=>new T.Vector3(...a))),cT=new T.CatmullRomCurve3(Tg.map(a=>new T.Vector3(...a)));
const ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const cl=(x)=>Math.min(1,Math.max(0,x));
const black=new T.Color(0x050506),night=new T.Color(0x07090f),dusk=new T.Color(0xff6a1a),day=new T.Color(0x2f4a66),sk=new T.Color(),v3=new T.Vector3();
let hour=17,cur=0,tgt=0,mx=0,my=0;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pns=[...document.querySelectorAll('.pn')],sts=[...document.querySelectorAll('.st li')],sunUI=document.getElementById('sun'),bar=document.getElementById('bar');
const maxS=()=>document.documentElement.scrollHeight-innerHeight;
addEventListener('scroll',()=>{tgt=cl(scrollY/maxS())},{passive:true});
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
const hr=document.getElementById('hr'),hv=document.getElementById('hv');
hr.oninput=()=>{hour=+hr.value;const h=Math.floor(hour),m=Math.round((hour-h)*60);hv.textContent=h+':'+(m<10?'0':'')+m};
function size(){R.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.fov=innerWidth<700?74:60;if(innerWidth>=800)cam.setViewOffset(innerWidth,innerHeight,-innerWidth*.16,0,innerWidth,innerHeight);else cam.clearViewOffset();cam.updateProjectionMatrix()}
addEventListener('resize',size);size();R.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();document.documentElement.classList.add('nogl')});R.domElement.addEventListener('webglcontextrestored',()=>location.reload());tgt=cl(scrollY/maxS());
let pr=R.getPixelRatio(),acc=0,nf=0,last=0,lf=0,scr=.9,scT=.9;const lcv=document.createElement('canvas');lcv.width=16;lcv.height=9;const lx=lcv.getContext('2d',{willReadFrequently:true});
function frame(t){t*=RM?0:.001;const dt=t-last;last=t;if(dt<.25){acc+=dt;nf++;if(nf==40){if(acc/nf>.03&&pr>.7){pr=Math.max(.7,pr*.85);R.setPixelRatio(pr);size()}acc=nf=0}}cur+=(tgt-cur)*(RM?1:.07);const s=cl(cur),p=cl(s/.53),q=cl((s-.53)/.47);
cam.position.copy(cP.getPoint(p));cam.position.x+=mx*.6+Math.sin(q*4)*4;cam.position.y-=my*.3;let f=0,ni=0;TH.forEach((w,i)=>{const m=(w[0]+w[1])/2,v=ss(w[0],m,q)*(1-ss(m,w[1],q));if(v>f){f=v;ni=i}});
const tg=cT.getPoint(p);if(f>.001){BR.updateMatrixWorld();const np=BR.localToWorld(nrn[ni].clone());cam.position.lerp(np.clone().add(cam.position.clone().sub(np).normalize().multiplyScalar(1.7)),f);tg.lerp(np,f)}
cam.lookAt(tg);
const w=ss(.12,.16,p)*(1-ss(.31,.35,p)),tt=(hour-6)/14,el=Math.sin(tt*Math.PI),ang=tt*Math.PI;
sun.position.set(Math.cos(ang)*70,Math.max(el,.03)*70,-62);sun.intensity=1.5*el*w;hemi.intensity=.15+.7*el*w;amb.intensity=.12+.1*w;
sk.copy(night).lerp(dusk,ss(0,.35,el)).lerp(day,ss(.35,1,el));S.background.copy(black).lerp(sk,w*.9);S.fog.color.copy(S.background);
sunM.position.set(Math.cos(ang)*150,Math.max(el,.02)*100,-150);sunM.visible=el>.03&&w>.15;
anim(t);lts.forEach(l=>l.intensity=l.userData.i*(1-ss(45,75,Math.abs(cam.position.z-l.position.z))));stars.position.copy(cam.position);stars.material.opacity=1-w*.95;net.rotation.y=t*.05;turn.rotation.y=t*.4;BR.scale.setScalar(1+.04*Math.sin(t*2));TG.rotation.y=t*.15;BR.rotation.y=t*.08;
pns.forEach(e=>{const v=e.dataset.s?q:p,o=cl((v-+e.dataset.a)/.025)*cl((+e.dataset.b-v)/.025);e.style.opacity=o;e.style.visibility=o>.01?'visible':'hidden';e.style.transform='translateY('+(1-o)*14+'px)';if(e.classList.contains('data')){e.style.setProperty('--g',o);e.querySelectorAll('.dl').forEach(l=>l.style.strokeDashoffset=1000*(1-o))}});
sts.forEach((l,i)=>l.classList.toggle('on',q>.02+i*.03));
sunUI.style.opacity=cl((p-.13)/.02)*cl((.32-p)/.02);sunUI.style.pointerEvents=sunUI.style.opacity>.5?'auto':'none';sunUI.style.visibility=sunUI.style.opacity>.01?'visible':'hidden';
bar.style.transform='scaleY('+s+')';
const lo=cl((p-.93)/.03);tn.forEach((o,i)=>{o.rotation.y=t;o.getWorldPosition(v3);v3.project(cam);const d=tl[i];d.style.left=(v3.x*.5+.5)*innerWidth+'px';d.style.top=(-v3.y*.5+.5)*innerHeight+'px';d.style.opacity=v3.z<1?lo*(1-f):0});
R.render(S,cam);
if(++lf%12==0){lx.drawImage(R.domElement,0,0,16,9);const d=innerWidth<800?lx.getImageData(0,4,16,5).data:lx.getImageData(0,0,8,9).data;let sm=0;for(let i=0;i<d.length;i+=4)sm+=d[i]*.3+d[i+1]*.59+d[i+2]*.11;scT=Math.min(.98,.78+sm/(d.length/4)/255*1.6)}
scr+=(scT-scr)*.2;document.documentElement.style.setProperty('--sc',scr.toFixed(3));
requestAnimationFrame(frame)}
requestAnimationFrame(frame);
}
