/* eslint-disable */
/* A small drawing kit for solid, rounded pieces seen from above. u runs right, v runs left, z runs up. */
const K='#0b1d16',DG='#0f4a37',M='#0e6b4b',Y='#c2f440',W='#ffffff',T='#e3efd9',S='#cbe89a';
let ox=0,oy=0,id=0;const at=(x,y)=>{ox=x;oy=y};
const f1=n=>+n.toFixed(1),P=(u,v,z)=>[ox+(u-v)*.866,oy+(u+v)*.5-z],D=(u,v,z)=>`--x:${f1((u-v)*.866)}px;--y:${f1((u+v)*.5-z)}px`;
const mix=(h,k,to=[6,30,20])=>'#'+[1,3,5].map((i,n)=>Math.round(parseInt(h.substr(i,2),16)*(1-k)+to[n]*k).toString(16).padStart(2,'0')).join('');
const hull=p=>{p=[...p].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const c=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),h=q=>{const r=[];for(const x of q){while(r.length>1&&c(r.at(-2),r.at(-1),x)<=0)r.pop();r.push(x)}return r.slice(0,-1)};return[...h(p),...h(p.reverse())]};
const path=p=>'M'+p.map(a=>f1(a[0])+' '+f1(a[1])).join('L')+'Z';
const round=(w,d,r,n=7)=>{r=Math.min(r,w/2,d/2);if(r>=Math.min(w,d)/2-.1)n=14;const o=[];[[w-r,r,-90],[w-r,d-r,0],[r,d-r,90],[r,r,180]].forEach(([x,y,a])=>{for(let i=0;i<=n;i++){const t=(a+90*i/n)*Math.PI/180;o.push([x+r*Math.cos(t),y+r*Math.sin(t)])}});return o};
const grad=(x1,x2,stops,v)=>{const k='g'+id++;return[k,`<linearGradient id="${k}" gradientUnits="userSpaceOnUse" ${v?`x1="0" x2="0" y1="${f1(x1)}" y2="${f1(x2)}"`:`x1="${f1(x1)}" x2="${f1(x2)}" y1="0" y2="0"`}>${stops.map(([o,c])=>`<stop offset="${f1(o*100)}%" stop-color="${c}"/>`).join('')}</linearGradient>`]};
const light=c=>parseInt(c.substr(3,2),16)>120;
/* flat piece: top face, soft rounded side with two tones, fine bright edge */
const slab=(u,v,z,w,d,h,r,c,top='',o={})=>{const pts=round(w,d,r),a=pts.map(([x,y])=>P(u+x,v+y,z+h)),b=pts.map(([x,y])=>P(u+x,v+y,z)),H=hull([...a,...b]);const [mx]=P(u+w,v+d,0),x0=Math.min(...H.map(p=>p[0])),x1=Math.max(...H.map(p=>p[0])),t=(mx-x0)/(x1-x0),q=Math.min(.24,Math.max(.012,r*.62/(x1-x0)));
if(o.wire)return wire(H,a,o);
const L=light(c),[k,G]=grad(x0,x1,[[0,mix(c,L?.36:.44)],[Math.max(0,t-q),mix(c,L?.42:.52)],[Math.min(1,t+q),mix(c,L?.2:.24)],[1,mix(c,L?.27:.32)]]);
const [ax,ay]=P(u,v,z+h);return `${G}<path d="${path(H)}" fill="url(#${k})"/><path d="${path(a)}" fill="${c}" stroke="${L?'#fff':mix(c,.32,[255,255,255])}" stroke-opacity="${L?.75:.6}" stroke-width="1.3"/>${top?`<g transform="matrix(.866 .5 -.866 .5 ${f1(ax)} ${f1(ay)})">${top}</g>`:''}`};
const wire=(H,a,o)=>`<path d="${path(H)}" fill="${o.fill||'none'}"/>`+[H,a].map(p=>`<path d="${path(p)}" fill="none" stroke="${o.wire}" stroke-opacity=".38" stroke-width="1.6"/><path class="wr" d="${path(p)}" pathLength="100" fill="none" stroke="${o.wire}" stroke-width="2.6" stroke-linejoin="round"/>`).join('');
const cyl=(u,v,z,r,h,c,top='',o)=>slab(u-r,v-r,z,r*2,r*2,h,r,c,top,o);
/* upright panel, front towards the lower left */
const wall=(u,v,z,w,h,d,r,c,face='',o={})=>{const pts=round(w,h,r),a=pts.map(([x,y])=>P(u+x,v+d,z+h-y)),b=pts.map(([x,y])=>P(u+x,v,z+h-y)),H=hull([...a,...b]);if(o.wire)return wire(H,a,o);const ys=H.map(p=>p[1]),[k,G]=grad(Math.min(...ys),Math.max(...ys),[[0,mix(c,.06)],[.4,mix(c,.24)],[1,mix(c,.4)]],1),[ax,ay]=P(u,v+d,z+h);return `${G}<path d="${path(H)}" fill="url(#${k})"/><path d="${path(a)}" fill="${c}" stroke="#fff" stroke-opacity=".5" stroke-width="1.2"/><g transform="matrix(.866 .5 0 1 ${f1(ax)} ${f1(ay)})">${face}</g>`};
const onV=(u,v,z,s)=>{const [x,y]=P(u,v,z);return `<g transform="matrix(.866 .5 0 1 ${f1(x)} ${f1(y)})">${s}</g>`};
const shade=(u,v,z,w,d,r,k=.16)=>`<path d="${path(round(w,d,r).map(([x,y])=>P(u+x,v+y,z)))}" fill="#04130d" opacity="${k}"/>`;
const R=(x,y,w,h,r,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`,C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`,ln=(d,s,w,e='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
/* m: a moving piece. kind = keyframes name */
const m=(kind,s,mv=[0,0,0],i=0,T=8)=>`<g class="m ${kind=='belt'?'blt':kind}" style="${D(...mv)};--i:${i};--T:${T}s">${s}</g>`;
const svg=(w,h,s,cls,par='xMidYMid meet',vb)=>`<svg class="${cls}" viewBox="${vb||`0 0 ${w} ${h}`}" preserveAspectRatio="${par}" aria-hidden="true">${s}</svg>`;
const sit=(s,vb)=>svg(640,480,s,'sp','xMaxYMid meet',vb);
/* only the part above the ground is seen, so a piece can grow out of its place */
const up=(u,v,z,w,d,r,h,s)=>{const k='u'+id++,p=round(w,d,r);return `<clipPath id="${k}"><path d="${path(hull([...p.map(([x,y])=>P(u+x,v+y,z)),...p.map(([x,y])=>P(u+x,v+y,z+h))]))}"/></clipPath><g clip-path="url(#${k})">${s}</g>`};
const code=(x,y,n,c1,c2,k=1)=>[...Array(n)].map((_,i)=>R(x+[0,10,10,20,10,0][i%6]*k,y+i*11*k,[46,30,58,26,40,22][i%6]*k,4.5*k,2,i%3==1?c2:c1)).join('');
const laptop=(u,v,z,k=1,scr=K,face)=>wall(u,v,z+7*k,112*k,74*k,6*k,8*k,W,R(6*k,6*k,100*k,62*k,4*k,scr)+(face||code(15*k,14*k,5,S,Y,k)))+slab(u,v+6*k,z,112*k,72*k,8*k,9*k,W,R(10*k,8*k,92*k,34*k,5*k,'#b9cbb6')+[0,1,2].map(i=>R(14*k,(12+i*10)*k,84*k,6*k,2*k,W)).join('')+R(38*k,48*k,36*k,18*k,4*k,'#d6e2cf'));
const server=(u,v,z,w,d,n,c,led=Y)=>[...Array(n)].map((_,i)=>slab(u,v,z+i*31,w,d,28,12,c)+onV(u,v+d,z+i*31+28,R(14,10,w*.42,7,3.5,mix(c,.55))+C(w-30,13.5,4.2,led,`class="m led" style="--i:${i};--T:2.4s"`)+C(w-16,13.5,4.2,led,`class="m led" style="--i:${i+1.5};--T:2.4s"`))).join('');
const db=(u,v,z,r,n,c,c2=c)=>[...Array(n)].map((_,i)=>cyl(u,v,z+i*27,r,24,i%2?c2:c)).join('');
const page=(w,d,a,b)=>R(10,10,w*.5,7,3.5,a)+R(10,24,w-20,5,2.5,b)+R(10,34,w-34,5,2.5,b);

export { K, DG, M, Y, W, T, S, at, P, D, f1, mix, slab, cyl, wall, onV, shade, R, C, ln, m, svg, sit, up, laptop, server, db, page, code, light, round, path, wire };
