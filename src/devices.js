/* Three old machines as 3D models, in millimetres. No maker's logos on them. */
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const V=(x,y,z)=>new T.Vector3(x,y,z);
export function rr(w,h,r,x=0,y=0){const s=new T.Shape(),a=x-w/2,b=y-h/2;r=Math.min(r,w/2,h/2);s.moveTo(a+r,b);s.lineTo(a+w-r,b);s.absarc(a+w-r,b+r,r,-Math.PI/2,0);s.lineTo(a+w,b+h-r);s.absarc(a+w-r,b+h-r,r,0,Math.PI/2);s.lineTo(a+r,b+h);s.absarc(a+r,b+h-r,r,Math.PI/2,Math.PI);s.lineTo(a,b+r);s.absarc(a+r,b+r,r,Math.PI,Math.PI*1.5);return s}
export function ext(shape,d,b=1,seg=6,curve=28){const g=new T.ExtrudeGeometry(shape,{depth:Math.max(.01,d-2*b),bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:seg,curveSegments:curve});g.translate(0,0,-(d-2*b)/2);return g}
const mesh=(g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);return o};
const phys=o=>new T.MeshPhysicalMaterial(o), std=o=>new T.MeshStandardMaterial(o);
function canvas(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');f(x,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
function rnd(s){return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
export const glow=canvas(256,256,(x,w)=>{const g=x.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.18,'rgba(255,255,255,.55)');g.addColorStop(.45,'rgba(255,255,255,.14)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,w,w)});
const flare=(c,s,x,y,z,o=1)=>{const p=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:glow,color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}));p.scale.set(s,s,1);p.position.set(x,y,z);return p};
/* a soft light around a screen, like light that spills on the frame */
function spill(w,h,pad){return canvas(512,Math.round(512*(h+2*pad)/(w+2*pad)),(x,W,H)=>{const k=W/(w+2*pad);x.filter=`blur(${pad*k*.36}px)`;x.fillStyle='#fff';x.fillRect(pad*k,pad*k,w*k,h*k)})}

/* ------------------------------------------------------------- the handheld from 2008, with its see-through shell */
export function psp(){const g=new T.Group(),R=rnd(7),out={g};
 const W=169.4,H=71.4;
 const pcb=canvas(2048,864,(x,w,h)=>{const k=w/W;x.fillStyle='#0b0713';x.fillRect(0,0,w,h);x.save();x.translate(w/2,h/2);x.scale(k,-k);
  const lane=(px,py,n,len,c,lw)=>{x.strokeStyle=c;x.lineWidth=lw;for(let i=0;i<n;i++){let a=px,b=py+i*lw*2.3;x.beginPath();x.moveTo(a,b);for(let j=0;j<4;j++){const s=(R()-.5)*len*.5;a+=len/4;if(R()>.4)b+=s*.35;x.lineTo(a,b)}x.stroke()}};
  for(let i=0;i<46;i++)lane(-84+R()*160,-34+R()*66,2+R()*5|0,10+R()*22,R()>.5?'#5a2f86':'#3c2166',.28);
  [[-69,8],[69,8]].forEach(([a,b])=>{x.fillStyle='#160c26';x.beginPath();x.arc(a,b,15.5,0,7);x.fill();x.strokeStyle='#7d4bb0';x.lineWidth=.4;x.stroke();for(let q=0;q<4;q++){const u=a+Math.cos(q*Math.PI/2)*9.2,v=b+Math.sin(q*Math.PI/2)*9.2;x.fillStyle='#c58a4a';x.beginPath();x.arc(u,v,3.1,0,7);x.fill();x.fillStyle='#160c26';for(let e=-2;e<=2;e++)x.fillRect(u-3,v+e*1.2-.18,6,.36)}});
  for(let i=0;i<150;i++){const a=-82+R()*164,b=-34+R()*68;if(Math.abs(a)<54)continue;x.fillStyle=['#d9a066','#b98cff','#e9d9ff','#8a5a2a'][R()*4|0];x.globalAlpha=.75;x.fillRect(a,b,.7+R()*1.5,.5+R()*.6);x.globalAlpha=1}
  [[-79,23,9,6],[78,-10,8,11],[77,25,10,6],[-60,-30,14,4],[61,-29,15,5]].forEach(([a,b,c,d])=>{x.fillStyle='#1a1224';x.fillRect(a-c/2,b-d/2,c,d);x.strokeStyle='#8e6fb8';x.lineWidth=.25;x.strokeRect(a-c/2,b-d/2,c,d);for(let e=0;e<c;e+=1.1){x.fillStyle='#bfb0d6';x.fillRect(a-c/2+e,b-d/2-.9,.5,.9);x.fillRect(a-c/2+e,b+d/2,.5,.9)}});
  x.fillStyle='#d86a35';x.fillRect(60,-26.5,9,6);x.restore()});
 const planeUV=(shape,seg=40)=>{const q=new T.ShapeGeometry(shape,seg),p=q.attributes.position,u=q.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/W+.5,p.getY(i)/H+.5);return q};
 out.board=std({map:pcb,emissiveMap:pcb,emissive:0xffffff,emissiveIntensity:.55,roughness:.55,metalness:.25});
 g.add(mesh(ext(rr(W-5,H-5,31),9,.8,3),std({color:0x07040c,roughness:.6}),0,0,-3.2));           // what is inside
 g.add(mesh(planeUV(rr(W-6,H-6,30.5)),out.board,0,0,1.5));
 const shape=rr(W,H,33.4),shell=ext(shape,18.6,3.4,10,44);
 const tint=new T.Mesh(shell,phys({color:0x7a46c8,transparent:true,opacity:.30,roughness:.12,metalness:0,envMapIntensity:.5,depthWrite:false}));tint.renderOrder=3;
 const gloss=new T.Mesh(shell,phys({color:0x000000,roughness:.09,clearcoat:1,clearcoatRoughness:.05,specularIntensity:1,transparent:true,blending:T.AdditiveBlending,depthWrite:false,envMapIntensity:1.15}));gloss.renderOrder=6;
 const back=mesh(ext(rr(W-.6,H-.6,33),7,2.4,6,40),phys({color:0x130a20,roughness:.3,clearcoat:.8,clearcoatRoughness:.2,envMapIntensity:.8}),0,0,-6.2);
 g.add(back,tint,gloss);out.shell=[tint,gloss];
 // the picture tube's successor: metal frame, black glass, picture
 g.add(mesh(ext(rr(113,66,3),7,.6,2),std({color:0x17131d,metalness:.6,roughness:.42}),0,.8,4.2));
 const glass=mesh(new T.ShapeGeometry(rr(114.5,64.6,2.6),10),phys({color:0x020104,roughness:.06,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:.85}),0,.9,9.34);glass.renderOrder=7;g.add(glass);
 out.pic=new T.MeshBasicMaterial({color:0xffffff,toneMapped:false});const pic=mesh(new T.PlaneGeometry(95.04,53.86),out.pic,0,1.4,9.42);pic.renderOrder=8;g.add(pic);out.picMesh=pic;
 const sheen=mesh(new T.PlaneGeometry(95.04,53.86),phys({color:0,roughness:.12,transparent:true,blending:T.AdditiveBlending,depthWrite:false,envMapIntensity:.22}),0,1.4,9.46);sheen.renderOrder=9;g.add(sheen);
 out.spill=new T.MeshBasicMaterial({map:spill(95,54,26),color:0xffffff,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false});
 const sp=mesh(new T.PlaneGeometry(95+52,54+52),out.spill,0,1.4,9.0);sp.renderOrder=5;g.add(sp);
 // copper contacts beside the picture that light up with it, as on the real one
 out.copper=[];const cop=(x,y,w,h)=>{const m=new T.MeshBasicMaterial({color:0xff9a4a,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}),o=mesh(new T.PlaneGeometry(w,h),m,x,y,8.8);o.renderOrder=5;g.add(o);const f=flare(0xff8a3a,9,x,y,8.9,0);f.renderOrder=5;g.add(f);out.copper.push(m,f.material)};
 cop(58.4,12,1.0,17);cop(58.9,-12,1.3,3);cop(58.2,-24,1.4,3.4);cop(-58.6,6,.8,3);cop(-58.8,-9,.9,2.4);cop(-57.6,-25,1.6,3.6);
 // keys
 const key=phys({color:0xe9e2f4,roughness:.28,clearcoat:.7,clearcoatRoughness:.18,envMapIntensity:.9,transparent:true,opacity:.94}),dk=std({color:0x1a1326,roughness:.5});
 out.pad=new T.Group();out.pad.position.set(-69.3,8.6,9.1);for(let i=0;i<4;i++){const s=new T.Shape();s.moveTo(-3.9,9.2);s.quadraticCurveTo(-3.9,10,-3.1,10);s.lineTo(3.1,10);s.quadraticCurveTo(3.9,10,3.9,9.2);s.lineTo(3.9,3.6);s.lineTo(0,-.1);s.lineTo(-3.9,3.6);s.closePath();const k=mesh(ext(s,2.4,.55,4),key);k.position.set(0,0,0);const h=new T.Group();h.add(k);k.position.y=2.6;h.rotation.z=i*Math.PI/2;h.renderOrder=10;k.renderOrder=10;out.pad.add(h)}g.add(out.pad);
 out.keys=[];const sign=i=>canvas(128,128,(x,w)=>{x.translate(64,64);x.strokeStyle=['#3aa58c','#c9506c','#6b86cf','#b978b4'][i];x.lineWidth=9;x.lineJoin='round';x.beginPath();if(i===0){x.moveTo(0,-30);x.lineTo(28,20);x.lineTo(-28,20);x.closePath()}else if(i===1)x.arc(0,0,27,0,7);else if(i===2){x.moveTo(-23,-23);x.lineTo(23,23);x.moveTo(23,-23);x.lineTo(-23,23)}else x.rect(-23,-23,46,46);x.stroke()});
 [[0,10.2],[10.2,0],[0,-10.2],[-10.2,0]].forEach(([a,b],i)=>{const c=new T.Shape();c.absarc(0,0,4.75,0,Math.PI*2);const k=new T.Group();k.add(mesh(ext(c,3,.8,6,30),key));const d=mesh(new T.PlaneGeometry(6.4,6.4),new T.MeshBasicMaterial({map:sign(i),transparent:true,depthWrite:false}),0,0,1.53);k.children[0].renderOrder=10;d.renderOrder=11;k.add(d);k.position.set(69.3+a,8.6+b,9.4);g.add(k);out.keys.push(k)});
 const well=mesh(new T.CircleGeometry(8.2,40),std({color:0x0b0812,roughness:.7}),-68.6,-16.8,9.36);well.renderOrder=7;g.add(well);
 out.nub=new T.Group();const nd=new T.Shape();nd.absarc(0,0,6,0,Math.PI*2);const nm=mesh(ext(nd,2.6,.9,5,36),std({color:0x2a2333,roughness:.55,metalness:.1}));nm.renderOrder=10;out.nub.add(nm);for(let r=1;r<4;r++)for(let i=0;i<r*7;i++){const a=i/(r*7)*6.283,q=mesh(new T.CircleGeometry(.36,8),dk,Math.cos(a)*r*1.45,Math.sin(a)*r*1.45,1.33);q.renderOrder=11;out.nub.add(q)}out.nub.position.set(-68.6,-16.8,9.9);g.add(out.nub);
 [[-43,9],[-31,7],[-22,7],[-12,6],[-3,6],[16,10],[29,10]].forEach(([x,w])=>{const k=mesh(ext(rr(w,2.7,1.3),1.2,.35,3),key,x+7,-32.1+Math.abs(x+7)*.012,9.2);k.renderOrder=10;g.add(k)});
 [[-1,1],[1,1]].forEach(([s])=>{const c=new T.Shape(),r=33.8,cx=s*(W/2-33.4),cy=H/2-33.4;const a0=s>0?Math.PI*.10:Math.PI*.90,a1=Math.PI/2;c.absarc(cx,cy,r,a0,a1,s<0);c.lineTo(cx-s*24,cy+r);c.lineTo(cx-s*24,cy+r-7.5);c.lineTo(cx,cy+r-7.5);c.absarc(cx,cy,r-7.5,a1,a0,s>0);c.closePath();const k=mesh(ext(c,12,1,4,30),phys({color:0xb79cf0,transparent:true,opacity:.34,roughness:.05,clearcoat:1,envMapIntensity:1.4,depthWrite:false}),0,.5,-.5);k.renderOrder=6;g.add(k)});
 // the two green lights, softened by the shell
 out.led=[];[[-80.6,-14.5],[80.4,-6.5]].forEach(([x,y])=>{const a=flare(0x35ff4a,26,x,y,8.4,.9),b=flare(0xb8ffb0,8,x,y,8.6,1);[a,b].forEach(o=>{o.renderOrder=6;g.add(o);out.led.push(o.material)})});
 out.light=v=>{out.spill.opacity=.30*v;out.pic.color.setScalar(v);out.copper.forEach((m,i)=>m.opacity=v*(i%2?.5:.95));out.board.emissiveIntensity=.42+.75*v};out.light(0);return out}

/* ------------------------------------------------------------- the rugged laptop: 12 inch, 3 to 2 */
function keyboard(w,rows,h,gap,mat,wide){const G=new T.Group(),cols=14.5,kw=w/cols;for(let r=0;r<rows;r++){let x=-w/2;const line=r===rows-1?[1.2,1.2,1.2,1.2,5.2,1.2,1.1,1.1,1.1]:r===0?Array(14).fill(cols/14):[wide[r%wide.length],...Array(11).fill(1)];let s=line.reduce((a,b)=>a+b,0);if(s<cols)line.push(cols-s);s=line.reduce((a,b)=>a+b,0);line.forEach(u=>{const q=u/s*w,k=new T.Mesh(new RoundedBoxGeometry(q-gap,h-gap,2,2,.8),mat);k.position.set(x+q/2,-r*h,0);x+=q;G.add(k)})}return G}
export function toughbook(){const g=new T.Group(),out={g},R=rnd(3);
 const dark=std({color:0x26262d,roughness:.6,metalness:.3}),mag=phys({color:0xb9bcc4,roughness:.46,metalness:.72,clearcoat:.15,envMapIntensity:1.25}),rub=std({color:0x0a0a0c,roughness:.92});
 const lid=new T.Group();out.lid=lid;const W=312,H=232;
 lid.add(mesh(ext(rr(W-6,H-6,12),20,2.5,5),dark));lid.add(mesh(ext(rr(W,H,14),9,3,5),mag,0,0,-6.8));
 [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{lid.add(mesh(new RoundedBoxGeometry(34,30,25,4,6),rub,a*(W/2-14),b*(H/2-12),-.6))});
 [-1,1].forEach(a=>lid.add(mesh(new RoundedBoxGeometry(7,96,23,4,3),rub,a*(W/2-1),6,-.6)));
 lid.add(mesh(new T.ShapeGeometry(rr(276,192,3),8),phys({color:0x050507,roughness:.22,clearcoat:.7,clearcoatRoughness:.12,envMapIntensity:.7}),0,7,10.08));
 out.pic=new T.MeshBasicMaterial({color:0xffffff,toneMapped:false});lid.add(mesh(new T.PlaneGeometry(253.4,168.9),out.pic,0,8,10.2));
 const sh=mesh(new T.PlaneGeometry(253.4,168.9),phys({color:0,roughness:.2,specularIntensity:.35,transparent:true,blending:T.AdditiveBlending,depthWrite:false,envMapIntensity:.12}),0,8,10.26);lid.add(sh);
 for(let i=0;i<7;i++){lid.add(mesh(new RoundedBoxGeometry(i===3?17:12,6,3,3,1.4),std({color:0x34353b,roughness:.45}),(i-3)*20,-H/2+13,9.9))}
 lid.add(mesh(new T.CircleGeometry(2.4,24),std({color:0x101318,roughness:.1}),0,H/2-10.5,10.3));lid.add(mesh(new T.CircleGeometry(1.2,20),new T.MeshBasicMaterial({color:0xff3f8e}),12,H/2-10.5,10.3));
 out.spill=new T.MeshBasicMaterial({map:spill(253,169,60),transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false,color:0xff8cc0});lid.add(mesh(new T.PlaneGeometry(253+120,169+120),out.spill,0,8,10.6));
 const base=new T.Group();out.base=base;base.add(mesh(ext(rr(W,250,13),20,3,5),mag));base.add(mesh(ext(rr(W-16,232,9),4,1,3),dark,0,0,9));
 const kb=keyboard(272,6,18.4,2.6,std({color:0x1d1d23,roughness:.55}),[1.4,1.6,1.9,2.2]);kb.position.set(0,82,12.3);base.add(kb);
 out.back=new T.MeshBasicMaterial({color:0xff5fae,transparent:true,opacity:.10,blending:T.AdditiveBlending,depthWrite:false});base.add(mesh(new T.PlaneGeometry(276,114),out.back,0,36,11.2));
 base.add(mesh(ext(rr(96,56,4),2,.6,3),std({color:0x24252b,roughness:.4}),0,-64,11.3));[-1,1].forEach(a=>base.add(mesh(new RoundedBoxGeometry(45,11,3,3,1.4),std({color:0x2c2d34,roughness:.45}),a*24,-100,11)));
 const hd=ext((()=>{const s=rr(196,34,11);s.holes.push(rr(160,15,6,0,-1));return s})(),15,3,5);base.add(mesh(hd,mag,0,-137,0));
 [-1,1].forEach(a=>base.add(mesh(new T.CylinderGeometry(9,9,54,28).rotateZ(Math.PI/2),dark,a*96,125,8)));
 out.hinge=new T.Group();out.hinge.position.set(0,125,10);lid.position.set(0,H/2+6,0);out.hinge.add(lid);out.open=a=>{out.hinge.rotation.x=Math.PI-a};base.add(out.hinge);
 // stand it like a laptop: base lies flat, screen looks at us
 base.rotation.x=-Math.PI/2;g.add(base);out.open(1.92);
 out.light=v=>{out.pic.color.setScalar(v);out.spill.opacity=.16*v;out.back.opacity=.03+.12*v};out.light(0);return out}

/* ------------------------------------------------------------- the laptop from 2018: 15 inch, 16 to 10 */
export function macbook(){const g=new T.Group(),out={g},W=349,D=240;
 const alu=phys({color:0xa4a6ad,roughness:.42,metalness:.82,envMapIntensity:.95}),blk=std({color:0x09090b,roughness:.5});
 const base=new T.Group();base.add(mesh(ext(rr(W,D,11),11,2.6,6),alu));
 const kb=keyboard(278,5,19.2,2.8,blk,[1.5,1.8,2.3]);kb.position.set(0,63,5.3);const bed=mesh(ext(rr(283,116,3),1.6,.5,2),std({color:0x0c0c0f,roughness:.8}),0,33,4.95);base.add(bed,kb);
 const bar=canvas(1024,44,(x,w,h)=>{x.fillStyle='#050506';x.fillRect(0,0,w,h);for(let i=0;i<17;i++){x.fillStyle=i===14?'#ff5fae':'#5a5a62';x.globalAlpha=i%5===4?.3:.85;x.beginPath();x.roundRect(14+i*60,9,48,26,7);x.fill()}});out.bar=new T.MeshBasicMaterial({map:bar,toneMapped:false,transparent:true});base.add(mesh(new T.PlaneGeometry(278,11),out.bar,0,82.6,5.9));
 base.add(mesh(ext(rr(160,99,4),.8,.3,3),phys({color:0x74767c,roughness:.26,metalness:.9}),0,-64,5.45));
 const lid=new T.Group();lid.add(mesh(ext(rr(W,D-2,11),5,1.6,5),alu,0,0,-.6));lid.add(mesh(new T.ShapeGeometry(rr(W-3,D-5,9),10),phys({color:0x030304,roughness:.08,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:.6}),0,0,2));
 out.pic=new T.MeshBasicMaterial({color:0xffffff,toneMapped:false});out.picMesh=mesh(new T.PlaneGeometry(331,207),out.pic,0,4,2.1);lid.add(out.picMesh);
 const sh=mesh(new T.PlaneGeometry(331,207),phys({color:0,roughness:.1,transparent:true,blending:T.AdditiveBlending,depthWrite:false,envMapIntensity:.12}),0,4,2.2);lid.add(sh);out.sheen=sh;
 out.spill=new T.MeshBasicMaterial({map:spill(331,207,60),transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false,color:0x9fe0b4});lid.add(mesh(new T.PlaneGeometry(331+120,207+120),out.spill,0,4,2.3));
 out.back=new T.MeshBasicMaterial({color:0xbfffd0,transparent:true,opacity:.06,blending:T.AdditiveBlending,depthWrite:false});base.add(mesh(new T.PlaneGeometry(280,112),out.back,0,33,5.8));
 const hinge=new T.Group();hinge.position.set(0,D/2-4,6);lid.position.set(0,D/2,0);hinge.add(lid);base.add(hinge);out.lid=lid;out.open=a=>{hinge.rotation.x=Math.PI-a};
 base.rotation.x=-Math.PI/2;g.add(base);out.open(1.95);out.light=v=>{out.pic.color.setScalar(v);out.spill.opacity=.10*v;out.back.opacity=.02+.07*v;out.bar.opacity=.2+.8*v};out.light(0);return out}

/* a dark room with a few long lights: what the glossy surfaces mirror */
export function room(renderer){const s=new T.Scene(),b=(w,h,d,x,y,z,c,i)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
 s.background=new T.Color(0x060209);b(9,1.1,.1,0,7,4,0xffffff,7);b(8,.8,.1,-1,5.6,-6,0xffe3f0,4.2);b(1.0,8,.1,-8,1,2,0xff3f93,8);b(.8,7,.1,8.4,1.2,1.5,0x9a6bff,8);b(12,3,.1,0,-7,0,0x4a1238,1.0);b(3,3,.1,4.5,3,8,0xffd9ec,1.6);b(2,5,.1,-5,2.5,8,0x7a5cff,1.0);
 const p=new T.PMREMGenerator(renderer),t=p.fromScene(s,.015).texture;p.dispose();return t}
