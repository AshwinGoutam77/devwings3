import { G, O, P, R, at, bar, chip, cyl, dash, done, dots, ghost, ic, motion, person, screen, sheet, svg, tile } from "./kit";
import type { IconName } from "./icons";

/* Drawings made for one section each: the homepage and the Startups page. */

/* ---------- Startups: get stuck (240 x 150) ---------- */

export const quote = ()=>svg(204,150,R(58,12,132,134,10,'#e6efe3')+sheet(54,6,132,136)+bar(68,22,48,'full',0,7)+[0,1,2,3].map(k=>{const y=44+k*18;return k==1||k==3?dash(68,y-3,104,12,4,4+k,'#f6fde2','#8db830'):bar(68,y,54,'mid',k)+bar(148,y,22,'full',k)}).join('')+P('M68 118h104','mid',1.5)+bar(68,126,30,'soft',2)+bar(140,125,32,'full',3,7)+tile(170,62,'Search',6),'',26);

export const cofounder = ()=>svg(204,150,screen(84,8,72,56,13)+bar(94,30,34,'full',0)+bar(94,42,52,'mid',1)+bar(94,52,28,'soft',2)+P('M78 92v-22q0-10 10-10','line',1.5,'dr',1)+dots('M162 92v-22q0-10-10-10',2)+person(78,121,1.35,'full','pp',1)+ghost(162,121,1.35,3)+P('M36 146h168','mid',2)+tile(176,92,'Compass',7),'',26);

export const nearly = ()=>svg(204,150,screen(40,8,160,136)+bar(54,34,40,'mid',0,6)+R(54,48,132,10,5,'soft')+R(54,48,112,10,5,'full','gx',1)+dash(168,48,18,10,5,5,'#f6fde2','#8db830')+R(54,70,38,30,5,'soft','up',2)+R(101,70,38,30,5,'soft','up',3)+dash(148,70,38,30,5,4)+bar(60,78,20,'full',3)+bar(107,78,20,'full',4)+bar(60,88,26,'mid',3)+bar(107,88,26,'mid',4)+dash(54,112,70,18,9,6,'#f6fde2','#8db830')+tile(100,104,'MousePointer2',7,36),'',26);

export const traction = ()=>svg(204,150,screen(40,8,160,136)+[26,34,30,44,40,52].map((h,k)=>R(56+k*22,128-h,13,h,3,k==5?'lime':'soft','up',k)).join('')+P('M56 98C84 96 92 84 112 80S150 66 172 46','full',2.5,'dr',3)+O(173,45,5.5,'white','pp',7,'stroke="#367f23" stroke-width="2.5"')+bar(54,32,44,'full',0,6)+tile(20,56,'Target',7),'',14);
/* ---------- Startups: how we help (480 x 360) ---------- */

export const scope = ()=>svg(480,360,screen(40,24,400,300,24)+bar(64,66,96,'full',0,9)+bar(64,84,150,'soft',1,7)+R(64,112,76,92,8,'white','pp',1,'stroke="#8fb585" stroke-width="2"')+bar(74,124,34,'mid',2,7)+R(74,140,56,34,5,'soft','up',2)+bar(74,184,40,'full',3,9)+P('M144 158h28','full',2.5,'dr',3)+P('M166 152l7 6-7 6','full',2.5,'dr',4)+R(178,104,96,110,10,'lime','pp',4)+bar(190,118,46,'ink',5,8)+R(190,134,72,42,6,'white','up',5)+bar(190,188,54,'ink',6,11)+P('M118 210v30q0 10 10 10h22','line',2,'dr',5)+R(156,232,92,56,8,'white','pp',5,'stroke="#8fb585" stroke-width="2"')+done(174,250,6,7)+bar(188,247,46,'mid',6,6)+done(174,270,7,7)+bar(188,267,36,'mid',7,6)+P('M226 218v12','line',2,'dr',6)+dots('M300 66v240',4,'#9fbf95',2)+[0,1,2].map(k=>dash(322,92+k*66,94,50,8,7+k)+R(334,108+k*66,40,6,3,'#dbe8d6','fd',7+k)+R(334,121+k*66,62,6,3,'#eaf2e7','fd',7+k)).join('')+tile(248,86,'Star',8,46));

export const foundation = ()=>svg(480,360,P('M158 164v50M240 164v50M322 164v50','line',2,'dr',3)+P('M158 250v34M240 250v34M322 250v34','line',2,'dr',5)+dots('M404 232h-40',7,'#9fbf95',2)+screen(110,24,260,142,20)+R(110.8,45,50,120,0,'soft')+bar(122,58,26,'full',1,7)+bar(122,74,20,'mid',2,6)+bar(122,88,24,'mid',3,6)+R(174,58,182,44,7,'mid','up',1)+bar(186,70,66,'full',2,8)+bar(186,85,44,'white',3,6)+R(174,112,85,42,7,'soft','up',2)+R(271,112,85,42,7,'soft','up',3)+([['Users',138],['Plug',220],['CreditCard',302]] as const).map(([n,x],k)=>chip(x,210,n,4+k,40)).join('')+R(96,284,288,58,14,'ink','up',4)+[0,1,2].map(k=>G(at(134+k*82,300,`<path d="M0 0v22a24 6 0 0 0 48 0v-22" fill="#1f4a2d"/><ellipse cx="24" cy="0" rx="24" ry="6" fill="${k==1?'#C2F440':'#7db65f'}"/><path d="M0 11a24 6 0 0 0 48 0" stroke="#7db65f" stroke-width="1.5"/>`),'up',6+k)).join('')+dash(404,204,54,54,10,8,'#fff')+G(ic('Plus',421,221,20),'pp',9));

export const build = ()=>svg(480,360,screen(40,24,400,300,24)+P('M84 88h312','soft',6,'')+P('M84 88h208','full',6,'dr',1)+[0,1,2,3].map(k=>k<2?done(84+k*104,88,2+k*2,13):k==2?G(O(292,88,14,'lime')+O(292,88,5,'ink'),'pp',6):O(396,88,12,'white','pp',7,'stroke="#a3c49a" stroke-width="2"')).join('')+[0,1,2].map(k=>bar(62+k*104,112,44,k==2?'full':'mid',3+k,6)).join('')+bar(374,112,44,'soft',6,6)+R(62,140,214,160,8,'deep','up',2)+([[0,40,'lime'],[14,76,'#7db65f'],[14,52,'#fff'],[28,90,'#7db65f'],[28,46,'lime'],[14,64,'#fff'],[0,34,'#7db65f']] as const).map(([x,w,c],k)=>bar(80+x,158+k*18,w,c,3+k,6)).join('')+R(296,140,122,74,10,'white','pp',6,'stroke="#8fb585" stroke-width="2"')+person(320,176,.62,'full','pp',7)+bar(342,162,58,'mid',7,6)+bar(342,176,42,'soft',8,6)+done(348,196,9,8)+R(296,226,122,74,10,'soft','pp',8)+person(320,262,.62,'#7db65f','pp',9)+bar(342,248,48,'white',9,6)+bar(342,262,60,'white',10,6)+done(348,282,11,8)+tile(236,262,'GitPullRequest',9,48));

export const grow = ()=>svg(480,360,screen(40,24,400,300,24)+[0,1,2].map(k=>R(62+k*88,64,78,48,8,k==2?'mid':'soft','up',k)+bar(72+k*88,76,30,'full',2+k,7)+bar(72+k*88,92,46,'white',3+k,6)).join('')+`<path d="M62 286V248C108 244 122 226 158 222S214 186 250 176 290 150 314 138V286z" fill="#e6efe3"${motion('fd',4)}/>`+[0,1,2,3].map(k=>`<path d="M62 ${150+k*45}h252" stroke="#eaf2e7" stroke-width="1.5"/>`).join('')+P('M62 248C108 244 122 226 158 222S214 186 250 176 290 150 314 138','full',4,'dr',3)+O(314,138,8,'white','pp',8,'stroke="#367f23" stroke-width="4"')+R(336,64,82,104,10,'lime','pp',7)+bar(348,78,38,'ink',8,8)+R(348,94,58,40,6,'white','up',8)+bar(348,146,46,'ink',9,8)+R(336,180,82,106,10,'soft','up',6)+[0,1,2].map(k=>G(ic('Star',346+k*22,192,18,'full',2),'pp',8+k)).join('')+bar(346,222,58,'white',8,7)+bar(346,238,42,'white',9,7)+bar(346,262,50,'full',10,9)+tile(272,196,'TrendingUp',9,48));
/* ---------- Startups: four discussions puzzle ---------- */
const knob=(dx: number,dy: number,o: number)=>{const g=13,l=95-g;return`l${dx*l} ${dy*l}a27 27 0 1 ${o} ${dx*2*g} ${dy*2*g}l${dx*l} ${dy*l}`};
const N=2;
const flat=(dx: number,dy: number)=>`l${dx*190} ${dy*190}`;
const pc=(x: number,y: number,s: number[])=>`M${x} ${y}`+[[1,0],[0,1],[-1,0],[0,-1]].map(([a,b],i)=>s[i]==N?flat(a,b):knob(a,b,s[i])).join('')+'z';

export const puzzle = ()=>svg(440,440,
`<g class="pz pz1" data-pz="0"><path d="${pc(30,30,[N,1,0,N])}" fill="#c9e2b9"/>${person(84,126,1.7,'#367f23','',0)}<g class="pp" style="--i:7"><path d="M126 52h52a10 10 0 0 1 10 10v26a10 10 0 0 1-10 10h-32l-12 12v-12h-8a10 10 0 0 1-10-10V72a10 10 0 0 1 10-10z" fill="#fff"/><path d="M152 62v15" stroke="#367f23" stroke-width="5" stroke-linecap="round"/><circle cx="152" cy="87" r="3" fill="#367f23"/></g></g>
<g class="pz pz2" data-pz="1"><path d="${pc(220,30,[N,N,1,0])}" fill="#10241a"/>${[[276,76,34],[314,76,34],[352,76,34],[295,104,34],[333,104,34]].map(([x,y,w],i)=>R(x,y,w,24,5,['#7db65f','#4f9a35','#a6cf8f','#a6cf8f','#7db65f'][i],'pp',9-i)).join('')}${R(314,132,34,34,6,'lime','pp',3)}<path d="M268 168h126" stroke="#4f9a35" stroke-width="3" stroke-linecap="round"/></g>
<g class="pz pz3" data-pz="2"><path d="${pc(30,220,[1,0,N,N])}" fill="#dcebd2"/>${[0,1,2,3,4].map(i=>G(`<rect x="48" y="${350-i*15}" width="54" height="12" rx="6" fill="${i%2?'#4f9a35':'#367f23'}"/>`,'pp',3+i)).join('')}${[0,1,2].map(i=>dash(110,350-i*15,50,12,6,8-i,'#fff','#7db65f')).join('')}<path d="M42 372h126" stroke="#a6cf8f" stroke-width="3" stroke-linecap="round"/>${dots('M42 283h126',6,'#7db65f',2)}</g>
<g class="pz pz4" data-pz="3"><path d="${pc(220,220,[0,N,N,1])}" fill="#C2F440"/>${R(268,276,118,98,10,'white')}<path d="M268 294h118" stroke="#d2e2cd" stroke-width="2"/>${[0,1,2].map(i=>O(279+i*9,285,2.6,i?'mid':'full')).join('')}${R(280,306,94,26,6,'full','gx',6)}${dash(280,340,43,24,5,7)}${dash(331,340,43,24,5,8)}</g>`,'puzzle');
/* ---------- Startups: idea to growth, four joined parts (300 x 300) ---------- */
const Y=[[286,280],[280,264],[264,238],[238,196]];
const base=(i: number)=>{const[a,b]=Y[i],d=`M0 ${a}C100 ${a-(i?4:0)} 190 ${b+6} 300 ${b}`;return`<path d="${d}V300H0z" fill="#eff5ec"/>`+P(d,'full',3,'dr',i*5)};

export const g1 = ()=>svg(300,300,base(0)+G(at(104,196,R(0,0,78,76,6,'#e3f6a8')+`<path d="M78 58v12a6 6 0 0 1-6 6H60z" fill="#c9e2b9"/>`+bar(14,18,46,'full',1,6)+bar(14,32,34,'#8db830',2,6)+bar(14,46,42,'#8db830',3,6)),'pp',0)+tile(164,176,'Lightbulb',2,40));

export const g2 = ()=>svg(300,300,base(1)+R(80,150,132,108,9,'white','fd',4,'stroke="#8fb585" stroke-width="1.8" stroke-dasharray="6 5"')+dots('M80 168h132',4,'#8fb585',1.6)+dash(92,180,48,30,5,5)+P('M92 180l48 30M140 180l-48 30','#c3d9bd',1.5,'dr',6)+[0,1,2].map(k=>bar(150,182+k*11,[50,38,44][k],'mid',5+k,5)).join('')+dash(92,220,32,26,5,6)+dash(130,220,32,26,5,7)+dash(168,220,32,26,5,8)+tile(192,132,'PencilRuler',7,40));

export const g3 = ()=>svg(300,300,base(2)+screen(62,102,168,136,18)+R(74,130,144,40,6,'mid','up',9)+bar(84,140,52,'full',10,7)+bar(84,154,36,'white',11,6)+[0,1,2].map(k=>R(74+k*50,180,44,46,6,'soft','up',10+k)+bar(81+k*50,190,24,'full',11+k,5)+bar(81+k*50,202,30,'mid',12+k,5)).join('')+tile(208,84,'Code',12,40));

export const g4 = ()=>svg(300,300,base(3)+P('M280 192l20 4-14 14','full',3,'dr',18)+screen(34,22,226,176,20)+R(46,52,46,132,6,'soft','up',14)+[0,1,2,3].map(k=>bar(54,64+k*15,[28,20,26,18][k],k?'mid':'full',15+k,6)).join('')+[0,1,2].map(k=>R(102+k*50,52,44,34,6,k==2?'lime':'soft','up',14+k)+bar(109+k*50,62,22,k==2?'ink':'full',16+k,5)+bar(109+k*50,73,28,k==2?'ink':'mid',16+k,5)).join('')+R(102,96,144,88,6,'#f6faf4')+P('M112 168C136 164 144 150 164 146S196 132 210 122 228 112 236 108','full',3,'dr',16)+O(236,108,5,'white','pp',20,'stroke="#367f23" stroke-width="3"')+tile(14,130,'Rocket',19,44));

export const sign = ()=>svg(190,54,P('M6 36C18 8 30 6 28 26S18 48 26 40 44 14 50 18 40 42 50 38 62 22 68 26 62 42 72 36 86 20 92 26 90 40 100 34 120 22 150 26','full',2.5,'dr',8)+'<path d="M2 50h186" stroke="#c3d9bd" stroke-width="1.5"/>');

export const know = ()=>svg(640,250,P('M176 130h44M420 130h44','full',2.5,'dr',5)+P('M213 123l8 7-8 7M457 123l8 7-8 7','full',2.5,'dr',7)
+R(14,54,140,152,12,'soft','up',0)+R(24,42,140,152,12,'white','up',1,'stroke="#b0cba8" stroke-width="1.5"')+P('M52 70v96M52 92c0 18 26 10 26 28v14','#8fb585',2.5,'dr',2)+[[52,70],[52,118],[52,166],[78,136]].map(([x,y],k)=>O(x,y,7,k==3?'lime':'white','pp',3+k,'stroke="#367f23" stroke-width="2.5"')).join('')+[[72,67,64],[96,133,46],[72,163,52],[96,99,34]].map(([x,y,w],k)=>bar(x,y,w,k%2?'mid':'full',4+k,6)).join('')+tile(130,166,'GitBranch',7,42)
+cyl(236,80,74,96,'#e6efe3',5)+cyl(326,80,74,96,'#e4f7ae',8)+P('M272 58c14-24 76-24 90 0','full',2.5,'dr',7)+P('M352 52l10 7 3-12','full',2.5,'dr',9)+tile(342,156,'ShieldCheck',10,42)
+screen(480,46,146,146,20)+R(492,76,122,48,7,'mid','up',9)+bar(502,88,50,'full',10,7)+bar(502,103,34,'white',11,6)+R(492,134,56,46,7,'soft','up',10)+R(558,134,56,46,7,'soft','up',11)+G(R(568,30,58,22,11,'lime')+O(581,41,4,'ink')+R(590,38,26,6,3,'ink'),'pp',13)+tile(462,160,'Globe',12,42));
/* people for the hiring table */
const ppl=(w: number,s: string)=>svg(w,44,s,'ppl');

export const h1a = ()=>ppl(76,person(20,26,.95,'full','pp',1)+chip(38,8,'MessageCircle',3));
export const h1b = ()=>ppl(76,ghost(18,26,.85,2)+ghost(38,26,.85,3)+ghost(58,26,.85,4));

export const h2a = ()=>ppl(76,person(18,29,.72,'#7db65f','pp',1)+person(58,29,.72,'#7db65f','pp',2)+person(38,26,1,'full','pp',3));
export const h2b = ()=>ppl(76,[14,30,46,62].map((x,k)=>ghost(x,k%2?22:29,.68,2+k)).join(''));

export const h3a = ()=>ppl(76,person(20,26,.95,'full','pp',1)+P('M40 24h8','full',2,'dr',3)+person(62,28,.8,'#a6cf8f','pp',4));
export const h3b = ()=>ppl(76,person(14,28,.72,'#c3d9bd','fd',2)+G(ic('ArrowLeftRight',29,14,18,'line',2),'fd',3)+ghost(62,28,.72,4));

export const handover = ()=>svg(330,190,`<g>${R(10,40,122,104,10,'#fff','',0,'fill-opacity=".08" stroke="#7db65f" stroke-width="1.5"')}<path d="M10 58h122" stroke="#4f9a35" stroke-width="1.5"/>${bar(24,74,60,'lime',1,7)}${bar(24,90,88,'#4f9a35',2,6)}${bar(24,104,70,'#4f9a35',3,6)}${bar(24,118,44,'#7db65f',4,6)}</g>`+P('M140 92h50','lime',2.5,'dr',5)+P('M182 84l9 8-9 8','lime',2.5,'dr',7)+G(R(146,64,40,0,0,'none')+`<path d="M144 40h16l5 6h23a5 5 0 0 1 5 5v22a5 5 0 0 1-5 5h-44a5 5 0 0 1-5-5V45a5 5 0 0 1 5-5z" fill="#C2F440"/>`+ic('KeyRound',157,51,20,'ink',2),'slide',5)+person(232,116,1.4,'#7db65f','pp',7)+person(296,116,1.4,'#7db65f','pp',8)+person(264,108,1.75,'#c9e2b9','pp',9)+`<path d="M200 146h124" stroke="#4f9a35" stroke-width="2.5" stroke-linecap="round"/>`);
/* ---------- Small drawings for link lists (84 x 60) ---------- */
const mini=(s: string)=>svg(84,60,s,'mini');

export const mQuotes = ()=>mini(at(6,6,sheet(0,0,34,46))+at(44,10,sheet(0,0,34,46))+bar(13,28,18,'full',1)+bar(13,37,14,'mid',2)+bar(51,32,18,'full',2)+bar(51,41,10,'mid',3)+G(O(42,32,9,'lime')+ic('ArrowLeftRight',36.5,26.5,11,'ink',2.2),'pp',4));

export const mAssess = ()=>mini(R(8,8,68,44,9,'white','',0,'stroke="#b0cba8" stroke-width="1.5"')+[0,1,2,3,4,5,6,7].map(k=>O(20+(k%4)*15,22+(k>3?16:0),4.6,k==6?'lime':k>6?'soft':'full','pp',k)).join(''));

export const mCheck = ()=>mini(at(20,4,sheet(0,0,44,52))+[0,1,2].map(k=>done(31,22+k*12,1+k,4.4)+bar(40,20+k*12,[16,12,15][k],'mid',2+k,4)).join(''));

export const mPrice = ()=>mini(R(8,8,68,44,9,'white','',0,'stroke="#b0cba8" stroke-width="1.5"')+[[24,46],[37,28]].map(([y,x],k)=>`<path d="M18 ${y}h48" stroke="#dbe8d6" stroke-width="5" stroke-linecap="round"/>`+P(`M18 ${y}H${x}`,'full',5,'dr',1+k)+O(x,y,5.5,k?'white':'lime','pp',4+k,'stroke="#367f23" stroke-width="2"')).join(''));

export const mTeam = ()=>mini(P('M10 52h64','mid',2)+person(24,32,.9,'#7db65f','pp',1)+person(60,32,.9,'#7db65f','pp',2)+person(42,30,1.1,'full','pp',3));

export const mPlan = ()=>mini(R(8,8,68,44,9,'white','',0,'stroke="#b0cba8" stroke-width="1.5"')+[12,20,16,28].map((h,k)=>R(18+k*13,45-h,9,h,2.5,k==3?'lime':k==1?'full':'mid','up',k)).join(''));

export const mPhone = ()=>mini(R(27,3,30,54,8,'white','',0,'stroke="#8fb585" stroke-width="1.8"')+R(32,13,20,14,3,'mid','up',1)+bar(32,31,20,'full',2,4)+bar(32,38,13,'soft',3,4)+R(32,46,20,6,3,'lime','pp',4)+dash(64,16,14,28,4,5)+dash(6,16,14,28,4,5));

export const mAudit = ()=>mini(at(10,4,sheet(0,0,44,52))+bar(19,20,22,'full',1,4)+bar(19,29,26,'mid',2,4)+bar(19,38,18,'mid',3,4)+G(O(56,36,14,'white','',0,'stroke="#367f23" stroke-width="3"')+P('M66 46l9 9','full',4,'')+P('M50 36l4 4 8-9','full',2.6,''),'pp',4));
/* ---------- Home: capabilities (240 x 124) ---------- */

export const capProduct = ()=>svg(240,124,screen(24,10,150,120)+R(24.8,26.8,34,98,0,'soft')+bar(32,38,18,'full',0)+bar(32,50,14,'mid',1)+bar(32,62,18,'mid',2)+R(70,36,94,34,6,'mid','up',1)+bar(78,44,36,'full',2,6)+bar(78,55,24,'white',3)+R(70,78,42,40,6,'soft','up',2)+R(122,78,42,40,6,'soft','up',3)+R(160,44,50,86,10,'white','pp',4,'stroke="#8fb585" stroke-width="1.8"')+R(167,56,36,24,5,'lime','up',5)+bar(167,87,36,'full',6)+bar(167,98,24,'mid',7)+tile(196,20,'Code',7,36));

export const capWeb = ()=>svg(240,124,screen(28,10,176,120)+R(40,36,152,42,6,'mid','up',0)+bar(52,46,60,'full',1,7)+bar(52,59,38,'white',2,5)+O(168,57,12,'white','pp',2)+[0,1,2].map(k=>R(40+k*53,86,46,40,6,'soft','up',2+k)+bar(47+k*53,94,24,'full',3+k)+bar(47+k*53,105,32,'white',3+k)).join('')+tile(186,66,'ShoppingBag',7,36));

export const capSeo = ()=>svg(240,124,R(34,14,172,26,13,'white','',0,'stroke="#8fb585" stroke-width="1.8"')+ic('Search',46,20,14)+bar(68,24.5,74,'mid',0)+[0,1,2].map(k=>G(R(34,50+k*25,k?150:172,20,7,k?'white':'lime','',0,k?'stroke="#d2e2cd" stroke-width="1.5"':'')+R(44,57.5+k*25,k?52:62,5,2.5,k?'mid':'ink')+R(k?102:112,57.5+k*25,34,5,2.5,k?'soft':'#8db830'),'rank',2+k*2)).join('')+tile(182,66,'TrendingUp',7,36));

export const capAi = ()=>svg(240,124,P('M66 34h30M66 94h30M96 34q14 0 14 14v4M96 94q14 0 14-14v-4M140 64h26','full',2,'dr',2)+chip(32,18,'Mail',0,34)+chip(32,78,'FileText',1,34)+G(R(88,40,52,48,14,'ink')+ic('Bot',101,51,26,'lime'),'pp',3)+R(166,28,54,72,9,'white','pp',5,'stroke="#b0cba8" stroke-width="1.5"')+[0,1,2].map(k=>done(179,44+k*20,6+k,5)+bar(189,42+k*20,[22,16,20][k],'mid',6+k)).join(''));
/* ---------- Home: situations (480 x 340) ---------- */

export const sIdea = ()=>svg(480,340,G(at(34,86,R(0,0,132,128,10,'#e3f6a8')+`<path d="M132 98v20a10 10 0 0 1-10 10h-20z" fill="#c9e2b9"/>`+bar(22,28,72,'full',0,9)+bar(22,50,88,'#8db830',1,8)+bar(22,70,56,'#8db830',2,8)+bar(22,90,70,'#8db830',3,8)),'pp',0)+P('M182 150h40','full',4,'dr',3)+P('M210 138l13 12-13 12','full',4,'dr',4)+screen(240,40,206,228,24)+R(258,82,170,62,8,'mid','up',4)+bar(274,98,74,'full',5,10)+bar(274,118,50,'white',6,8)+R(258,156,80,94,8,'soft','up',5)+bar(270,172,40,'full',6,8)+bar(270,190,52,'white',7,7)+bar(270,222,44,'full',8,14)+dash(348,156,80,42,8,7)+dash(348,208,80,42,8,8)+tile(132,62,'Lightbulb',4,56)+tile(406,240,'Users',9,56));

export const sStuck = ()=>svg(480,340,screen(56,36,330,252,24,'#0c1d12')+([[0,70,'lime'],[22,120,'#7db65f'],[22,84,'#fff'],[44,130,'#7db65f']] as const).map(([x,w,c],k)=>bar(82+x,82+k*24,w,c,k,9)).join('')+dash(82,178,238,42,8,4,'none','#C2F440')+[[14,60],[84,40]].map(([x,w])=>R(82+x,195,w,9,4.5,'#4f9a35','fd',4)).join('')+bar(82,238,96,'#7db65f',5,9)+bar(82,260,54,'lime',6,9)+[82,106,130,154].map((y,k)=>done(354,y+4,3+k,9)).join('')+done(354,243,7,9)+G(ic('TriangleAlert',342,186,25,'lime',2),'pp',6)+tile(330,232,'Wrench',9,66));

export const sSite = ()=>svg(480,340,screen(40,34,260,240,24)+R(58,76,224,86,8,'mid','up',0)+bar(76,96,104,'full',1,11)+bar(76,118,70,'white',2,8)+R(76,136,58,16,8,'lime','pp',3)+[0,1,2].map(k=>R(58+k*77,174,70,82,8,'soft','up',2+k)+R(68+k*77,184,50,30,5,'white','up',3+k)+bar(68+k*77,226,36,'full',4+k,7)+bar(68+k*77,240,48,'white',4+k,6)).join('')+dots('M306 144h52',5,'#7db65f',3)+dash(366,96,86,96,12,6,'#fff')+G(ic('Inbox',387,122,44,'line',1.6),'fd',7)+tile(280,186,'Search',8,62));

export const sCopy = ()=>svg(480,340,screen(28,40,170,220,22)+screen(282,40,170,220,22)+[0,1,2,3,4].map(k=>bar(46,82+k*34,48,k==2?'full':'mid',k,9)+bar(106,82+k*34,70,'soft',k,9)+bar(300,82+k*34,48,k==2?'full':'mid',6+k,9)+bar(360,82+k*34,70,'soft',6+k,9)).join('')+P('M204 118h72','full',4,'dr',3)+P('M264 107l13 11-13 11','full',4,'dr',5)+P('M276 200h-72','full',4,'dr',4)+P('M216 189l-13 11 13 11','full',4,'dr',6)+tile(207,126,'RefreshCw',7,66)+done(424,250,10,15)+done(170,250,9,15));

export const sFound = ()=>svg(480,340,R(40,30,300,46,23,'white','',0,'stroke="#8fb585" stroke-width="2.5"')+ic('Search',60,43,20)+bar(92,49,130,'mid',0,9)+[0,1,2].map(k=>G(R(40,92+k*62,k?300:300,50,10,k?'white':'lime','',0,k?'stroke="#d2e2cd" stroke-width="2"':'')+R(58,106+k*62,k?96:124,9,4.5,k?'mid':'ink')+R(58,123+k*62,k?190:180,7,3.5,k?'soft':'#8db830'),'rank',2+k*2)).join('')+G(`<path d="M322 146h118a14 14 0 0 1 14 14v76a14 14 0 0 1-14 14h-74l-22 22v-22h-22a14 14 0 0 1-14-14v-76a14 14 0 0 1 14-14z" fill="#fff" stroke="#8fb585" stroke-width="2.5"/>`+R(326,164,90,9,4.5,'mid')+R(326,182,108,9,4.5,'soft')+R(326,204,74,22,8,'lime')+R(336,211,46,7,3.5,'ink'),'pp',7)+tile(404,104,'Sparkles',9,60));

export const sHands = ()=>svg(480,340,screen(120,28,240,138,22)+[0,1,2].map(k=>R(136+k*72,64,62,86,7,'soft','up',k)+R(144+k*72,74,46,16,4,k==1?'full':'white','up',2+k)+R(144+k*72,96,46,16,4,k==2?'mid':'white','up',3+k)).join('')+P('M240 172v26M96 214v-6q0-10 10-10h268q10 0 10 10v6M192 214v-16M288 214v-16','line',2.5,'dr',3)+person(96,254,1.9,'#a6cf8f','pp',4)+person(192,254,1.9,'#a6cf8f','pp',5)+person(288,254,1.9,'full','pp',7)+person(384,254,1.9,'full','pp',8)+P('M46 292h388','mid',3)+G(O(312,216,13,'lime')+ic('Plus',303,207,18,'ink',2.4),'pp',9)+G(O(408,216,13,'lime')+ic('Plus',399,207,18,'ink',2.4),'pp',10));
/* ---------- Home: growth stage marks (112 x 64) ---------- */
const mk=(s: string)=>svg(112,64,s,'mark');

export const st1 = ()=>mk(screen(6,16,44,42,10)+bar(13,34,22,'full',1,4)+bar(13,43,30,'mid',2,4)+dash(56,30,22,28,5,3)+dash(84,20,22,38,5,4));

export const st2 = ()=>mk(dash(6,20,36,38,6,0)+P('M48 39h10M54 34l5 5-5 5','full',2.2,'dr',2)+screen(64,8,44,50,10)+R(70,24,32,14,3,'lime','up',3)+bar(70,43,20,'full',4,4)+bar(70,50,28,'mid',5,4));

export const st3 = ()=>mk(P('M22 18h68M22 46h68M56 18v28M22 18v28M90 18v28','line',1.8,'dr',1)+[[22,18],[90,18],[22,46],[90,46]].map(([x,y],k)=>R(x-11,y-9,22,18,5,'white','pp',2+k,'stroke="#8fb585" stroke-width="1.6"')+bar(x-6,y-2,12,'mid',3+k,4)).join('')+G(R(43,19,26,26,8,'ink')+R(50,29,12,6,3,'lime'),'pp',5));

export const st4 = ()=>mk(at(2,4,screen(0,8,56,44,10))+bar(12,32,24,'full',1,4)+bar(12,41,34,'mid',2,4)+at(48,0,screen(0,14,58,46,10))+R(56,34,42,18,4,'soft','up',2)+bar(61,41,22,'full',3,4)+G(O(50,18,10,'lime')+ic('Handshake',43,11,14,'ink',2),'pp',5));
/* ---------- Home: one screen in four states (1200 x 300), cut per step on phones ---------- */

export const approach = (id: string)=>{const z=[0,1,2,3].map(i=>{const a=i?i*300+26:0,b=i==3?1200:(i+1)*300+26,c=i==3?1200:(i+1)*300-26,d=i?i*300-26:0;return`<clipPath id="${id}z${i}"><path d="M${a} 26H${b}L${c} 300H${d}z"/></clipPath>`}).join('');
const Z=(i: number,s: string)=>`<g clip-path="url(#${id}z${i})"><g class="zone" style="--z:${i}">${s}</g></g>`;
return`<defs><clipPath id="${id}w"><rect x="2" y="2" width="1196" height="290" rx="22"/></clipPath>${z}</defs>`+R(2,8,1196,290,22,'#dbe7d6')+`<g clip-path="url(#${id}w)">`+R(0,0,1200,300,0,'white')
+Z(0,R(0,26,340,274,0,'#f7faf5')+R(34,62,210,54,8,'#e3e9e0')+R(50,78,90,9,4,'#c5cfc1')+R(50,96,60,8,4,'#d3dbd0')+dash(34,132,96,60,8,2,'#fff','#b9c6b4')+R(144,132,96,60,8,'#e3e9e0')+R(34,208,206,12,6,'#e3e9e0')+R(34,232,150,12,6,'#e3e9e0')+R(34,256,186,12,6,'#e3e9e0')+G(O(178,150,46,'white','',0,'fill-opacity=".75" stroke="#367f23" stroke-width="7"')+P('M211 184l32 32','full',12,'')+`<path d="M178 126v28" stroke="#367f23" stroke-width="7" stroke-linecap="round"/><circle cx="178" cy="169" r="4.5" fill="#367f23"/>`,'lens',3))
+Z(1,R(260,26,400,274,0,'#0f3a20')+`<path d="${[...Array(14)].map((_,k)=>`M${270+k*26} 26v274`).join('')}${[...Array(11)].map((_,k)=>`M260 ${40+k*26}h400`).join('')}" stroke="#fff" stroke-opacity=".07"/>`+P('M352 62h218v56H352z','lime',2.5,'dr',4)+P('M342 148h92v64h-92zM476 148h92v64h-92z','#a6cf8f',2.5,'dr',5)+P('M388 118v30M522 118v30M434 180h42','#a6cf8f',2,'dr',7)+P('M388 212v34h134v-34','#a6cf8f',2,'dr',8)+[[388,118],[522,118],[434,180],[476,180],[455,246]].map(([x,y],k)=>O(x,y,5.5,'lime','pp',8+k)).join('')+R(368,80,90,9,4.5,'lime','gx',6)+R(368,97,58,7,3.5,'#7db65f','gx',7))
+Z(2,R(560,26,400,274,0,'#fff')+R(640,54,232,74,10,'mid','up',7)+bar(658,72,104,'full',8,11)+bar(658,94,74,'white',9,8)+R(812,78,44,26,13,'lime','pp',10)+[0,1].map(k=>R(634+k*120,142,108,78,10,'soft','up',8+k)+R(646+k*120,154,84,28,6,'white','up',9+k)+bar(646+k*120,194,56,'full',10+k,9)).join('')+R(626,234,230,40,10,'soft','up',10)+done(646,254,11,10)+bar(666,250,120,'full',11,8)+R(800,244,44,20,10,'full','pp',12))
+Z(3,R(860,26,340,274,0,'#f0f6ed')+[0,1,2].map(k=>`<path d="M940 ${90+k*52}h236" stroke="#dbe7d6" stroke-width="2"/>`).join('')+[44,70,62,96,124,156].map((h,k)=>R(936+k*42,270-h,26,h,6,k==5?'lime':k==4?'full':'mid','up',10+k)).join('')+P('M932 214C980 206 1000 176 1046 170S1120 116 1164 76','full',5,'dr',13)+P('M1142 74l24-1-1 24','full',5,'dr',19))
+`</g><g><path d="M2 26h1196" stroke="#d2e2cd" stroke-width="1.5"/>${[0,1,2].map(i=>O(20+i*13,14,3.8,i?'mid':'full')).join('')}<rect x="2" y="2" width="1196" height="290" rx="22" stroke="#b0cba8" stroke-width="2"/></g>`};

export const approachWide = ()=>svg(1200,302,approach('aw'),'aw');
export const approachPart = (i: number)=>svg(296,302,approach('ap'+i),'apart',i*300+2);

export const brief = (n = 5) => {
  const gap = 150 / Math.max(n, 5), top = 58 + (5 - Math.min(n, 5)) * 12;
  return svg(360, 236, `<g>${R(24,20,250,200,14,'#fff','',0,'fill-opacity=".06" stroke="#4f9a35" stroke-width="1.5" transform="rotate(-3 150 120)"')}${R(36,14,250,206,14,'#f1f7ed')}${R(56,34,84,9,4.5,'full')}</g>` + Array.from({ length: n }, (_, k) => {
    const y = top + k * gap;
    return `<g>${R(56, y, 210, gap - 7, 6, 'white', 'lnb')}${R(66, y + (gap - 7) / 2 - 3, [120, 146, 104, 134, 92][k % 5], 6, 3, 'mid', 'gx', 2 + k * 2)}${done(252, y + (gap - 7) / 2, 3 + k * 2, 6)}</g>`;
  }).join('') + tile(266, 152, 'MessageCircleQuestionMark', 12, 54));
};
/* idea + budget + doubt -> one talk -> a clear first step (760 x 430) */

export const talk = (sign: IconName = 'Lightbulb')=>svg(760,430,
 P('M168 76C240 76 236 166 288 188','#a6cf8f',2.5,'dr',2)+P('M168 215H272','#a6cf8f',2.5,'dr',3)+P('M168 354C240 354 236 264 288 242','#a6cf8f',2.5,'dr',4)
 +G(R(20,26,148,100,14,'#e3f6a8')+`<path d="M168 98v14a14 14 0 0 1-14 14h-14z" fill="#c9e2b9"/>`+R(74,50,72,8,4,'full')+R(74,68,54,7,3.5,'#8db830')+R(74,85,64,7,3.5,'#8db830')+R(34,48,30,30,9,'ink')+ic(sign,41,55,16,'lime'),'in',0)
 +G(R(20,165,148,100,14,'white','',0,'stroke="#b0cba8" stroke-width="1.5"')+R(34,187,30,30,9,'ink')+ic('Wallet',41,194,16,'lime')+R(76,197,78,7,3.5,'#dbe8d6')+R(92,197,42,7,3.5,'full')+O(92,200.5,7,'white','',0,'stroke="#367f23" stroke-width="3"')+O(134,200.5,7,'lime','',0,'stroke="#367f23" stroke-width="3"')+R(34,234,56,7,3.5,'mid')+R(98,234,36,7,3.5,'soft'),'in',1)
 +G(`<path d="M34 304h120a14 14 0 0 1 14 14v58a14 14 0 0 1-14 14H76l-18 17v-17H34a14 14 0 0 1-14-14v-58a14 14 0 0 1 14-14z" fill="#fff" stroke="#b0cba8" stroke-width="1.5"/>`+R(34,322,30,30,9,'ink')+ic('CircleQuestionMark',41,329,16,'lime')+R(76,326,74,7,3.5,'mid')+R(76,342,52,7,3.5,'soft')+R(34,366,86,7,3.5,'soft'),'in',2)
 +O(374,215,112,'white','pp',4,'stroke="#c9e2b9" stroke-width="2"')+O(374,215,96,'#eef6e8','pp',5)
 +person(334,234,1.75,'full','pp',6)+person(414,234,1.75,'#7db65f','pp',7)
 +G(R(304,262,140,12,6,'ink')+R(366,274,16,22,3,'ink')+R(350,240,48,24,5,'white','',0,'stroke="#10241a" stroke-width="2"')+R(358,248,22,4,2,'full')+R(358,255,30,3,1.5,'mid'),'pp',7)
 +G(`<path d="M318 132h52a11 11 0 0 1 11 11v16a11 11 0 0 1-11 11h-26l-10 10v-10h-16a11 11 0 0 1-11-11v-16a11 11 0 0 1 11-11z" fill="#367f23"/>`+[0,1,2].map(k=>O(330+k*14,151,3.6,'white')).join(''),'pp',8)
 +G(`<path d="M392 150h40a10 10 0 0 1 10 10v12a10 10 0 0 1-10 10h-10v9l-9-9h-21a10 10 0 0 1-10-10v-12a10 10 0 0 1 10-10z" fill="#C2F440"/>`+R(394,163,36,5,2.5,'ink'),'pp',10)
 +P('M486 215c26 0 24 104 56 104','full',3.5,'dr',11)+P('M532 309l11 10-11 10','full',3.5,'dr',14)
 +dash(620,246,64,146,8,13,'none','#8fb585')+dash(684,180,60,212,8,14,'none','#8fb585')
 +R(556,318,66,74,8,'lime','up',12)+P('M540 392h212','#8fb585',2.5,'dr',12)
 +G(`<path d="M589 318v-78" stroke="#10241a" stroke-width="4" stroke-linecap="round"/><path d="M589 240h44l-11 14 11 14h-44z" fill="#367f23"/>`,'pp',14)+done(589,355,16,13));
/* figures */

export const stack = ()=>svg(420,250,[[210,14,.62,.35],[150,42,.78,.6],[74,78,1,1]].map(([x,y,k,o],i)=>G(`<g opacity="${o}">`+at(x,y,R(0,0,250,166,14,i==2?'#f3f8ef':'#c9e2b9')+`<path d="M0 26h250" stroke="#a6cf8f" stroke-width="1.5"/>`+[0,1,2].map(j=>O(16+j*12,13,3.4,j?'#a6cf8f':'full')).join('')+R(16,42,218,50,8,'#c3d9bd')+R(30,56,84,8,4,'full')+R(30,72,54,7,3.5,'white')+[0,1,2].map(j=>R(16+j*75,104,68,48,8,i==2&&j==2?'lime':'#dcebd2')+R(26+j*75,116,34,6,3,i==2&&j==2?'ink':'full')+R(26+j*75,130,44,5,2.5,'white')).join(''),k)+'</g>','rank',2+i*3)).join(''));

export const pairs = ()=>svg(150,64,person(38,38,1.25,'full','pp',1)+person(112,38,1.25,'#a6cf8f','pp',2)+P('M58 40h34','#8fb585',2.5,'dr',3)+G(O(75,40,13,'lime')+ic('Handshake',66,31,18,'ink',2),'pp',5));

export const years = ()=>svg(150,64,P('M6 56h138','#c3d9bd',2.5,'dr',0)+[...Array(18)].map((_,k)=>R(8+k*7.6,56-8-k*2.3,4.4,8+k*2.3,2,k==17?'lime':k%6==5?'full':'#a6cf8f','up',k*.6)).join(''));

export const globe = ()=>svg(150,64,`<circle cx="75" cy="33" r="29" fill="#eef6e8" stroke="#8fb585" stroke-width="2"/>`+P('M46 33h58M75 4c-18 14-18 44 0 58M75 4c18 14 18 44 0 58M51 17c14 7 34 7 48 0M51 49c14-7 34-7 48 0','#a6cf8f',1.6,'dr',1)+([[62,20,'full'],[90,26,'lime'],[74,42,'full'],[56,38,'lime'],[92,44,'full']] as const).map(([x,y,c],k)=>O(x,y,4.6,c,'pp',4+k,'stroke="#fff" stroke-width="1.6"')).join('')+dots('M104 33c14 0 16-16 30-16M46 33c-14 0-16 14-30 14',6,'#8fb585',1.8)+O(136,17,5,'lime','pp',9)+O(14,47,5,'full','pp',9));
/* founder: three cards tied to the three points */
const card=(w: number,h: number,s: string)=>svg(w,h,R(1,1,w-2,h-2,16,'white','',0,'stroke="#d2e2cd" stroke-width="1.5"')+s,'fcard');

export const f1 = ()=>card(200,128,P('M44 46h112','#c3d9bd',2.5,'dr',0)+person(38,48,.95,'full','pp',1)+person(162,48,.95,'full','pp',5)+[0,1,2].map(k=>O(76+k*24,46,k==1?6:4.5,k==1?'lime':'#a6cf8f','pp',2+k)).join('')+R(18,80,40,32,6,'soft','up',2)+bar(25,88,24,'full',3)+bar(25,98,18,'mid',4)+P('M66 96h64','full',2.2,'dr',4)+P('M124 90l7 6-7 6','full',2.2,'dr',6)+R(142,78,18,14,4,'full','up',6)+R(164,78,18,14,4,'mid','up',7)+R(142,97,40,14,4,'lime','up',8));

export const f2 = ()=>card(190,132,[22,36,30,50,66].map((h,k)=>R(20+k*23,108-h,15,h,4,k==4?'lime':k==3?'full':'mid','up',k)).join('')+P('M20 72C46 68 60 58 78 56S112 38 130 22','full',2.6,'dr',4)+G(O(156,40,17,'ink')+ic('Target',147,31,18,'lime'),'pp',7)+bar(146,72,28,'mid',5)+bar(146,84,20,'soft',6)+bar(146,96,26,'full',7));

export const f3 = ()=>card(206,118,person(34,42,.9,'full','pp',1)+G(`<path d="M66 18h84a9 9 0 0 1 9 9v16a9 9 0 0 1-9 9H72l-9 7V27a9 9 0 0 1 3-9z" fill="#e6efe3"/>`+R(76,28,58,5,2.5,'full')+R(76,39,40,5,2.5,'mid'),'pp',2)+person(172,88,.9,'#7db65f','pp',4)+G(`<path d="M56 66h80a9 9 0 0 1 7 3v33l-9-7H56a9 9 0 0 1-9-9V75a9 9 0 0 1 9-9z" fill="#C2F440"/>`+R(60,75,62,5,2.5,'ink')+R(60,85,42,5,2.5,'#8db830'),'pp',5));

/* ---------- Any four parts that belong together ---------- */
const PIECES: [number, number, number[], string][] = [[30, 30, [N, 1, 0, N], "#c9e2b9"], [220, 30, [N, N, 1, 0], "#10241a"], [30, 220, [1, 0, N, N], "#b9d6ab"], [220, 220, [0, N, N, 1], "#C2F440"]];

export const puzzleOf = (icons: IconName[]) => svg(440, 440, PIECES.map(([x, y, sides, fill], i) => {
  const cx = i % 2 ? 330 : 112, cy = i > 1 ? 326 : 108;
  return `<g class="pz pz${i + 1}"><path d="${pc(x, y, sides)}" fill="${fill}"/>` +
    G(R(cx - 36, cy - 44, 72, 72, 20, i === 1 ? "lime" : i === 3 ? "ink" : "white") + ic(icons[i], cx - 17, cy - 25, 34, i === 1 ? "ink" : i === 3 ? "lime" : "full"), "pp", 2 + i) +
    bar(cx - 34, cy + 42, 68, i === 1 ? "#4f9a35" : i === 3 ? "#8db830" : "white", 4 + i, 7) + "</g>";
}).join(""), "puzzle");
