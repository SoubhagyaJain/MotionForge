import React from 'react';
import {at, ease, span, Text, C, Reveal, Box} from './motion';

const ink = '#0d1214';
const teal = '#6adcd4';
const orange = '#ff8d54';
const ivory = '#fff0da';
const r=78, left=146, right=574, axle=676, top=axle-r, contact=top-9;
const path='M146 598 H574 A78 78 0 0 1 574 754 H146 A78 78 0 0 1 146 598Z';
const step=(2*(right-left)+2*Math.PI*r)/44;

// Integrate a trapezoidal velocity profile. All drawn motion shares one travel value.
function travel(f:number, from:number, end:number) {
  const t=Math.min(end-from,Math.max(0,f-from)), n=end-from, ramp=19;
  const v=260/(n-ramp);
  if(t<ramp)return v*t*t/(2*ramp);
  if(t>n-ramp)return 260-v*(n-t)**2/(2*ramp);
  return v*(t-ramp/2);
}

function Hardback({x}:{x:number}) {
 return <g transform={'translate('+x+' '+contact+')'} strokeLinejoin="round">
   <path d="M-54 -67L-35 -82H86L70 -67Z" fill="#932f20" stroke="#ff9158" strokeWidth={2}/>
   <path d="M-68 -68H73V-59H-61Q-74 -59 -74 -34Q-74 -9 -61 -9H73V0H-68Q-87 0 -87 -34T-68 -68Z" fill="#cf4222"/>
   <path d="M-67 -62H66Q60 -39 66 -8H-67Q-80 -8 -80 -35T-67 -62Z" fill={ivory}/>
   <path d="M-67 -52h127M-53 -46h118M-70 -39h105m9 0h16M-65 -32h127M-64 -18h101m19 0h5" stroke="#d8c4a7" strokeWidth={2} strokeLinecap="round"/>
   <path d="M-67 -68H73M-83 -31Q-83 -4 -67 -4H73" stroke={orange} strokeWidth={7} fill="none" strokeLinecap="round"/>
   <path d="M-83 -31Q-83 -68 -67 -68" stroke={orange} strokeWidth={7} fill="none"/>
   <path d="M-21 -46H-1V-9L-11 -17L-21 -9Z" fill="#c25031"/>
   <path d="M-23 -47H-3V-13L-13 -21L-23 -13Z" fill={orange}/>
 </g>
}

function Wheel({x,d,p}:{x:number,d:number,p:number}){
 const a=d/r*180/Math.PI;
 return <g transform={'translate('+x+' '+axle+')'}>
   <circle r={69} fill="#1a292e" stroke="#617d80" strokeWidth="4"/>
   <circle r={66} fill="none" stroke={teal} strokeWidth={5} opacity={p}/>
   <g transform={'rotate('+a+')'}>
    {Array.from({length:6},(_,i)=><g key={i} transform={'rotate('+i*60+')'}>
      <path d="M-7 -62H7L10 -22L-10 -22Z" fill="#415860"/>
      <circle cy="-53" r="4" fill={i===0?ivory:ink}/>
    </g>)}
    <circle r={24} stroke="#96a4a1" strokeWidth={3} fill="#273a41"/>
    <path d="M-12 0L-6 -10H6L12 0L6 10H-6Z" fill="#b5c1be"/>
    <circle r="5" fill={ink}/>
   </g>
 </g>
}

export function Film({f}:{f:number}){
 const onset=at('roller',.28), hold=at('grip',.08), end=at('grip',1)+2;
 const d=travel(f,onset,end), x=230+d;
 const motor=span(f,at('roller')-2,hold-12,9);
 const belt=span(f,at('roller',.53),hold-12,9);
 const grip=ease(f,hold-4,9), light=ease(f,onset-6,8);
 const book=ease(f,at('question',.52),10);
 return <>
  <Box x={0} y={0} w={720} h={1280} s={{background:'radial-gradient(ellipse 95% 58% at 49% 51%, #122024 0%, #0a1013 58%, #080b0c 100%)'}}/>
  <Text x={54} y={146} w={612} face="mono" size={20} weight={600} color="#a6bfbe" s={{letterSpacing:'2px'}}>CONVEYOR BELTS</Text>
  <Reveal p={ease(f,-8,12)}>
    <Text x={51} y={204} w={622} size={76} weight={750} s={{letterSpacing:'-1.7px'}}>What moves</Text>
  </Reveal>
  <Reveal p={ease(f,0,12)}>
    <Text x={51} y={287} w={622} size={76} weight={750} color={orange} s={{letterSpacing:'-1.7px'}}>this book&#8202;?</Text>
  </Reveal>
  <svg viewBox="0 0 720 1280" width={720} height={1280} style={{position:'absolute'}} strokeLinejoin="round" strokeLinecap="round" fill="none">
   <path d="M55 185H665" stroke="#34464c" strokeWidth="2"/>
   <path d="M630 160H663M654 152L663 160L654 168" stroke={teal} strokeWidth={3}/>
   <path d="M56 391Q197 383 373 390" stroke={orange} strokeWidth={4} pathLength={1} strokeDasharray="1" strokeDashoffset={1-book}/>
   <g stroke="#2a4147" strokeWidth={2}>
     <path d="M58 459H662" strokeDasharray="2 12"/>
     {[58,146,574,662].map(a=><path key={a} d={'M'+a+' 450v18'}/>)}
     <path d="M58 816H662" strokeDasharray="2 12"/>
   </g>
   <path d={path} fill={ink} stroke="#607479" strokeWidth={19}/>
   <path d={path} stroke="#32454e" strokeWidth={15}/>
   <path d={path} stroke="#779599" strokeWidth={12} strokeDasharray={'4 '+(step-4)} strokeDashoffset={-d}/>
   <Wheel x={left} d={d} p={light}/>
   <Wheel x={right} d={d} p={light*.5}/>
   <g opacity={light*(1-ease(f,hold-13,8))} stroke={teal} strokeWidth="4">
    <path d="M276 644H446M430 630L446 644L430 658"/>
    <path d="M446 708H276M292 694L276 708L292 722" opacity=".48"/>
   </g>
   <Hardback x={x}/>
   <path d={'M'+(x-13)+' 592v11'} stroke={orange} strokeWidth="10"/>
   <g opacity={grip} stroke={C.mint}>
    <path d={'M'+(x-67)+' 589h134'} strokeWidth={6}/>
    <path d={'M'+(x-67)+' 589h134'} strokeWidth={17} opacity=".18"/>
    <circle cx={x-13} cy={594} r={17} strokeWidth={2.7}/>
   </g>
   <g stroke={teal} strokeWidth={3} opacity={motor}>
    <path d="M146 676L95 800V869" stroke={ink} strokeWidth={7}/>
    <path d="M146 676L95 800V869"/>
    <circle cx="146" cy="676" r="6" fill={teal}/>
   </g>
   <g stroke={teal} strokeWidth={3} opacity={belt}>
    <path d="M604 748L616 800V869" stroke={ink} strokeWidth={7}/>
    <path d="M604 748L616 800V869"/>
    <circle cx="604" cy="748" r="6" fill={teal}/>
   </g>
   <g opacity={grip} stroke={C.mint} strokeWidth={3}>
    <path d={'M'+(x-13)+' 615L365 675L365 859'} stroke={ink} strokeWidth={7}/>
    <path d={'M'+(x-13)+' 615L365 675L365 859'}/>
    <circle cx="365" cy="860" r="4" fill={C.mint}/>
   </g>
  </svg>
  <Text x={55} y={887} w={306} size={38} show={motor} color={teal}>Motor</Text>
  <Text x={394} y={887} w={271} align="right" size={38} show={belt} color={teal}>Belt</Text>
  <Reveal p={grip}>
   <Text x={54} y={874} w={612} align="center" size={63} weight={760} color={C.mint}>Friction</Text>
  </Reveal>
  <Reveal p={ease(f,at('grip',.39),10)}>
   <Text x={45} y={960} w={630} align="center" size={31} weight={530}>The book moves with the belt.</Text>
  </Reveal>
 </>
}
