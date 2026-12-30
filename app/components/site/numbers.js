/* eslint-disable */
/* Company figures: 200 blocks that rebuild themselves for every number; each number gets its own things on top. */
export function numbers(box,still,signal,ends){const cv=box.querySelector('.bf'),x=cv.getContext('2d'),li=[...box.querySelectorAll('.tr li')];const N=200,C=.866;let W,H,dp,cur=0,t0=-9,live=false,auto=true,last=0,timer=0;
const c3=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),G=c3('#12805a'),D=c3('#0f5f45'),L=c3('#c2f440'),P=c3('#ffffff'),S=c3('#cbe89a');
const at=(X,Y)=>({u:Y+X/1.732,v:Y-X/1.732}),off={u:0,v:0,z:-60,s:0,h:0,c:G},nar=cv.clientWidth<620;
/* places: products, countries */
const PR=nar?[[-150,-104],[24,-112],[172,-72],[-176,0],[-20,2],[136,40],[-110,104],[60,122]]:[[-452,8],[-322,-26],[-196,18],[-66,-24],[62,16],[188,-26],[316,16],[438,-18]];
const HB=nar?[[-180,-130],[-40,-150],[110,-128],[-110,-44],[180,-34],[30,-20],[-190,50],[-50,64],[120,66],[-120,150],[60,156]]:[[-540,0],[-436,50],[-330,-34],[-222,40],[-112,-30],[0,30],[112,-34],[222,40],[330,-30],[436,46],[540,-6]];
const CO=['us','gb','de','ca','ae','in','au','nl','sg','sa','ch'],LV=[2,1,2,1,2,3,2,1,2,1,2];
const shapes=[
 ()=>[...Array(N)].map((_,i)=>{const n=nar?10:20,a=i%n,b=i/n|0,X=(a-n/2+.25+(b%2)/2)*52;return{...at(X,(b-(200/n-1)/2)*15),z:0,s:27,h:12,c:(a*7+b*11)%13==0?S:(a+b)%2?D:G,w:X*.011+b*.3}}),
 ()=>[...Array(N)].map((_,i)=>{const n=nar?8:16,a=i%n,b=i/n|0;if(i>=80)return off;return{...at((a-n/2+.25+(b%2)/2)*66,(b-(80/n-1)/2)*(nar?31:35)),z:0,s:31,h:7,c:i%7==3?L:(a+b)%2?D:G}}),
 ()=>{const o=[];for(let a=0;a<18;a++)for(let k=0;k<=a;k++)o.push({...at((a-8.5)*(nar?33:60),0),z:k*(nar?19:12),s:nar?17:32,h:nar?17:10.5,n:a,c:a==17?L:k==a?S:G});while(o.length<N)o.push(off);return o},
 ()=>[...Array(N)].map((_,i)=>{const t=i%11,k=i/11|0,lv=k>>2,q=k%4,c=at(...HB[t]);return lv<LV[t]?{u:c.u+(q%2?13:-13),v:c.v+(q>1?13:-13),z:lv*13,s:24.5,h:11.5,c:lv==LV[t]-1?(t==5?L:S):G}:{...c,z:0,s:0,h:0,c:G}})].map(f=>f());
/* room above the blocks for what stands on them */
const head=[104,46,0,96];
const span=shapes.map((s,j)=>{let a=[1e9,-1e9,1e9,-1e9];s.filter(b=>b.s).forEach(b=>{const r=b.s*C;const X=(b.u-b.v)*C,Y=(b.u+b.v)/2;a=[Math.min(a[0],X-r),Math.max(a[1],X+r),Math.min(a[2],Y-b.z-b.h-r*.6-8),Math.max(a[3],Y-b.z+r*.6)]});a[2]-=head[j]-(j==0?34:0);if(j==3)a[1]+=16;return a});
const B=shapes[0].map(b=>({...b,c:[...b.c]}));let A=B.map(b=>({...b,c:[...b.c]})),V={x:0,y:0,k:1},V0={...V};
const view=i=>{const[a,b,c,d]=span[i],k=Math.min((W-30)/(b-a),(H-22)/(d-c),1.7);return{k,x:W/2-(a+b)/2*k,y:H/2-(c+d)/2*k}};
const size=()=>{dp=Math.min(devicePixelRatio||1,1.5);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dp;cv.height=H*dp;V=view(cur);V0={...V}};
const rgb=(c,k)=>`rgb(${c[0]*k|0},${c[1]*k|0},${c[2]*k|0})`,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,pop=p=>{p=cl(p);return p<=0?0:1+2.2*Math.pow(p-1,3)+1.2*Math.pow(p-1,2)};
const quad=(a,b,c,d,f)=>{x.fillStyle=f;x.beginPath();x.moveTo(...a);x.lineTo(...b);x.lineTo(...c);x.lineTo(...d);x.fill()};
const pt=(u,v,z)=>[V.x+(u-v)*C*V.k,V.y+((u+v)/2-z)*V.k];
/* an upright screen, front to the lower left; face() draws in its own flat space */
const rr=(a,b,w,h,r,f)=>{x.fillStyle=f;x.beginPath();x.roundRect(a,b,Math.max(0,w),Math.max(0,h),r);x.fill()};
const flat=(u,v,z,s=1)=>{const p=pt(u,v,z),k=V.k*dp*s;x.setTransform(k*C,k*.5,0,k,p[0]*dp,p[1]*dp)};
const screen=(X,Y,z,w,h,r,body,edge,s,face)=>{if(s<=.01)return;const c=at(X,Y),t=9;for(let i=0;i<=t;i+=1.5){flat(c.u-w*s/2,c.v-t/2+i,z+h*s,s);rr(0,0,w,h,r,i<t?edge:body)}face();x.setTransform(dp,0,0,dp,0,0)};
const K='#0b1d16',M='#0e6b4b',Yl='#c2f440',Mi='#e3efd9',Sg='#cbe89a',Gy='#9cb8a6';
const bar=w=>{rr(0,0,w,16,[8,8,0,0],M);[8,16,24].forEach((a,i)=>{x.fillStyle=i?Sg:Yl;x.beginPath();x.arc(a+2,8,2.6,0,7);x.fill()})};
const line=(p,s,w)=>{x.strokeStyle=s;x.lineWidth=w;x.lineCap=x.lineJoin='round';x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.stroke()};
const PRO=[
 /* website */[112,84,8,'#fff','#8fa99b',T=>{bar(112);rr(9,25,50,8,4,K);rr(9,37,38,8,4,K);rr(9,51,42,4,2,Gy);const p=.5+.5*Math.sin(T*2.4);rr(9,62,34+p*3,13,6.5,Yl);rr(68,25,35,50,6,Mi);x.fillStyle=M;x.beginPath();x.moveTo(68,75);x.lineTo(84,50);x.lineTo(92,60);x.lineTo(97,54);x.lineTo(103,62);x.lineTo(103,75);x.fill();x.fillStyle=Yl;x.beginPath();x.arc(92,37+Math.sin(T)*2,5,0,7);x.fill()}],
 /* mobile app */[50,92,11,K,'#030a07',T=>{rr(4,4,42,84,8,'#fff');rr(4,4,42,30,[8,8,0,0],M);rr(10,12,20,5,2.5,'#fff');rr(10,21,14,4,2,Sg);for(let i=0;i<3;i++){const s=(T*.5+i*.33)%1;rr(10,40+i*12,30,9,3,i==(T*.8|0)%3?Yl:Mi)}rr(10,77,30,7,3.5,K)}],
 /* dashboard */[116,84,9,K,'#030a07',T=>{rr(8,9,40,6,3,Yl);rr(8,21,48,54,6,'#174a38');for(let i=0;i<4;i++){const h=14+26*(.5+.5*Math.sin(T*1.3+i*1.4));rr(14+i*10,69-h,7,h,2,i==3?Yl:Sg)}rr(62,21,46,25,6,'#174a38');line([[67,40],[76,33],[84,37],[94,27+Math.sin(T*2)*2],[103,29]],Yl,2.6);rr(62,51,21,24,6,M);rr(87,51,21,24,6,Mi)}],
 /* software code */[104,80,8,'#0f3528','#061a13',T=>{bar(104);const w=[46,30,58,26,42];for(let i=0;i<5;i++){const s=cl((T*1.6%14)-i);rr(10+[0,10,10,20,0][i],25+i*10,w[i]*s,5,2.5,i%3==1?Yl:'#fff')}}],
 /* online shop */[108,86,8,'#fff','#8fa99b',T=>{bar(108);for(let i=0;i<3;i++){rr(8+i*32,24,28,34,5,[Mi,Sg,Mi][i]);rr(15+i*32,31,14,14,[7,3,5][i],[M,K,M][i]);rr(12+i*32,50,18,4,2,K)}const n=(T*.7|0)%3;rr(7+n*32,23,30,36,6,'#c2f44055');rr(8,65,48,5,2.5,Gy);rr(66,64,34,14,7,Yl);line([[77,71],[81,75],[89,67]],K,2.4)}],
 /* assistant */[56,92,11,K,'#030a07',T=>{rr(4,4,48,84,8,Mi);const s=T%5;if(s>.3)rr(9,13,30,13,[6,6,6,1],'#fff');if(s>1.1)rr(17,31,30,17,[6,6,1,6],M);if(s>2)rr(9,53,34,13,[6,6,6,1],'#fff');if(s>.3)rr(13,18,20,3.5,1.7,Gy);if(s>1.1){rr(21,36,21,3.5,1.7,'#fff');rr(21,42,14,3.5,1.7,Sg)}if(s>2)for(let i=0;i<3;i++){x.fillStyle=M;x.beginPath();x.arc(17+i*7,59.5-Math.max(0,Math.sin(T*6-i))*2,2,0,7);x.fill()}rr(9,74,38,9,4.5,Yl)}],
 /* search */[112,80,8,'#fff','#8fa99b',T=>{rr(9,10,94,17,8.5,Mi);x.strokeStyle=M;x.lineWidth=2.6;x.beginPath();x.arc(20,18,4,0,7);x.stroke();line([[23,21],[26,24]],M,2.6);const s=T%4;rr(33,16,44*cl(s*1.2),5,2.5,K);for(let i=0;i<3;i++){if(s<1+i*.35)continue;rr(9,35+i*14,94,11,4,i?Mi:Yl);rr(15,39+i*14,[52,40,46][i],3.6,1.8,K)}}],
 /* automation */[104,84,9,K,'#030a07',T=>{const n=[[24,24],[80,24],[24,62],[80,62]];line([n[0],n[1],n[3],n[2],n[0]],'#ffffff66',2.4);const s=T*.7%4,i=s|0,o=[0,1,3,2,0],a=n[o[i]],b=n[o[i+1]],f=s-i;n.forEach((p,k)=>rr(p[0]-11,p[1]-11,22,22,6,k==o[i]?Yl:'#fff'));line([[19,24],[23,28],[30,20]],K,2.6);rr(74,20,12,3,1.5,K);rr(74,26,8,3,1.5,K);rr(18,56,12,12,6,M);rr(74,56,5,12,1.5,K);rr(81,60,5,8,1.5,K);x.fillStyle=Yl;x.beginPath();x.arc(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,4.4,0,7);x.fill()}]];
/* a person: round head, soft shoulders; painted once per colour */
const men=[['#ffffff','#a9bfb2','#cbe89a'],['#c2f440','#7fa31c','#ffffff'],['#1fa275','#0b5a40','#e3efd9'],['#cbe89a','#8bab55','#ffffff']].map(([a,b,h])=>{const c=document.createElement('canvas');c.width=132;c.height=216;const g=c.getContext('2d');g.scale(4,4);g.fillStyle='#04130d55';g.beginPath();g.ellipse(16.5,48.5,13,5,0,0,7);g.fill();
 const s=g.createLinearGradient(4,0,29,0);s.addColorStop(0,a);s.addColorStop(.45,a);s.addColorStop(1,b);g.fillStyle=s;g.beginPath();g.moveTo(5,46);g.lineTo(5,33);g.bezierCurveTo(5,21,28,21,28,33);g.lineTo(28,46);g.bezierCurveTo(28,51.5,5,51.5,5,46);g.fill();
 const q=g.createRadialGradient(13.5,9.500,1,16.5,13,10);q.addColorStop(0,'#fff');q.addColorStop(.35,h);q.addColorStop(1,b);g.fillStyle=q;g.beginPath();g.arc(16.5,13.5,8.4,0,7);g.fill();return c});
/* flags of the countries we serve */
const flags=CO.map(k=>{const c=document.createElement('canvas');c.width=132;c.height=96;const im=new Image();im.onload=()=>{c.getContext('2d').drawImage(im,0,0,132,96);if(still)draw(performance.now())};im.src='/flags/'+k+'.svg';return c});
const topOf=t=>{const c=at(...HB[t]);return{...c,z:LV[t]*13}};
const draw=now=>{const T=still?2.8:now/1000,to=shapes[cur],e=still?9:T-t0,vt=view(cur),q=ease(cl(e/1.5));V={k:V0.k+(vt.k-V0.k)*q,x:V0.x+(vt.x-V0.x)*q,y:V0.y+(vt.y-V0.y)*q};x.setTransform(dp,0,0,dp,0,0);x.clearRect(0,0,W,H);
 for(let i=0;i<N;i++){const o=A[i],n=to[i],p=ease(cl((e-(i%40)*.012)/1.2)),b=B[i];b.u=o.u+(n.u-o.u)*p;b.v=o.v+(n.v-o.v)*p;b.z=o.z+(n.z-o.z)*p+Math.sin(p*Math.PI)*46*((i*7%10)/10);b.s=o.s+(n.s-o.s)*p;b.h=o.h+(n.h-o.h)*p;for(let k=0;k<3;k++)b.c[k]=o.c[k]+(n.c[k]-o.c[k])*p;b.y=0;
  if(cur==0)b.y=(Math.sin(T*1.1-n.w)+1)*4*p;if(cur==2&&n.s)b.y=Math.max(0,1-Math.abs((T*7%26)-n.n))*7*p}
 const S1=B.filter(b=>b.s>1).sort((a,b)=>(a.u+a.v)-(b.u+b.v)+(a.z-b.z)*.04);
 for(const b of S1){const a=b.s/2,z=b.z,h=z+b.h+(cur==0?b.y:0),zz=cur==2?z+b.y:z,hh=cur==2?h+b.y:h;const p2=pt(b.u+a,b.v-a,hh),p3=pt(b.u+a,b.v+a,hh),p4=pt(b.u-a,b.v+a,hh);quad(p4,p3,pt(b.u+a,b.v+a,zz),pt(b.u-a,b.v+a,zz),rgb(b.c,.52));quad(p3,p2,pt(b.u+a,b.v-a,zz),pt(b.u+a,b.v+a,zz),rgb(b.c,.74));quad(pt(b.u-a,b.v-a,hh),p2,p3,p4,rgb(b.c,1));x.strokeStyle='rgba(255,255,255,.22)';x.lineWidth=.8;x.beginPath();x.moveTo(...p4);x.lineTo(...p3);x.lineTo(...p2);x.stroke()}
 if(cur==0)PR.map((p,i)=>[...p,i]).sort((a,b)=>a[1]-b[1]).forEach(([X,Y,i])=>{const[w,h,r,c,d,f]=PRO[i];screen(X,Y,19+Math.sin(T*1.1+i)*3,w,h,r,c,d,pop((e-.75-i*.09)/.6),()=>f(T+i*.6))});
 if(cur==1)for(let i=0;i<80;i++){const b=shapes[1][i],s=pop((e-.7-(i%23)*.03)/.55);if(s<=.01)continue;const wv=Math.max(0,Math.sin(T*1.7-(b.u-b.v)*.0095)),p=pt(b.u,b.v,7),j=wv*wv*wv*8*V.k,w=33*V.k*s,h=54*V.k*s;x.drawImage(men[(i*5+(i>>4)*3)%4],p[0]-w/2,p[1]-h*.9-j,w,h)}
 if(cur==3&&e>.8){const c=topOf(5),PH=62;
  if(e>1.4){x.globalAlpha=cl((e-1.4)*2);const a=pt(c.u,c.v,c.z+PH+8);HB.forEach((_,i)=>{if(i==5)return;const h=topOf(i),b=pt(h.u,h.v,h.z+PH),mx=(a[0]+b[0])/2,my=Math.max(4,Math.min(a[1],b[1])-26*V.k-Math.abs(a[0]-b[0])*.05);x.strokeStyle='rgba(194,244,64,.6)';x.lineWidth=1.6;x.beginPath();x.moveTo(...a);x.quadraticCurveTo(mx,my,...b);x.stroke();const s=(T*.32+i*.37)%1,r=1-s;x.fillStyle='#fff';x.beginPath();x.arc(r*r*a[0]+2*r*s*mx+s*s*b[0],r*r*a[1]+2*r*s*my+s*s*b[1],3.2,0,7);x.fill()});x.globalAlpha=1}
  HB.map((p,i)=>[p[1],i]).sort((a,b)=>a[0]-b[0]).forEach(([,i])=>{const h=topOf(i),s=pop((e-.8-i*.05)/.6),ph=(PH+(i==5?8:0))*s;if(s<=.01)return;const a=pt(h.u,h.v,h.z),b=pt(h.u,h.v,h.z+ph);line([a,b],'#fff',Math.max(2,2.6*V.k));x.fillStyle=Yl;x.beginPath();x.arc(b[0],b[1],3.6*V.k,0,7);x.fill();
   const fw=i==5?54:46,fh=i==5?39:33,n=12;flat(h.u,h.v,h.z+ph-5,s);for(let j=0;j<n;j++){const y=Math.sin(T*3.2-j*.62+i)*2.6*(j/n),k=Math.cos(T*3.2-j*.62+i)*(j/n);x.drawImage(flags[i],j*132/n,0,132/n,96,j*fw/n,y,fw/n+.4,fh);x.fillStyle=k>0?`rgba(4,19,13,${.2*k})`:`rgba(255,255,255,${-.16*k})`;x.fillRect(j*fw/n,y,fw/n+.4,fh)}x.setTransform(dp,0,0,dp,0,0)})}};
const go=i=>{if(i==cur)return;A=B.map(b=>({...b,c:[...b.c]}));V0={...V};cur=i;t0=performance.now()/1000;li.forEach((l,k)=>{l.classList.toggle('on',k==i);l.firstChild.setAttribute('aria-pressed',k==i)});timer=0;if(still)draw(performance.now())};
li.forEach((l,i)=>{l.firstChild.onclick=()=>{auto=false;box.classList.remove('auto');go(i)};let h;l.onpointerenter=e=>{if(e.pointerType=='mouse')h=setTimeout(()=>{auto=false;box.classList.remove('auto');go(i)},120)};l.onpointerleave=()=>clearTimeout(h)});
box.addEventListener('pointerleave',()=>{if(!still){auto=true;timer=0;box.classList.add('auto')}});if(!still)box.classList.add('auto');
const ro=new ResizeObserver(()=>{size();draw(performance.now())}),io=new IntersectionObserver(es=>{live=es[es.length-1].isIntersecting;box.classList.toggle('live',live)});ro.observe(cv);io.observe(cv);ends.push(()=>{ro.disconnect();io.disconnect()});size();draw(performance.now());
if(!still){const f=now=>{if(signal.aborted)return;requestAnimationFrame(f);const dt=Math.min(.1,(now-last)/1000);last=now;if(!live)return;if(auto){timer+=dt;if(timer>6)go((cur+1)%4)}draw(now)};requestAnimationFrame(f)}
}
