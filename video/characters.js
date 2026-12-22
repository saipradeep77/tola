// Tiny character rig: every pose is a pure function of its parameters, drawn as SVG.
const INK='#151713',PAPER='#f3f1e8',WHITE='#fbfaf5',LIME='#d8ff52',BLUE='#5757ff',CORAL='#ff735c';
const st=(w=6)=>`stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
// two-bone limb with inverse kinematics from S to H
function limb([sx,sy],[hx,hy],l,bend,w,c1,c2){
 let dx=hx-sx,dy=hy-sy,d=Math.hypot(dx,dy)||1;const m=2*l-2;if(d>m){dx*=m/d;dy*=m/d;hx=sx+dx;hy=sy+dy;d=m}
 const h=Math.sqrt(l*l-d*d/4)*bend,ex=sx+dx/2-dy/d*h,ey=sy+dy/2+dx/d*h,
 a=`M${sx} ${sy}L${ex} ${ey}`,b=`M${ex} ${ey}L${hx} ${hy}`,p=(q,c,k)=>`<path d="${q}" fill="none" stroke="${c}" stroke-width="${k}" stroke-linecap="round" stroke-linejoin="round"/>`;
 return{svg:p(a+b.replace('M','L'),INK,w+12)+p(b,c2,w)+p(a,c1,w),h:[hx,hy]}}
const LOOKS={
 dara:{skin:'#f2b896',shirt:WHITE,trs:'#3a3d8f',over:'#ff9f43',hair:'#a8481f',cap:LIME,beard:1},
 aoife:{skin:'#c98a62',shirt:CORAL,trs:'#2f3a5f',hair:'#2a1a17',bun:1},
 rival:{skin:'#f6cbb0',shirt:'#9fd8cb',trs:'#55584f',hair:'#5a4632',tash:1}};
/* o: x, floor, s, look[x,y], tilt, smile -1..1, open 0..1, brow (up +), angry, L/R hand [x,y] local to the hips,
   bL/bR elbow bend, held (svg at right hand), heldL, feet [[x,y],[x,y]], bob, scarf, blinkAt */
function person(who,t,o){
 const c=LOOKS[who],{s=1,look=[0,0],tilt=0,smile=.6,open=0,brow=0,angry=0,L=[-125,-20],R=[125,-20],bL=1,bR=-1,held='',heldL='',feet=[[-42,178],[42,178]],bob=0,lean=0}=o;
 const y=o.floor-190*s+bob*s,[lx,ly]=look,blink=((t+(o.off||0))%2.9)<.11?.08:1;
 const legs=[[-36,feet[0],1],[36,feet[1],-1]].map(([hx,f,b])=>limb([hx,-14],[f[0],f[1]-bob],100,b*.25,50,c.trs,c.trs).svg+`<path d="M${f[0]-32} ${f[1]+14-bob}q0-34 32-34t42 34z" fill="${INK}" ${st(6)}/>`).join('');
 // raised hands swing the elbow outwards
 const fl=h=>Math.max(-1,Math.min(1,(h[1]+230)/60)),aL=limb([-74,-196],L,112,bL*fl(L),42,c.shirt,c.skin),aR=limb([74,-196],R,112,bR*fl(R),42,c.shirt,c.skin);
 const hand=([x,y],th)=>`<circle cx="${x}" cy="${y}" r="27" fill="${c.skin}" ${st()}/>`+(th?`<path d="M${x} ${y-14}v${-34*th}" stroke="${INK}" stroke-width="30" stroke-linecap="round"/><path d="M${x} ${y-10}v${-34*th-4}" stroke="${c.skin}" stroke-width="18" stroke-linecap="round"/>`:'');
 const at=([x,y],q)=>q?`<g transform="translate(${x} ${y})">${q}</g>`:'';
 const armL=aL.svg+at(aL.h,heldL)+hand(aL.h,o.thumbL),armR=aR.svg+at(aR.h,held)+hand(aR.h,o.thumb);
 const torso=`<path d="M-78 -170q0-54 54-54h48q54 0 54 54V-8q0 22-22 22H-56q-22 0-22-22z" fill="${c.shirt}" ${st()}/>`+
  (c.over?`<path d="M-78 -70h26v-64h104v64h26V-8q0 22-22 22H-56q-22 0-22-22z" fill="${c.over}" ${st()}/><path d="M-46-134L-54-216M46-134L54-216" stroke="${INK}" stroke-width="28"/><path d="M-46-134L-54-214M46-134L54-214" stroke="${c.over}" stroke-width="16"/><rect x="-27" y="-104" width="54" height="42" rx="8" fill="${c.over}" ${st(5)}/>`:'');
 const eye=x=>`<g transform="translate(${x+lx*13} ${-346+ly*9}) scale(1 ${blink})"><ellipse rx="${o.wide?14:10}" ry="${o.wide?18:14}" fill="${o.wide?WHITE:INK}" ${o.wide?st(4):''}/>${o.wide?`<circle cx="${lx*5}" cy="${ly*6}" r="8" fill="${INK}"/>`:`<circle cx="3" cy="-5" r="3.500" fill="${WHITE}"/>`}</g>`+
  `<path d="M${x-19+lx*13} ${-380-brow*16+ly*9+(x<0?-1:1)*angry*10}L${x+19+lx*13} ${-380-brow*16+ly*9+(x<0?1:-1)*angry*10}" ${st(8)} style="stroke:${c.hair}"/>`;
 const mx=lx*15,my=-292+ly*9,k=smile*20,mouth=open>.05?`<path d="M${mx-25} ${my-4}Q${mx} ${my-4+(smile<0?-14:4)} ${mx+25} ${my-4}Q${mx+20} ${my+12+open*30} ${mx} ${my+12+open*30}T${mx-25} ${my-4}z" fill="#7a1f2b" ${st(5)}/>`:`<path d="M${mx-25} ${my-k*.4}Q${mx} ${my+k} ${mx+25} ${my-k*.4}" fill="none" ${st(6)}/>`;
 const back=c.bun?`<circle cx="4" cy="-452" r="40" fill="${c.hair}" ${st()}/><path d="M-98-340q0-108 98-108t98 108q4 60-14 86H-84q-18-26-14-86z" fill="${c.hair}" ${st()}/>`:'';
 const head=`<g transform="rotate(${tilt} 0 -240)">${back}<path d="M-24-262h48v46q-24 18-48 0z" fill="${c.skin}" ${st()}/>
  <circle cx="-86" cy="-332" r="19" fill="${c.skin}" ${st()}/><circle cx="86" cy="-332" r="19" fill="${c.skin}" ${st()}/>
  <path d="M-86-350q0-84 86-84t86 84v32q0 80-86 80t-86-80z" fill="${c.skin}" ${st()}/>
  ${c.beard?`<path d="M-86-338q14 20 26 18 28-22 ${60+mx*.6}-16 q34-6 60 16 12 2 26-18v20q0 88-86 88t-86-88z" fill="${c.hair}" ${st()}/><ellipse cx="${mx}" cy="${my+3}" rx="35" ry="${15+open*17}" fill="${c.skin}"/>`:''}
  ${c.bun?`<path d="M-88-342q4-96 88-96t88 96q-34-10-52-50-46 42-124 50z" fill="${c.hair}" ${st()}/>`:''}
  ${c.cap?`<g transform="translate(0 -20)"><path d="M-92-376q0-82 92-82t92 82z" fill="${c.cap}" ${st()}/><path d="M${-96+lx*10}-376q96-30 ${192} 0 6 20-14 20-82-20-164 0-20 0-14-20z" fill="${c.cap}" ${st()}/></g>`:''}
  ${c.tash?`<path d="M-90-352q-6-96 92-98 96 4 88 98-22-14-28-46-70 14-124-6-10 30-28 52z" fill="${c.hair}" ${st()}/>`:''}
  ${eye(-34)}${eye(34)}<path d="M${lx*20-3} ${-334+ly*9}q15 12 0 20" fill="none" ${st(5)}/>${mouth}
  ${c.tash?`<path d="M${mx-42} ${my-10}q20-22 42-8 22-14 42 8-22 12-42 2-20 10-42-2z" fill="${c.hair}" ${st(4)}/>`:''}
  <circle cx="${-56+lx*8}" cy="-306" r="12" fill="${CORAL}" opacity="${c.beard?0:.45}"/><circle cx="${56+lx*8}" cy="-306" r="12" fill="${CORAL}" opacity="${c.beard?0:.45}"/></g>`;
 const scarf=o.scarf?`<path d="M-66-246q66 34 132 0l8 36q-74 40-148 0z" fill="${BLUE}" ${st()}/><path d="M26-206l40-10 12 96-42 6z" fill="${BLUE}" ${st()}/>`:'';
 return `<g transform="translate(${o.x} ${y}) scale(${s})">${legs}<g transform="rotate(${lean})">${o.frontL?'':armL}${torso}${head}${scarf}${o.frontL?armL:''}${armR}</g></g>`}
// Tola's assistant: the brand's lime circle, with a headset
function bot(t,o){const{x,y,s=1,look=[0,0],open=0,wave=0,happy=0}=o,b=Math.sin(t*2.6)*12,[lx,ly]=look,bl=((t+1)%3.3)<.11?.1:1;
 const R=wave?[178,-70+Math.sin(t*11)*34]:[158,62+Math.sin(t*2.6+1)*8],arm=(a,z)=>`<path d="M${a} 40L${z}" stroke="${INK}" stroke-width="34" stroke-linecap="round"/><path d="M${a} 40L${z}" stroke="${LIME}" stroke-width="22" stroke-linecap="round"/><circle cx="${z.split(' ')[0]}" cy="${z.split(' ')[1]}" r="24" fill="${WHITE}" ${st()}/>`;
 const eye=q=>happy?`<path d="M${q-17+lx*14} ${-12+ly*8}q17-26 34 0" fill="none" ${st(9)}/>`:`<g transform="translate(${q+lx*14} ${-18+ly*8}) scale(1 ${bl})"><ellipse rx="13" ry="20" fill="${INK}"/><circle cx="4" cy="-8" r="5" fill="${WHITE}"/></g>`;
 return (o.shadow?`<ellipse cx="${x}" cy="${o.shadow}" rx="${(100+b*1.5)*s}" ry="${15*s}" fill="${INK}" opacity=".28"/>`:'')+`<g transform="translate(${x} ${y+b}) scale(${s}) rotate(${Math.sin(t*1.7)*3})">${arm(-112,'-158 '+(62+Math.sin(t*2.6)*8))}${arm(112,R.join(' '))}
 <circle r="134" fill="${LIME}" ${st()}/><circle r="112" fill="none" stroke="${INK}" stroke-width="4" stroke-dasharray="13 12" opacity=".25" transform="rotate(${t*14})"/>
 <path d="M-138-14a138 138 0 0 1 276 0" fill="none" stroke="${INK}" stroke-width="20"/><rect x="-164" y="-34" width="44" height="82" rx="20" fill="${CORAL}" ${st()}/><rect x="120" y="-34" width="44" height="82" rx="20" fill="${CORAL}" ${st()}/>
 <path d="M-142 48q0 60 74 62" fill="none" ${st(9)}/><circle cx="-62" cy="109" r="13" fill="${INK}"/>${eye(-42)}${eye(42)}
 ${open>.05?`<path d="M${lx*14-28} 36h56q-2 ${20+open*34}-28 ${20+open*34}T${lx*14-28} 36z" fill="#7a1f2b" ${st(5)}/>`:`<path d="M${lx*14-28} 38q28 30 56 0" fill="none" ${st(8)}/>`}</g>`}
const mobile=(scr=LIME,r=0)=>`<g transform="rotate(${r})"><rect x="-29" y="-56" width="58" height="108" rx="13" fill="${INK}" ${st(4)}/><rect x="-21" y="-46" width="42" height="84" rx="5" fill="${scr}"/></g>`;
const wrench=`<g transform="rotate(35)"><rect x="-11" y="-20" width="22" height="140" rx="11" fill="#c9ccd6" ${st()}/><path d="M-32-66l18 0v28h28v-28l18 0q12 58-32 62-44-4-32-62z" fill="#c9ccd6" ${st()}/></g>`;
const toolbox=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-44-118v-30q0-14 14-14h60q14 0 14 14v30" fill="none" stroke="${INK}" stroke-width="16"/><rect x="-100" y="-118" width="200" height="118" rx="14" fill="${CORAL}" ${st()}/><path d="M-100-70h200" ${st()}/><rect x="-20" y="-84" width="40" height="30" rx="5" fill="${WHITE}" ${st(5)}/></g>`;
const pipe=`<g><path d="M860 190H700q-40 0-40 40V900" fill="none" stroke="${INK}" stroke-width="68"/><path d="M860 190H700q-40 0-40 40V900" fill="none" stroke="#c9ccd6" stroke-width="56"/><rect x="838" y="138" width="34" height="104" rx="8" fill="#8d92a5" ${st()}/><rect x="612" y="512" width="96" height="74" rx="10" fill="#8d92a5" ${st()}/><rect x="606" y="866" width="108" height="36" rx="8" fill="#8d92a5" ${st()}/></g>`;
