// Display-referred photographic palette. Fog and the wet highlights are evaluated in world space.
export const atmosphere = `
float hash(vec2 v){
  vec3 p3=fract(vec3(v.xyx)*vec3(.1031,.1030,.0973));p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
vec3 dusk(vec3 rd){
 float h=max(0.,rd.y);float sun=pow(max(0.,dot(rd,normalize(vec3(.46,.07,-.94)))),6.);
 return mix(vec3(.48,.61,.78)+sun*vec3(.48,.11,.01),vec3(.025,.074,.18),smoothstep(-.03,.51,h)) + sun*.32*exp(-10.*h)*vec3(1.,.72,.41);
}
vec3 foggy(vec3 col,vec3 w){
 vec3 dir=w-cameraPosition;
 float d=length(dir.xz);float t=1.-exp(-pow(max(0.,d-58.)*.0028,1.65));
 return mix(col,dusk(normalize(dir))*.87,t);
}
`;
export const floorV = `
varying vec3 wp;
void main(){wp=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}
`;
export const floorF =
  atmosphere +
  `
varying vec3 wp;
float lt(float v,float e){float b=max(.015,fwidth(v)*.6);return 1.-smoothstep(e-b,e+b,v);}
void main(){
 vec2 p=wp.xz;
 vec2 grid=abs(mod(p+vec2(0.,36.),72.)-36.);
 vec2 xy=grid.x<grid.y?p.yx:p.xy;
 float wide=min(grid.x,grid.y),along=max(grid.x,grid.y);
 float lamp=abs(mod(xy.x+9.,18.)-9.);
 vec3 base=vec3(.087,.128,.173);
 float noise=hash(floor(p*14.));float jitter=hash(floor(p*vec2(3.,17.)));
 float wheel=sin(wide*3.3);
 float shine=.45+.43*jitter+.12*noise;
 base+=vec3(.01,.012,.014)*wheel + (noise-.5)*.045;
 float edge=lt(abs(wide-6.5),.11);
 float stripe=lt(abs(wide-4.14),.07)*lt(mod(xy.x,5.),2.25);
 float mid=lt(abs(wide-.18),.075);
 float cross=lt(abs(along-9.8),1.42)*lt(abs(mod(wide+.5,1.)-.5),.32)*lt(wide,6.8);
 base+=max(cross,(1.-lt(along,11.55))*(edge+stripe))*vec3(.33,.38,.41);
 base+=mid*(1.-lt(along,8.5))*vec3(.77,.49,.17);
 vec3 pave=vec3(.15,.201,.247)+.025*noise;
 vec2 seams=abs(mod(p+.9,1.8)-.9);
 pave-=.049*lt(min(seams.x,seams.y),.021);
 pave+=vec3(.34,.33,.31)*lt(abs(wide-7.1),.12);
 pave*=1.-.54*smoothstep(9.5,14.,wide);
 base=mix(base,pave,1.-lt(wide,7.));
 vec2 L=vec2(lamp,wide-7.5);
 float wet=.26+.74*shine;
 base+=wet*vec3(.406,.243,.088)*exp(-dot(L,L)*.047)*smoothstep(5.,9.,along);
 base+=wet*vec3(.32,.18,.07)*exp(-lamp*lamp*1.2-abs(wide-7.5)*.27);
 float arena=length((p-vec2(0.,-35.))*vec2(.85,1.));
 base+=wet*vec3(.62,.26,.12)*exp(-abs(arena-19.)*.21)*(.62+.38*cos(2.1*p.x));
 gl_FragColor=vec4(foggy(base,wp),1.);
}`;
export const blockV = `
attribute vec4 dims;varying vec3 wp;varying vec3 nv;varying vec3 pos;flat varying vec4 form;
void main(){
 wp=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
 pos=(position+.5)*dims.xyz; form=dims;
 nv=normalize(mat3(instanceMatrix)*normal);
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`;
export const blockF =
  atmosphere +
  `
varying vec3 wp;varying vec3 nv;varying vec3 pos;flat varying vec4 form;
void main(){
 float seed=floor(form.w);
 float q=hash(vec2(seed,2.));
 vec3 view=normalize(wp-cameraPosition);
 vec3 refl=reflect(view,nv);
 float sun=max(0.,dot(nv,normalize(vec3(.655,.3,-.5))));
 float ao=.25+.75*smoothstep(0.,22.,pos.y);
 vec3 tint=mix(vec3(.043,.085,.14),vec3(.174,.248,.306),q);
 vec3 col=tint*(.72+nv.x*.34)+sun*vec3(.25,.116,.055);
 if(nv.y>.5){
   vec2 edge=min(pos.xz,form.xz-pos.xz);
   vec2 uv=pos.xz/form.xz;
   col=tint*1.17+vec3(.045,.065,.088);
   col-=.043*step(min(edge.x,edge.y),1.1);
   col+=.12*step(min(edge.x,edge.y),.28);
   col*=1.-.22*step(.43,uv.x)*step(.58,uv.y);
   col+=.024*hash(floor(pos.xz*3.));
 }else{
   float ww=abs(nv.x)>.5?form.z:form.x;
   float u=abs(nv.x)>.5?pos.z:pos.x;
   float edge=min(u,ww-u);
   vec2 uv=vec2(u/(1.22+floor(q*3.)*.51),pos.y/3.24);
   vec2 tile=floor(uv);vec2 st=fract(uv);
   float id=hash(tile+vec2(seed*20.,0.));
   float area=hash(floor(tile*vec2(.24,1.))+seed);
   vec3 glass=mix(tint,dusk(refl)*.48,.55)*(.56+.5*area);
   glass+=sun*vec3(.44,.17,.053)*smoothstep(.1,.95,pos.y/form.y);
   vec2 aa=min(vec2(.25),.46*fwidth(uv));
   vec2 win=smoothstep(vec2(.05,.12)-aa,vec2(.05,.12)+aa+.001,st)*
     (1.-smoothstep(vec2(.94,.76)-aa,vec2(.94,.76)+aa+.001,st));
   float mask=win.x*win.y*smoothstep(.16,.49,edge);
   float lit=step(.76,area*.5+id*.5);
   vec3 light=mix(vec3(.34,.74,.99),vec3(.87,.626,.35),step(.39,area))*mix(.61,1.22,id);
   if(pos.y<3.){light=mix(vec3(.24,.6,.72),vec3(1.,.58,.23),step(.38,q));lit=step(.18,area);}
   col=mix(col*ao,mix(glass*ao,light,lit),mask);
   if(q>.65)col+=vec3(.12,.22,.28)*step(st.x,.085);
   if(form.y-pos.y<.47&&q>.72)col=vec3(.47,.83,1.);
   if(form.y-pos.y<.47&&q<.17)col=vec3(1.,.4,.22);
 }
 gl_FragColor=vec4(foggy(col,wp),1.);
}`;
export const postV = `varying vec2 v; void main(){v=uv; gl_Position=vec4(position.xy,0.,1.);}`;
export const postF = `
uniform sampler2D raw; varying vec2 v;
vec3 glare(vec2 p,float n){vec3 c=textureLod(raw,p,n).rgb;return max(c-vec3(.43),0.)*c;}
void main(){
 vec2 u=v-.5;
 vec3 c=texture2D(raw,v).rgb;
 vec3 glow=vec3(0.);
 for(int i=0;i<8;i++){
   float a=float(i)*.785398;
   vec2 p=vec2(cos(a)*.5625,sin(a));
   glow+=glare(v+p*.0025,1.5)*.084+glare(v+p*.007,2.7)*.117+glare(v+p*.018,4.3)*.14;
 }
 c+=glow*vec3(.88,.81,.8);
 c=(c-.15)*1.09+.145;
 c*=1.025-.66*dot(u,u);
 float n=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 gl_FragColor=vec4(c+.012*(n-.5),1.);
}`;
