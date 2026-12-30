/* eslint-disable */
/* Drawings of the approved Product Engineering and Business Portals pages, unchanged. */
import { K, DG, M, Y, W, T, S, at, P, D, f1, mix, slab, cyl, wall, onV, shade, R, C, ln, m, svg, sit, up, laptop, server, db, page, code, light, path } from './kit.js';
export const product1 = (() => {
const V=(vb,s,c='xi')=>svg(0,0,s,c,'xMidYMid meet',vb),ck=(x,y,k=1,c=K,w=7)=>ln(`M${x} ${y}l${11*k} ${11*k} ${20*k}-${22*k}`,c,w),pts=(...a)=>'M'+a.map(p=>P(...p).map(f1).join(' ')).join('L'),man=(x,y,k,c)=>C(x,y,9*k,c)+`<path d="M${x-17*k} ${y+29*k}a${17*k} ${16*k} 0 0 1 ${34*k} 0z" fill="${c}"/>`,base=(w,d,c=DG,z=-30,h=22)=>slab(-w/2,-d/2,z,w,d,h,34,c,R(12,12,w-24,d-24,24,'none',`stroke="${S}" stroke-opacity=".34" stroke-width="2" stroke-dasharray="3 10"`));
/* hero: a product on a grid; every new part has its place, the tenth as easily as the second */
const hero=(()=>{at(0,0);const c=126,g=(a,b)=>[-252+a*c,-189+b*c],F=[page(108,108,M,'#8fae98')+R(12,52,84,42,8,'#cfe2c4'),R(14,16,34,34,10,K)+R(56,18,38,8,4,M)+R(56,34,28,7,3.5,'#8fae98')+R(14,64,80,28,9,W),C(54,46,20,K)+R(24,78,60,9,4.5,M),[0,1,2,3].map(i=>R(16+i*21,[56,40,48,24][i],14,[36,52,44,68][i],5,i==3?K:M)).join(''),ck(34,56,1.2,K,9),R(14,18,80,16,8,K)+R(14,42,80,16,8,M)+R(14,66,50,16,8,K)];
let s=shade(-286,-210,-74,588,452,44,.3)+slab(-280,-216,-46,560,432,34,46,M,[...Array(12)].map((_,i)=>R(28+(i%4)*c,27+(i/4|0)*c,c-0,c-0,20,'none',`stroke="${S}" stroke-opacity=".3" stroke-width="2" stroke-dasharray="4 9"`)).join(''));
const L=[(u,v)=>server(u+9,v+9,-12,108,108,4,W,M),(u,v)=>wall(u+2,v+60,-12,122,128,13,14,W,R(8,8,106,112,8,K)+R(20,22,46,9,4.5,Y)+[0,1,2,3].map(i=>R(20,44+i*16,[62,42,74,52][i],7,3.5,S)).join('')),(u,v)=>slab(u+9,v+9,-12,108,108,26,20,S,F[1]),(u,v)=>slab(u+9,v+9,-12,108,108,26,20,W,F[0]),
(u,v)=>db(u+63,v+63,-12,50,3,S,W),(u,v)=>slab(u+9,v+9,-12,108,108,26,20,Y,F[4]),(u,v)=>slab(u+9,v+9,-12,108,108,26,20,DG,ln('M34 34l40 40M74 34l-40 40',Y,8)),(u,v)=>slab(u+9,v+9,-12,108,108,26,20,W,F[3]),
(u,v)=>slab(u+9,v+9,-12,108,108,26,20,S,F[5]),(u,v)=>slab(u+9,v+9,-12,108,108,26,20,W,F[2]),(u,v)=>slab(u+9,v+9,-12,108,108,26,20,Y,F[3].replaceAll(M,K)),(u,v)=>slab(u+9,v+9,-12,108,108,26,20,DG,ck(34,56,1.2,Y,9))];
const seq={2:0,5:1,6:2,8:3,9:4,10:5,7:6,11:7,3:8};L.forEach((f,i)=>{const [u,v]=g(i%4,i/4|0),x=f(u,v);s+=i in seq?m('xd',x,[0,0,190],seq[i],15):x});return V('-440 -318 880 610',s,'xhero')})();
/* six services */
const sv=(s,vb='-232 -208 464 392')=>V(vb,s);
const services=[
(()=>{at(0,20);return sv(base(300,260)+server(-134,-112,-8,96,88,4,W,M)+wall(-20,-94,-8,150,122,13,12,W,R(8,8,134,106,7,K)+R(20,22,54,9,4.5,Y)+[0,1,2].map(i=>R(20,44+i*16,[42,32,40][i],7,3.5,S)).join('')+R(76,42,54,58,6,'#174a38')+ln('M82 88l14-20 14 10 14-22',Y,5))+m('bobA',slab(-128,24,-8,100,84,26,18,Y,ck(34,42,1.1,K,8)),[0,0,-14],0,5)+slab(4,14,-8,120,98,18,18,S,page(120,98,M,'#7da05a')))})(),
(()=>{at(0,26);const a=[[-140,-140],[36,-140],[-140,36],[36,36]];return sv(base(320,320)+a.map(([u,v],i)=>i==3?'':'').join('')+a.map(([u,v])=>ln(pts([0,0,-8],[u+52,v+52,-8]),Y,5,'stroke-dasharray="2 11"')).join('')+a.slice(0,3).map(([u,v],i)=>m('bobA',slab(u,v,-8,104,104,24,18,[W,S,W][i],man(30,28,.9,K)+R(56,18,34,7,3.5,M)+R(56,34,24,6,3,'#7da05a')+R(14,66,76,24,8,i==1?W:T)),[0,0,-12],i,5)).join('')+cyl(0,0,-8,44,52,K,ln('M26 46l13 13 25-29',Y,9))+m('bobA',slab(36,36,-8,104,104,24,18,Y,man(30,28,.9,K)+R(56,18,34,7,3.5,K)+R(56,34,24,6,3,DG)+R(14,66,76,24,8,W)),[0,0,-12],3,5))})(),
(()=>{at(0,30);const w={wire:S,fill:'#ffffff0a'};return sv(base(310,270)+slab(-134,-114,-8,92,92,62,16,W,'',w)+slab(-28,-114,-8,150,92,34,16,W,'',w)+slab(66,4,-8,64,104,34,16,W,'',w)+m('drop',slab(-134,2,-8,180,106,34,20,Y,R(18,20,60,12,6,K)+R(18,42,86,9,4.500,DG)+R(18,58,64,9,4.5,DG)+slabk()),[0,0,110],0,8))})(),
(()=>{at(-6,46);return sv(base(290,240)+laptop(-108,-62,-8,1.95)+m('bobA',slab(66,70,-8,70,42,18,12,Y,ck(20,20,.8,K,6)),[0,0,-14],1,5))})(),
(()=>{at(0,46);const ph=(u,v,h,c,face)=>wall(u,v,-8,104,h,15,20,c,face);return sv(base(280,240)+ph(-96,-84,186,W,R(8,8,88,170,14,K)+R(20,24,42,9,4.5,Y)+[0,1,2].map(i=>R(20,48+i*36,64,28,8,'#174a38')+C(34,62+i*36,7,i==1?Y:S)+R(46,58+i*36,28,6,3,S)).join(''))+m('bobA',ph(-2,12,186,K,R(8,8,88,170,14,W)+R(8,8,88,56,14,Y)+man(52,24,.9,K)+[0,1].map(i=>R(20,78+i*20,[62,46][i],8,4,M)).join('')+R(20,132,64,26,13,K)+ln('M44 145h16m-6-6l6 6-6 6',Y,4)),[0,0,-14],0,5))})(),
(()=>{at(0,40);const l=(z,c,t='')=>slab(-92,-92,z,184,184,32,24,c,t);return sv(base(290,270)+l(-8,W)+l(26,M)+m('xs',slab(-92,-92,60,184,184,32,24,Y,'')+onV(-92,92,92,R(22,12,60,9,4.5,K)),[118,0,0],0,7)+l(94,W,ln('M58 96l24 24 46-52',M,13)))})()];
function slabk(){return ln('M128 46h26m-11-11l11 11-11 11',K,8)}
/* three states of one product */
const stages=(()=>{const b=(u,v,c,h=30,t='',w=76)=>slab(u,v,-8,w,w,h,16,c,t),go=n=>{at(0,40);let s=base(320,320,n==2?'#174a38':DG);const l=(a,b,c=S)=>ln(pts([a[0],a[1],-7],[b[0],a[1],-7],[b[0],b[1],-7]),c,4.5,'class="xl"');
const p=[[-134,-134],[-38,-134],[58,-134],[-134,-38],[58,-38],[-134,58],[-38,58],[58,58]].map(a=>a),c=a=>[a[0]+38,a[1]+38];
if(n==0)return s+l([0,0],c(p[7]),Y)+l([0,0],c(p[0]),Y)+b(-44,-44,Y,40,ck(26,46,1,K,8),88)+b(...p[7],W,28,page(76,76,M,'#8fae98'));
[0,2,4,5,7].concat(n==2?[1,3,6]:[]).forEach(i=>s+=l([0,0],c(p[i]),i%2?Y:S));if(n==2)[[0,4],[1,7],[3,2],[5,1],[6,4]].forEach(([a,d])=>s+=ln(pts([...c(p[a]),-7],[c(p[d])[0],c(p[a])[1],-7],[...c(p[d]),-7]),'#f1f6eb',3.5,'stroke-opacity=".7"'));
const pc=(i,col,h)=>b(...p[i],col,h,page(76,76,light(col)?M:S,light(col)?'#8fae98':'#3f8a68'));
const O=n==1?[[0,W,30],[2,S,46],[4,W,30],[5,M,30],[7,S,30]]:[[0,W,96],[1,S,62],[2,M,118],[3,M,70],[4,W,84],[5,S,104],[6,W,58],[7,M,78]];const mid=n==1?b(-44,-44,Y,54,ck(26,46,1,K,8),88):slab(-44,-44,-8,88,88,150,18,Y,'')+m('xw',slab(-50,-50,146,100,100,30,18,K,ln('M50 24v32',Y,10)+C(50,76,6,Y)),[0,0,0],0,3);
[0,1,2,3].forEach(i=>{const o=O.find(x=>x[0]==i);if(o)s+=pc(...o)});s+=mid;[4,5,6,7].forEach(i=>{const o=O.find(x=>x[0]==i);if(o)s+=pc(...o)});if(n==2)s+=m('xw',slab(-130,-126,90,60,60,34,14,Y),[0,0,0],1,3.4)+m('xw',slab(70,-122,112,54,54,28,14,W),[0,0,0],.5,3.8);return s};return [0,1,2].map(n=>V('-300 -170 600 400',go(n)))})();
return { hero, services, stages };
})();
export const product2 = (() => {
const V=(vb,s,c='xi')=>svg(0,0,s,c,'xMidYMid meet',vb),ck=(x,y,k=1,c=K,w=7)=>ln(`M${x} ${y}l${11*k} ${11*k} ${20*k}-${22*k}`,c,w),pts=(...a)=>'M'+a.map(p=>P(...p).map(f1).join(' ')).join('L'),man=(x,y,k,c)=>C(x,y,9*k,c)+`<path d="M${x-17*k} ${y+29*k}a${17*k} ${16*k} 0 0 1 ${34*k} 0z" fill="${c}"/>`,base=(w,d,c=DG,z=-30,h=22)=>slab(-w/2,-d/2,z,w,d,h,34,c,R(12,12,w-24,d-24,24,'none',`stroke="${S}" stroke-opacity=".34" stroke-width="2" stroke-dasharray="3 10"`));
const q=s=>V('-210 -190 420 350',s,'pq');
const approach=[
(()=>{at(0,30);const [x,y]=P(-20,0,72);return q(base(300,250,M)+slab(-126,-100,-8,250,200,12,18,W,R(20,22,96,14,7,M)+[0,1,2,3].map(i=>R(20,52+i*22,[130,96,150,110][i],9,4.5,'#a9c3ae')).join('')+R(178,22,52,60,10,S)+R(178,96,52,80,10,T))+m('scan',`<g transform="translate(${f1(x)} ${f1(y)})"><path d="M44 40l40 42" stroke="${K}" stroke-width="17" stroke-linecap="round"/><circle r="58" fill="${Y}" fill-opacity=".5" stroke="${K}" stroke-width="12"/></g>`,[60,40,0],0,7))})(),
(()=>{at(0,30);let s=base(300,300,DG);[[0,0],[1,0],[2,0],[0,1],[2,1],[0,2],[1,2],[2,2]].slice(0,4).forEach(([a,b],i)=>s+=slab(-132+a*92,-132+b*92,-8,80,80,20,16,i%2?S:W,page(80,80,M,'#8fae98')));s+=m('bobA',slab(-46,-46,-8,92,92,64,22,K,man(46,30,1.15,Y)),[0,0,-16],0,5);[[2,1],[0,2],[1,2],[2,2]].forEach(([a,b],i)=>s+=slab(-132+a*92,-132+b*92,-8,80,80,20,16,i%2?W:S,page(80,80,M,'#8fae98')));return q(s)})(),
(()=>{at(0,30);return q(base(310,270,M)+slab(-136,-116,-8,124,108,56,20,W,page(124,108,M,'#8fae98'))+slab(8,-116,-8,124,108,56,20,S,R(16,16,60,12,6,M)+R(16,40,90,48,10,W))+slab(-136,10,-8,124,108,56,20,DG,ln('M42 34l40 40M82 34l-40 40',Y,9))+m('dock',slab(8,10,-8,124,108,56,20,Y,ck(38,58,1.4,K,10)),[110,0,0],0,8))})(),
(()=>{at(0,46);return q(base(290,270,DG)+slab(-88,-88,-8,176,176,34,20,W)+m('xs',slab(-88,-88,28,176,176,34,20,Y,'')+onV(-88,88,62,R(20,13,66,9,4.5,K)+C(150,17,6,K)),[0,72,0],0,7)+slab(-88,-88,64,176,176,34,20,M)+onV(-88,88,98,R(20,13,66,9,4.5,K)+C(150,17,6,Y))+slab(-88,-88,100,176,176,34,20,W,ln('M52 92l24 24 46-52',M,13)))})()];
/* four decisions: every part belongs to one phrase of the text */
const four=(()=>{at(0,30);const g=(i,s)=>`<g class="x4" data-i="${i}">${s}</g>`,l=(a,b)=>ln(pts(a,[b[0],a[1],a[2]],b),S,5,'stroke-dasharray="2 12"');return V('-330 -265 660 520',shade(-196,-186,-62,420,400,44,.14)+slab(-200,-196,-38,400,392,30,44,DG,R(14,14,372,364,32,'none',`stroke="${S}" stroke-opacity=".34" stroke-width="2" stroke-dasharray="3 10"`))+l([-100,-100,-7],[100,-100,-7])+l([-100,-100,-7],[-100,100,-7])+l([100,-100,-7],[100,100,-7])+l([-100,100,-7],[100,100,-7])+
g(0,db(-98,-98,-8,66,4,W,S))+
g(1,wall(20,-120,-8,160,150,14,14,W,R(9,9,142,132,8,K)+R(24,26,56,10,5,Y)+ln('M34 58v52M34 74h26M34 104h26',S,5)+[0,1].map(i=>R(68,67+i*30,[62,44][i],14,7,i?Y:S)).join('')))+
g(2,slab(-170,34,-8,140,140,34,22,Y,man(44,34,1.25,K)+man(98,34,1.25,DG)+R(20,92,100,28,14,K)+C(106,106,9,Y)))+
g(3,slab(34,34,-8,140,140,34,22,S,ln('M26 70h34M80 70h34',K,10)+C(60,70,11,K)+C(80,70,11,W)+R(20,106,60,9,4.5,M))))})();
const fit=[(()=>{at(0,20);return V('-190 -190 380 320',base(280,240,DG)+slab(-120,-100,-8,240,200,44,24,W,R(66,46,108,108,20,'#9db8a4'))+m('drop',slab(-52,-52,-4,104,104,72,18,K,ck(34,54,1.3,Y,10)),[0,0,110],0,7))})(),
(()=>{at(0,26);return V('-190 -190 380 320',base(280,240,DG)+slab(-120,-100,-8,240,200,44,24,S,R(86,66,68,68,14,DG))+m('bobA',shade(-74,-74,38,148,148,24,.3)+slab(-74,-74,74,148,148,56,24,M,ln('M74 38v72M38 74h72',W,13)),[0,0,-20],0,5))})()];
/* engineering quality */
const Q=s=>V('-250 -235 500 440',s,'vg');
const quality=[
(()=>{at(0,40);return Q(base(340,290,M)+m('bobA',wall(-120,-92,-8,170,196,12,14,S,''),[0,0,-10],1,6)+wall(-92,-40,-8,170,196,12,14,W,R(20,22,84,13,6.5,K)+[0,1,2].map(i=>R(20,50+i*17,[126,104,118][i],8,4,'#a9c3ae')).join('')+R(20,112,56,52,9,Y)+ln('M34 138l10 10 18-20',K,6)+[0,1,2].map(i=>R(90,114+i*18,[58,44,52][i],8,4,M)).join(''))+m('bobA',slab(66,46,-8,78,78,24,16,Y,ln('M22 56l30-30 8 8-30 30-10 2z',K,5)),[0,0,-14],0,5))})(),
(()=>{at(0,40);let s=base(350,350,DG);[...Array(9)].forEach((_,i)=>{const a=i%3,b=i/3|0,h=i==4||i==1||i==5,x=slab(-154+a*106,-154+b*106,-8,96,96,h?58:16,18,h?Y:W,h?ck(30,50,1.2,K,9):page(96,96,'#8fae98','#cfdccf'));s+=h?m('bobA',x,[0,0,-14],[0,0,1.2,0,0,2.4][i],5):x});return Q(s)})(),
(()=>{at(0,40);return Q(base(360,280,M)+wall(-92,-70,-8,190,176,13,14,W,R(9,9,172,158,8,K)+[0,1,2,3,4].map(i=>R(26,28+i*24,16,10,5,[S,Y,S,Y,S][i])+R(50,28+i*24,[84,60,98,72,54][i],10,5,i%2?Y:'#3f8a68')).join(''))+m('bobA',cyl(-104,82,-8,50,30,Y,man(50,36,1.3,K)),[0,0,-14],0,5)+m('bobA',cyl(52,82,-8,50,30,W,man(50,36,1.3,M)),[0,0,-14],1.6,5))})(),
(()=>{at(0,30);let s=slab(-220,-66,-30,440,132,22,34,DG,R(18,30,404,72,20,'#174a38'));const box=slab(-218,-40,-8,80,80,54,16,Y,ck(26,42,1,K,8));s+=[0,1,2].map(i=>m('belt',box,[356,0,0],i*2.6,7.8)).join('');s=s.replace(/class="m blt"/g,'class="m xb"');return Q(s+wall(-20,56,-8,104,150,13,18,W,R(10,10,84,130,12,K)+C(52,58,24,'none',`stroke="${Y}" stroke-width="7"`)+ck(42,58,.75,Y,6)+R(24,106,56,10,5,S)))})()];
/* the years after launch: one more step at a time */
const years=(()=>{at(0,0);let s=slab(-420,-70,-30,840,140,20,40,DG,R(26,58,788,24,12,M));for(let i=0;i<6;i++){const h=34+i*22;s+=m('xg',slab(-392+i*134,-46,-10,96,92,h,20,[W,S,M,W,S,K][i],i==5?ck(32,48,1.3,Y,10):page(96,92,i==2?S:M,i==2?'#3f8a68':'#8fae98')),[0,0,-14],i*.55,6.6)}return V('-440 -300 880 560',s,'xyears')})();
const lock=(()=>{at(0,24);return V('-130 -130 260 240',base(190,190,DG)+m('bobA',slab(-58,-34,-8,116,72,58,20,Y,'')+onV(-34,2,88,ln('M10 38V4a24 24 0 0 1 48 0v34',M,13))+onV(-58,38,50,C(58,24,9,K)+R(54,26,8,18,4,K)),[0,0,-10],0,5))})();
/* three drawers, one for every question */
const ask=(()=>{at(0,0);const c=[W,Y,M];let s=shade(-128,-118,-96,276,276,34,.12);const L=c.map((h,i)=>{const z=46-i*62;return `<g class="q${i?'':' on'}" style="${D(0,92,0)}">${slab(-120,-120,z,240,240,54,26,h)}<g class="in">${slab(-92,60,z+54,60,44,14,10,h==Y?K:Y)}${slab(-18,60,z+54,104,44,9,10,h==W?T:W,R(12,12,54,6,3,M)+R(12,24,78,5,2.5,'#9cb8a6'))}</g>${onV(-120,120,z+54,R(92,20,56,10,5,light(h)?K:Y))}</g>`});return V('-290 -290 580 540',s+L.reverse().join('')+slab(-120,-120,108,240,240,20,26,DG,`<text x="120" y="176" text-anchor="middle" font-size="172" fill="${Y}" class="dt">?</text>`),'xask')})();
return { approach, four, fit, quality, years, lock, ask };
})();
export const more = (() => {
const V=(vb,s,c='xi')=>svg(0,0,s,c,'xMidYMid meet',vb),pts=(...a)=>'M'+a.map(p=>P(...p).map(f1).join(' ')).join('L'),ck=(x,y,k=1,c=K,w=7)=>ln(`M${x} ${y}l${11*k} ${11*k} ${20*k}-${22*k}`,c,w),man=(x,y,k,c)=>C(x,y,9*k,c)+`<path d="M${x-17*k} ${y+29*k}a${17*k} ${16*k} 0 0 1 ${34*k} 0z" fill="${c}"/>`,base=(w,d,c=DG,z=-30,h=22)=>slab(-w/2,-d/2,z,w,d,h,34,c,R(12,12,w-24,d-24,24,'none',`stroke="${S}" stroke-opacity=".34" stroke-width="2" stroke-dasharray="3 10"`));
const tx=(x,y,s,t,c)=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="700" text-anchor="middle" fill="${c}" style="font-family:var(--display)">${t}</text>`,sv=s=>V('-232 -208 464 392',s);
const dot=(...a)=>ln(pts(...a),Y,5,'stroke-dasharray="2 12"'),wrench=(x,y,k,c)=>`<path transform="translate(${x} ${y}) scale(${k})" d="M14.7 6.300a1 1 0 0 0 0 1.400l1.600 1.600a1 1 0 0 0 1.400 0l3.770-3.770a6 6 0 0 1-7.940 7.940l-6.910 6.910a2.120 2.120 0 0 1-3-3l6.910-6.910a6 6 0 0 1 7.940-7.940l-3.760 3.760z" fill="${c}"/>`;
const cal=(u,v,z,c=W)=>slab(u,v,z,112,100,20,16,c,R(0,0,112,28,14,Y)+[...Array(12)].map((_,i)=>R(13+(i%4)*23,39+(i/4|0)*19,16,12,3.5,[2,5,6].includes(i)?M:T)).join(''));
/* order system, booking engine, internal platform */
const custom=(()=>{at(0,34);return sv(base(300,260)+wall(-124,-92,-8,232,152,12,13,W,R(9,9,214,134,9,K)+R(24,24,64,10,5,Y)+[0,1,2].map(i=>R(24,46+i*28,184,21,7,'#17493a')+R(34,53+i*28,[62,44,54][i],6,3,S)+R(156,51+i*28,42,11,5.5,[Y,S,Y][i])).join(''))+m('bobA',cal(-124,8,-8),[0,0,-10],0,5)+slab(18,14,-8,104,92,30,18,S,man(30,28,.8,K)+man(72,28,.8,DG)+R(14,64,76,9,4.5,M)+R(14,78,48,6,3,'#7da05a')))})();
/* portal or dashboard in the browser */
const web=(()=>{at(-6,46);const k=1.95,f=R(12,12,195,120,8,K)+R(24,24,50,9,4.5,Y)+R(24,44,44,76,6,'#17493a')+[0,1,2].map(i=>R(31,54+i*19,[28,22,30][i],5,2.5,S)).join('')+R(78,44,118,40,6,'#17493a')+ln('M86 76l22-14 20 8 24-20 34 6',Y,4.5)+R(78,92,54,28,6,S)+R(142,92,54,28,6,'#17493a')+R(86,102,30,7,3.5,DG);return sv(base(290,240)+laptop(-108,-62,-8,k,K,f))})();
/* one app for customers, one for staff in the field */
const mobile=(()=>{at(0,46);const ph=(u,v,c,f)=>wall(u,v,-8,104,186,13,20,c,f);return sv(base(256,216)+ph(-108,-84,W,R(8,8,88,170,14,K)+R(20,24,42,9,4.5,Y)+[0,1,2].map(i=>R(20,46+i*30,64,23,7,'#17493a')+R(28,54+i*30,[34,26,40][i],6,3,S)).join('')+R(20,144,64,20,10,Y))+m('bobA',ph(0,12,K,R(8,8,88,170,14,T)+ln('M14 64l28-16 46 22M34 134l8-24 46-20M42 50v58',W,7)+`<path d="M52 64a21 21 0 0 1 21 21c0 15-21 34-21 34s-21-19-21-34a21 21 0 0 1 21-21z" fill="${M}"/>`+C(52,85,8,W)+R(18,142,68,26,9,K)+ck(26,154,.5,Y,4)+R(46,152,30,6,3,S)),[0,0,-10],0,5))})();
/* easy to look after: open, repair, close */
const kept=(()=>{at(0,46);return V('-210 -190 420 350',base(290,270)+slab(-88,-88,-8,176,176,34,20,W)+m('xs',slab(-88,-88,28,176,176,34,20,Y)+onV(-88,88,62,R(20,13,66,9,4.5,K)+C(150,17,6,K)),[0,56,0],0,7)+slab(-88,-88,64,176,176,34,20,M)+onV(-88,88,98,R(20,13,66,9,4.5,K)+C(150,17,6,Y))+slab(-88,-88,100,176,176,34,20,W,wrench(34,34,4.6,M)),'pq')})();
/* after launch: we stay with it, or your team runs it from the documents */
const after=(()=>{at(0,0);let s=shade(-292,-100,-42,592,226,34,.12)+slab(-290,-106,-24,584,220,16,36,DG,R(12,12,560,196,26,'none',`stroke="${S}" stroke-opacity=".34" stroke-width="2" stroke-dasharray="3 10"`));
s+=dot([-60,0,-7],[-200,0,-7])+dot([60,0,-7],[200,0,-7]);
s+=slab(-264,-62,-8,124,124,20,24,W,man(42,34,1.15,K)+wrench(62,40,2.2,M)+R(24,92,76,9,4.5,'#8fae98'));
s+=wall(-86,-30,-8,172,138,12,14,W,R(9,9,154,120,10,K)+R(24,24,56,10,5,Y)+R(24,46,124,30,7,'#17493a')+ln('M34 68l22-12 20 8 26-14 34 6',Y,4.5)+R(24,84,58,30,7,S)+R(90,84,58,30,7,'#17493a')+ck(108,98,.8,Y,5));
const b=(z,c)=>slab(142,-60,z,118,120,16,12,c);s+=b(-8,S)+b(10,W)+m('bobA',slab(142,-60,28,118,120,16,12,Y,R(18,20,58,11,5.5,K)+[0,1,2].map(i=>R(18,46+i*18,[78,62,72][i],7,3.5,'#5d8a1f')).join('')),[0,0,-12],0,5.5);
return V('-370 -260 740 470',s,'xyears')})();
/* what is urgent, and what can wait */
const sort=(()=>{at(0,20);const w={wire:S},X=(i,u,v,c,f)=>`<g class="pc" data-i="${i}"><g class="wi">${slab(u,v,-2,84,84,26,16,W,'',w)}</g><g class="so2">${slab(u,v,-2,84,84,26,16,c,f)}</g></g>`,tray=(v,c,l)=>slab(-160,v,-20,330,118,16,28,c,R(10,10,310,98,20,'none',`stroke="${S}" stroke-opacity=".5" stroke-width="2" stroke-dasharray="3 9"`)),clock=c=>C(42,42,25,'none',`stroke="${c}" stroke-width="7"`)+ln('M42 28v15l10 7',c,6);
return V('-290 -190 580 400',shade(-164,-140,-40,342,292,34,.2)+tray(-146,'#0c3a2b')+X(3,-144,-130,W,R(16,20,40,8,4,M)+R(16,38,52,6,3,'#8fae98')+R(16,52,36,6,3,'#8fae98'))+X(4,-36,-130,S,R(16,20,40,8,4,M)+R(16,38,52,6,3,'#7da05a')+R(16,52,36,6,3,'#7da05a'))+X(5,72,-130,W,R(16,20,40,8,4,M)+R(16,38,52,6,3,'#8fae98')+R(16,52,36,6,3,'#8fae98'))+tray(26,M)+X(0,-144,42,Y,clock(K))+X(1,-36,42,Y,clock(K))+X(2,72,42,Y,clock(K)),'bd')})();
/* five requests, one first version */
const five=(()=>{at(0,20);const w={wire:S},pc=(i,a,b)=>`<g class="pc" data-i="${i}"><g class="wi">${a}</g><g class="so2">${b}</g></g>`;return V('-300 -230 600 440',shade(-196,-140,-40,404,306,34,.2)+slab(-200,-146,-22,400,300,16,36,M,R(12,12,376,276,26,'none',`stroke="${S}" stroke-opacity=".35" stroke-width="2" stroke-dasharray="3 10"`))+
[-2,-1,0,1,2].map(i=>ln(pts([i*74,-60,-5],[i*74,60,-5]),S,4,'stroke-opacity=".6"')).join('')+pc(5,wall(-140,-104,-6,280,164,12,15,W,'',w),wall(-140,-104,-6,280,164,12,15,W,R(9,9,262,146,10,K)+R(24,24,70,11,5.5,Y)+[0,1,2,3,4].map(i=>R(24+i*47,50,40,86,8,'#17493a')+tx(44+i*47,80,20,i+1,i%2?S:Y)+R(32+i*47,98,24,5,2.5,'#4f8a72')+R(32+i*47,110,16,5,2.5,'#35695a')).join('')))+
[0,1,2,3,4].map(i=>{const a=[-181+i*74,60,-6,66,72],c=i%2?S:Y;return pc(i,slab(...a,22,15,W,'',w),slab(...a,22,15,c,tx(33,48,34,i+1,K)))}).join(''),'bd')})();
return { custom, web, mobile, kept, after, sort, five };
})();
export const heroes = (() => {
const V=(vb,s,c='xhero')=>svg(0,0,s,c,'xMidYMid meet',vb),pts=(...a)=>'M'+a.map(p=>P(...p).map(f1).join(' ')).join('L');
const tx=(x,y,s,t,c,w=600,a='start')=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" text-anchor="${a}" fill="${c}" style="font-family:var(--display);letter-spacing:-.01em">${t}</text>`;
const man=(x,y,k,c)=>C(x,y,9*k,c)+`<path d="M${x-17*k} ${y+29*k}a${17*k} ${16*k} 0 0 1 ${34*k} 0z" fill="${c}"/>`;
const ck=(x,y,k,c,w)=>ln(`M${x} ${y}l${6*k} ${6*k} ${11*k}-${12*k}`,c,w);
/* The same software at three moments: 2, 6 and 10 features. The effort bar in front of each stays the same length. */
const product=(()=>{at(0,0);const w=176,th=38,gap=8,rows=[1,3,5],L=196;
let s=shade(-130,-316,-34,280,650,34,.22)+slab(-126,-322,-16,268,640,14,34,'#10513c',R(12,12,244,616,24,'none',`stroke="${S}" stroke-opacity=".3" stroke-width="1.6" stroke-dasharray="3 9"`));
[2,1,0].forEach(i=>{const n=rows[i],h=26+n*(th+gap)+10,v=-278+(2-i)*L+36;
let f=R(7,7,w-14,h-14,9,K)+[0,1,2].map(k=>C(19+k*9,19,2.6,k?'#2f5c4a':Y)).join('');
for(let r=0;r<n;r++)for(let c=0;c<2;c++){const q=(n-1-r)*2+c+1,x=15+c*77,y=29+r*(th+gap),hi=q==2||q==10,b=R(x,y,69,th,7,hi?Y:'#17493a')+tx(x+11,y+25,16,q,hi?K:S,700)+(hi?ck(x+44,y+19,1,K,3.6):R(x+37,y+13,22,4,2,'#4f8a72')+R(x+37,y+21,14,4,2,'#35695a'));f+=q==10&&i==2?`<g class="hx10">${b}</g>`:b}
s+=wall(-88,v,-2,w,h,9,13,W,f);
/* equal effort */
s+=slab(-88,v+64,-2,w,30,13,9,'#0c3a2b')+slab(-84,v+68,11,w-8,22,9,7,Y,'')+[1,2,3].map(k=>ln(pts([-84+k*42,v+70,20.5],[-84+k*42,v+88,20.5]),K,1.6,'stroke-opacity=".45"')).join('')});
return V('-400 -436 800 690',s)})();
/* One portal; clients, vendors and partners each reach what they need. */
const portal=(()=>{at(0,0);let s=shade(-246,-150,-34,506,366,34,.22)+slab(-242,-156,-16,490,358,14,34,'#10513c',R(12,12,466,334,24,'none',`stroke="${S}" stroke-opacity=".3" stroke-width="1.6" stroke-dasharray="3 9"`));
const U=[-150,0,150],icon=[(x,y,c)=>`<g transform="translate(${x} ${y})" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M0 7l13-7 13 7v15l-13 7-13-7z"/><path d="M0 7l13 7 13-7M13 14v15"/></g>`,(x,y,c)=>`<g transform="translate(${x} ${y})" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M2 0h14l8 8v21H2z"/><path d="M13 11v11m-5-5l5 5 5-5"/></g>`,(x,y,c)=>`<g transform="translate(${x} ${y})" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M0 2h26v18H13l-7 7v-7H0z"/><path d="M7 11h12"/></g>`];
const w=348,h=226,bg=[W,Y,S];
let f=R(9,9,w-18,h-18,12,K)+R(24,24,16,16,5,Y)+R(48,28,70,8,4,'#ffffff')+R(w-92,22,46,20,10,'#17493a')+C(w-35,32,10,S)+C(w-35,29,3.4,K)+`<path d="M${w-41} 38a6 5.500 0 0 1 12 0z" fill="${K}"/>`;
['Orders','Documents','Requests'].forEach((t,i)=>{const x=22+i*103;f+=R(x,58,97,140,11,'#17493a')+R(x+12,71,46,42,10,bg[i])+`<g transform="translate(${x+22} ${77})">${icon[i](0,0,K)}</g>`+tx(x+10,140,14.2,t,'#fff',600)+R(x+12,154,[58,46,64][i],5,2.5,'#4f8a72')+R(x+12,166,[40,62,34][i],5,2.5,'#35695a')+R(x+12,180,[52,30,44][i],6,3,bg[i])});
/* straight, calm links from every tile to its visitor */
U.forEach((u,i)=>{s+=ln(pts([u,-70,-1.5],[u,112,-1.5]),'#2f7f61',7)+`<path class="hl" d="${pts([u,-70,-1.5],[u,112,-1.5])}" pathLength="100" style="--i:${i}" fill="none" stroke="${Y}" stroke-width="7" stroke-linecap="round"/>`});
s+=slab(-184,-104,-2,368,40,11,12,'#0c3a2b')+wall(-174,-92,9,w,h,11,17,W,f);
U.forEach((u,i)=>{s+=slab(u-62,96,-2,124,78,16,18,bg[i],man(28,28,.92,K)+tx(52,45,15.5,['Clients','Vendors','Partners'][i],K,700))});
return V('-410 -372 820 620',s)})();
return { product, portal };
})();
export const portals = (() => {
const V=(vb,s,c='xi')=>svg(0,0,s,c,'xMidYMid meet',vb),ck=(x,y,k=1,c=K,w=7)=>ln(`M${x} ${y}l${11*k} ${11*k} ${20*k}-${22*k}`,c,w),pts=(...a)=>'M'+a.map(p=>P(...p).map(f1).join(' ')).join('L'),man=(x,y,k,c)=>C(x,y,9*k,c)+`<path d="M${x-17*k} ${y+29*k}a${17*k} ${16*k} 0 0 1 ${34*k} 0z" fill="${c}"/>`,base=(w,d,c=DG,z=-30,h=22)=>slab(-w/2,-d/2,z,w,d,h,34,c,R(12,12,w-24,d-24,24,'none',`stroke="${S}" stroke-opacity=".34" stroke-width="2" stroke-dasharray="3 10"`));
const dot=(...a)=>ln(pts(...a),Y,5,'stroke-dasharray="2 12"'),env=(x,y,w,h,a,b)=>R(x,y,w,h,8,a)+ln(`M${x+8} ${y+10}l${w/2-8} ${h*.42} ${w/2-8}-${h*.42}`,b,5),mv=(s,a,b,i,T)=>m('drop',s,[b[0]-a[0],b[1]-a[1],0],i,T).replace('class="m drop"','class="m xb"');
const doc=(u,v,z,c=W)=>slab(u,v,z,46,58,8,8,c,R(9,10,24,6,3,M)+[0,1,2].map(i=>R(9,24+i*10,[28,20,26][i],4,2,'#8fae98')).join(''));
const pal=(a,b,c,d)=>(x,y,w,h)=>R(x,y,w,h,8,a);
/* one portal, three kinds of visitors, the systems behind it */
const hero=(()=>{at(0,0);let s=shade(-300,-214,-74,616,464,44,.3)+slab(-294,-220,-46,588,444,34,46,M,R(16,16,556,412,36,'none',`stroke="${S}" stroke-opacity=".34" stroke-width="2" stroke-dasharray="4 10"`));
s+=server(-176,-208,-12,104,84,5,W,M)+db(66,-150,-12,48,4,S,W)+dot([-68,-120,-11],[-68,-60,-11])+dot([66,-100,-11],[66,-60,-11]);
const face=R(8,8,234,192,13,K)+R(26,26,70,12,6,Y)+man(214,26,.55,Y)+[0,1,2].map(i=>R(26,54+i*34,198,26,8,'#174a38')+R(38,64+i*34,[74,58,86][i],7,3.5,S)+R(166,61+i*34,44,13,6.5,[Y,S,Y][i])).join('')+R(26,160,92,26,8,Y)+R(126,160,98,26,8,S)+R(38,170,46,7,3.5,K)+R(138,170,54,7,3.5,DG);
s+=slab(-158,-78,-12,326,60,16,16,DG)+wall(-150,-62,4,310,258,18,22,W,`<g transform="scale(1.24)">${face}</g>`);
const g=[[-216,130,W,K],[0,150,Y,K],[214,120,K,Y]];g.forEach(([u,v],i)=>s+=dot([[-80,0,80][i],-14,-11],[[-80,0,80][i],56,-11],[u,56,-11],[u,v-46,-11]));
g.forEach(([u,v,c,k],i)=>{s+=mv(doc(u-23,-4+0*v,2,[W,S,W][i]).replace(/^/,''),[u,0],[u,v-70],i*2,6)});
g.forEach(([u,v,c,k],i)=>s+=m('bobA',cyl(u,v,-12,54,30,c,man(54,40,1.35,k)),[0,0,-12],i*.7,5));return V('-460 -420 920 760',s,'xhero')})();
/* five groups, one system: the same portal shows what each group needs */
const Q=s=>V('-250 -235 500 440',s,'vg'),scr=(f,u=-120,v=-96,w=214,h=168)=>wall(u,v,-8,w,h,14,16,W,R(9,9,w-18,h-18,10,K)+f);
const groups=[
(()=>{at(0,46);return Q(base(360,300,M)+scr(R(26,26,62,11,5.5,Y)+[0,1,2].map(i=>R(26,52+i*32,162,24,7,'#174a38')+R(36,61+i*32,[66,48,58][i],6,3,S)+R(146,58+i*32,32,12,6,i==1?S:Y)).join(''))+m('bobA',cyl(-88,72,-8,50,28,Y,man(50,36,1.3,K)),[0,0,-14],0,5)+doc(30,34,-8)+doc(92,34,-8,S)+slab(34,104,-8,104,34,12,12,W,R(12,12,56,8,4,M)))})(),
(()=>{at(0,46);const bx=(u,v,z,c)=>slab(u,v,z,58,58,50,8,c,R(24,0,10,58,0,light(c)?M:S));return Q(base(360,300,DG)+scr(R(26,26,80,11,5.5,Y)+[34,58,44,76,64].map((h,i)=>R(30+i*32,142-h,20,h,5,i==3?Y:S)).join(''))+bx(-150,10,-8,W)+bx(-150,76,-8,S)+bx(-86,10,-8,S)+m('bobA',bx(-86,76,-8,Y),[0,0,-16],0,5)+m('bobA',slab(40,48,-8,104,70,20,18,W,R(14,14,44,9,4.5,M)+R(14,34,66,16,8,Y)),[0,0,-12],1.6,5))})(),
(()=>{at(0,40);const tr=slab(-158,44,8,96,64,60,12,W,R(12,12,72,40,8,T))+slab(-58,48,8,44,56,42,12,Y)+onV(-58,104,50,R(10,8,24,14,4,K))+[-138,-88,-40].map(u=>onV(u,108,14,C(8,0,12,K)+C(8,0,5,W))).join('');return Q(base(380,300,DG)+scr(R(26,26,72,11,5.5,Y)+[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>R(28+(i%4)*41,52+(i/4|0)*30,32,22,6,i==6?Y:i%3?'#174a38':'#3f8a68')).join(''),-100,-110)+m('xt',tr,[74,0,0],0,8)+doc(100,44,-8,S))})(),
(()=>{at(0,44);const sh=(u,v,c,a)=>slab(u,v,-8,92,80,44,14,c,'')+onV(u,v+80,36,R(34,14,24,26,5,a))+slab(u-6,v-6,36,104,92,12,12,a,[0,1,2].map(i=>R(12+i*30,0,15,92,0,c)).join(''));return Q(base(360,320,DG)+dot([0,0,-7],[-110,-100,-7])+dot([0,0,-7],[110,-100,-7])+dot([0,0,-7],[-110,100,-7])+dot([0,0,-7],[110,100,-7])+sh(-156,-140,W,M)+sh(62,-140,S,DG)+m('bobA',cyl(0,0,-8,48,66,K,ck(32,50,1.2,Y,9)),[0,0,-12],0,5)+sh(-156,56,S,DG)+sh(62,56,Y,K))})(),
(()=>{at(0,46);return Q(base(350,300,M)+scr(R(26,26,54,11,5.5,Y)+R(26,52,104,30,15,S)+R(40,64,58,7,3.5,DG)+R(84,90,104,30,15,Y)+R(100,102,62,7,3.5,K)+R(26,128,76,16,8,'#174a38'))+m('bobA',slab(-150,20,-8,122,108,24,18,W,R(0,0,122,28,14,Y)+[...Array(12)].map((_,i)=>R(14+(i%4)*25,40+(i/4|0)*21,17,14,4,i==6?M:T)).join('')),[0,0,-12],0,5)+slab(30,44,-8,104,84,30,18,S,ln('M52 22v40M32 42h40',W,15)))})()];
/* what to build first */
const q=s=>V('-236 -176 472 384',s,'xi');
const steps=[
(()=>{at(0,34);const e=(u,v,z,c)=>slab(u,v,z,104,72,12,10,c,env(0,0,104,72,'none',light(c)?M:S));return q(base(280,240)+slab(-112,-92,-8,224,184,22,20,W,R(16,16,192,152,14,'#cfdccf'))+e(-92,-72,14,S)+e(-92,10,14,W)+e(18,-72,14,W)+m('bobA',e(6,2,22,Y),[0,0,-18],0,5))})(),
(()=>{at(0,44);return q(base(280,240)+scr(`<path d="M34 76q56-50 112 0q-56 50-112 0z" fill="none" stroke="${Y}" stroke-width="8" stroke-linejoin="round"/>`+C(90,76,15,Y),-96,-74,180,150)+m('bobA',slab(-92,44,-8,130,48,14,14,Y,R(14,18,70,10,5,K)+C(106,23,10,K)),[0,0,-10],0,5))})(),
(()=>{at(0,30);return q(base(300,240)+db(-74,-6,-8,56,3,W,S)+dot([-20,-6,-7],[40,-6,-7])+slab(30,-60,-8,96,112,44,18,DG,R(24,26,14,14,4,K)+R(24,70,14,14,4,K))+m('xs',slab(-8,-44,2,62,78,30,14,Y,ck(18,40,1,K,8)),[-62,0,0],0,6)+slab(40,-60,-8,86,112,46,18,W,page(86,112,M,'#8fae98')))})(),
(()=>{at(0,30);let s=base(290,270,M);[...Array(9)].forEach((_,i)=>{const a=i%3,b=i/3|0,c=i==4?Y:i%2?S:W;const x=cyl(-84+a*84,-84+b*84,-8,33,i==4?36:18,c,man(33,24,.85,i==4?K:DG));s+=i==4?m('bobA',x,[0,0,-14],0,5):x});return q(s)})(),
(()=>{at(0,30);const pn=(c,k)=>cyl(-128,0,14,27,20,c,man(27,20,.7,k));return q(slab(-168,-70,-30,116,140,22,26,T,R(12,12,92,116,18,'#b9cbb6'))+slab(20,-92,-30,150,184,22,30,DG)+slab(-70,-34,-14,116,68,14,12,W,ln('M22 34h64m-12-12l12 12-12 12',M,7))+wall(52,-70,-8,104,112,12,14,W,R(8,8,88,96,8,K)+ck(36,56,1.3,Y,9))+[0,1,2].map(i=>m('drop',pn([Y,W,S][i],K),[220,0,0],i*2.4,7.2).replace('m drop','m xb')).join(''))})()];
/* the second visit: simple login, first screen, a message */
const visit=(()=>{at(0,30);return V('-290 -240 580 450',shade(-196,-160,-56,410,356,40,.2)+base(400,340,M)+scr(R(26,28,96,14,7,Y)+R(26,58,150,46,12,'#174a38')+R(40,72,60,8,4,S)+R(40,87,90,6,3,'#7fae93')+R(186,58,46,46,12,Y)+ck(198,82,.9,K,7)+R(26,116,96,46,12,S)+R(134,116,98,46,12,'#174a38'),-110,-118,258,190)+
m('bobA',slab(-178,14,-8,120,120,30,24,W,C(44,50,20,'none',`stroke="${K}" stroke-width="12"`)+ln('M60 64l34 32M80 82l10-10',K,12)),[0,0,-16],0,5.5)+m('bobA',slab(-24,60,-8,170,78,24,22,Y,C(38,38,19,K)+ln('M38 28v11M38 48v.5',Y,5)+R(70,22,78,11,5.500,K)+R(70,44,52,9,4.5,DG)),[0,0,-16],1.8,5.5))})();
/* website, CRM, portal */
const s3=s=>V('-190 -140 380 326',s);
const kinds=[(()=>{at(0,34);return s3(base(210,170,M)+wall(-74,-40,-8,150,112,12,12,W,R(8,8,134,28,6,K)+R(18,18,40,8,4,Y)+R(16,46,60,46,8,S)+R(86,48,46,8,4,M)+R(86,64,38,6,3,'#8fae98')+R(86,78,42,14,7,Y)))})(),
(()=>{at(0,24);return s3(base(210,190,DG)+[[-80,-74],[4,-74],[-80,8],[4,8]].map(([u,v],i)=>slab(u,v,-8,76,70,[20,36,30,20][i],14,[W,S,S,W][i],man(22,20,.7,K)+R(42,14,24,6,3,M)+R(42,28,18,5,2.5,'#8fae98'))).join(''))})(),
(()=>{at(0,34);return s3(base(210,180,K)+wall(-60,-44,-8,136,126,14,16,W,R(9,9,118,108,10,DG)+C(68,52,20,Y)+man(68,46,.8,K)+R(34,86,68,16,8,Y))+m('bobA',slab(-84,24,-8,80,50,18,14,Y,ck(26,26,.9,K,7)),[0,0,-10],0,5))})()];
/* five security decisions around one lock */
const secure=(()=>{at(0,20);const g=(i,s)=>`<g class="x4" data-i="${i}">${s}</g>`,w=124,t=(i,u,v,c,f,h=30)=>g(i,slab(u,v,-8,w,w,h,24,c,f)),A=[[-198,-196],[74,-196],[-198,76],[74,76],[-62,96]];
return V('-350 -270 700 550',shade(-222,-206,-62,460,430,44,.3)+slab(-226,-222,-38,452,448,30,46,DG,R(14,14,424,420,34,'none',`stroke="${S}" stroke-opacity=".34" stroke-width="2" stroke-dasharray="3 10"`))+[[-136,-134],[136,-134],[-136,138],[136,138]].map(([u,v])=>dot([0,0,-7],[u,v,-7])).join('')+
t(0,-198,-196,W,man(44,34,1.1,K)+ln('M84 44v36M66 62h36',M,9)+R(22,92,60,10,5,'#8fae98'))+t(1,74,-196,S,R(20,20,36,84,9,K)+R(68,20,36,84,9,W)+R(28,32,20,6,3,Y)+R(76,32,20,6,3,M))+
slab(-66,-46,-8,132,92,72,24,Y,'')+onV(-66,46,64,C(66,30,11,K)+R(61,32,10,24,5,K))+onV(-40,0,102,ln('M12 38V2a28 28 0 0 1 56 0v36',W,15))+
t(2,-198,76,Y,R(28,16,46,90,10,K)+R(36,28,30,54,5,S)+ck(80,64,1.1,K,9))+t(3,74,76,W,R(20,18,84,88,10,K)+[0,1,2,3].map(i=>C(34,36+i*17,4,Y)+R(46,33+i*17,[42,30,46,34][i],6,3,S)).join(''))+
g(4,slab(-60,104,-8,120,96,30,22,S,C(60,48,31,K)+ln('M60 30v19l13 9',Y,7))))})();
const fit=[(()=>{at(0,20);const e=(u,c)=>slab(u,-34,14,70,68,14,10,c,env(6,8,58,48,'none',K));return V('-190 -190 380 320',base(280,240,DG)+slab(-124,-56,-8,248,112,22,24,W,R(14,24,220,64,16,'#9db8a4'))+[0,1,2].map(i=>m('drop',e(-118,[Y,S,Y][i]),[160,0,0],i*2.2,6.6).replace('m drop','m xb')).join('')+slab(62,-70,-8,64,140,84,18,K,ck(20,72,1.1,Y,9)))})(),
(()=>{at(0,26);return V('-190 -190 380 320',base(280,240,DG)+slab(-108,-88,-8,216,176,20,24,S)+[[-96,-78],[36,-78]].map(([u,v],i)=>cyl(u+30,v+30,12,28,18,[W,M][i],man(30,22,.8,i?Y:K))).join('')+m('bobA',slab(-56,-8,12,112,92,40,22,M,`<g transform="translate(24 14) scale(2.7)"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" fill="${W}"/></g>`),[0,0,-14],0,5))})()];
/* who logs in, who stops: tiles come back to life */
const adopt=(()=>{at(0,0);let s=shade(-300,-150,-52,612,316,40,.12)+slab(-300,-154,-30,600,308,22,40,DG);for(let i=0;i<18;i++){const a=i%6,b=i/6|0,on=[0,2,3,5,7,8,10,11,13,14,16].includes(i),x=slab(-284+a*96,-138+b*94,-8,86,84,on?26:12,18,on?[Y,W,S][(a+b)%3]:'#2a6a51',man(43,28,1,on?K:'#6fa58b'));s+=on?m('xg',x,[0,0,-18],(a+b)*.5,6.6):x}return V('-420 -240 840 480',s,'xyears')})();
/* related pages */
const rel=[(()=>{at(0,34);return s3(base(210,190,DG)+slab(-84,-74,-8,168,80,50,10,W)+[0,1,2].map(i=>slab(-84+i*56,-74,42,50,80,[20,34,20][i],8,[S,Y,S][i])).join('')+onV(-84,6,38,[0,1,2].map(i=>R(16+i*50,8,30,18,4,M)).join(''))+slab(-70,30,-8,46,46,36,8,S,R(18,0,9,46,0,M))+slab(0,30,-8,46,46,36,8,Y,R(18,0,9,46,0,K)))})(),
(()=>{at(0,24);return s3(base(210,190,M)+[W,S,Y].map((c,i)=>slab(-70,-66,-8+i*30,140,132,24,20,c,i==2?ln('M56 44l-24 22 24 22M86 44l24 22-24 22',K,10):'')).join(''))})(),
(()=>{at(0,34);return s3(base(210,180,DG)+slab(-86,-60,-8,120,84,34,22,W,R(18,24,70,10,5,M)+R(18,46,48,9,4.5,'#8fae98'))+m('bobA',slab(-26,6,14,118,74,34,22,Y,[0,1,2].map(i=>C(34+i*25,37,8,K)).join('')),[0,0,-12],0,5))})()];
const ask=(()=>{at(0,0);const c=[W,Y,S,M];let s=shade(-128,-118,-120,276,276,34,.12);const L=c.map((h,i)=>{const z=62-i*52;return `<g class="q${i?'':' on'}" style="${D(0,92,0)}">${slab(-120,-120,z,240,240,44,26,h)}<g class="in">${slab(-92,60,z+44,60,44,14,10,h==Y?K:Y)}${slab(-18,60,z+44,104,44,9,10,h==W?T:W,R(12,12,54,6,3,M)+R(12,24,78,5,2.5,'#9cb8a6'))}</g>${onV(-120,120,z+44,R(92,16,56,10,5,light(h)?K:Y))}</g>`});return V('-290 -290 580 580',s+L.reverse().join('')+slab(-120,-120,114,240,240,20,26,DG,`<text x="120" y="176" text-anchor="middle" font-size="172" fill="${Y}" class="dt">?</text>`),'xask')})();
/* the five requests become the first version */
const five=(()=>{at(0,24);const w={wire:S},pc=(i,a,b)=>`<g class="pc" data-i="${i}"><g class="wi">${a}</g><g class="so2">${b}</g></g>`,X=(i,u,v,W0,D0,h,c,f)=>pc(i,slab(u,v,-8,W0,D0,h,18,W,'',w),slab(u,v,-8,W0,D0,h,18,c,f));
return V('-290 -230 580 440',shade(-184,-152,-46,384,330,34,.2)+slab(-190,-160,-32,380,320,24,36,M,R(14,14,352,292,26,'none',`stroke="${S}" stroke-opacity=".35" stroke-width="2" stroke-dasharray="3 10"`))+
pc(0,wall(-60,-128,-8,220,160,14,16,W,'',w),wall(-60,-128,-8,220,160,14,16,W,R(9,9,202,142,10,K)+R(26,26,76,12,6,Y)+[0,1,2].map(i=>R(26,54+i*30,168,22,7,'#174a38')+R(38,62+i*30,[70,52,62][i],6,3,S)+R(150,59+i*30,34,12,6,i==1?S:Y)).join('')))+
X(1,-168,-52,92,84,34,W,man(46,28,1,K))+X(2,-168,48,92,84,24,S,page(92,84,M,'#7da05a'))+X(3,-58,48,104,84,34,Y,ck(34,46,1.2,K,9))+X(4,62,48,100,84,24,W,env(14,16,72,52,'none',M)),'bd')})();
return { hero, groups, steps, visit, kinds, secure, fit, adopt, rel, ask, five };
})();
