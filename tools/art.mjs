// Illustration kit for the sample pictures. Everything is drawn in code, so no real child appears.
export const C = { ink:'#16294d', blue:'#1f5fa8', sky:'#bfe3f5', pale:'#e8f4fb', mari:'#f6b21b', pink:'#d93a5b', leaf:'#2f8f5b', leaf2:'#57b36f', board:'#1f3d34', wood:'#9a5a33', earth:'#c98a55', soil:'#a9683c', white:'#ffffff', grey:'#8fa3b8' };
const SK = ['#8d5a3b','#a86d47','#bf8259','#9c6240'];
const HAIR = '#1d1a24';
const line = (x1,y1,x2,y2,c,w)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const bend = (x1,y1,cx,cy,x2,y2,c,w)=>`<path d="M${x1} ${y1}L${cx} ${cy}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;

function head(y, {girl, skin, back, r=13, look=0, hair=HAIR, bun}) {
  let s = '';
  if (girl && !bun) for (const d of [-1,1]) s += `<path d="M${d*11} ${y+2}q${d*7} 9 ${d*4} 22" stroke="${hair}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M${d*14-5} ${y+20}l10 7v-7l-10 7z" fill="${C.pink}"/>`;
  if (bun) s += `<circle cx="${back?0:-9}" cy="${y-3}" r="9" fill="${hair}"/>`;
  s += `<rect x="-4" y="${y+8}" width="8" height="12" rx="3" fill="${skin}"/><circle cx="-13" cy="${y+1}" r="3" fill="${skin}"/><circle cx="13" cy="${y+1}" r="3" fill="${skin}"/>`;
  s += `<circle cy="${y}" r="${r}" fill="${skin}"/>`;
  if (back) return s + `<path d="M-${r+.6} ${y+3}a${r+.6} ${r+1.5} 0 1 1 ${2*r+1.2} 0q-${r} 9-${2*r+1.2} 0z" fill="${hair}"/>${girl&&!bun?`<path d="M0 ${y-14}V${y+6}" stroke="${skin}" stroke-width="1"/>`:''}`;
  s += girl||bun
    ? `<path d="M-${r+.6} ${y+2}a${r+.6} ${r+1} 0 1 1 ${2*r+1.2} 0q-3-9-13.6-11q-10.600 2-13.600 11z" fill="${hair}"/>`
    : `<path d="M-${r+.6} ${y}a${r+.6} ${r+1} 0 1 1 ${2*r+1.2} 0q-4-4-5-7q-9 4-18 1q-2 3-4.200 6z" fill="${hair}"/>`;
  s += `<circle cx="${-4.5+look}" cy="${y+2}" r="1.500" fill="${HAIR}"/><circle cx="${4.5+look}" cy="${y+2}" r="1.500" fill="${HAIR}"/><path d="M${-3.5+look} ${y+6.5}q3.500 3.500 7 0" stroke="#5b2b22" stroke-width="1.400" fill="none" stroke-linecap="round"/>`;
  if (girl||bun) s += `<circle cx="${look}" cy="${y-3}" r="1.300" fill="${C.pink}"/>`;
  return s;
}

const ARMS = {
  stand:[[-15,-52,-16,-39],[15,-52,16,-39]], wave:[[-15,-52,-16,-39],[21,-70,24,-90]], up:[[-20,-74,-18,-96],[20,-74,18,-96]],
  namaste:[[-17,-50,-2,-55],[17,-50,2,-55]], salute:[[-15,-52,-16,-39],[24,-72,10,-86]], front:[[-15,-50,-8,-45],[15,-50,8,-45]],
  run:[[-21,-52,-15,-41],[20,-54,26,-66]], reach:[[-13,-50,12,-46],[20,-56,32,-50]], lezim:[[-23,-50,-14,-58],[23,-50,14,-58]], out:[[-24,-62,-38,-66],[24,-62,38,-66]],
};
// origin = feet, about 96 units tall
export function child(x,y,s=1,o={}) {
  const {pose='stand',girl=false,sk=0,back=false,flip=false,shirt='#9fd0ee',low=C.ink,sit=false,legs='stand'} = o;
  const skin = SK[sk%4]; let g='';
  const arms = ARMS[pose];
  const arm = ([ex,ey,hx,hy],d)=>bend(d*10,-64,ex,ey,hx,hy,skin,6)+line(d*10,-64,d*10+(ex-d*10)*.6,-64+(ey+64)*.6,shirt,8.5);
  if (sit) {
    g += `<path d="M-22-28q22-16 44 0q4 10-6 12h-32q-10-2-6-12z" fill="${low}"/>`+bend(-18,-22,-4,-17,10,-17,skin,6)+bend(18,-22,4,-15,-10,-15,skin,6);
  } else if (legs==='run') {
    g += bend(-3,-30,-12,-18,-26,-20,skin,6.5)+bend(4,-30,18,-22,14,-4,skin,6.5)+`<ellipse cx="-28" cy="-21" rx="4" ry="6" fill="${HAIR}"/><ellipse cx="17" cy="-2.500" rx="7" ry="3.500" fill="${HAIR}"/>`;
  } else if (legs==='lunge') {
    g += bend(-3,-30,-14,-18,-18,-3,skin,6.5)+bend(4,-30,17,-20,18,-3,skin,6.5)+`<ellipse cx="-20" cy="-2" rx="7" ry="3.500" fill="${HAIR}"/><ellipse cx="21" cy="-2" rx="7" ry="3.500" fill="${HAIR}"/>`;
  } else g += line(-5,-28,-5,-5,skin,6.5)+line(5,-28,5,-5,skin,6.5)+`<ellipse cx="-6" cy="-2" rx="6" ry="3.500" fill="${HAIR}"/><ellipse cx="6" cy="-2" rx="6" ry="3.500" fill="${HAIR}"/>`;
  if (!sit) g += girl ? `<path d="M-11-44h22l7 23q-18 5-36 0z" fill="${low}"/>` : `<path d="M-12-45h24l2 22h-12l-2-9-2 9h-12z" fill="${low}"/>`;
  const armsSvg = arm(arms[0],-1)+arm(arms[1],1);
  if (back) g += armsSvg;
  g += `<path d="M-13-62q0-7 8-7h10q8 0 8 7v21h-26z" fill="${shirt}"/>`;
  if (girl) g += `<path d="M-8-69v12h16v-12h3v28h-22v-28z" fill="${low}"/>`; else if(!back) g+=`<path d="M0-66V-43" stroke="#ffffff" stroke-width="1" opacity=".7"/>`;
  if (!back) g += armsSvg;
  g += head(-83,{girl,skin,back,look:o.look||0});
  if (o.extra) g += o.extra;
  return `<g transform="translate(${x} ${y+(sit?16*s:0)}) scale(${flip?-s:s} ${s})">${g}</g>`;
}
export function adult(x,y,s=1,o={}) {
  const {woman=true,sk=1,pose='stand',cloth=C.pink,trim=C.mari,flip=false,hair=HAIR,extra='',lower='#4b5a73'}=o; const skin=SK[sk%4]; let g='';
  const P={stand:[[-20,-88,-17,-66],[20,-88,17,-66]],point:[[-20,-88,-17,-66],[34,-104,54,-116]],namaste:[[-20,-86,-2,-94],[20,-86,2,-94]],salute:[[-20,-88,-17,-66],[28,-112,10,-131]],serve:[[-20,-88,-8,-76],[28,-88,44,-74]]}[pose];
  const arm=([ex,ey,hx,hy],d)=>bend(d*13,-108,ex,ey,hx,hy,skin,7.5)+line(d*13,-108,d*13+(ex-d*13)*.65,-108+(ey+108)*.65,woman?trim:cloth,10);
  if (woman) {
    g+=`<ellipse cx="-7" cy="-2" rx="8" ry="4" fill="${HAIR}"/><ellipse cx="8" cy="-2" rx="8" ry="4" fill="${HAIR}"/><path d="M-14-76h28q9 40 8 72q-22 6-44 0q-1-32 8-72z" fill="${cloth}"/><path d="M-22-11q22 6 44 0v7q-22 6-44 0z" fill="${trim}"/><path d="M0-76q7 36 3 70" stroke="#ffffff" stroke-width="2" opacity=".3" fill="none"/>`;
    g+=`<path d="M-16-106q0-8 9-8h14q9 0 9 8v32h-32z" fill="${trim}"/><path d="M14-114q3 1 2 9l-5 30h-27l1-14z" fill="${cloth}"/>`;
  } else {
    g+=line(-7,-66,-8,-8,lower,13)+line(7,-66,8,-8,lower,13)+`<ellipse cx="-10" cy="-2" rx="9" ry="4" fill="${HAIR}"/><ellipse cx="10" cy="-2" rx="9" ry="4" fill="${HAIR}"/><path d="M-17-106q0-8 9-8h16q9 0 9 8v44h-34z" fill="${cloth}"/><path d="M0-110v46" stroke="#16294d" opacity=".25" stroke-width="1.500"/>`;
  }
  g+=arm(P[0],-1)+arm(P[1],1)+head(-128,{skin,bun:woman,r:13.5,hair})+extra;
  return `<g transform="translate(${x} ${y}) scale(${flip?-s:s} ${s})">${g}</g>`;
}
export const tree=(x,y,s=1,a=C.leaf,b=C.leaf2)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 0q5-50 0-95h18q-5 45 0 95z" fill="${C.wood}"/><path d="M0-70L-28-104M2-76L30-108" stroke="${C.wood}" stroke-width="7" stroke-linecap="round"/><g fill="${a}"><circle cx="-38" cy="-118" r="34"/><circle cx="36" cy="-120" r="36"/><circle cy="-148" r="46"/><circle cx="0" cy="-108" r="34"/></g><g fill="${b}"><circle cx="-14" cy="-160" r="24"/><circle cx="-46" cy="-126" r="15"/><circle cx="36" cy="-134" r="18"/></g></g>`;
export const flag=(x,y,h=260,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-34 0h68v-12h-68zM-24-12h48v-12h-48z" fill="${C.white}" stroke="${C.grey}" stroke-width="1"/><path d="M0-24V${-h}" stroke="#dfe7ee" stroke-width="6"/><circle cy="${-h-3}" r="5" fill="${C.mari}"/><g transform="translate(3 ${-h+4})"><path d="M0 0q24-7 45 0t45 0v20q-24 7-45 0t-45 0z" fill="#ff9933"/><path d="M0 20q24-7 45 0t45 0v20q-24 7-45 0t-45 0z" fill="#fff"/><path d="M0 40q24-7 45 0t45 0v20q-24 7-45 0t-45 0z" fill="#138808"/><circle cx="45" cy="30" r="8" fill="none" stroke="#000080" stroke-width="1.500"/>${Array.from({length:12},(_,i)=>`<path d="M45 30L${(45+8*Math.cos(i*Math.PI/6)).toFixed(1)} ${(30+8*Math.sin(i*Math.PI/6)).toFixed(1)}" stroke="#000080" stroke-width=".6"/>`).join('')}</g></g>`;
export const cloud=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".9"><ellipse rx="56" ry="15"/><circle cx="-18" cy="-12" r="19"/><circle cx="13" cy="-18" r="25"/></g>`;
export const hills=(w,y,a='#8cc9a0',b='#6bb486')=>`<path d="M0 ${y}V${y-70}Q${w*.1} ${y-150} ${w*.24} ${y-90}T${w*.5} ${y-100}T${w*.76} ${y-130}T${w} ${y-60}V${y}z" fill="${a}"/><path d="M0 ${y}V${y-20}Q${w*.18} ${y-100} ${w*.36} ${y-40}T${w*.7} ${y-50}T${w} ${y-30}V${y}z" fill="${b}"/>`;
const txt=(x,y,t,size,fill,extra='')=>`<text x="${x}" y="${y}" font-family="'Shala Sign'" font-size="${size}" fill="${fill}" text-anchor="middle" ${extra}>${t}</text>`;
const LET=['अ','आ','इ','ई','उ','ऊ','ए','ऐ','ओ','औ','क','ख','ग','घ'];
// school block, origin bottom-centre, 760 wide
export function school(x,y,s=1,name='जि. प. प्राथमिक शाळा',place='') {
  const win=(wx)=>`<g transform="translate(${wx} -128)"><rect width="66" height="62" fill="${C.ink}"/><path d="M4 4h28v54h-28zM34 4h28v54h-28z" fill="#335a8f"/><path d="M4 22h58M4 40h58" stroke="${C.ink}" stroke-width="2.500"/><rect x="-5" y="62" width="76" height="6" fill="${C.white}"/></g>`;
  const door=(dx)=>`<g transform="translate(${dx} 0)"><rect y="-136" width="62" height="136" fill="${C.ink}"/><rect x="4" y="-132" width="26" height="132" fill="${C.leaf}"/><rect x="32" y="-132" width="26" height="132" fill="#277a4d"/><circle cx="27" cy="-64" r="2.500" fill="${C.mari}"/><circle cx="35" cy="-64" r="2.500" fill="${C.mari}"/></g>`;
  let w=`<rect x="-380" y="-178" width="760" height="178" fill="#fff3c9"/><rect x="-380" y="-58" width="760" height="58" fill="${C.blue}"/><rect x="-380" y="-64" width="760" height="6" fill="${C.pink}"/>`;
  w+=[-366,-332,-298,-204,-170,-136,104,138,172,278,312,346].map((px,i)=>`<g transform="translate(${px} -48)"><rect width="29" height="36" rx="2" fill="${[C.mari,'#fff','#ffb3c1','#bfe8c9'][i%4]}"/>${txt(14.5,27,LET[i],22,C.ink)}</g>`).join('');
  w+=win(-362)+door(-272)+win(-190)+win(124)+door(210)+win(292);
  // porch
  w+=`<rect x="-100" y="-178" width="200" height="178" fill="#ffe394"/><rect x="-46" y="-132" width="92" height="132" fill="${C.ink}"/><rect x="-41" y="-127" width="40" height="127" fill="#335a8f"/><rect x="1" y="-127" width="40" height="127" fill="#2b4e80"/>`;
  w+=`<path d="M-410-178h820l-36-62h-748z" fill="${C.pink}"/>`+Array.from({length:19},(_,i)=>`<path d="M${-396+i*44}-178l${(198-i*22)*.09} -62" stroke="#b92747" stroke-width="3"/>`).join('')+`<rect x="-412" y="-182" width="824" height="9" fill="#a82242"/>`;
  w+=`<path d="M-132-180V-262L0-312L132-262V-180z" fill="#ffe394"/><path d="M-146-256L0-312L146-256" stroke="${C.blue}" stroke-width="12" fill="none" stroke-linejoin="round" stroke-linecap="round"/><rect x="-122" y="-246" width="244" height="58" rx="3" fill="${C.blue}"/>${txt(0,place?-221:-208,name,place?20:23,'#fff')}${place?txt(0,-197,place,20,C.mari):''}`;
  for(const px of [-96,84]) w+=`<rect x="${px}" y="-180" width="12" height="180" fill="#fff"/><rect x="${px-3}" y="-10" width="18" height="10" fill="${C.blue}"/>`;
  w+=`<path d="M-118 0h236v9h-236zM-134 9h268v9h-268z" fill="#d6dfe6"/><rect x="-392" y="0" width="276" height="8" fill="#d6dfe6"/><rect x="116" y="0" width="276" height="8" fill="#d6dfe6"/>`;
  return `<g transform="translate(${x} ${y-18*s}) scale(${s})">${w}</g>`;
}
const bunting=(y,w=1200)=>{let s=`<path d="M0 ${y}Q${w/4} ${y+50} ${w/2} ${y}T${w} ${y}" stroke="${C.ink}" stroke-width="2" fill="none"/>`;for(let i=0;i<30;i++){const t=(i+.5)/30,x=t*w,l=(t*2)%1,yy=y+(t<.5?1:-1)*100*l*(1-l)*1;s+=`<path d="M${x-13} ${yy}h26l-13 28z" fill="${[C.mari,C.pink,C.leaf,C.blue][i%4]}"/>`}return s};
const ground=(y,c='#e5b27c')=>`<rect y="${y}" width="1200" height="${900-y}" fill="${c}"/>`;
const svg=(b,w=1200,h=900)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" fill="none">${b}</svg>`;
const skybg=(c=C.sky)=>`<rect width="1200" height="900" fill="${c}"/>`;
const room=(wall='#dff0f8',dado=C.blue)=>`<rect width="1200" height="900" fill="${wall}"/><rect y="430" width="1200" height="180" fill="${dado}"/><rect y="422" width="1200" height="10" fill="${C.mari}"/><rect y="610" width="1200" height="290" fill="#d9a871"/><path d="M0 680h1200M0 770h1200" stroke="#c18f58" stroke-width="3"/>`;

export const scenes = {
  school:()=>svg(skybg()+cloud(210,150,1.3)+cloud(930,110,1.6)+hills(1200,640)+ground(620)+tree(110,690,1.9)+tree(1110,680,1.7)+school(600,690,1.18,'जि. प. प्राथमिक शाळा')+flag(980,800,420,1.1)+child(330,800,1.35,{pose:'wave',girl:true})+child(420,820,1.35,{sk:2})+child(700,810,1.35,{legs:'run',pose:'run',sk:3})+child(790,830,1.35,{legs:'run',pose:'run',girl:true,sk:1})),
  flag:()=>svg(skybg('#cdeaf7')+cloud(900,130,1.5)+hills(1200,600)+ground(580)+tree(90,620,1.7)+school(330,620,.78)+bunting(60)+flag(760,720,560,1.25)+adult(640,740,1.35,{pose:'salute',cloth:C.leaf,trim:C.mari})+adult(900,740,1.35,{woman:false,pose:'salute',cloth:'#ffffff',sk:3})
    +[0,1,2,3,4,5,6,7].map(i=>child(120+i*140,870,1.55,{pose:'salute',girl:i%2==0,sk:i,back:false})).join('')),
  classroom:()=>svg(room()+`<rect x="250" y="90" width="620" height="310" rx="6" fill="${C.wood}"/><rect x="266" y="106" width="588" height="278" fill="${C.board}"/>${txt(560,190,'आजचा पाठ : पाणी',50,'#fff')}<path d="M330 320q40-60 80 0t80 0t80 0" stroke="#bfe3f5" stroke-width="6"/><path d="M660 330q-36-44 0-96q36 52 0 96z" stroke="#bfe3f5" stroke-width="6"/><path d="M730 290h70m-20-16l20 16l-20 16" stroke="${C.mari}" stroke-width="6"/>`
    +[['अ',60,90,C.mari],['आ',150,90,'#fff'],['इ',60,200,'#ffb3c1'],['ई',150,200,'#bfe8c9'],['१',60,310,'#bfe8c9'],['२',150,310,C.mari]].map(([l,x,y,c])=>`<rect x="${x-34}" y="${y}" width="72" height="88" rx="4" fill="${c}"/>${txt(x+2,y+64,l,54,C.ink)}`).join('')
    +`<rect x="930" y="100" width="220" height="250" fill="${C.ink}"/><rect x="940" y="110" width="95" height="230" fill="#9ed6ef"/><rect x="1045" y="110" width="95" height="230" fill="#9ed6ef"/><path d="M940 340v-60q50-50 95-10v70zM1045 340v-70q40-40 95 0v70z" fill="${C.leaf2}"/>`
    +adult(960,660,2.2,{pose:'point',flip:true,cloth:C.mari,trim:C.pink})
    +[0,1,2,3,4].map(i=>child(130+i*190,770,1.9,{sit:true,back:true,girl:i%2==1,sk:i,pose:i==3?'wave':'front'})).join('')+[0,1,2,3,4,5].map(i=>child(60+i*210,910,2.2,{sit:true,back:true,girl:i%2==0,sk:i+1,pose:i==1?'up':'front'})).join('')),
  trees:()=>svg(skybg('#c9e8f2')+cloud(260,140,1.5)+cloud(820,100,1.2)+hills(1200,600,'#7fc597','#55a873')+ground(570,'#8fca84')+`<path d="M0 760Q600 690 1200 770V900H0z" fill="${C.soil}"/>`+tree(1090,620,2)+tree(80,600,1.5)
    +[330,640,930].map((x,i)=>`<ellipse cx="${x}" cy="805" rx="62" ry="17" fill="#7c4625"/><path d="M${x} 800v-${90+i*16}" stroke="#3b7d46" stroke-width="7"/><path d="M${x} ${752-i*6}q-44-8-46-40q40 2 46 40zM${x} ${738-i*8}q44-10 46-42q-40 2-46 42zM${x} ${716-i*14}q-26-20-10-50q28 20 10 50z" fill="${C.leaf}"/>`).join('')
    +child(230,830,2.1,{girl:true,pose:'reach'})+child(450,830,2.1,{pose:'reach',flip:true,sk:2})+child(770,850,2.1,{pose:'reach',flip:true,sk:3,extra:`<g transform="translate(34 -52)"><path d="M-9 0h20v20h-20z" fill="${C.pink}"/><path d="M10 6l15-10" stroke="${C.pink}" stroke-width="4"/><path d="M26-3q10 6 12 30" stroke="#7cc4e6" stroke-width="2.500" stroke-dasharray="4 4"/></g>`})+adult(1040,860,1.9,{woman:false,cloth:'#fff',sk:0})),
  sports:()=>svg(skybg()+cloud(300,130,1.6)+cloud(1000,170,1.2)+hills(1200,520)+tree(60,540,1.5)+tree(1130,540,1.5)+ground(500,'#dd9c62')+bunting(40)
    +[590,680,770,860].map(y=>`<path d="M0 ${y}H1200" stroke="#fff" stroke-width="6" opacity=".85"/>`).join('')
    
    +[[170,530,.9],[270,530,.9],[370,530,.9],[640,530,.9],[740,530,.9]].map(([x,y,s],i)=>child(x,y,s*1.1,{pose:'up',girl:i%2==0,sk:i})).join('')
    +child(300,668,1.9,{legs:'run',pose:'run',girl:true,sk:1,shirt:C.mari})+child(560,758,2.05,{legs:'run',pose:'run',sk:2,shirt:C.pink})+child(860,720,2,{legs:'run',pose:'up',girl:true,sk:0,shirt:'#8ed3a2'})+child(200,850,2.2,{legs:'run',pose:'run',sk:3})),
  meal:()=>svg(room('#fdf0c4',C.leaf)+`<rect x="60" y="90" width="250" height="260" fill="${C.ink}"/><rect x="72" y="102" width="226" height="236" fill="#9ed6ef"/><path d="M72 338v-70q60-60 120-10t106 0v80z" fill="${C.leaf2}"/><rect x="820" y="110" width="300" height="220" rx="4" fill="#fff"/>${txt(970,170,'आजचा आहार',40,C.pink)}${txt(970,230,'भात · वरण',34,C.ink)}${txt(970,285,'भाजी · केळी',34,C.ink)}`
    +`<path d="M0 640h1200v90H0z" fill="${C.pink}" opacity=".85"/><path d="M0 655h1200M0 715h1200" stroke="${C.mari}" stroke-width="6"/>`
    +[0,1,2,3,4].map(i=>child(130+i*170,690,2,{sit:true,pose:'front',girl:i%2==0,sk:i})).join('')
    +[0,1,2,3,4].map(i=>`<g transform="translate(${130+i*170} 776)"><ellipse rx="64" ry="21" fill="#9fb0bf"/><ellipse rx="56" ry="16" cy="-2" fill="#d6dfe6"/><ellipse cx="-16" cy="-7" rx="24" ry="10" fill="#fff"/><ellipse cx="22" cy="-8" rx="16" ry="7" fill="${C.mari}"/><ellipse cx="12" cy="4" rx="14" ry="5" fill="${C.leaf}"/></g>`).join('')
    +adult(1040,800,2.3,{pose:'serve',flip:true,cloth:C.blue,trim:C.mari,extra:`<g transform="translate(44 -66)"><path d="M-20 0h40l-5 26h-30z" fill="#b9c6d1"/><path d="M-20 0q20-32 40 0" stroke="#8fa3b8" stroke-width="3" fill="none"/></g>`})),
  reading:()=>svg(skybg('#d6eef8')+hills(1200,560,'#9ad3ab','#77bd8f')+ground(540,'#9fd08f')+tree(600,720,4.1)+`<ellipse cx="600" cy="770" rx="520" ry="100" fill="#7fbb74"/>`
    +[[220,800,0],[400,850,1],[790,850,0],[980,800,1]].map(([x,y,g],i)=>child(x,y,2.1,{sit:true,pose:'front',girl:!!g,sk:i})+`<g transform="translate(${x} ${y-72})"><path d="M0 8L-34-4v36l34 12l34-12v-36z" fill="#fff"/><path d="M0 8V44L-34 32V-4z" fill="${[C.pink,C.mari,C.blue,C.leaf][i]}"/><path d="M0 8V44L34 32V-4z" fill="${[C.pink,C.mari,C.blue,C.leaf][i]}" opacity=".82"/></g>`).join('')
    +adult(600,830,2,{pose:'namaste',cloth:C.pink,trim:C.mari,extra:`<g transform="translate(0 -96)"><path d="M0 0l-24-7v26l24 7l24-7v-26z" fill="${C.blue}"/><path d="M0 0v26" stroke="#fff" stroke-width="2"/></g>`})),
  digital:()=>svg(room('#e6f0fa','#2b4e80')+`<rect x="320" y="70" width="560" height="330" rx="12" fill="#1a2233"/><rect x="336" y="86" width="528" height="298" fill="#0d3b66"/><circle cx="600" cy="235" r="46" fill="${C.mari}"/>`
    +[[92,14,'#9ed6ef'],[140,20,C.pink],[196,26,C.leaf2]].map(([r,s,c],i)=>`<ellipse cx="600" cy="235" rx="${r+20}" ry="${r*.58}" stroke="#7fa6c9" stroke-width="2"/><circle cx="${600+(i%2?-1:1)*(r+20)*.8}" cy="${235+(i%2?-1:1)*r*.58*.6}" r="${s*.75}" fill="${c}"/>`).join('')+txt(600,124,'आपली सूर्यमाला',34,'#fff')
    +`<rect x="60" y="120" width="180" height="230" rx="4" fill="#fff"/>${txt(150,190,'२ × ३',44,C.pink)}${txt(150,250,'= ६',44,C.blue)}${txt(150,315,'गणित',34,C.leaf)}<rect x="960" y="120" width="180" height="230" rx="4" fill="${C.mari}"/>${txt(1050,215,'A B C',48,C.ink)}${txt(1050,290,'क ख ग',48,C.ink)}`
    +adult(200,690,2.15,{woman:false,pose:'point',cloth:'#cfe5f7',sk:2})
    +[0,1,2,3].map(i=>child(430+i*190,760,1.95,{sit:true,back:true,girl:i%2==0,sk:i,pose:i==2?'wave':'front'})).join('')+[0,1,2,3,4].map(i=>child(150+i*230,905,2.25,{sit:true,back:true,girl:i%2==1,sk:i+2,pose:i==3?'up':'front'})).join('')),
  lezim:()=>svg(`<rect width="1200" height="900" fill="#7a1f3d"/><path d="M0 0h1200v90Q1050 170 900 90T600 90T300 90T0 90z" fill="${C.mari}"/><path d="M0 0q150 340 20 680H0zM1200 0q-150 340-20 680h20z" fill="${C.pink}"/>`
    +Array.from({length:25},(_,i)=>`<circle cx="${i*50}" cy="${112+Math.abs(Math.sin(i*Math.PI/6))*34}" r="15" fill="${i%2?'#ff8c1a':'#ffd23f'}"/>`).join('')+txt(600,275,'वार्षिक स्नेहसंमेलन',84,'#ffe394')
    +`<rect y="680" width="1200" height="220" fill="${C.wood}"/><path d="M0 680h1200" stroke="#6f3d20" stroke-width="10"/><path d="M0 760h1200M0 830h1200" stroke="#84491f" stroke-width="3"/>`
    +[0,1,2,3,4].map(i=>child(200+i*200,i%2?800:740,2.75,{pose:'lezim',legs:'lunge',girl:i%2==0,sk:i,shirt:i%2?'#fff':C.mari,low:i%2?C.pink:C.leaf,extra:`<path d="M-18-58h36" stroke="#e9c48f" stroke-width="5" stroke-linecap="round"/><path d="M-17-58q17 30 34 0" stroke="#f1f1f1" stroke-width="2.500" stroke-dasharray="3 2.500"/>`+(i%2?`<path d="M-15-90q2-14 15-14t15 14q-15-7-30 0z" fill="${C.mari}"/>`:'')})).join('')),
};
export const avatar=(o)=>{const bg=o.bg;return svg(`<rect width="400" height="400" fill="${bg}"/>`+`<g transform="translate(0 0)">${adult(200,770,4.4,o)}</g>`,400,400)};
// wide hero scene, painted name comes from the school file
export const hero=(name,place)=>`<svg class="scene" viewBox="0 0 1600 560" preserveAspectRatio="xMidYMax slice" fill="none" aria-hidden="true">${hills(1600,440,'#9fd6b2','#77bf90')}<rect y="425" width="1600" height="135" fill="#e5b27c"/><path d="M640 560Q720 470 770 440h60q50 30 130 120z" fill="#f1cda1"/>${tree(150,470,1.9)}${tree(1470,470,2)}${tree(340,450,1.2)}${school(800,470,1.08,name,place)}${flag(1290,520,400,.95)}${child(300,535,1.15,{girl:true,legs:'run',pose:'run',sk:1})}${child(410,545,1.15,{legs:'run',pose:'run',sk:2})}${child(600,530,1.1,{pose:'wave',girl:true,sk:0})}${child(660,535,1.1,{sk:3})}${adult(935,520,1.02,{pose:'namaste',cloth:C.leaf,trim:C.mari})}${child(1010,535,1.1,{pose:'namaste',girl:true,sk:2})}${child(1130,540,1.1,{pose:'up',sk:1})}</svg>`;
