const Q=new URLSearchParams(location.search),$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const WIDE=Q.get('f')==='wide';if(WIDE)document.body.classList.add('wide');
const W=WIDE?1920:1080,H=WIDE?1080:1920,DUR=39;
$$('.full').forEach(e=>{e.setAttribute('width',W);e.setAttribute('height',H)});
const cl=x=>Math.max(0,Math.min(1,x)),P=(t,a,d)=>cl((t-a)/d),out=x=>1-(1-x)**4,io=x=>x*x*(3-2*x),back=x=>x<=0?0:x>=1?1:1+2.4*(x-1)**3+1.4*(x-1)**2;
const mix=(a,b,k)=>Array.isArray(a)?a.map((v,i)=>v+(b[i]-v)*k):a+(b-a)*k,S=(t,a,d=.35)=>io(P(t,a,d)),pulse=(t,a,b,d=.3)=>S(t,a,d)*(1-S(t,b,d)),sin=Math.sin;
const talk=(t,a,b)=>t>a&&t<b?Math.abs(sin(t*15)*sin(t*6.3+1))*.9:0;
$('#chips').innerHTML=['Evenings','Weekends','Busy line'].map((s,i)=>`<div class="card big" data-in="${31.6+i*.4}" data-fx="pop" style="position:absolute;top:950px;left:${i*307}px;width:286px;height:96px;border-radius:99px;font-size:40px;display:flex;align-items:center;justify-content:center;gap:12px"><svg width="42" viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 7" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>${s}</div>`).join('');
const floor=(c,y=900)=>`<path d="M-1400 ${y}H2400V2400H-1400z" fill="${c}"/><path d="M-1400 ${y}H2400" ${st()}/>`;
// points in a person's local space, given world coordinates
const loc=(X,Y,x,fl,s)=>[(X-x)/s,(Y-(fl-190*s))/s];
function water(t,pw){let q='';for(let i=0;i<26;i++){const ph=(t*1.7+i/26*3.1)%1,d=i%2?1:-1,vx=d*(90+((i*47)%130))*pw,x=660+d*46+vx*ph,y=548-(170+((i*31)%150))*pw*ph+620*ph*ph;if(y<905)q+=`<circle cx="${x}" cy="${y}" r="${(9+i%4*3)*(.5+pw*.4)}" fill="#9fdcff" ${st(4)}/>`}
 return q+`<ellipse cx="660" cy="906" rx="${190+pw*70}" ry="22" fill="#9fdcff" ${st(5)}/>`}
const SC={
a1(t){const c=t%2,bz=t<3.2&&(c<.4||(c>.6&&c<1)),re=pulse(t,2.05,2.75,.28),ms=S(t,3.2,.2),X=390,s=1.05,pw=.75+re*.9;
 const w=[0,1,2].map(i=>{const x=((t+.5)/1.5+i/3)%1;return`<circle cx="110" cy="735" r="${40+x*200}" fill="none" stroke="${LIME}" stroke-width="7" opacity="${t<3.2?1-x:0}"/>`}).join('');
 return floor('#4141d6')+pipe+w+toolbox(110,900)+
 `<g transform="translate(110 ${722+(bz?sin(t*80)*4:0)}) rotate(${bz?sin(t*70)*9:0}) scale(1.35)">${mobile(ms>.5?CORAL:LIME)}<g transform="translate(0 -4) rotate(${ms>.5?135:0}) scale(1.6) translate(-12 -12)"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" fill="${INK}"/></g></g>`+
 person('dara',t,{x:X,floor:900,s,lean:3+sin(t*9)*.8,tilt:-4*re+sin(t*8)*1.5,look:mix([.9,.2],[-1,.6],Math.max(pulse(t,.5,1.4),re,ms)),wide:t>1.9&&t<3.3||ms>.5,smile:-.7,open:Math.max(re*.7,ms*.35),brow:.7+re*.5,angry:-.8,frontL:1,
  L:mix(loc(612,590+sin(t*10)*5,X,900,s),loc(215,690,X,900,s),re),bL:1,R:loc(640,508+sin(t*10)*5,X,900,s),bR:1,held:wrench})+water(t,pw)},
a2(t){const X=230,s=1.05,sh=t<7.5?sin(t*55)*2.2:0,hang=S(t,6.2),ring2=S(t,6.75),yay=S(t,7.8),wk=out(P(t,7.1,1)),rx=1250-600*wk,st_=(1-wk)*sin(t*16);
 let snow='';for(let i=0;i<9;i++){const p=(t*.28+i*.37)%1;snow+=`<path d="M-11 0H11M-6-9L6 9M6-9L-6 9" transform="translate(${410+(i*83)%440+sin(t+i)*14} ${150+p*560}) rotate(${t*50+i*30})" ${st(5)} style="stroke:${BLUE}" opacity="${sin(Math.PI*p)*(1-wk)}"/>`}
 const ear=loc(X+104,900-190*s-318*s,X,900,s),front=[96,-168];
 return floor('#dcd8c8')+`<g opacity="${1-wk*.75}"><rect x="500" y="330" width="260" height="330" rx="22" fill="${WHITE}" ${st()}/><rect x="545" y="380" width="170" height="80" rx="10" fill="${INK}"/><text x="630" y="438" text-anchor="middle" font-family="DM Mono" font-size="44" fill="${CORAL}" opacity="${sin(t*7)>-.3?1:.2}">ERR</text><circle cx="585" cy="550" r="28" fill="#dcd8c8" ${st()}/><circle cx="675" cy="550" r="28" fill="#dcd8c8" ${st()}/><path d="M570 660V900M690 660V900" stroke="${INK}" stroke-width="26"/><path d="M570 660V900M690 660V900" stroke="#c9ccd6" stroke-width="14"/></g>`+snow+
 person('aoife',t,{x:X+sh,floor:900,s,scarf:1,tilt:sh*.8+hang*5*(1-yay),look:mix(mix([.2,-.4],[.7,.9],hang),[1,-.1],Math.max(yay,S(t,7.3))),smile:mix(-.6,.9,yay),brow:mix(.4,.6,yay),angry:mix(-.5,1,hang)*(1-yay),open:yay*.45*Math.abs(sin(t*5)),
  L:[-30+sh,-110],bL:-1,frontL:1,R:mix(mix(ear,front,hang),ear,ring2),bR:-1,held:mobile(hang>.5&&ring2<.5?CORAL:LIME,mix(12,0,hang))})+
 (wk>0?person('rival',t,{x:rx,floor:900,s,off:1,look:[-.8,0],smile:1,open:.25+talk(t,7.8,8.8)*.7,brow:.6,bob:Math.abs(st_)*-12,feet:[[-42+st_*50,178-Math.max(0,st_)*26],[42-st_*50,178-Math.max(0,-st_)*26]],
  L:mix([-140,-20],[-150,-330+sin(t*13)*26],S(t,7.7)*(1-S(t,8.9))),bL:1,R:[120,-6],held:`<g transform="translate(0 150) scale(.8)">${toolbox(0,0)}</g>`}):'')},
a3(t){const sh=S(t,13.6),X=450;let n='';for(let i=0;i<14;i++){const a=10.6+i*.45,p=(t-a)/2.4;if(p>0&&p<1){const d=i%2?1:-1,x=450+d*(70+p*760),y=800-p*(150+(i*53)%230)+sin(p*9+i)*28,f=sin(t*24+i)*26;
  n+=`<g transform="translate(${x} ${y}) rotate(${d*8+sin(t*5+i)*8}) scale(${.6+cl(p*4)*.5})"><path d="M-40-8Q-80 ${-70-f} -112 ${-34-f} Q-88-4-40 14z" fill="${WHITE}" ${st(5)}/><path d="M40-8Q80 ${-70-f} 112 ${-34-f} Q88-4 40 14z" fill="${WHITE}" ${st(5)}/><rect x="-56" y="-31" width="112" height="62" rx="8" fill="${LIME}" ${st(5)}/><text y="17" text-anchor="middle" font-family="Manrope" font-weight="800" font-size="46" fill="${INK}">€</text></g>`}}
 return `<circle cx="450" cy="700" r="330" fill="#262922"/>`+
 person('dara',t,{x:X,floor:1090,s:.98,tilt:mix(-7,sin(t*9)*3,sh),look:mix([.1,1],[sin(t*3.2)*.9,-.7],S(t,12.9)),wide:t>12.9,smile:-.9,open:sh*.8,brow:mix(.1,1.3,sh),angry:-.9,
  L:mix([-96,-120],[-104,-352],sh),bL:1,frontL:1,R:mix([70,-128],[104,-352],sh),bR:-1,held:sh<.3?mobile(CORAL,-10):''})+
 `<rect x="-1400" y="850" width="3800" height="1600" fill="#3a3024"/><path d="M-1400 850H2400" ${st(8)} style="stroke:#77654a"/>`+n+(sh>.3?`<g transform="translate(450 890) scale(1.2 .8)">${mobile(CORAL,90)}</g>`:'')},
a4(t){const u=back(P(t,17.9,.6)),s=WIDE?1:1.75;return person('dara',t,{x:W/2,floor:H+(WIDE?250:420)*1+(1-u)*700,s,look:[sin(t*2)*.3,-1],smile:mix(-.1,1,S(t,18.6)),open:S(t,18.6)*.4,brow:1.2,wide:1,tilt:sin(t*3)*4,L:[-110,-30],R:mix([110,-30],[52,-262],S(t,18)*(1-S(t,18.7))),bR:-1})},
a5(t){const X=200,s=.86,joy=S(t,25.6),e=out(P(t,20.7,.8)),bk=t>27.3,hop=bk?-Math.abs(sin((t-27.3)*7))*30*(1-P(t,28.3,.9)):0;
 const ear=[104,-318],b=t>21.7&&t<23.2||t>24.9&&t<26.3,wv=t>21&&t<22.4;
 let sg='';for(let i=0;i<5;i++){const p=(t*.9+i/5)%1,k=b?1-p:p;sg+=`<circle cx="${350+k*150}" cy="${590-sin(k*3.14)*36}" r="${9+sin(p*3.14)*6}" fill="${LIME}" opacity="${bk?0:sin(p*3.14)*e}"/>`}
 return floor('#4141d6')+sg+person('aoife',t,{x:X,floor:900,s,scarf:1,bob:hop,look:[.8,.0],smile:mix(-.5,1,joy),brow:mix(.3,.7,joy),angry:-.7*(1-joy),open:Math.max(talk(t,23.4,24.6),talk(t,26.5,27.2),bk?.5:0),tilt:sin(t*2.5)*3,
  L:bk?[-140,-350+sin(t*14)*16]:[-110,-20],bL:1,R:ear,bR:-1,held:mobile(LIME,12)})+
 bot(t,{x:690+(1-e)*600,y:610,s:1,shadow:900,look:[-.7,.1],open:Math.max(talk(t,21.8,23.1),talk(t,25,26.2)),wave:wv||bk,happy:bk})},
a6(t){const X=430,s=1.05,bz=t>30.8&&t<31.3,th=S(t,31.5),pr=sin(t*7)*14*(1-th);let nt='';for(let i=0;i<3;i++){const p=((t-30)*.55+i/3)%1;nt+=`<g transform="translate(${505+p*110+sin(p*8)*16} ${330-p*170}) scale(1.3)" opacity="${sin(p*3.14)*(1-th)}"><ellipse rx="11" ry="8" fill="${INK}"/><path d="M9-2V-44l20 9" fill="none" ${st(6)}/></g>`}
 return floor('#dcd8c8')+pipe+toolbox(110,900)+`<g transform="translate(110 722) rotate(${bz?sin(t*70)*9:0}) scale(1.35)">${mobile(LIME)}</g>`+nt+
 person('dara',t,{x:X,floor:900,s,look:mix([.8,.2],[-.6,.2],pulse(t,31,32.4)),smile:1,open:th*.4,brow:.5+th*.5,tilt:sin(t*4)*3,bob:0,frontL:0,L:mix([-120,-20],[-165+sin(t*12)*16*th,-300],th),bL:1,R:loc(640,540+pr,X,900,s),bR:1,held:wrench})},
a7(t){const a=out(P(t,34.6,.7)),b=out(P(t,34.8,.7)),c=out(P(t,35,.8)),s=WIDE?1.05:.95,fl=WIDE?1010:1850,hop=k=>-Math.abs(sin((t-34.6)*4+k))*16,g=WIDE?[230,1690,1425,170]:[220,860,540,1640];
 return `<path d="M0 ${fl}H${W}V${H}H0z" fill="#4141d6"/><path d="M0 ${fl}H${W}" ${st()}/>`+
 person('dara',t,{x:g[0]-(1-a)*600,floor:fl,s,bob:hop(0),look:[.6,-.4],smile:1,open:.4,brow:.6,L:[-140,-345+sin(t*12)*24],bL:1,R:[112,-20],bR:-1})+
 person('aoife',t,{x:g[1]+(1-b)*600,floor:fl,s,off:1.3,bob:hop(1.2),look:[-.6,-.4],smile:1,open:.35,brow:.6,L:[-112,-20],R:[140,-345+sin(t*12+1)*24],bR:-1})+
 bot(t,{x:g[2],y:g[3]+(WIDE?(c-1)*400:(1-c)*700),s:WIDE?.6:.85,look:[WIDE?-.6:0,-.3],wave:1,happy:1})}};
const scenes=$$('.scene'),els=$$('[data-in]');
function seek(t){
 scenes.forEach((s,i)=>{const a=+s.dataset.s,on=t>=a&&t<+s.dataset.e+.5;s.style.visibility=on?'visible':'hidden';if(!on)return;
  const k=i?out(P(t,a,.5)):1;s.style.clipPath=k<1?`inset(${(1-k)*100}% 0 0 0)`:'none';$('#a'+(i+1)).innerHTML=SC['a'+(i+1)](t)});
 els.forEach(el=>{const x=P(t,+el.dataset.in,.45),o=el.dataset.out?1-P(t,+el.dataset.out,.1):1;el.style.opacity=cl(x*3)*o;
  if(el.dataset.fx)el.style.scale=.6+.4*back(x);else el.style.translate=`0 ${(1-out(x))*70}px`});
 $('#cnt').textContent='€'+(Math.round(260*(1-(1-P(t,13.6,1.6))**3))*100).toLocaleString('en-IE');
}
Promise.all([document.fonts.load('700 40px Manrope'),document.fonts.load('500 40px "DM Mono"')]).then(()=>{window.ready=1;
 if(Q.has('render'))return;const s=$('#stage');s.style.transformOrigin='0 0';(onresize=()=>s.style.transform=`scale(${Math.min(innerWidth/W,innerHeight/H)})`)();
 const t0=performance.now();(function l(){seek(((performance.now()-t0)/1000)%DUR);requestAnimationFrame(l)})()});
