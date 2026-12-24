/* The living network of the home screen. Every nerve cell is one real device or program; sparks run only where something is really connected.
   Brain(canvas, {nodes, edges, ...}) draws it with the graphics chip. No names, no data in here: the page tells it what is on.
   Units: 1 = one css pixel of the 1440 px wide page when nothing is zoomed. z grows away from the viewer. */
(function(){
var DIST=1500, ML=40, MS=14;
function rng(s){s=(s*2654435761)>>>0||1;return function(){s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296}}
function nrm(v){var l=Math.hypot(v[0],v[1],v[2])||1;return[v[0]/l,v[1]/l,v[2]/l]}
function add(a,b,k){return[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k]}
function cross(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}

/* ---------------------------------------------------------------- how a nerve cell grows */
function tissue(nodes,edges,far){
 var long=[],twig=[],stubs=[];
 function path(R,M,p,d,len,r0,r1,wob,flat,c){var o=[],w=[0,0,0],st=len/(M-1);wob*=22/M;for(var i=0;i<M;i++){var s=i/(M-1);o.push([p[0],p[1],p[2],r1+(r0-r1)*Math.pow(1-s,1.7)]);
   for(var k=0;k<3;k++)w[k]=w[k]*.80+(R()-.5)*wob*Math.min(1,(i+1)/(M*.2));d=nrm(add(d,cross(w,d),1));if(c)d=nrm(add(d,nrm([p[0]-c[0]+.01,p[1]-c[1],p[2]-c[2]]),.035*40/M));d[2]*=1-flat*.12;d=nrm(d);p=add(p,d,st)}return o}
 function at(o,s){var x=s*(o.length-1),i=Math.min(o.length-2,x|0),f=x-i,a=o[i],b=o[i+1];return{p:[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f],r:a[3]+(b[3]-a[3])*f,d:nrm([b[0]-a[0],b[1]-a[1],b[2]-a[2]])}}
 function turn(R,d,a){var u=nrm(cross(d,[R()-.5,R()-.5,(R()-.5)*.7])),c=Math.cos(a),s=Math.sin(a);return nrm([d[0]*c+u[0]*s,d[1]*c+u[1]*s,(d[2]*c+u[2]*s)*.8])}
 nodes.forEach(function(n,id){var R=rng(id*7919+(n.seed||0)*131+17),c=[n.x,n.y,n.z||0],r=n.r,k=n.arms==null?6:n.arms,L=n.len||r*6.2,a0=R()*6.283,st=[],deep=n.deep==null?2:n.deep;
  for(var i=0;i<k;i++){var a=n.dirs?n.dirs[i%n.dirs.length]+(R()-.5)*.2:a0+(i+.72*(R()-.5))*6.283/k,d=nrm([Math.cos(a),Math.sin(a),(R()-.5)*1.1]),l=L*(.72+.62*R()),w=r*(.20+.12*R()),o=path(R,ML,c,d,l,w,.32+.010*r,.17,.5,c);
   st.push([d[0],d[1],d[2],w/r]);long.push({o:o,a:id,b:id,t:0,d0:0,d1:l,L:l,g:r<10?.82:1,ph:R()});
   var m=2+(R()*2.4|0)+(r>20?2:0);for(var j=0;j<m;j++){var s=.16+.66*(j+R())/m,q=at(o,s),l2=l*(1-s)*(.55+.55*R())+r*.7,o2=path(R,MS,q.p,turn(R,q.d,.45+.55*R()),l2,q.r*.74,.27+.005*r,.26,.4,c);twig.push({o:o2,a:id,b:id,t:0,d0:s*l,d1:s*l+l2,L:l2,g:.92,ph:R()});
    if(deep>1)for(var h=0,m3=1+(R()*2.6|0);h<m3;h++){var s3=.25+.65*(h+R())/m3,q3=at(o2,s3),l3=l2*(1-s3)*(.6+.5*R())+r*.45;twig.push({o:path(R,MS,q3.p,turn(R,q3.d,.5+.5*R()),l3,q3.r*.72,.23,.30,.4,c),a:id,b:id,t:0,d0:s*l+s3*l2,d1:s*l+s3*l2+l3,L:l3,g:.80,ph:R()})}}}
  while(st.length<8)st.push([0,0,0,0]);stubs.push(st.slice(0,8))});
 /* nerve fibres from one cell to another: a loose bundle that opens at its end and touches the other cell */
 edges.forEach(function(e,id){var A=nodes[e.a],B=nodes[e.b],R=rng(id*104729+77),dx=B.x-A.x,dy=B.y-A.y,dz=(B.z||0)-(A.z||0),l=Math.hypot(dx,dy,dz),nx=-dy/l,ny=dx/l,bow=(e.bow==null?(R()-.5)*.34:e.bow)*l,n=e.n||4;
  for(var f=0;f<n;f++){var o=[],sp=(f-(n-1)/2)*(1.7+R()),j1=(R()-.5)*l*.07,j2=(R()-.5)*l*.07,z1=(R()-.5)*l*.22+(e.back||0),z2=(R()-.5)*l*.22+(e.back||0),w1=R()*6.3,w2=R()*6.3,ea=R()*6.283,er=(B.cube?B.cube*.30:B.r)*(1.02+1.3*R()*(B.cube?.4:1)),sa=Math.atan2(dy,dx)+(R()-.5)*1.5,sr=(A.cube?A.cube*.35:A.r)*.96;
   var P0=[A.x+Math.cos(sa)*sr,A.y+Math.sin(sa)*sr,A.z||0],P3=[B.x+Math.cos(ea)*er,B.y+Math.sin(ea)*er,(B.z||0)+(R()-.5)*B.r],P1=[A.x+dx*.30+nx*(bow+j1),A.y+dy*.30+ny*(bow+j1),(A.z||0)+dz*.3+z1],P2=[A.x+dx*.72+nx*(bow*.8+j2),A.y+dy*.72+ny*(bow*.8+j2),(A.z||0)+dz*.72+z2];
   for(var i=0;i<ML;i++){var s=i/(ML-1),q=1-s,p=[0,1,2].map(function(k){return q*q*q*P0[k]+3*q*q*s*P1[k]+3*q*s*s*P2[k]+s*s*s*P3[k]}),en=Math.sin(Math.PI*s);p[0]+=nx*(sp*en+Math.sin(s*9+w1)*l*.006*en*2.2);p[1]+=ny*(sp*en+Math.sin(s*9+w1)*l*.006*en*2.2);p[2]+=Math.sin(s*7+w2)*l*.02*en;o.push([p[0],p[1],p[2],(.52+.5*R()*(f?0:1)+.32*Math.pow(q,6)*Math.min(4,A.r*.12))])}
   long.push({o:o,a:e.a,b:e.b,t:1+id,d0:0,d1:l,L:l,g:f?.75:1,ph:(R()-.5)*.07})}});
 return{long:long,twig:twig,stubs:stubs}}

/* ---------------------------------------------------------------- the drawing programs */
var CAM=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform vec2 VIEW,CEN; uniform mat3 ROT; uniform vec3 TGT; uniform float ZM,T,PXR,FOC; const float DIST=${DIST}.;
vec4 pr(vec3 p){vec3 c=ROT*(p-TGT)*ZM;float s=DIST/max(120.,DIST+c.z);return vec4(CEN+c.xy*s,c.z,s*ZM);}
vec4 clip(vec2 q){return vec4(q.x/VIEW.x*2.-1.,1.-q.y/VIEW.y*2.,0.,1.);}
vec3 sway(vec3 p){vec3 q=p*.011;return vec3(sin(q.y+T*.31)+.6*sin(q.z*1.7-T*.23),sin(q.x*1.1-T*.27)+.6*sin(q.z*1.3+T*.19),sin(q.x+q.y+T*.21));}
`;
var STRAND=CAM+`uniform sampler2D PT; uniform int M; uniform vec4 ND[NN],NP[NN]; uniform vec4 PU[NE],EL[NE]; uniform vec3 OF[NN]; uniform float FAR,GAIN;
layout(location=0) in vec4 I0; layout(location=1) in vec4 I1; out vec4 col; out float side; out float wide; out vec2 nn; out vec3 sp;
void main(){int i=gl_VertexID>>1,S=gl_InstanceID; side=float(gl_VertexID&1)*2.-1.; vec4 a=texelFetch(PT,ivec2(i,S),0),b=texelFetch(PT,ivec2(min(i+1,M-1),S),0),b0=texelFetch(PT,ivec2(max(i-1,0),S),0); b.xyz=a.xyz+b.xyz-b0.xyz;
  float s=float(i)/float(M-1); int A=int(I0.x),B=int(I0.y),K=int(I0.z)-1; float L=I0.w,ph=I1.x,g=I1.y,dd=mix(I1.z,I1.w,s);
  float on,hot,warn,grow,vis=1.,fire=0.,bead=0.;
  if(FAR<.5){vec3 mv=K<0?OF[A]:mix(OF[A],OF[B],smoothstep(0.,1.,s)),mb=K<0?OF[A]:mix(OF[A],OF[B],smoothstep(0.,1.,s+.02));a.xyz+=mv;b.xyz+=mb;}
  if(FAR>.5){on=.8;hot=1.;warn=0.;a.xyz+=sway(a.xyz)*1.5;}
  else if(K<0){vec4 n=ND[A];on=n.x;hot=n.y;warn=n.z;grow=n.w;float r=NP[A].w,am=smoothstep(r*1.2,r*7.,dd)*2.6;a.xyz+=sway(a.xyz)*am;
    vis=smoothstep(r*.95,r*2.1,dd)*step(dd,grow*(r*14.+60.)); float fl=EL[A].w; if(fl<3.){float u=(dd-fl*230.)/(16.+r);fire=exp(-u*u)*exp(-fl*1.5)*2.4;}}
  else{vec4 n=EL[K];on=n.x;hot=n.y;warn=0.;grow=n.z;float am=sin(3.14159*s)*2.2;a.xyz+=sway(a.xyz)*am;vis=smoothstep(0.,26./L,s)*step(s,grow);
    bead=pow(max(0.,.5+.5*sin(s*L*.17+ph*190.)),16.)*smoothstep(.2,.9,s); vec4 pu=PU[K]; for(int j=0;j<4;j++){float u=pu[j];if(u<-8.)continue;float back=u<0.?1.:0.;u=back>.5?-u-1.:u;float x=(s-u-ph)*L*(back>.5?-1.:1.);fire+=exp(-x*x/70.)*3.6+(x<0.?exp(x/46.)*.75:0.);}}
  vec4 q=pr(a.xyz),q1=pr(b.xyz); vec2 t=normalize(q1.xy-q.xy+vec2(1e-5,0.)); vec2 n2=vec2(-t.y,t.x); nn=n2;
  float w=a.w*q.w*(1.+bead*.9)+min(fire,4.)*.17*q.w, lo=.62/PXR, thin=min(1.,w/lo), z=q.z-FOC, coc=FAR>.5?clamp(abs(z)*.0135,.0,18.):clamp((abs(z)-60.)*.0075,0.,5.); float W=max(w,lo)+coc; wide=clamp(W*PXR,1.,40.);
  float e=g*thin*max(w,lo)/W*(1.+bead*1.5)*mix(.34,1.,on)*(.22+.78*hot)*GAIN; float dim=FAR>.5?exp(-(z-420.)*.0011):mix(1.12,.62,smoothstep(-160.,220.,z));
  vec3 c=mix(vec3(.30,.215,.30),mix(vec3(1.,.105,.36),vec3(1.,.42,.12),warn),on); c=mix(c,vec3(.52,.10,.62),.28*smoothstep(0.,260.,z)*(1.-warn));
  col=vec4(c*e*dim*vis+mix(vec3(1.,.20,.46),vec3(1.,.60,.78),smoothstep(.5,2.6,fire))*fire*vis*on*(.3+.7*hot)*thin*max(w,lo)/W,coc/W); float edge=W+.75/PXR; sp=vec3(0.); if(K<0&&FAR<.5&&w*PXR>.8){sp=vec3(dd/5.2,ph*97.+float(S)*.37,5.2*q.w/w);edge=max(edge,w*(1.+min(1.6,3.4/w*q.w))+.75/PXR);} if(vis<.002||e<.0004)edge=0.; gl_Position=clip(q.xy+n2*side*edge); side*=edge/max(W,1e-4);}`;
var SFRAG=`#version 300 es
precision mediump float; in vec4 col; in float side,wide; in vec2 nn; in highp vec3 sp; out vec4 o; highp float h1(highp float n){return fract(sin(n*12.71+3.7)*4375.85453);}
void main(){float x=clamp(abs(side),0.,1.),h=sqrt(max(0.,1.-x*x)),soft=col.a; float edge=smoothstep(1.,1.-min(1.,1.6/wide),x); vec3 n=vec3(nn*side,h);
  float lit=max(0.,dot(n,vec3(-.42,-.66,.62))),e=.30*h+.62*pow(max(0.,1.-h),1.4)+.95*lit*lit; float g=(1.-x*x)*(1.-x*x)*1.45; e=mix(e*edge,g,max(soft,clamp(1.6-wide*.35,0.,1.)));
  vec3 c=col.rgb*e; c+=col.rgb*vec3(.5,.9,.8)*pow(lit,7.)*edge*(1.-soft)*.55;
  if(sp.z>0.&&abs(side)>.9){highp float k=floor(sp.x),r=h1(k+sp.y);float f=(fract(sp.x)-.5+(r-.5)*.4)*sp.z,sd=r<.36?1.:r<.72?-1.:0.,len=1.55+.9*fract(r*17.),y=side*sd; if(sd!=0.){float hd=exp(-(f*f+(y-len)*(y-len))*7.),nk=exp(-f*f*26.)*step(.9,y)*step(y,len);c+=col.rgb*(hd*.95+nk*.5)*(1.-soft);}}
  o=vec4(clamp(c,0.,64.),1.);}`;
var SOMA=CAM+`uniform sampler2D ST; uniform vec4 ND[NN],NP[NN],EL[NE]; out vec2 at; flat out vec4 A[8]; flat out vec4 S0; flat out vec4 S1;
void main(){int id=gl_InstanceID; vec4 P=NP[id],q=pr(P.xyz); at=(vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.)*3.; vec4 n=ND[id]; float R=P.w*q.w;
  for(int i=0;i<8;i++){vec4 s=texelFetch(ST,ivec2(i,id),0);vec3 d=ROT*s.xyz;A[i]=vec4(d.xy*2.7,d.z,s.w);} float fl=EL[id].w; S0=vec4(n.x,n.y,n.z,smoothstep(0.,.12,n.w)); S1=vec4(float(id)*1.7+3.,fl<3.?exp(-fl*2.2):0.,R,mix(1.1,.7,smoothstep(-160.,220.,q.z-FOC)));
  gl_Position=clip(q.xy+at*R); if(n.w<.01)gl_Position=vec4(2.,2.,0.,1.);}`;
var SOMAF=`#version 300 es
precision highp float; in vec2 at; flat in vec4 A[8]; flat in vec4 S0; flat in vec4 S1; uniform float T; out vec4 o;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float smin(float a,float b,float k){float x=max(k-abs(a-b),0.)/k;return min(a,b)-x*x*k*.25;}
float sd(vec2 p){float d=length(p)-.94; for(int i=0;i<8;i++){vec4 s=A[i];if(s.w<=0.)continue;float k=clamp(dot(p,s.xy)/max(dot(s.xy,s.xy),1e-4),0.,1.),r=mix(.62,s.w,pow(smoothstep(0.,.85,k),.55));d=smin(d,length(p-s.xy*k)-r,.62);}return d;}
void main(){float D=length(at); if(D>2.95)discard; vec2 p=at+(vec2(no(at*2.1+S1.x),no(at*2.1+S1.x+9.))-.5)*.16; float d=sd(p),px=1.6/S1.z; float cov=smoothstep(px*.5,-px*.7,d); float glow=exp(-max(d,0.)*2.4)*.036*(1.+3.*S1.y); float on=S0.x,hot=.22+.78*S0.y;
  vec2 e=vec2(.03,0.),gd=vec2(sd(p+e.xy)-d,sd(p+e.yx)-d)/.03; float q=clamp(-d/.8,0.,1.),H=sqrt(clamp(1.-(1.-q)*(1.-q),0.,1.)); vec3 n=normalize(vec3(gd*(1.-q),H+.02));
  float lit=max(0.,dot(n,vec3(-.42,-.66,.62))),rim=pow(max(0.,1.-H),1.7),gr=.72+.56*no(p*7.+S1.x)*no(p*3.3-S1.x); vec2 nc=p-vec2(.10*sin(S1.x),.10*cos(S1.x*1.3)); float nr=length(nc),beat=1.+.10*sin(T*1.1+S1.x*2.)*on+1.6*S1.y;
  vec3 pink=mix(vec3(1.,.105,.36),vec3(1.,.42,.12),S0.z),base=mix(vec3(.30,.215,.30),pink,on),pale=mix(vec3(1.,.42,.62),vec3(1.,.70,.30),S0.z);
  float body=.20*gr*H+.50*rim+.62*lit*lit; vec3 c=base*body*mix(.8,1.,on)+pale*(pow(lit,10.)*.55*mix(.3,1.,on)+pow(max(0.,1.-H),5.)*.30*on);
  float N=.43,nh=sqrt(max(0.,1.-nr*nr/(N*N))),inn=smoothstep(N+px,N-px,nr); vec3 nn=vec3(nc/N,nh); float nl=max(0.,dot(nn,vec3(-.42,-.66,.62)));
  c+=inn*(base*(.30+.75*pow(max(0.,1.-nh),1.5)+.55*nl*nl)*mix(.9,1.25*beat,on)*(.8+.4*no(p*13.)))+pale*on*(exp(-nr*nr/.012)*2.6+exp(-nr*nr/.09)*.42)*beat;
  float fade=smoothstep(2.75,1.5,D); o=vec4(clamp((c*cov+pink*glow*on*2.2)*fade*hot*S0.w*S1.w,0.,64.),1.);}`;
/* Silence: a cube of four dimensions that turns slowly, with a net of nerves inside */
var CUBE=CAM+`uniform vec4 Q; uniform vec4 QS; uniform int KIND,M; out vec4 col; out float side,wide; out vec2 nn; out vec3 sp; float h1(float n){return fract(sin(n*127.1+3.7)*43758.5453);}
vec3 four(vec4 v){float a=T*.17,b=T*.11,c=cos(a),s=sin(a);v=vec4(v.x*c-v.w*s,v.y,v.z,v.x*s+v.w*c);c=cos(b);s=sin(b);v=vec4(v.x,v.y*c-v.w*s,v.z,v.y*s+v.w*c);float k=2.35/(3.1-v.w);vec3 p=v.xyz*k;a=.62+T*.045;c=cos(a);s=sin(a);p=vec3(p.x*c-p.z*s,p.y,p.x*s+p.z*c);c=cos(.42);s=sin(.42);return vec3(p.x,p.y*c-p.z*s,p.y*s+p.z*c);}
vec3 net(float id,float s){float l=floor(h1(id)*6.),u=h1(id+11.)*2.-1.,k=h1(id+5.); vec3 p=k<.5?vec3(s*2.-1.,(l-2.5)*.27,u):vec3(u,(l-2.5)*.27,s*2.-1.); p.y+=.12*sin(p.x*3.+T*.5+l)+.10*sin(p.z*4.-T*.4+l*2.); if(k>.86){p=vec3(u*.8+.12*sin(s*5.+id),s*2.-1.,(h1(id+3.)*2.-1.)*.8+.12*cos(s*4.+id));} return p*.70;}
void main(){sp=vec3(0.);int id=gl_InstanceID,i=gl_VertexID>>1; side=float(gl_VertexID&1)*2.-1.; float s=float(i)/float(M-1); vec3 a,b; float e,w;
  if(KIND==0){int ax=id>>3,r=id&7,m=0; int k=0; vec4 v; for(int j=0;j<4;j++){if(j==ax)continue; v[j]=((r>>k)&1)==1?1.:-1.;k++;} vec4 v2=v; v[ax]=s*2.-1.; v2[ax]=s*2.-.96; a=four(v);b=four(v2);e=.85;w=.62;}
  else{float f=float(id); a=four(vec4(net(f,s),0.));b=four(vec4(net(f,s+.02),0.));float u=fract(T*(.10+.12*h1(f+2.))+h1(f+8.)),x=(s-u)*9.;e=.17+(h1(f+1.)>.55?exp(-x*x)*1.5:0.);w=.42;}
  a=Q.xyz+a*Q.w*vec3(1,-1,1);b=Q.xyz+b*Q.w*vec3(1,-1,1); vec4 q=pr(a),q1=pr(b); vec2 t=normalize(q1.xy-q.xy+vec2(1e-5,0)); nn=vec2(-t.y,t.x); w*=q.w; float lo=.62/PXR,W=max(w,lo),dp=smoothstep(Q.w*1.6,-Q.w*1.6,(q.z-0.)-0.); wide=max(1.,W*PXR);
  vec3 c=KIND==0?mix(vec3(.62,.12,.34),vec3(1.,.66,.80),dp):vec3(1.,.07,.26); c=mix(vec3(.26,.19,.26),c,QS.x); col=vec4(c*e*(KIND==0?.45+.9*dp:1.)*(.22+.78*QS.y)*min(1.,w/lo)*(KIND==1?mix(.25,1.,QS.x):1.)*(1.+QS.w),0.); float ed=W+.75/PXR; gl_Position=clip(q.xy+nn*side*ed); side*=ed/W;}`;
var DUST=CAM+`uniform float COUNT; out vec3 col; out vec2 at; float h1(float n){return fract(sin(n*91.7+1.3)*43758.5453);}
void main(){float id=float(gl_InstanceID); vec3 p=vec3(h1(id)*2300.-1150.+720.,h1(id+31.)*1500.-750.+456.,h1(id+77.)*1500.-500.); p.xy+=vec2(sin(T*.03+id),cos(T*.026+id*1.7))*16.; vec4 q=pr(p); float r=.55+pow(h1(id+9.),6.)*1.3+clamp(abs(q.z-FOC)-300.,0.,900.)*.0022,tw=.6+.4*sin(T*(.4+h1(id+8.)*1.2)+id); at=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;
  col=mix(vec3(1.,.30,.55),vec3(.78,.66,1.),h1(id+6.))*tw*(.10+.9*pow(h1(id+12.),5.))/(r*r)*.55; gl_Position=clip(q.xy+at*r*1.7);}`;
var DUSTF=`#version 300 es
precision mediump float; in vec3 col; in vec2 at; out vec4 o; void main(){float k=max(0.,1.-dot(at,at));o=vec4(clamp(col*k*k*k*3.,0.,64.),1);}`;
var QUAD=`#version 300 es
out vec2 u; void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*2.;u=p;gl_Position=vec4(p*2.-1.,0,1);}`;
var DOWN=`#version 300 es
precision highp float; in vec2 u; uniform sampler2D A; uniform vec2 P; out vec4 o; void main(){vec3 c=texture(A,u).rgb*4.;c+=texture(A,u+P*vec2(1,1)).rgb+texture(A,u+P*vec2(-1,1)).rgb+texture(A,u+P*vec2(1,-1)).rgb+texture(A,u+P*vec2(-1,-1)).rgb;o=vec4(clamp(c/8.,0.,64.),1);}`;
var UP=`#version 300 es
precision highp float; in vec2 u; uniform sampler2D A; uniform vec2 P; uniform float G; out vec4 o; void main(){vec3 c=(texture(A,u+P*vec2(1,1)).rgb+texture(A,u+P*vec2(-1,1)).rgb+texture(A,u+P*vec2(1,-1)).rgb+texture(A,u+P*vec2(-1,-1)).rgb)*2.;c+=texture(A,u+P*vec2(2,0)).rgb+texture(A,u-P*vec2(2,0)).rgb+texture(A,u+P*vec2(0,2)).rgb+texture(A,u-P*vec2(0,2)).rgb;o=vec4(clamp(c/12.*G,0.,64.),1);}`;
var LAST=`#version 300 es
precision highp float; in vec2 u; uniform sampler2D A,L,F; uniform vec2 VIEW,PAR; uniform vec4 SH; uniform float T,BACK; out vec4 o;
float r(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 q=vec2(u.x,1.-u.y)*VIEW; vec2 b=(u-.5)/BACK+.5+PAR; float sh=.86+.14*sin(q.x*.004+T*.21)*sin(q.y*.005-T*.17); vec3 c=texture(A,u).rgb+texture(L,u).rgb*.125+texture(F,b).rgb*sh;
  float g=smoothstep(900.,0.,distance(q,vec2(860.,430.))),v=smoothstep(760.,0.,distance(q*vec2(1.,1.2),vec2(1250.,980.))); c+=vec3(.0020,.0006,.0036)+vec3(.0070,.0008,.0058)*g*g+vec3(.0024,.0006,.0075)*v*v;
  float hid=max(SH.z*(1.-smoothstep(SH.x-120.,SH.x+70.,q.x)),SH.w*smoothstep(SH.y-140.,SH.y+50.,q.x)); c*=1.18*(1.-hid); c-=min(c.r,min(c.g,c.b))*.9*hid; float l=dot(c,vec3(.2627,.678,.0593)); c=max(l+(c-l)*1.04,0.); float pk=max(c.r,max(c.g,c.b)),w=pow(clamp((pk-.9)/5.,0.,1.),1.1); vec3 y=c*(1.-exp(-pk*1.15))/max(pk,1e-5); y=mix(y,vec3(1.-exp(-pk)),w*.80);
  o=vec4(pow(clamp(y,0.,1.),vec3(1./2.2))+(r(gl_FragCoord.xy+fract(T)*61.)-.5)/210.,1);}`;

window.Brain=function(cv,opt){
 var gl=cv.getContext('webgl2',{alpha:false,antialias:false,depth:false,powerPreference:'low-power',preserveDrawingBuffer:!!opt.keep});if(!gl||!gl.getExtension('EXT_color_buffer_float'))return null;
 cv.addEventListener('webglcontextlost',function(e){e.preventDefault()});cv.addEventListener('webglcontextrestored',function(){location.reload()});
 var N=opt.nodes,E=opt.edges,NN=N.length,NE=Math.max(E.length,NN);
 function prog(v,f){v=v.replace(/\bNN\b/g,NN).replace(/\bNE\b/g,NE);var p=gl.createProgram();[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]].forEach(function(x){var s=gl.createShader(x[0]);gl.shaderSource(s,x[1]);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(p,s)});gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
  var u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(var i=0;i<n;i++){var k=gl.getActiveUniform(p,i).name.replace('[0]','');u[k]=gl.getUniformLocation(p,k)}return{p:p,u:u}}
 var strand,soma,cube,dust,down,up,last;try{strand=prog(STRAND,SFRAG);soma=prog(SOMA,SOMAF);cube=prog(CUBE,SFRAG);dust=prog(DUST,DUSTF);down=prog(QUAD,DOWN);up=prog(QUAD,UP);last=prog(QUAD,LAST)}catch(e){console.error(e);return null}
 var none=gl.createVertexArray(),ratio=opt.ratio||devicePixelRatio,big,mips=[],far,w,h,vw,vh;
 function tex(w,h,kind){var t=gl.createTexture(),f=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,kind||gl.RGBA16F,w,h);[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(function(x){gl.texParameteri(gl.TEXTURE_2D,x[0],x[1])});gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t:t,f:f,w:w,h:h}}
 function drop(x){gl.deleteTexture(x.t);gl.deleteFramebuffer(x.f)}
 function data(w,h,a){var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,w,h,0,gl.RGBA,gl.FLOAT,a);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);return t}
 function pack(list,M){var n=list.length,p=new Float32Array(n*M*4),q=new Float32Array(n*8),v=gl.createVertexArray(),b=gl.createBuffer();list.forEach(function(s,i){for(var j=0;j<M;j++)p.set(s.o[j],(i*M+j)*4);q.set([s.a,s.b,s.t,s.L,s.ph,s.g,s.d0,s.d1],i*8)});gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,q,gl.STATIC_DRAW);[0,1].forEach(function(k){gl.enableVertexAttribArray(k);gl.vertexAttribPointer(k,4,gl.FLOAT,false,32,16*k);gl.vertexAttribDivisor(k,1)});gl.bindVertexArray(null);return{n:n,M:M,t:data(M,n,p),v:v}}
 var g=tissue(N,E),near=[pack(g.long,ML),pack(g.twig,MS)],st=new Float32Array(NN*32);g.stubs.forEach(function(s,i){s.forEach(function(x,j){st.set(x,(i*8+j)*4)})});var STUB=data(8,NN,st);
 var R0=rng(4242),fn=[],fe=[];for(var i=0;i<(opt.far||64);i++)fn.push({x:-300+R0()*2040,y:-260+R0()*1430,z:420+R0()*1100,r:9+R0()*13,arms:5+(R0()*4|0),len:150+R0()*150,deep:2});
 fn.forEach(function(a,i){fn.map(function(b,j){return[Math.hypot(a.x-b.x,a.y-b.y,(a.z-b.z)*.6),j]}).sort(function(x,y){return x[0]-y[0]}).slice(1,3).forEach(function(x){if(x[1]>i)fe.push({a:i,b:x[1],n:2})})});var gf=tissue(fn,fe),back=[pack(gf.long,ML),pack(gf.twig,MS)];
 var ND=new Float32Array(NN*4),NP=new Float32Array(NN*4),EL=new Float32Array(NE*4),PU=new Float32Array(NE*4).fill(-9),OF=new Float32Array(NN*3),OG=new Float32Array(NN*3);N.forEach(function(n,i){NP.set([n.x,n.y,n.z||0,n.hide?.001:n.r],i*4)});
 var S=N.map(function(n){return{on:1,hot:1,warn:0,show:n.show===false?0:1,g:{on:1,hot:1,warn:0,show:n.show===false?0:1},fl:99}}),K=E.map(function(){return{on:1,hot:1,show:1,g:{on:1,hot:1,show:1},act:.15,next:Math.random()*5}});
 var cam={x:720,y:456,z:0,cx:720,cy:456,zm:1,yaw:0,pit:0},goal=Object.assign({},cam),T=opt.start||20;
 function rot(){var a=cam.yaw,b=cam.pit,c=Math.cos(a),s=Math.sin(a),d=Math.cos(b),e=Math.sin(b);return[[c,0,-s],[s*e,d,c*e],[s*d,-e,c*d]]}
 function project(x,y,z){var r=rot(),p=[x-cam.x,y-cam.y,z-cam.z],c=r.map(function(q){return(q[0]*p[0]+q[1]*p[1]+q[2]*p[2])*cam.zm}),s=DIST/Math.max(120,DIST+c[2]);return{x:cam.cx+c[0]*s,y:cam.cy+c[1]*s,z:c[2],s:s*cam.zm}}
 function view(p,c,vw,vh,pxr){gl.useProgram(p.p);var u=p.u,r=c?[[1,0,0],[0,1,0],[0,0,1]]:rot(),q=c||cam;gl.uniform2f(u.VIEW,vw,vh);gl.uniform2f(u.CEN,q.cx,q.cy);gl.uniformMatrix3fv(u.ROT,false,[r[0][0],r[1][0],r[2][0],r[0][1],r[1][1],r[2][1],r[0][2],r[1][2],r[2][2]]);gl.uniform3f(u.TGT,q.x,q.y,q.z);gl.uniform1f(u.ZM,q.zm);gl.uniform1f(u.T,T);gl.uniform1f(u.PXR,pxr);gl.uniform1f(u.FOC,0)}
 function strands(list,isfar){list.forEach(function(p){gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,p.t);gl.uniform1i(strand.u.PT,0);gl.uniform1i(strand.u.M,p.M);gl.bindVertexArray(p.v);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,p.M*2,p.n)});gl.bindVertexArray(none)}
 function size(){vw=cv.clientWidth;vh=cv.clientHeight;var c=Math.round(vw*ratio),d=Math.round(vh*ratio);if(cv.width===c&&cv.height===d&&big)return;cv.width=c;cv.height=d;if(big){drop(big);drop(far);mips.forEach(drop)}w=c;h=d;big=tex(w,h);mips=[];for(var i=1;i<=6;i++)mips.push(tex(Math.max(2,w>>i),Math.max(2,h>>i),gl.R11F_G11F_B10F));
  far=tex(w,h);gl.bindVertexArray(none);gl.viewport(0,0,w,h);gl.bindFramebuffer(gl.FRAMEBUFFER,far.f);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);view(strand,{x:720,y:456,z:0,cx:vw/2,cy:vh/2,zm:1},vw,vh,w/vw);gl.uniform1f(strand.u.FAR,1);gl.uniform1f(strand.u.GAIN,opt.backlight||.20);gl.uniform4fv(strand.u.NP,NP);gl.uniform4fv(strand.u.ND,ND);strands(back);gl.disable(gl.BLEND)}
 function draw(){size();gl.bindVertexArray(none);gl.viewport(0,0,w,h);gl.bindFramebuffer(gl.FRAMEBUFFER,big.f);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);var px=w/vw;
  S.forEach(function(s,i){ND.set([s.on,s.hot,s.warn,s.show],i*4);EL[i*4+3]=s.fl;NP[i*4]=N[i].x+OF[i*3];NP[i*4+1]=N[i].y+OF[i*3+1];NP[i*4+2]=(N[i].z||0)+OF[i*3+2]});K.forEach(function(k,i){EL[i*4]=k.on;EL[i*4+1]=k.hot;EL[i*4+2]=k.show});
  view(dust,null,vw,vh,px);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,opt.dust==null?420:opt.dust);
  view(strand,null,vw,vh,px);gl.uniform1f(strand.u.FAR,0);gl.uniform1f(strand.u.GAIN,opt.gain||1);gl.uniform4fv(strand.u.ND,ND);gl.uniform4fv(strand.u.NP,NP);gl.uniform3fv(strand.u.OF,OF);gl.uniform4fv(strand.u.PU,PU);gl.uniform4fv(strand.u.EL,EL);strands(near);
  view(soma,null,vw,vh,px);gl.uniform4fv(soma.u.ND,ND);gl.uniform4fv(soma.u.NP,NP);gl.uniform4fv(soma.u.EL,EL);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,STUB);gl.uniform1i(soma.u.ST,0);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,NN);
  N.forEach(function(n,i){if(!n.cube)return;var s=S[i];view(cube,null,vw,vh,px);gl.uniform4f(cube.u.Q,NP[i*4],NP[i*4+1],NP[i*4+2],n.cube);gl.uniform4f(cube.u.QS,s.on,s.hot,s.warn,s.fl<3?Math.exp(-s.fl*2)*.9:0);[[0,2,32],[1,26,opt.nerves||150]].forEach(function(k){gl.uniform1i(cube.u.KIND,k[0]);gl.uniform1i(cube.u.M,k[0]?k[1]:12);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,2*(k[0]?k[1]:12),k[2])})});
  gl.disable(gl.BLEND);gl.activeTexture(gl.TEXTURE0);var a=big;gl.useProgram(down.p);mips.forEach(function(m){gl.bindFramebuffer(gl.FRAMEBUFFER,m.f);gl.viewport(0,0,m.w,m.h);gl.bindTexture(gl.TEXTURE_2D,a.t);gl.uniform2f(down.u.P,1/a.w,1/a.h);gl.drawArrays(gl.TRIANGLES,0,3);a=m});
  gl.enable(gl.BLEND);gl.useProgram(up.p);for(var i=mips.length-1;i>0;i--){var m=mips[i],b=mips[i-1];gl.bindFramebuffer(gl.FRAMEBUFFER,b.f);gl.viewport(0,0,b.w,b.h);gl.bindTexture(gl.TEXTURE_2D,m.t);gl.uniform2f(up.u.P,.5/m.w,.5/m.h);gl.uniform1f(up.u.G,.85);gl.drawArrays(gl.TRIANGLES,0,3)}gl.disable(gl.BLEND);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h);gl.useProgram(last.p);[[big,'A'],[mips[0],'L'],[far,'F']].forEach(function(x,i){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x[0].t);gl.uniform1i(last.u[x[1]],i)});gl.uniform2f(last.u.VIEW,vw,vh);gl.uniform1f(last.u.T,T);gl.uniform4f(last.u.SH,sh[0],sh[1],sh[2],sh[3]);
  var bz=1.10+.22*(cam.zm-1);gl.uniform1f(last.u.BACK,bz);gl.uniform2f(last.u.PAR,(cam.x-720)*.00009+cam.yaw*.05+.004*Math.sin(T*.05),-(cam.y-456)*.00012-cam.pit*.05+.004*Math.cos(T*.043));gl.drawArrays(gl.TRIANGLES,0,3);if(opt.moved)opt.moved()}
 /* ---- time: cells wake and rest softly, sparks run along the live fibres and light the cell they reach */
 var sh=[0,0,0,0],sg=[0,0,0,0];
 function move(dt,real){T+=dt;var k=1-Math.exp(-real*3.2);sh=sg.map(function(v,i){return i<2?v:sh[i]+(v-sh[i])*k});var c=1-Math.exp(-real*4.4);for(var q in goal)cam[q]+=(goal[q]-cam[q])*c;for(q=0;q<OF.length;q++)OF[q]+=(OG[q]-OF[q])*c;
  S.forEach(function(s){s.on+=(s.g.on-s.on)*k;s.hot+=(s.g.hot-s.hot)*k;s.warn+=(s.g.warn-s.warn)*k;s.show+=(s.g.show-s.show)*(1-Math.exp(-real*1.5));s.fl+=dt});
  K.forEach(function(e,i){e.on+=(e.g.on-e.on)*k;e.hot+=(e.g.hot-e.hot)*k;e.show+=(e.g.show-e.show)*(1-Math.exp(-real*1.5));var L=Math.hypot(N[E[i].a].x-N[E[i].b].x,N[E[i].a].y-N[E[i].b].y)||1,v=dt*250/L;
   for(var j=0;j<4;j++){var o=i*4+j,u=PU[o];if(u<-8)continue;if(u>=0){u+=v;if(u>1.02){S[E[i].b].fl=0;u=-9}}else{u=-u-1-v;if(u<-.02){S[E[i].a].fl=0;u=-9}else u=-(u+1)}PU[o]=u}
   if(e.g.on>.5&&e.show>.9){e.next-=dt;if(e.next<0){e.next=(.35+5.2*Math.pow(1-Math.min(1,e.act),2.4))*(.6+.8*Math.random());for(j=0;j<4;j++)if(PU[i*4+j]<-8){PU[i*4+j]=Math.random()<.5?0:-2;break}}}})}
 var on=false,before=0,speed=1,want=1,id=0,fps=opt.fps||30,step=1000/fps,pace=0,seen=0,gap=17,since=0,busy=0,air=8000;
 function follow(ms){var g=Math.min(200,ms-seen);seen=ms;gap+=(g-gap)*.04;busy=gap>23?busy+g:0;if(!since)since=ms;if(busy>2500&&pace<2){pace++;air=Math.min(120000,air*2)}else if(gap<18.5&&pace>0&&ms-since>air)pace--;else return;step=1000/(fps*[1,2/3,.5][pace]);since=ms;busy=0}
 function loop(ms){id=requestAnimationFrame(loop);follow(ms);if(ms-before<step-3)return;var dt=Math.min(.1,(ms-before)/1000);before=ms;speed+=(want-speed)*Math.min(1,dt*2.2);if(!want&&speed<.02){cancelAnimationFrame(id);on=false;return}move(dt*speed,dt);draw()}
 return{gl:gl,cam:cam,goal:goal,project:project,nodes:S,links:K,quality:function(v){ratio=v},
  set:function(i,o){Object.assign(S[i].g,o)},link:function(i,o){for(var k in o)if(k==='act')K[i].act=o.act;else K[i].g[k]=o[k]},flash:function(i){S[i].fl=0},spark:function(i,back){for(var j=0;j<4;j++)if(PU[i*4+j]<-8){PU[i*4+j]=back?-2:0;return}},
  push:function(i,x,y,z){OG.set([x,y,z||0],i*3)},where:function(i){return[NP[i*4],NP[i*4+1],NP[i*4+2]]},shade:function(l,r){sg=[l||0,r||sg[1],l?.95:0,r?.965:0]},settle:function(){sh=sg.slice();Object.assign(cam,goal);OF.set(OG);S.forEach(function(s){Object.assign(s,s.g)});K.forEach(function(e){Object.assign(e,e.g)})},
  run:function(yes){want=yes?1:0;if(yes&&!on){on=true;before=seen=performance.now();since=0;id=requestAnimationFrame(loop)}},hold:function(){if(on)return;this.settle();S.forEach(function(s){s.fl=99});draw()},frame:function(dt){move(dt,dt);draw()},skip:function(t,n){n=n||60;for(var i=0;i<n;i++)move(t/n,t/n)},draw:draw,time:function(t){T=t},pace:function(){return Math.round(1000/step)},count:function(){return{strands:near[0].n+near[1].n,points:near[0].n*ML+near[1].n*MS,back:back[0].n+back[1].n}}}}
})();
