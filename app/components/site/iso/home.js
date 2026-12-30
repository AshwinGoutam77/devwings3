/* eslint-disable */
/* Drawings of the approved homepage, unchanged. */
import { K, DG, M, Y, W, T, S, at, P, D, f1, mix, slab, cyl, wall, onV, shade, R, C, ln, m, svg, sit, up, laptop, server, db, page, code, light, path } from './kit.js';
export const situations=[
/* a first version is put together piece by piece on one device; two later pieces wait at the side */
(()=>{at(318,238);const z=24;return sit(shade(-176,-128,-22,372,276,34,.13)+slab(-180,-130,0,360,262,20,34,K,R(14,14,332,234,22,W))+
m('drop',slab(-152,-104,20,304,34,9,10,M,C(18,17,6,Y)+R(34,13,60,8,4,W)+R(206,13,34,8,4,S)+R(250,13,34,8,4,S)),[0,0,150],0,10)+
m('drop',slab(-152,-58,20,184,92,20,16,DG,R(18,20,104,11,5.5,W)+R(18,39,72,11,5.5,W)+R(18,62,54,18,9,Y)),[0,0,170],1,10)+
m('drop',slab(44,-58,20,108,92,34,16,Y,ln('M22 68L46 40 62 56 86 26',K,7)+C(30,24,8,K)),[0,0,190],2,10)+
[0,1,2].map(i=>m('drop',slab(-152+i*104,48,20,96,60,14,14,[T,S,T][i],C(20,20,9,M)+R(38,16,42,7,3.5,M)+R(12,38,70,6,3,'#7da08d')),[0,0,150],3+i*.6,10)).join(''))})(),
/* a road of pillars has a gap; one new pillar comes up and work moves again */
(()=>{at(322,232);const col=(i,c,h,t='')=>slab(-262+i*106,-72,-100,98,140,h,20,c,ln('M0 70H98',light(c)?M:S,5,'stroke-dasharray="14 12"')+t);return sit(col(0,M,110)+col(1,M,110)+m('fillup',col(2,Y,110),[0,0,-150],0,8)+col(3,M,110)+col(4,M,110)+m('cross',shade(-240,-30,10,56,56,14,.2)+slab(-240,-30,11,56,56,48,14,W,ln('M18 29l8 8 14-16',M,6)),[424,0,0],0,8),'-20 18 690 510')})(),
/* the page finally sends enquiries: visitors come in, letters arrive in the tray */
(()=>{at(300,236);const env=(z)=>slab(112,-6,z,104,74,13,8,Y,ln('M6 8L52 42 98 8',K,4.500)+'');return sit(slab(-200,-140,-26,430,300,18,34,M,ln('M118 292V150',S,5,'stroke-dasharray="3 14"'))+[0,1,2].map(i=>m('walk',shade(-100,120,-8,40,40,20,.25)+cyl(-80,140,-8,17,22,W),[0,-196,0],i*1.7,5.1)).join('')+wall(-172,-88,-8,250,176,18,16,W,R(0,0,0,0,0,W)+C(18,17,4.500,M)+C(32,17,4.500,S)+C(46,17,4.500,T)+R(18,38,130,13,6,K)+R(18,58,96,13,6,K)+R(18,84,150,7,3.5,'#b9cbb6')+R(18,98,120,7,3.5,'#b9cbb6')+R(62,122,96,34,17,Y)+ln('M100 139h22m-8-8l8 8-8 8',K,4)+R(178,34,54,92,12,T)+R(188,46,34,34,8,S))+slab(96,-22,-8,136,106,12,16,DG)+[0,1,2].map(i=>m('drop',env(4+i*15),[0,0,190],i*1.3,9)).join(''),'-70 -76 740 548')})(),
/* two systems, one belt that carries the data */
(()=>{at(316,262);return sit(shade(-250,-70,-30,140,150,20)+server(-244,-66,-30,118,132,4,W,M)+slab(-126,-26,4,240,54,18,14,K,[0,1,2,3,4,5,6].map(i=>ln(`M${22+i*32} 18l9 9-9 9`,'#4c8a6d',4)).join(''))+[0,1,2,3].map(i=>m('belt',slab(-140,-16,22,34,34,30,9,Y),[262,0,0],i*1.5,6)).join('')+shade(98,-80,-30,150,150,75)+db(174,0,-30,68,4,W,S))})(),
/* a lens passes over many pages and finds one */
(()=>{at(316,226);let s='';for(let a=0;a<5;a++)for(let b=0;b<4;b++){const u=-228+a*94,v=-184+b*94,hit=a==2&&b==2;s+=hit?m('rise1',slab(u,v,-60,84,84,78,15,Y,page(84,84,K,'#5d8a1a')+C(62,64,9,K)),[0,0,-58],0,9):slab(u,v,-24,84,84,14,15,(a+b)%2?'#16382b':'#1d4a39',page(84,84,'#5f9c80','#33644f'))}
const [x,y]=P(2,46,30);return sit(s+m('lens',`<g transform="translate(${f1(x)} ${f1(y-30)})"><ellipse cx="0" cy="9" rx="86" ry="50" fill="none" stroke="#8fbe1f" stroke-width="17"/><path d="M64 45l66 40" stroke="#8fbe1f" stroke-width="22" stroke-linecap="round"/><ellipse rx="86" ry="50" fill="#fff" fill-opacity=".1" stroke="${W}" stroke-width="17"/><path d="M64 36l66 40" stroke="${W}" stroke-width="22" stroke-linecap="round"/></g>`,[0,0,0],0,9),'-54 -8 740 500')})(),
/* two more workplaces join the platform */
(()=>{at(300,252);const mod=(u,v,c,k)=>slab(u,v,-20,158,158,22,24,c,R(12,12,134,134,16,'none',`stroke="${light(c)?M:S}" stroke-opacity=".45" stroke-width="2"`))+slab(u+18,v+22,2,122,104,16,14,k?K:T)+laptop(u+23,v+28,18,1,k?DG:K);return sit(mod(-160,-160,M,0)+m('dock',mod(4,-160,Y,1),[230,0,0],0,9)+mod(-160,4,M,0)+m('dock',mod(4,4,Y,1),[230,0,0],1.2,9))})()];

/* one platform, four moments: inspected, drawn, half built, running */
const plat=(mode)=>{at(200,196);const w=mode==1?{wire:Y,fill:'#0f4a37'}:0,q=i=>mode==2&&i>1?{wire:M,fill:'#ffffff'}:w;const o=mode==0?'#a9bfae':null;const c=(x)=>o&&x!=W?mix(x,.0):x;
const base=slab(-122,-122,-20,244,244,16,30,mode==1?DG:mode==0?T:mode==2?DG:M,mode==1?[1,2,3,4,5,6,7].map(i=>ln(`M${i*30.5} 6V238M6 ${i*30.5}H238`,'#2b6a53',1.2)).join(''):R(12,12,220,220,20,'none',`stroke="${mode==0?'#9dbf9a':S}" stroke-opacity=".5" stroke-width="2" stroke-dasharray="4 8"`));
const A=wall(-96,-90,-4,122,92,12,11,W,R(9,9,104,74,6,mode==0?'#dfe8da':K)+(mode==0?R(20,22,40,8,4,'#b3c6b0')+R(20,38,64,8,4,'#c4d4c0'):R(18,18,46,9,4,Y)+R(18,34,84,6,3,S)+R(18,46,66,6,3,S)+R(18,62,36,12,6,W)),q(0));
const B=mode==0||mode==1||q(1)?slab(54,-90,-4,56,72,88,12,mode==0?'#c4d4c0':M,'',q(1)):server(54,-90,-4,56,72,3,DG);
const Cc=mode==1?[0,1].map(i=>cyl(-62,56,-4+i*27,38,24,W,'',w)).join(''):db(-62,56,-4,38,2,mode==0?'#c4d4c0':S,mode==0?T:W);
const E=mode==3?[0,1,2].map(i=>up(6+i*32,30,-4,26,66,8,160,m('grow',slab(6+i*32,30,-64,26,66,96+i*26,8,i==2?Y:i?S:W),[0,0,-18-i*18],i*.5,5))).join(''):slab(10,24,-4,84,76,30,14,mode==0?T:W,'',mode==2?{wire:M,fill:'#ffffff'}:w);
return[base,A,B,Cc,E]};
const stp=s=>svg(400,330,s,'iso');
export const steps=[
(()=>{const [b,...r]=plat(0);return stp(b+r.join('')+m('scan',(()=>{const a=[P(-122,-122,96),P(122,-122,96),P(122,-122,-4),P(-122,-122,-4)];return `<path d="${path(a)}" fill="${Y}" fill-opacity=".42"/><path d="M${a[3].map(f1).join(' ')}L${a[2].map(f1).join(' ')}" stroke="${M}" stroke-width="4" stroke-linecap="round"/>`})(),[0,240,0],0,7))})(),
(()=>stp(plat(1).join('')))(),
(()=>{const [b,A,B,Cc,E]=plat(2);return stp(b+A+m('drop',B,[0,0,120],0,8)+m('drop',Cc,[0,0,130],1.2,8)+E)})(),
(()=>{const [b,A,B,Cc,E]=plat(3);return stp(b+A+B+ln(`M${P(-24,56,-4).map(f1).join(' ')}L${P(8,56,-4).map(f1).join(' ')}M${P(66,-18,-4).map(f1).join(' ')}L${P(66,30,-4).map(f1).join(' ')}`,Y,5)+Cc+E)})()];

const q=s=>svg(460,400,s,'pq');
export const five=[
/* six months, each step lower: the block keeps going down */
(()=>{at(226,176);const h=[150,124,98,72,46,20];return q(h.map((a,i)=>slab(-190+i*64,-70,-110,60,140,a,13,[M,M,'#3f8a68','#79b18f',S,T][i])).join('')+m('fall',slab(-184,-26,40,48,48,44,12,K,C(24,24,8,Y)),[0,0,0],0,9))})(),
/* the key that is pressed every day */
(()=>{at(230,206);let s=slab(-150,-150,-40,300,300,28,36,DG);for(let a=0;a<3;a++)for(let b=0;b<3;b++){const l=a==1&&b==1;const k=slab(-134+a*92,-134+b*92,-12,84,84,34,20,l?Y:W,l?C(42,34,13,K)+`<path d="M18 68a24 20 0 0 1 48 0z" fill="${K}"/>`:R(14,14,22+((a+b)%2)*14,8,4,'#9cb8a6'));s+=l?m('press',k,[0,0,-22],0,2.6):k}return q(s)})(),
/* three parts are in place, the fourth drops in */
(()=>{at(230,220);return q(slab(-150,-150,-34,300,300,22,34,M,R(156,156,126,126,18,DG))+server(-132,-132,-12,122,122,2,W,M)+slab(12,-132,-12,122,122,50,18,S,page(122,122,M,'#7da05a')+R(12,56,98,50,10,W))+db(-71,71,-12,60,2,W,T)+m('drop',slab(12,12,-12,122,122,44,18,Y,ln('M36 62l18 19 34-40',K,11)),[0,0,150],0,6))})(),
/* everything steps up to one result */
(()=>{at(230,236);return q(cyl(0,0,-50,158,26,DG)+cyl(0,0,-24,120,26,W)+cyl(0,0,2,82,26,M)+up(-44,-44,28,88,88,44,150,m('grow',cyl(0,0,-20,44,124,K,ln('M26 46l13 13 25-29',Y,9)),[0,0,-50],0,4.4)))})(),
/* the system runs, someone's care goes around it */
(()=>{at(230,262);const ring=(a)=>{const [x,y]=P(0,0,40);return `<path d="M${x-142} ${y}A142 82 0 0 ${a?0:1} ${x+142} ${y}" fill="none" stroke="${Y}" stroke-width="17"/>`};return q(cyl(0,0,-50,150,22,DG)+m('orbit',ring(0),[0,0,78],0,6)+server(-62,-62,-28,124,124,5,W,M)+m('orbit',ring(1),[0,0,78],0,6))})()];

/* a straight way through a field of blocks */
export const plain=(()=>{at(280,206);let s=slab(-250,-170,-40,500,340,20,34,DG,R(20,140,460,60,16,Y)+ln('M44 170H446',K,4,'stroke-dasharray="2 14"'));const H=[[54,30,70,40,62,34],[34,62,28,54,36,66],0,[40,26,52,30,58,24],[24,44,30,60,28,40]];let back='',front='';H.forEach((r,b)=>{if(!r)return;r.forEach((h,a)=>{const x=slab(-236+a*80,-158+(b>2?b*64+4:b*64),-20,70,54,h,13,[M,'#1a5c45',W,'#2a7657',S,M][(a*2+b*3)%6]);b<2?back+=x:front+=x})});return svg(560,420,s+back+m('glide',shade(-236,-24,-20,54,48,13,.25)+slab(-236,-24,-19,54,48,44,13,W,ln('M15 24h22m-9-9l9 9-9 9',M,6)),[418,0,0],0,6)+front,'pl',undefined,'-92 -70 748 540')})();

/* six drawers, one for every question; the open one slides out */
export const ask=(()=>{at(226,196);const c=['#f1f6eb','#e3efd9',S,Y,M,K];let s=shade(-128,-118,-186,268,268,34,.12);const L=c.map((h,i)=>{const z=70-i*46;return [i,`<g class="q${i?'':' on'}" style="${D(0,86,0)}">${slab(-120,-120,z,240,240,38,26,h,i?'':'')}${`<g class="in">${slab(-92,60,z+38,60,44,12,10,h==Y?K:Y)}${slab(-18,60,z+38,104,44,8,10,h==W?T:W,R(12,12,54,6,3,M)+R(12,24,78,5,2.5,'#9cb8a6'))}</g>`}${onV(-120,120,z+38,R(96,14,48,9,4.500,light(h)?M:S))}</g>`]});return svg(452,470,s+L.reverse().map(x=>x[1]).join('')+`<g class="lid">${slab(-120,-120,116,240,240,18,26,DG,`<text x="120" y="176" text-anchor="middle" font-size="172" fill="${Y}" class="dt">?</text>`)}</g>`,'pic',undefined,'-62 -64 500 566')})();

const VB='0 6 440 326';
export const learn=[
/* two offers, weighed against each other */
(()=>{at(220,168);const doc=(u,c,t)=>slab(u,-62,0,116,124,16,12,c,R(14,16,56,9,4.5,M)+[0,1,2].map(i=>C(20,48+i*24,6,i==2&&t?'#c4d4c0':M)+R(34,44+i*24,i==1?46:62,7,3.5,'#9cb8a6')).join(''));return svg(440,290,slab(-160,-86,-36,320,172,16,28,M)+slab(-12,-12,-20,24,24,34,8,DG)+m('bobA',doc(-138,W,1)+'',[0,0,34],0,6)+m('bobB',doc(22,Y,0),[0,0,34],0,6),'le',undefined,VB)})(),
/* eight questions, answered one after another */
(()=>{at(220,150);let s=slab(-166,-90,-34,332,180,18,28,K);[...Array(8)].forEach((_,i)=>{const a=i%4,b=i>>2;s+=slab(-150+a*77,-74+b*77,-16,70,70,16,16,DG)+m('tile',slab(-150+a*77,-74+b*77,0,70,70,14,16,W,ln('M22 36l10 10 18-21',M,8)),[0,0,46],i*.55,9)});return svg(440,290,s,'le',undefined,VB)})(),
/* a list, ticked off */
(()=>{at(220,152);let s=slab(-120,-134,-26,240,268,18,24,M)+slab(-104,-108,-8,208,228,8,14,W,[0,1,2].map(i=>R(78,34+i*66,100,11,5.5,M)+R(78,52+i*66,70,8,4,'#9cb8a6')).join(''))+slab(-44,-140,-8,88,34,20,12,K);[0,1,2].forEach(i=>{s+=slab(-86,-84+i*66,0,42,42,8,11,T)+m('drop',slab(-86,-84+i*66,8,42,42,18,11,Y,ln('M12 22l7 7 12-14',K,6)),[0,0,90],i*1.1,8)});return svg(440,290,s,'le',undefined,VB)})()];
const N=[['200+','Digital Solutions'],['80+','Client Partnerships'],['18+','Years of Engineering Experience*'],['10+','Countries']];
export const nums=`<div class="tb"><canvas class="bf" aria-hidden="true"></canvas><ul class="tr">${N.map(([a,b],i)=>`<li class="${i?'':'on'}"><button type="button" aria-pressed="${!i}"><b>${a}</b><span>${b}</span></button></li>`).join('')}</ul></div>`;



/* ---- four services: four different scenes on four different colours ---- */
export const svs=(()=>{const en=(i,s)=>`<g class="en" style="--i:${i}">${s}</g>`,pp=(i,s)=>`<g class="pp" style="--i:${i}">${s}</g>`,big=(s,vb)=>svg(640,480,s,'vg','xMidYMid meet',vb);
return[
/* software: servers, a live dashboard, data, one new part */
(()=>{at(320,236);return big(shade(-190,-164,-60,400,350,40,.14)+slab(-196,-170,-34,392,340,24,38,DG,R(16,16,360,308,26,'none',`stroke="${S}" stroke-opacity=".28" stroke-width="2" stroke-dasharray="4 9"`))+
en(0,server(-160,-140,-10,112,96,4,W,M))+
en(1,wall(-16,-116,-10,184,138,14,14,W,R(9,9,166,120,8,K)+pp(0,R(22,22,60,10,5,Y))+[0,1,2,3].map(i=>pp(.4+i*.3,R(22,44+i*18,[44,36,44,28][i],9,4.5,i%2?S:'#2f7a5a'))).join('')+R(76,44,86,30,6,'#174a38')+pp(1,ln('M84 66l16-10 16 6 20-12 18 4',Y,4))+pp(1.4,R(76,84,38,30,6,M))+pp(1.8,R(124,84,38,30,6,S))))+
en(2,db(-104,66,-10,54,3,S,W))+
en(3,slab(-12,34,-10,88,104,26,18,M,R(16,18,40,8,4,W)+R(16,36,56,7,3.5,S)+R(16,52,46,7,3.5,S)))+
en(4,slab(90,34,-10,88,104,38,18,Y,ln('M28 54l14 14 24-28',K,8))),'20 -8 600 484')})(),
/* websites: the page on a big screen and on a phone */
(()=>{at(320,262);return big(shade(-190,-144,-60,400,310,40,.16)+slab(-196,-150,-34,392,300,24,38,DG)+
en(0,wall(-168,-92,-10,300,216,18,18,W,R(0,0,300,216,18,T)+R(0,0,300,34,18,W)+R(0,18,300,16,0,W)+C(18,17,5,M)+C(34,17,5,S)+R(196,13,32,8,4,'#9cb8a6')+R(236,13,44,8,4,M)+`<circle cx="226" cy="104" r="34" fill="${Y}"/><path d="M130 216l62-84 34 40 22-26 52 58v-6a18 18 0 0 1-18 18z" fill="${M}"/>`+pp(0,R(20,62,112,15,7.5,K))+pp(.3,R(20,84,84,15,7.5,K))+pp(.6,R(20,112,96,7,3.5,'#7da08d')+R(20,125,76,7,3.5,'#7da08d'))+pp(.9,R(20,148,66,24,12,K))))+
en(1,slab(-150,40,-10,92,78,20,16,W,R(12,12,68,30,8,S)+R(12,52,48,8,4,M)))+en(2,slab(-44,40,-10,92,78,20,16,S,R(12,12,68,30,8,M)+R(12,52,48,8,4,K)))+
en(3,wall(74,44,-10,82,150,12,16,K,R(6,6,70,138,11,W)+R(6,6,70,62,11,M)+C(52,32,13,Y)+pp(.6,R(14,80,46,8,4,K))+pp(.9,R(14,94,54,5,2.5,'#9cb8a6')+R(14,104,42,5,2.5,'#9cb8a6'))+pp(1.2,R(14,120,40,14,7,Y)))),'20 -48 600 516')})(),
/* search: one search in front, results climbing behind it */
(()=>{at(320,270);const H=[44,74,106,146],c=['#1b8a63','#4fae83',S,Y];return big(shade(-190,-144,-60,400,310,40,.22)+slab(-196,-150,-34,392,300,24,38,'#0b3a2b')+
H.map((h,i)=>en(i*.7,up(-168+i*86,-116,-10,76,112,18,h+40,m('grow',slab(-168+i*86,-116,-50,76,112,h+40,18,c[i],R(14,16,34,8,4,i>1?K:W)+R(14,34,48,6,3,i>1?M:S)+R(14,46,40,6,3,i>1?M:S)+(i==3?ln('M20 76l12 12 22-24',K,8):'')),[0,0,-18-i*9],i*.35,4.5)))).join('')+
en(3.4,slab(-168,54,-10,336,66,24,30,W,`<circle cx="36" cy="31" r="12" fill="none" stroke="${M}" stroke-width="6"/>`+ln('M45 41l9 9',M,7)+pp(.4,R(72,28,150,10,5,K))+R(262,14,58,38,19,Y)+ln('M282 33h18M293 26l7 7-7 7',K,4))),'20 10 600 462')})(),
/* automation: messages go in, finished work comes out */
(()=>{at(320,240);const env=slab(-206,-26,20,46,52,14,8,W,ln('M6 10l17 15 17-15',M,4)),ok=slab(62,-24,20,46,48,26,12,Y,ln('M13 25l8 8 14-17',K,5));return big(shade(-216,-114,-60,452,250,40,.14)+slab(-222,-120,-34,444,240,24,38,DG)+
en(0,slab(-212,-40,-10,424,80,20,22,K,[...Array(12)].map((_,i)=>ln(`M${22+i*34} 30l10 10-10 10`,'#3f8a68',4)).join('')))+
[0,1,2].map(i=>m('belt',env,[142,0,0],i*1.6,4.8)).join('')+
en(1.4,slab(-70,-76,-10,140,152,112,30,M,R(18,18,104,116,20,DG)+`<text x="70" y="93" text-anchor="middle" font-family="Plus Jakarta Sans,Arial" font-weight="700" font-size="50" fill="${Y}">AI</text>`)+onV(-70,76,102,C(26,24,6,Y,'class="m led" style="--i:0;--T:1.6s"')+C(46,24,6,Y,'class="m led" style="--i:.5;--T:1.6s"')+R(20,48,100,8,4,'#0a4a35')+R(20,64,100,8,4,'#0a4a35')))+
[0,1,2].map(i=>m('belt',ok,[104,0,0],i*1.6+.8,4.8)).join(''),'0 -10 640 470')})()]})();


/* ---- four kinds of business, one drawing each ---- */
export const aud=[
/* a first product climbs step by step */
(()=>{at(230,214);const h=[20,44,70,98,128];return q(shade(-160,-84,-60,330,170,30,.1)+h.map((a,i)=>slab(98-i*64,-70,-60,60,140,a,13,[T,S,'#79b18f','#3f8a68',M][i])).join('')+m('grow',slab(-150,-26,72,44,52,44,12,Y,ln('M12 27l8 9 14-18',K,5)),[0,0,-16],0,4))})(),
/* a brand: its shop front, online */
(()=>{at(226,238);return q(slab(-150,-130,-50,300,270,22,34,M,R(20,196,260,54,16,DG))+wall(-124,-70,-28,230,170,16,16,W,R(0,0,230,170,16,W)+R(0,0,230,30,15,DG)+R(0,16,230,14,0,DG)+C(18,15,5,Y)+C(34,15,5,S)+R(18,48,92,104,10,S)+C(64,88,22,M)+R(42,122,44,9,4.5,M)+R(126,52,84,11,5.5,K)+R(126,72,64,7,3.5,'#9cb8a6')+R(126,85,74,7,3.500,'#9cb8a6')+R(126,122,62,26,13,Y))+m('press',slab(38,40,-28,84,80,44,18,Y,`<path d="M42 62C24 48 20 40 20 33a11 11 0 0 1 22-4 11 11 0 0 1 22 4c0 7-4 15-22 29z" fill="${K}"/>`),[0,0,-14],0,3.4))})(),
/* large systems: a new part joins what already works */
five[2].replace('M36 62l18 19 34-40','M34 60l18 19 36-41'),
/* a dependable partner takes its place in the team */
five[1]];
/* ---- three decisions, one on top of the other; the chosen one opens ---- */
export const tower=(()=>{at(204,196);const z=[132,66,0],face=[
(a,b)=>[0,1,2].map(i=>R(34,46+i*50,150,10,5,b)+R(34,46+i*50,[96,56,122][i],10,5,a)+C(34+[96,56,122][i],51+i*50,13,a)).join(''),
(a,b)=>[[70,76],[146,76],[108,142]].map(([x,y],i)=>C(x,y-16,15,i==2?a:b)+`<path d="M${x-26} ${y+30}a26 24 0 0 1 52 0z" fill="${i==2?a:b}"/>`).join(''),
(a,b)=>R(32,34,150,16,8,a)+R(32,62,104,12,6,b)+[0,1,2,3].map(i=>R(36+i*38,[150,130,112,92][i],26,[34,54,72,92][i],6,i==3?a:b)).join('')],col=[[W,M,'#bcd3bf'],[M,W,'#5fa587'],[DG,S,'#3f8a68']];
return svg(410,470,`<g class="sh">${shade(-120,-110,-14,250,250,44,.13)}</g>`+[2,1,0].map(i=>`<g class="ly l${i}"><g class="nr">${slab(-110,-110,z[i],218,218,34,38,col[i][0],face[i](col[i][1],col[i][2]))}</g><g class="lt">${slab(-110,-110,z[i],218,218,34,38,Y,face[i](K,'#6f9a1c'))}</g></g>`).join(''),'twr','xMidYMid meet','8 -150 392 480')})();
/* ---- footer: the promise in one line, one small moving sign after each part ---- */
export const vow=[
`<path d="M37 13h30a9 9 0 0 1 9 9v10a9 9 0 0 1-9 9H50l-9 8v-8h-4a9 9 0 0 1-9-9V22a9 9 0 0 1 9-9z" fill="${K}"/>`+[0,1,2].map(i=>`<circle class="v1" style="--i:${i}" cx="${42+i*10}" cy="27" r="3.4" fill="${Y}"/>`).join(''),
[[26,30,M],[44,30,DG],[62,30,M],[35,12,Y],[53,12,'#79b18f']].map(([x,y,c],i)=>`<rect class="v2" style="--i:${i}" x="${x}" y="${y}" width="16" height="16" rx="4.5" fill="${c}"/>`).join(''),
`<circle cx="52" cy="29" r="17" fill="none" stroke="#ffffff40" stroke-width="4.5"/><circle class="v3" cx="52" cy="29" r="17" fill="none" stroke="${Y}" stroke-width="4.5" stroke-linecap="round" pathLength="100" stroke-dasharray="30 70"/>`+ln('M45 29.500l5 5 9.500-11','#fff',4.2)].map((s,i)=>`<svg class="vc" viewBox="0 0 104 58" aria-hidden="true"><rect width="104" height="58" rx="29" fill="${[Y,W,M][i]}"/>${s}</svg>`);
/* soft floor of tiles behind the footer; a few light up in turn */
export const tiles=(()=>{const t=(x,y)=>`M${x} ${y-21}l37 21-37 21-37-21z`;let s='';for(let r=0;r<13;r++)for(let c=0;c<12;c++)s+=t(42+c*84+(r%2)*42,24+r*24);return svg(1000,340,`<path d="${s}" fill="#fff" fill-opacity=".035"/>`+[[3,2],[6,1],[8,4],[5,5],[9,2],[7,6],[10,5],[4,3],[9,7],[6,8]].map(([c,r],i)=>`<path class="tl" style="--i:${i}" d="${t(42+c*84+(r%2)*42,24+r*24)}" fill="${i%3?'#1b8a63':Y}"/>`).join(''),'tls','xMaxYMin slice')})();

/* ---- contact: every answered question sets one piece in its place ---- */
export const build=(()=>{at(230,196);const w={wire:S},pc=(i,a,b)=>`<g class="pc" data-i="${i}"><g class="wi">${a}</g><g class="so2">${b}</g></g>`;return svg(460,360,shade(-160,-134,-46,320,276,34,.2)+slab(-160,-134,-32,320,268,24,34,M,R(14,14,292,240,24,'none',`stroke="${S}" stroke-opacity=".35" stroke-width="2" stroke-dasharray="4 9"`))+
pc(0,slab(-136,-112,-8,90,76,90,12,W,'',w),server(-136,-112,-8,90,76,3,W,M))+
pc(2,wall(-22,-104,-8,156,112,13,12,W,'',w),wall(-22,-104,-8,156,112,13,12,W,R(8,8,140,96,7,K)+R(20,20,52,9,4.5,Y)+[0,1,2].map(i=>R(20,38+i*15,[40,32,38][i],7,3.5,S)).join('')+R(70,38,66,54,6,'#174a38')+ln('M78 80l14-18 14 10 20-26',Y,5)))+
pc(1,cyl(-88,56,-8,44,78,W,'',w),db(-88,56,-8,44,3,S,W))+
pc(3,slab(-28,16,-8,74,92,26,16,W,'',w),slab(-28,16,-8,74,92,26,16,S,R(14,18,40,8,4,M)+R(14,36,48,7,3.5,'#7da05a')+R(14,50,34,7,3.5,'#7da05a')))+
pc(4,slab(62,16,-8,78,92,44,18,W,'',w),slab(62,16,-8,78,92,44,18,Y,ln('M20 48l14 15 26-32',K,9))),'bd','xMidYMid meet','2 2 456 358')})();
