// The shaders of the look-around viewer: painted solids under one sun, a sky that holds the hour and the weather, water,
// drifting things and lamps. Colours arrive as sRGB and are worked in linear light.

const HEAD = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DShadow;
`;

// What every shader shares: the sky's colour in any direction, the haze that fades into it, and the last touch.
const COMMON = `
uniform vec3 uEye,uZen,uHor,uAnti,uGndC,uSunDir,uSunTint,uSunC,uAmbS,uAmbG;
uniform float uSkyPow,uSunGlow,uFog,uFogPow,uHaze,uExpo,uSat,uVig,uT; uniform vec2 uRes; uniform sampler2D uNoise;
vec3 skyBase(vec3 d){
  float y=max(d.y,0.); vec2 a=d.xz/max(length(d.xz),1e-4), b=uSunDir.xz/max(length(uSunDir.xz),1e-4);
  float k=smoothstep(0.,1.,dot(a,b)*.5+.5); k=mix(k,.6,smoothstep(.5,1.,y));
  vec3 c=mix(mix(uAnti,uHor,k),uZen,pow(y,uSkyPow));
  float s=max(dot(d,uSunDir),0.); c+=uSunTint*(pow(s,5.)*.10+pow(s,40.)*.22)*uSunGlow;
  return mix(c,uGndC*(uAmbS*.5+uSunC*.18),smoothstep(-.02,-.35,d.y)*.7);
}
vec3 fogged(vec3 c,vec3 p,float k){
  vec3 d=p-uEye; float l=length(d); d/=max(l,1e-3);
  float f=1.-exp(-pow(l*uFog,uFogPow));
  return mix(c,skyBase(normalize(vec3(d.x,abs(d.y)*(1.-uHaze)+.03,d.z))),f*k);
}
vec3 finish(vec3 c){
  c*=uExpo; c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
  float g=dot(c,vec3(.2126,.7152,.0722)); c=max(mix(vec3(g),c,uSat),0.);
  vec2 q=gl_FragCoord.xy/uRes-.5; c*=1.-uVig*dot(q,q)*1.25;
  c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));
  return c+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;
}
`;

// Up to six lamps near by. `w` lets their light wrap round soft things.
const LIGHTS = `
uniform vec4 uPL[6]; uniform vec3 uPC[6]; uniform int uPN;
vec3 lamps(vec3 p,vec3 n,float w){
  vec3 s=vec3(0.);
  for(int i=0;i<6;i++){ if(i>=uPN) break; vec3 l=uPL[i].xyz-p; float d=length(l); float f=max(0.,1.-d*d/(uPL[i].w*uPL[i].w)); s+=uPC[i]*f*f*.72/(1.+.3*d*d)*max((dot(n,l/max(d,1e-3))+w)/(1.+w),0.); }
  return s;
}
`;

const SHADOW = `
uniform sampler2DShadow uShadow; uniform mat4 uLVP; uniform float uShOn; float uShPush=0.;
float shadow(vec3 p,vec3 n){
  if(uShOn<.5) return 1.;
  vec4 q=uLVP*vec4(p+n*.055+uSunDir*uShPush,1.); vec3 c=q.xyz*.5+.5;
  vec2 e=abs(c.xy-.5)*2.; float out1=smoothstep(.86,.98,max(e.x,e.y)); if(out1>=1.||c.z>1.) return 1.;
  float s=0.,k=1./2048.,z=c.z-.0009;
  for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++) s+=texture(uShadow,vec3(c.xy+vec2(float(x),float(y))*k*1.25,z));
  return mix(s/9.,1.,out1);
}
`;

// Things that stand may sway, leaves tremble, cloth ripples, legs walk and wings beat.
const MOVE = `
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec4 aC; layout(location=3) in vec4 aE;
uniform mat4 uVP,uM; uniform float uWind,uStep,uGait,uFlap; uniform vec2 uWD;
#ifndef FRAG_T
uniform float uT;
#endif
vec4 moved(out float mat){
  vec3 p=aP; float sw=aE.x,ph=aE.y*6.2831853; mat=floor(aE.z*255.+.5);
  if(mat==5.){ float a=uT*uGait+ph; p.x+=sw*uStep*sin(a); p.y+=sw*uStep*.35*max(0.,cos(a)); }
  if(mat==6.){ p.y+=sw*uFlap*sin(uT*uGait+ph); }
  vec4 w=uM*vec4(p,1.);
  if(mat<=1.){
    float g=sin(uT*1.15+w.x*.13+w.z*.11+ph)+.5*sin(uT*2.35+ph*1.7+w.x*.31);
    w.xz+=uWD*sw*uWind*(.22+.2*g); w.y-=sw*sw*uWind*.06;
    if(mat==1.) w.xyz+=vec3(sin(uT*6.1+w.y*5.+ph),sin(uT*7.3+w.x*5.+ph),cos(uT*5.7+w.z*5.+ph))*sw*uWind*.022;
  }
  if(mat==4.){ float k=uT*3.1-(w.x+w.z*.7)*1.9+ph; w.xz+=uWD*sw*uWind*(.10+.13*sin(k)); w.y+=sw*uWind*.05*sin(k*1.3+1.); }
  return w;
}
`;

export const MESH_VS = `${HEAD}#define FRAG_T
uniform float uT;
${MOVE}
out vec3 vP,vN,vO,vC; out vec4 vE;
vec3 lin(vec3 c){return c*c*(c*.305306011+.682171111)+c*.012522878;}
void main(){ float m; vec4 w=moved(m); vP=w.xyz; vO=aP; vN=mat3(uM)*aN; vC=lin(aC.rgb); vE=vec4(aC.a,aE.y,m,aE.w); gl_Position=uVP*w; }`;

export const MESH_FS = `${HEAD}${COMMON}${LIGHTS}${SHADOW}
in vec3 vP,vN,vO,vC; in vec4 vE; out vec4 o;
uniform vec4 uTint; uniform float uGrain,uWet;
void main(){
  float mat=floor(vE.z+.5),gl=vE.x;
  vec3 N=normalize(vN); if(mat!=1.&&dot(N,cross(dFdx(vP),dFdy(vP)))<0.) N=-N;
  if(mat==1.||mat==4.) uShPush=.16;
  vec3 V=normalize(uEye-vP);
  vec3 an=abs(N); vec2 uv=an.y>.62?vO.xz:(an.x>an.z?vO.zy:vO.xy);
  float n1=texture(uNoise,uv*vec2(.11,.43)).r, n2=texture(uNoise,uv*.83).g;
  vec3 alb=vC*uTint.rgb;
  if(mat==3.){ float fl=.86+.14*sin(uT*9.+vE.y*40.)*sin(uT*5.3+vE.y*17.); o=vec4(finish(fogged(alb*(1.+gl*9.)*fl,vP,.6)),uTint.a); return; }
  alb*=1.+((n1-.5)*.62+(n2-.5)*.34)*uGrain;
  alb=mix(alb,alb*alb*.9+alb*.1,uWet*max(N.y,0.)*.7);
  float sh=shadow(vP,N),nl=dot(N,uSunDir),ao=vE.w;
  vec3 amb=mix(uAmbG,uAmbS,N.y*.5+.5)*ao;
  vec3 c;
  if(mat==1.||mat==7.){
    float f=max(nl,0.)*.62+max(-nl,0.)*.36+.10;
    c=alb*(amb+uSunC*sh*f*ao)+alb*lamps(vP,N,.45);
  } else if(mat==2.){
    vec3 R=reflect(-V,N); vec3 H=normalize(V+uSunDir);
    vec3 env=mix(uAmbG*1.1,skyBase(normalize(vec3(R.x,abs(R.y)+.03,R.z))),smoothstep(-.35,.25,R.y));
    c=alb*(amb*.45+uSunC*sh*max(nl,0.)*.5+env*.95*ao)+alb*lamps(vP,N,.2)*1.8+alb*uSunC*sh*pow(max(dot(N,H),0.),60.)*5.;
  } else {
    float w=mat==4.?.3:.04;
    c=alb*(amb+uSunC*sh*max((nl+w)/(1.+w),0.)*mix(1.,ao,.35))+alb*lamps(vP,N,mat==4.?.3:.06);
    if(mat==4.) c+=alb*uSunC*sh*max(-nl,0.)*.35;
    float g=max(gl,uWet*.6*max(N.y,0.)*(.4+n1));
    if(g>.02){ vec3 H=normalize(V+uSunDir); float f=.04+.5*pow(1.-max(dot(N,V),0.),5.);
      c+=(uSunC*sh*pow(max(dot(N,H),0.),mix(10.,90.,g))*g*.9+skyBase(reflect(-V,N))*f*g)*ao; }
  }
  o=vec4(finish(fogged(c,vP,1.)),uTint.a);
}`;

export const DEPTH_VS = `${HEAD}${MOVE}
void main(){ float m; vec4 w=moved(m); gl_Position=uVP*w; }`;
export const DEPTH_FS = `${HEAD}void main(){}`;

// Soft light laid over the scene: shafts through a window, a haze over a lamp.
export const VEIL_FS = `${HEAD}${COMMON}
in vec3 vP,vN,vO,vC; in vec4 vE; out vec4 o; uniform vec4 uTint;
void main(){ float n=texture(uNoise,vO.xz*.07+vec2(uT*.006,vO.y*.05)).b; float a=vE.w*uTint.a*(.55+.7*n); vec3 c=vC*uTint.rgb*uExpo; o=vec4(c*a,a*vE.x); }`;

export const SKY_VS = `${HEAD}
uniform mat4 uIVP; out vec3 vD;
void main(){ vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2))*2.-1.; vec4 a=uIVP*vec4(p,1.,1.); vec4 b=uIVP*vec4(p,-1.,1.); vD=a.xyz/a.w-b.xyz/b.w; gl_Position=vec4(p,.99999,1.); }`;

export const SKY_FS = `${HEAD}${COMMON}
in vec3 vD; out vec4 o;
uniform float uDisc,uStars,uCover,uSoft,uCScale,uCSpeed,uCLow,uMilk; uniform vec3 uCLit,uCShade;
uniform vec3 uMoon; uniform vec4 uMoonP; uniform vec3 uMoonC; uniform vec4 uHole; uniform float uEcl; uniform vec3 uSunReal;
float cl(vec2 p){ return texture(uNoise,p).b*.56+texture(uNoise,p*2.13+.37).b*.27+texture(uNoise,p*4.7+.11).b*.17; }
float hash(vec3 p){ p=fract(p*.3183+vec3(.1,.17,.13)); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
vec3 moonAt(vec3 d,vec3 m,float size,float phase,float cut,inout float cover){
  vec3 x=normalize(cross(m,vec3(0.,1.,0.01))),y=cross(x,m); vec2 q=vec2(dot(d,x),dot(d,y))/size; float r=length(q);
  if(dot(d,m)<0.) return vec3(0.);
  vec3 g=uMoonC*(exp(-max(r-1.,0.)*1.3)*.10+exp(-max(r-1.,0.)*.28)*.045);
  if(cut!=0.){ float e=sin(q.y*7.)*.05+sin(q.y*17.)*.025; if((q.x+e)*cut<0.) return g; }
  if(cut==0.){ float y=smoothstep(.2,.6,phase); g*=(.3+.7*y)*mix(mix(1.,.3,y),1.,smoothstep(.9,1.05,r)); } // a crescent shines less, and nothing shows where its dark side is
  if(r<1.02){ float z=sqrt(max(0.,1.-r*r)); vec3 n=vec3(q,z); float a=phase*3.14159265; vec3 l=vec3(sin(a),.12*sin(a),-cos(a));
    float lit=smoothstep(-.03,.10,dot(n,l)); float e=smoothstep(1.02,.96,r); float dim=smoothstep(.25,.6,phase); // a young moon's dark side is not seen
    float t=texture(uNoise,q*.11+.3).b; vec3 s=uMoonC*(.78+.5*(t-.35)); cover=max(cover,e*max(lit,.55*dim)); return mix(g,s*max(lit,.018),e*max(lit,dim)); }
  return g;
}
void main(){
  vec3 d=normalize(vD); vec3 c=skyBase(d),sunAdd=vec3(0.); float cover=0.;
  if(d.y>-.06){
    if(uStars>0.){
      vec3 st=vec3(0.);
      for(int k=0;k<2;k++){ float N=k==0?46.:92.; vec3 p=d*N,i=floor(p),f=fract(p)-.5; float h=hash(i+float(k)*31.); if(h>(k==0?.86:.8)){ vec3 j=vec3(hash(i+1.3),hash(i+2.7),hash(i+4.1))-.5; float r=length(f-j*.7); float tw=.72+.28*sin(uT*(1.+h*3.)+h*90.); st+=mix(vec3(.75,.85,1.),vec3(1.,.88,.7),hash(i+7.7))*smoothstep(k==0?.11:.13,0.,r)*tw*(k==0?2.1:.95)*fract(h*57.); } }
      // the pale band across the night, split by its dark lane
      vec3 mn=normalize(vec3(.55,.35,-.62)); float q=dot(d,mn); vec2 m=vec2(dot(d,normalize(vec3(.62,0.,.55))),q)*vec2(1.,1.6)+d.y*vec2(.3,0.);
      float w=texture(uNoise,m*.55).b,w2=texture(uNoise,m*1.7+.4).b,w3=texture(uNoise,m*4.3+.2).r;
      float b=exp(-q*q*44.)*(.25+1.2*w*w2+.35*w3*w2); float ln=smoothstep(.0,.075,abs(q-.03+(w2-.5)*.22)+(w3-.5)*.03);
      st+=mix(vec3(.22,.28,.50),vec3(.66,.52,.44),w*w2*1.3)*b*(.2+.8*ln)*uMilk*.17;
      c+=st*uStars*smoothstep(-.02,.22,d.y);
    }
    if(uMoonP.x>0.){
      float s=uMoonP.z; if(s>0.){ vec3 x=normalize(cross(uMoon,vec3(0.,1.,.01))); vec3 a=normalize(uMoon-x*s),b=normalize(uMoon+x*s); c+=moonAt(d,a,uMoonP.x,uMoonP.y,-1.,cover)*uMoonP.w; c+=moonAt(d,b,uMoonP.x,uMoonP.y,1.,cover)*uMoonP.w; }
      else { float cv=0.; vec3 m=moonAt(d,uMoon,uMoonP.x,uMoonP.y,0.,cv); c=mix(c,c*.25,cv*.8); c+=m*uMoonP.w; }
    }
    if(uDisc>0.){ float s=dot(d,uSunReal); float a=acos(clamp(s,-1.,1.))/uDisc;
      if(uEcl>0.){ vec3 x=normalize(cross(uSunReal,vec3(0.,1.,0.))); vec3 md=normalize(uSunReal+x*(1.-uEcl)*uDisc*2.2); float b=acos(clamp(dot(d,md),-1.,1.))/uDisc; float on=smoothstep(1.03,.97,a)*smoothstep(.97,1.03,b); float cor=exp(-max(a-1.,0.)*1.9)*smoothstep(.95,1.05,b); float ray=texture(uNoise,vec2(atan(d.y-uSunReal.y,dot(d-uSunReal,x))*.45,a*.03)).b; c=mix(c,vec3(.004,.004,.008),smoothstep(1.04,.98,b)*smoothstep(1.3,1.,a)); c+=uSunTint*(on*14.+cor*(.35+1.1*ray*ray)*1.4); }
      else sunAdd=uSunTint*(smoothstep(1.06,.9,a)*16.+exp(-max(a-1.,0.)*1.1)*.5); }
  }
  if(uCover>0.&&d.y>.004){
    vec2 q=d.xz/(d.y+uCLow)*.15*uCScale+vec2(uT*uCSpeed,uT*uCSpeed*.35);
    float n=cl(q); float a=smoothstep(1.-uCover,1.-uCover+uSoft,n);
    float n2=cl(q+normalize(uSunDir.xz+1e-4)*.022); float li=clamp(.52+(n-n2)*4.2,0.,1.);
    if(uHole.w>-1.) a*=1.-smoothstep(uHole.w,uHole.w+.16,dot(d,uHole.xyz)+.10*(n-.5));
    float s=max(dot(d,uSunDir),0.);
    vec3 k=mix(uCShade,uCLit,li)+uSunTint*pow(s,10.)*.30*uSunGlow*(1.-a*.5);
    a*=smoothstep(.004,.11,d.y); c=mix(c,mix(skyBase(d),k,smoothstep(.0,.28,d.y)*.6+.4),a*.96); sunAdd*=1.-a*.75;
  }
  c+=sunAdd*smoothstep(-.01,.02,d.y);
  o=vec4(finish(c),1.);
}`;

export const WATER_VS = `${HEAD}
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec4 aC; layout(location=3) in vec4 aE;
uniform mat4 uVP,uM; uniform float uT,uWave; out vec3 vP,vC,vW; out vec4 vE;
vec3 lin(vec3 c){return c*c*(c*.305306011+.682171111)+c*.012522878;}
float H(vec2 p){ return (sin(p.x*.34+uT*.9)+sin(p.y*.41-uT*.75+p.x*.12)*.8+sin((p.x+p.y)*.83+uT*1.5)*.33+sin(p.x*1.7-p.y*1.1+uT*2.1)*.13); }
void main(){ vec4 w=uM*vec4(aP,1.); float a=uWave*aE.y; float h=H(w.xz); vec2 g=vec2(H(w.xz+vec2(.15,0.))-h,H(w.xz+vec2(0.,.15))-h)/.15; w.y+=h*a; vW=vec3(-g.x*a,1.,-g.y*a); vP=w.xyz; vC=lin(aC.rgb); vE=vec4(aC.a,aE.x,aE.w,h); gl_Position=uVP*w; }`;

export const WATER_FS = `${HEAD}${COMMON}${LIGHTS}${SHADOW}
in vec3 vP,vC,vW; in vec4 vE; out vec4 o;
uniform vec2 uFlow; uniform float uRip,uRipS,uFoam,uClear; uniform vec3 uBank; uniform float uBankA; uniform vec4 uTint;
void main(){
  vec2 p=vP.xz*uRipS; vec3 V=uEye-vP; float dist=length(V); V/=dist;
  vec3 a=texture(uNoise,p*.19-uFlow*uT*.19*uRipS).rgb, b=texture(uNoise,p.yx*.33+vec2(.3,.7)-uFlow.yx*uT*.37*uRipS+uT*.012).rgb, e=texture(uNoise,p*.71-uFlow*uT*.9*uRipS).rgb;
  vec2 n=(a.bg+b.gb-1.)*vec2(1.,1.)+(e.bg-.5)*.5; float k=uRip/(1.+dist*.035);
  vec3 N=normalize(normalize(vW)+vec3(n.x,0.,n.y)*k);
  float f=.025+.975*pow(1.-max(dot(N,V),0.),5.);
  vec3 R=reflect(-V,N); R.y=abs(R.y)+.01; R=normalize(R);
  float sh=shadow(vP,vec3(0.,1.,0.));
  vec3 refl=mix(skyBase(R),uBank,uBankA*smoothstep(.30,.02,R.y));
  refl+=uSunC*sh*(pow(max(dot(R,uSunDir),0.),180.)*9.+pow(max(dot(R,uSunDir),0.),28.)*.22);
  vec3 body=vC*(uAmbS*.9+uSunC*(.25+.35*sh)*max(uSunDir.y,.08))+vC*lamps(vP,vec3(0.,1.,0.),.5);
  body*=.85+.45*b.b+max(vE.w,0.)*.10;
  vec3 c=mix(body,refl,clamp(f,0.,1.));
  c+=lamps(vP,N,.1)*pow(max(R.y,0.),.5)*.06;
  float fo=vE.y*uFoam; float lace=texture(uNoise,p*.9-uFlow*uT*.55*uRipS).r*.6+a.b*.5+e.g*.35;
  float w=smoothstep(1.02-fo*.75,1.16-fo*.55,lace+fo*.28);
  c=mix(c,(uAmbS*.95+uSunC*.5*sh*max(uSunDir.y,.15))*vec3(.93,.96,.97),w*step(.01,fo));
  float al=mix(mix(.35,.97,vE.x),1.,f); al=mix(al,1.,w)*uTint.a; al=mix(al,al*.55,uClear*(1.-f));
  o=vec4(finish(fogged(c,vP,1.)),al*vE.z);
}`;

// Small things that drift: kept in a box that follows the eye, or rising from a place.
export const BITS_VS = `${HEAD}
uniform mat4 uVP; uniform vec3 uEye,uRight,uUp,uBox,uPos,uVel; uniform float uT,uSize,uSpin,uLong; uniform int uMode; uniform float uLife,uSpread,uWob;
out vec2 vQ; out float vA; out vec3 vP; out float vH;
float h(float n){return fract(sin(n*91.3458+.37)*47453.5453);}
void main(){
  float i=float(gl_InstanceID)+1.; vec2 q=vec2(float(gl_VertexID&1),float((gl_VertexID>>1)&1))*2.-1.; vQ=q;
  vec3 s=vec3(h(i),h(i*1.73+4.),h(i*2.31+9.)); float h4=h(i*3.7+2.); vH=h4; vec3 p; float a=1.; float sz=uSize*(.55+.9*h4);
  if(uMode==0){ // all around: wraps in a box
    vec3 v=uVel*(.7+.6*h4); vec3 r=s*uBox+v*uT+vec3(sin(uT*.6+h4*40.),sin(uT*.43+s.x*40.)*.5,cos(uT*.5+s.y*40.))*uWob; vec3 c=uPos.y<-900.?uEye:uPos; r-=c-uBox*.5; r=mod(r,uBox); p=c-uBox*.5+r;
    vec3 e=abs(p-c)/(uBox*.5); a=1.-smoothstep(.8,1.,max(e.x,max(e.y,e.z)));
  } else if(uMode==1){ // rising or falling from a place
    float t=fract(uT/uLife*(.75+.5*s.y)+h4); vec2 d=(s.xz-.5)*2.; p=uPos+vec3(d.x,0.,d.y)*uBox*.5*vec3(1.,0.,1.)+vec3(0.,(s.y-.5)*uBox.y,0.)+uVel*t*uLife+vec3(sin(t*6.+h4*30.),0.,cos(t*5.+s.x*30.))*uWob*t+vec3(d.x,0.,d.y)*uSpread*t; a=smoothstep(0.,.12,t)*(1.-smoothstep(.55,1.,t)); sz*=1.+uSpin*t;
  } else { // still points that wake and fade
    p=uPos+(s-.5)*uBox+vec3(sin(uT*.5+h4*50.),sin(uT*.37+s.x*50.),cos(uT*.45+s.y*50.))*uWob; a=pow(max(0.,sin(uT*(.4+h4)+s.z*60.)),3.);
  }
  vec3 x=uRight,y=uUp; if(uLong>0.){ vec3 d=normalize(uVel); vec3 v=normalize(p-uEye); x=normalize(cross(d,v)); y=d*uLong; }
  else if(uSpin>0.&&uMode==0){ float g=uT*uSpin*(.5+h4)+h4*60.; vec3 x2=x*cos(g)+y*sin(g),y2=y*cos(g)-x*sin(g); float fl=abs(sin(g*.7+s.x*9.))*.8+.2; x=x2; y=y2*fl; }
  vP=p; vA=a; p+=(x*q.x+y*q.y)*sz; gl_Position=uVP*vec4(p,1.);
}`;
export const BITS_FS = `${HEAD}${COMMON}${LIGHTS}
in vec2 vQ; in float vA,vH; in vec3 vP; out vec4 o; uniform vec4 uColr; uniform vec3 uCol2; uniform int uShape; uniform float uAdd,uLit;
void main(){
  float r=length(vQ),a;
  if(uShape==0) a=exp(-r*r*3.2)*smoothstep(1.,.7,r);
  else if(uShape==1) a=(1.-abs(vQ.x))*(1.-vQ.y*vQ.y);
  else if(uShape==2){ float w=.62*(1.-vQ.y*vQ.y); a=smoothstep(w,w-.12,abs(vQ.x)); if(a<.3) discard; a=1.; }
  else { float n=texture(uNoise,vQ*.13+vec2(vH*7.,vH*3.+uT*.02)).b; a=smoothstep(1.,.1,r+(.5-n)*.9); a*=a; }
  vec3 c=mix(uColr.rgb,uCol2,vH); c=mix(c,c*(uAmbS+uSunC*.5+lamps(vP,vec3(0.,1.,0.),.6)),uLit);
  a*=vA*uColr.a; if(a<.004) discard;
  if(uAdd>.5){ o=vec4(c*uExpo*a,0.); } else o=vec4(finish(fogged(c,vP,1.))*a,a);
}`;

export const GLOW_VS = `${HEAD}
uniform mat4 uVP; uniform vec3 uRight,uUp; uniform vec4 uG[24]; uniform vec4 uGC[24]; uniform float uT; out vec2 vQ; out vec3 vC;
void main(){ int i=gl_InstanceID; vec2 q=vec2(float(gl_VertexID&1),float((gl_VertexID>>1)&1))*2.-1.; vQ=q; float f=uGC[i].w; float fl=1.-f*(.5+.5*sin(uT*8.3+float(i)*2.1)*sin(uT*5.1+float(i)*5.)); vC=uGC[i].rgb*fl; gl_Position=uVP*vec4(uG[i].xyz+(uRight*q.x+uUp*q.y)*uG[i].w*(.92+.08*fl),1.); }`;
export const GLOW_FS = `${HEAD}
in vec2 vQ; in vec3 vC; out vec4 o; uniform float uExpo; void main(){ float r=length(vQ); float a=exp(-r*r*5.)*.55+exp(-r*r*40.)*1.1; a*=smoothstep(1.,.55,r); o=vec4(vC*a*uExpo,0.); }`;
