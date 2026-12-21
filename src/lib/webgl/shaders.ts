/* GLSL for the hero stage. Ported verbatim from the original design. */

/** Shared SDF helpers and the faceless figure. */
const library = `precision highp float;uniform vec2 R;uniform vec2 O;uniform float P,Q;
#define rot(a) mat2(cos(a),-sin(a),sin(a),cos(a))
float bx(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float cy(vec3 p,float h,float r,float e){vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r,h)+e;return min(max(d.x,d.y),0.)+length(max(d,0.))-e;}
float to(vec3 p,float R1,float r){return length(vec2(length(p.xz)-R1,p.y))-r;}
float el(vec3 p,vec3 r){float a=length(p/r),b=length(p/(r*r));return a*(a-1.)/b;}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 q=p-a,c=b-a;return length(q-c*clamp(dot(q,c)/dot(c,c),0.,1.))-r;}
float smn(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float smx(float a,float b,float k){return -smn(-a,-b,k);}
float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
vec2 U(vec2 a,vec2 b){return a.x<b.x?a:b;}
/* figure whose face is a void */
uniform float yaw,pit;
vec3 hd(vec3 p){p.y-=.1;p.xz*=rot(yaw);p.yz*=rot(pit);p.y+=.1;return p;}
float body(vec3 p,out float ring){
 vec3 q=hd(p);
 float h=el(q-vec3(0,.42,-.04),vec3(.60,.78,.70));
 h=smn(h,el(q-vec3(0,-.12,.16),vec3(.40,.42,.40)),.35);
 float n=cap(p,vec3(0,-.3,-.12),vec3(0,-1.25,-.2),.33);
 float s=el(p-vec3(0,-1.86,-.22),vec3(1.62,.66,.58));
 s=smn(s,n,.5);
 float d=smn(h,s,.16);
 vec3 c=q-vec3(0,.30,.60);
 d=smx(d,-el(c,vec3(.43,.55,.50)),.05);
 vec3 r=q-vec3(0,.30,.13);ring=abs(length(r.xy/vec2(.74,1.))-.30)*.8;ring=length(vec2(ring,r.z))-.016;
 return d;}
`;

/** The figure, lit, with a glowing void for a face. */
export const figureFragment = library + `
uniform float T,Z,I;uniform vec2 M;vec2 q0;
float mp(vec3 p){float r;float b=body(p,r);q0.x=r;return min(b,r);}
void main(){vec2 u=(gl_FragCoord.xy-.5*R)/R.y;float fl=min(1.75,R.x/R.y*2.9);
 vec3 a=hd(vec3(0));float z=Z*Z*(3.-2.*Z);vec3 tg=vec3(0,.30,.0);tg.xz*=rot(-yaw);
 vec3 ro=mix(vec3(M.x*.12,.0,4.4),vec3(0,.30,.42),z),ta=mix(vec3(0,-.12,0),vec3(0,.30,-.6),z);
 vec3 f=normalize(ta-ro),r=normalize(cross(f,vec3(0,1,0))),w=cross(r,f);vec3 d=normalize(f*fl+u.x*r+u.y*w);
 float t=max(0.,ro.z-1.75),g=0.,px=1.3/(fl*R.y),bm=1e3,bt=0.,al=1.;bool hit=false;for(int i=0;i<72;i++){float h=mp(ro+d*t);g+=.004/(.012+q0.x*q0.x*26.);if(h<.0005*t+.0002){hit=true;break;}if(h/t<bm){bm=h/t;bt=t;}t+=h*.86;if(t>7.5)break;}
 vec3 O=vec3(1.,.105,.006),c=vec3(0);if(!hit&&bm<px){hit=true;t=bt;al=1.-bm/px;}
 if(hit){vec3 p=ro+d*t;vec2 e=vec2(.002,-.002);vec3 n=normalize(e.xyy*mp(p+e.xyy)+e.yyx*mp(p+e.yyx)+e.yxy*mp(p+e.yxy)+e.xxx*mp(p+e.xxx));
  vec3 q=hd(p)-vec3(0,.30,.60);float in1=step(abs(el(q,vec3(.43,.55,.50))),.03)*step(length(p.xy-vec2(0,.4)),1.2)*step(-.1,q.z+.6);
  float fr=pow(1.-max(dot(n,-d),0.),2.2);
  float L=pow(max(dot(n,normalize(vec3(-.95,.35,-.22))),0.),1.6),Rr=pow(max(dot(n,normalize(vec3(.95,.35,-.22))),0.),1.6);
  vec3 rf=reflect(d,n);float st=smoothstep(.09,0.,abs(rf.x+.62))*smoothstep(-.2,.6,rf.y)+smoothstep(.05,0.,abs(rf.x-.7))*smoothstep(-.1,.6,rf.y)*.6;
  vec3 bd=vec3(.82,.95,1.)*((L*1.1+Rr*.95)*(.25+fr*1.5)+st*.12)*1.5+vec3(.006,.008,.009);
  vec3 lp=vec3(0,.25,1.05)-p;bd+=O*max(dot(n,normalize(lp)),0.)*.10/(.2+dot(lp,lp))*(.9+.1*sin(T*1.7));
  float dp=smoothstep(-.47,-.08+.03*sin(T*1.3),q.z);float wv=.85+.15*sin(atan(q.y,q.x)*3.+T*.8+q.z*9.);
  vec3 fc=O*1.55*pow(dp,1.7)*wv;bd*=mix(1.,smoothstep(-1.45,-.35,p.y)*.75+.25,1.-Z);c=mix(bd,fc*I,in1)*mix(I,1.,in1)*al;}
 c+=O*g*.05*I;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(.4545));c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.03;gl_FragColor=vec4(c,1);}
`;

/** Molten orange folds that fill the void after the fly-through. */
export const voidFragment = `precision highp float;uniform vec2 R;uniform float T,W,A;
float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
void main(){vec2 u=gl_FragCoord.xy/R.y;float k=W*.62;u+=vec2(k*.7,k*.35);vec2 v=u*1.15+.55*vec2(ns(u*1.1+T*.05),ns(u*1.1+7.-T*.04));float a=ns(v*1.25+k),b=ns(v*1.9+20.-k);
 float fold=smoothstep(.35,.62,a),ed=smoothstep(.5,.56,b+.18*a);
 vec3 c=mix(vec3(.035,.03,.03),vec3(.80,.19,.02),fold);c=mix(c,vec3(.96,.36,.09),ed*fold*.55);c=mix(c,vec3(.10,.10,.11),ed*(1.-fold)*.8);
 c*=.82;c+=(h1(gl_FragCoord.xy+fract(T)*37.)-.5)*.11;gl_FragColor=vec4(c*A,A);}
`;

export const fullscreenVertex = "attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}";
