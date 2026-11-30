// Tiny two-phase Rubik's Cube solver (own implementation, Kociemba-style coordinates)
import{readFileSync,readdirSync,mkdirSync,writeFileSync}from'node:fs';
import{join}from'node:path';
const K=(n,k)=>{if(k<0||k>n)return 0;if(k>n-k)k=n-k;let s=1;for(let i=0;i<k;i++)s=s*(n-i)/(i+1);return Math.round(s)};
const F=[1,1,2,6,24,120,720,5040];
const P=[[3,0,1,2,4,5,6,7],[4,1,2,0,7,5,6,3],[1,5,2,3,0,4,6,7],[0,1,2,3,5,6,7,4],[0,2,6,3,4,1,5,7],[0,1,3,7,4,5,2,6]];
const O=[[0,0,0,0,0,0,0,0],[2,0,0,1,1,0,0,2],[1,2,0,0,2,1,0,0],[0,0,0,0,0,0,0,0],[0,1,2,0,0,2,1,0],[0,0,1,2,0,0,2,1]];
const E=[[3,0,1,2,4,5,6,7,8,9,10,11],[8,1,2,3,11,5,6,7,4,9,10,0],[0,9,2,3,4,8,6,7,1,5,10,11],[0,1,2,3,5,6,7,4,8,9,10,11],[0,1,10,3,4,5,9,7,8,2,6,11],[0,1,2,11,4,5,6,10,8,9,3,7]];
const R=[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,1,0,0,0,1,0,0,1,1,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,1,0,0,0,1,0,0,1,1]];
const A=new Int8Array(8),B=new Int8Array(8),C=new Int8Array(12),D=new Int8Array(12);
function q(a,b,c,d,f){const p=P[f],o=O[f],e=E[f],r=R[f];for(let i=0;i<8;i++){A[i]=a[p[i]];B[i]=(b[p[i]]+o[i])%3}for(let i=0;i<12;i++){C[i]=c[e[i]];D[i]=(d[e[i]]+r[i])%2}for(let i=0;i<8;i++){a[i]=A[i];b[i]=B[i]}for(let i=0;i<12;i++){c[i]=C[i];d[i]=D[i]}}
let mv=(a,b,c,d,m)=>{const f=(m/3)|0,n=(m%3)+1;for(let i=0;i<n;i++)q(a,b,c,d,f)};
const MP=[],MO=[],MQ=[],MR=[];
for(let m=0;m<18;m++){const a=[0,1,2,3,4,5,6,7],b=[0,0,0,0,0,0,0,0],c=[0,1,2,3,4,5,6,7,8,9,10,11],d=new Array(12).fill(0);mv(a,b,c,d,m);MP.push(a);MO.push(b);MQ.push(c);MR.push(d)}
mv=(a,b,c,d,m)=>{const p=MP[m],o=MO[m],e=MQ[m],r=MR[m];for(let i=0;i<8;i++){A[i]=a[p[i]];B[i]=(b[p[i]]+o[i])%3}for(let i=0;i<12;i++){C[i]=c[e[i]];D[i]=(d[e[i]]+r[i])%2}for(let i=0;i<8;i++){a[i]=A[i];b[i]=B[i]}for(let i=0;i<12;i++){c[i]=C[i];d[i]=D[i]}};
const iv=m=>{const f=(m/3)|0,p=m%3;return f*3+(p===0?2:p===1?1:0)};
const S='URFDLB';
const fi=(f,n)=>9*S.indexOf(f)+n-1;
const CF=[[fi('U',9),fi('R',1),fi('F',3)],[fi('U',7),fi('F',1),fi('L',3)],[fi('U',1),fi('L',1),fi('B',3)],[fi('U',3),fi('B',1),fi('R',3)],[fi('D',3),fi('F',9),fi('R',7)],[fi('D',1),fi('L',9),fi('F',7)],[fi('D',7),fi('B',9),fi('L',7)],[fi('D',9),fi('R',9),fi('B',7)]];
const EF=[[fi('U',6),fi('R',2)],[fi('U',8),fi('F',2)],[fi('U',4),fi('L',2)],[fi('U',2),fi('B',2)],[fi('D',6),fi('R',8)],[fi('D',2),fi('F',8)],[fi('D',4),fi('L',8)],[fi('D',8),fi('B',8)],[fi('F',6),fi('R',4)],[fi('F',4),fi('L',6)],[fi('B',6),fi('L',4)],[fi('B',4),fi('R',6)]];
const CC=['URF','UFL','ULB','UBR','DFR','DLF','DBL','DRB'];
const EC=['UR','UF','UL','UB','DR','DF','DL','DB','FR','FL','BL','BR'];
function fp(s){const a=new Array(8),b=new Array(8),c=new Array(12),d=new Array(12);
for(let i=0;i<8;i++){let t=-1;const q=[s[CF[i][0]],s[CF[i][1]],s[CF[i][2]]].sort().join('');for(let j=0;j<8;j++)if(CC[j].split('').sort().join('')===q){t=j;break}if(t<0)return null;a[i]=t;let o=0;for(let n=0;n<3;n++)if(s[CF[i][n]]===CC[t][0])o=n;b[i]=o}
for(let i=0;i<12;i++){let t=-1;for(let j=0;j<12;j++)if((s[EF[i][0]]===EC[j][0]&&s[EF[i][1]]===EC[j][1])||(s[EF[i][0]]===EC[j][1]&&s[EF[i][1]]===EC[j][0])){t=j;break}if(t<0)return null;c[i]=t;d[i]=s[EF[i][0]]===EC[t][0]?0:1}
return{cp:a,co:b,ep:c,eo:d}}
const rk=(p)=>{let s=0;for(let i=0;i<p.length;i++)s+=K(p[i],i+1);return s};
const pr=(q)=>{let s=0;for(let i=0;i<q.length;i++){let c=0;for(let j=i+1;j<q.length;j++)if(q[j]<q[i])c++;s+=c*F[q.length-1-i]}return s};
const un=(r,k,n)=>{let p=[],x;for(let j=k;j>=1;j--){x=j-1;while(K(x+1,j)<=r)x++;p.push(x);r-=K(x,j)}return p.reverse()};
const up=(r,n)=>{let q=[],v=[...Array(n).keys()];for(let i=0;i<n;i++){const f=F[n-1-i],d=(r/f)|0;r%=f;q.push(v.splice(d,1)[0])}return q};
const tg=(c)=>{let v=0;for(let i=0;i<7;i++)v=3*v+c[i];return v};
const ts=(c,i)=>{let v=i;for(let j=6;j>=0;j--){c[j]=v%3;v=(v/3)|0}let s=0;for(let j=0;j<7;j++)s+=c[j];c[7]=(3-s%3)%3};
const fg=(e)=>{let v=0;for(let i=0;i<11;i++)v=2*v+e[i];return v};
const fs=(e,i)=>{let v=i;for(let j=10;j>=0;j--){e[j]=v%2;v=(v/2)|0}let s=0;for(let j=0;j<11;j++)s+=e[j];e[11]=s%2};
const bg=(e)=>{let p=[],q=[];for(let i=0;i<12;i++)if(e[i]>=8){p.push(i);q.push(e[i]-8)}return rk(p)*24+pr(q)};
const bs=(e,i)=>{const p=un((i/24)|0,4,12),q=up(i%24,4);let s=0;for(let j=0;j<12;j++)e[j]=p.includes(j)?8+q[p.indexOf(j)]:s++};
const ug=(c)=>{let p=[],q=[];for(let i=0;i<8;i++)if(c[i]<6){p.push(i);q.push(c[i])}return rk(p)*720+pr(q)};
const us=(c,i)=>{const p=un((i/720)|0,6,8),q=up(i%720,6);let s=6;for(let j=0;j<8;j++)c[j]=p.includes(j)?q[p.indexOf(j)]:s++};
const dg=(e)=>{let p=[],q=[];for(let i=0;i<8;i++)if(e[i]<6){p.push(i);q.push(e[i])}if(p.length!==6)return -1;return rk(p)*720+pr(q)};
const ds=(e,i)=>{const p=un((i/720)|0,6,8),q=up(i%720,6);let s=6;for(let j=0;j<8;j++)e[j]=p.includes(j)?q[p.indexOf(j)]:s++;for(let j=8;j<12;j++)e[j]=j};
const pa=(c)=>{let s=0;for(let i=7;i>=1;i--)for(let j=i-1;j>=0;j--)if(c[j]>c[i])s++;return s%2};
function gt(sz,st,gt2){const t=new Int32Array(sz*18);for(let i=0;i<sz;i++){const a=[0,1,2,3,4,5,6,7],b=[0,0,0,0,0,0,0,0],c=[0,1,2,3,4,5,6,7,8,9,10,11],d=new Array(12).fill(0);st(a,b,c,d,i);for(let m=0;m<18;m++){const a2=a.slice(),b2=b.slice(),c2=c.slice(),d2=d.slice();mv(a2,b2,c2,d2,m);t[i*18+m]=gt2(a2,b2,c2,d2)}}return t}
const TW=gt(2187,(a,b,c,d,i)=>ts(b,i),(a,b,c,d)=>tg(b));
const FL=gt(2048,(a,b,c,d,i)=>fs(d,i),(a,b,c,d)=>fg(d));
const FB=gt(11880,(a,b,c,d,i)=>bs(c,i),(a,b,c,d)=>bg(c));
const UC=gt(20160,(a,b,c,d,i)=>us(a,i),(a,b,c,d)=>ug(a));
const UD=gt(20160,(a,b,c,d,i)=>ds(c,i),(a,b,c,d)=>dg(c));
const SM=new Int32Array(495*18);
for(let s=0;s<495;s++)for(let m=0;m<18;m++)SM[s*18+m]=(FB[(s*24)*18+m]/24)|0;
function bf(sz,st,ms,nx){const d=new Uint8Array(sz).fill(255);d[st]=0;const q=new Int32Array(sz);let h=0,t=0;q[t++]=st;while(h<t){const c=q[h++],v=d[c]+1;for(const m of ms){const n=nx(c,m);if(d[n]===255){d[n]=v;q[t++]=n}}}return d}
const A18=[...Array(18).keys()];
const P2=[0,1,2,4,7,9,10,11,13,16];
const FS=bf(2048*495,494,A18,(c,m)=>FL[((c/495)|0)*18+m]*495+SM[(c%495)*18+m]);
const TS=bf(2187*495,494,A18,(c,m)=>TW[((c/495)|0)*18+m]*495+SM[(c%495)*18+m]);
const FT=bf(2048*2187,0,A18,(c,m)=>FL[((c/2187)|0)*18+m]*2187+TW[(c%2187)*18+m]);
const C2=bf(20160*24*2,0,P2,(c,m)=>{const p=c%2,s=((c/2)|0)%24,o=(c/48)|0,n=FB[(494*24+s)*18+m];return(UC[o*18+m]*24+n%24)*2+(p^((m%3)!==1?1:0))});
const E2=bf(20160*24*2,0,P2,(c,m)=>{const p=c%2,s=((c/2)|0)%24,o=(c/48)|0,n=FB[(494*24+s)*18+m],u=UD[o*18+m];if(u<0)return c;return(u*24+n%24)*2+(p^((m%3)!==1?1:0))});
const N1=Array.from({length:7},(_,l)=>{const o=[];for(let f=0;f<6;f++)if(l===6||(f!==l&&f!==l-3))for(let p=0;p<3;p++)o.push(f*3+p);return o});
const N2=Array.from({length:7},(_,l)=>P2.filter(m=>l===6||(((m/3)|0)!==l&&((m/3)|0)!==l-3)));
const PH=new Int8Array(64);
let ND=0,NL=1e9,SF=false,P2N=0,P2L=2000,P2A=false;
const D1L=(f,t,s,l)=>{const a=FS[f*495+s];if(a>l)return a;const b=TS[t*495+s];if(b>l)return b;const c=FT[f*2187+t];return a>b?(a>c?a:c):(b>c?b:c)};
const D2=(u,c,f,p)=>{const s=f%24,a=E2[(u*24+s)*2+p],b=C2[(c*24+s)*2+p];return a>b?a:b};
const M1=Array.from({length:64},()=>new Int8Array(18)),M1D=Array.from({length:64},()=>new Int8Array(18)),M1F=Array.from({length:64},()=>new Int32Array(18)),M1T=Array.from({length:64},()=>new Int32Array(18)),M1B=Array.from({length:64},()=>new Int32Array(18)),M1U=Array.from({length:64},()=>new Int32Array(18));
const M2=Array.from({length:64},()=>new Int8Array(12)),M2D=Array.from({length:64},()=>new Int8Array(12)),M2U=Array.from({length:64},()=>new Int32Array(12)),M2C=Array.from({length:64},()=>new Int32Array(12)),M2F=Array.from({length:64},()=>new Int32Array(12)),M2P=Array.from({length:64},()=>new Int8Array(12));
function p2(de,tg,ud,uc,fb,par,last){
  if(++ND>NL){SF=true;return false}
  if(++P2N>P2L){P2A=true;return false}
  if(tg===0)return D2(ud,uc,fb,par)===0;
  if(D2(ud,uc,fb,par)>tg)return false;
  const mA=M2[de],dA=M2D[de],uA=M2U[de],cA=M2C[de],fA=M2F[de],pA=M2P[de];
  let k=0;const nx=N2[last];for(let i=0;i<nx.length;i++){const m=nx[i],nu=UD[ud*18+m],nc=UC[uc*18+m],nf=FB[fb*18+m],np=par^((m%3)!==1?1:0),d=D2(nu,nc,nf,np);if(d>tg-1)continue;mA[k]=m;dA[k]=d;uA[k]=nu;cA[k]=nc;fA[k]=nf;pA[k]=np;k++}
  for(let i=1;i<k;i++){const dm=dA[i],mm=mA[i],um=uA[i],cm=cA[i],fm=fA[i],pm=pA[i];let j=i-1;while(j>=0&&dA[j]>dm){dA[j+1]=dA[j];mA[j+1]=mA[j];uA[j+1]=uA[j];cA[j+1]=cA[j];fA[j+1]=fA[j];pA[j+1]=pA[j];j--}dA[j+1]=dm;mA[j+1]=mm;uA[j+1]=um;cA[j+1]=cm;fA[j+1]=fm;pA[j+1]=pm}
  for(let i=0;i<k;i++){PH[de]=mA[i];if(p2(de+1,tg-1,uA[i],cA[i],fA[i],pA[i],(mA[i]/3)|0))return true;if(SF||P2A)return false}
  return false}
function sv(cube,D,ord,bud){
  const{cp,co,ep,eo}=cube;
  const fl0=fg(eo),tw0=tg(co),fb0=bg(ep),uc0=ug(cp);
  let tot=0;
  for(const d1 of ord){
    const d2=D-d1;if(d2<0)continue;
    ND=0;NL=bud;SF=false;
    let found=null;
    const a0=cp.slice(),b0=co.slice(),c0=ep.slice(),d0=eo.slice();
    const p1=(de,fl,tw,fb,uc,last,ca,cb,cc,cd)=>{
      if(SF)return false;
      if(++ND>NL){SF=true;return false}
      if(de===d1){
        if(!(fl===0&&tw===0&&((fb/24)|0)===494))return false;
        const ud=dg(cc);if(ud<0)return false;
        if(de>0&&P2.includes(PH[de-1]))return false;
        const par=pa(ca);
        if(D2(ud,uc,fb,par)>d2)return false;
        P2N=0;P2A=false;
        if(p2(d1,d2,ud,uc,fb,par,de===0?6:(PH[de-1]/3)|0)){found=Array.from(PH.slice(0,D));return true}
        return false}
      const rem=d1-de,sl=(fb/24)|0;
      if(D1L(fl,tw,sl,rem)>rem)return false;
      const mA=M1[de],dA=M1D[de],fA=M1F[de],tA=M1T[de],bA=M1B[de],uA=M1U[de];
      let k=0;const nx=N1[last];for(let i=0;i<nx.length;i++){const m=nx[i],nf=FL[fl*18+m],nt=TW[tw*18+m],nb=FB[fb*18+m],d=D1L(nf,nt,(nb/24)|0,rem-1);if(d>rem-1)continue;mA[k]=m;dA[k]=d;fA[k]=nf;tA[k]=nt;bA[k]=nb;uA[k]=UC[uc*18+m];k++}
      for(let i=1;i<k;i++){const dm=dA[i],mm=mA[i],fm=fA[i],tm=tA[i],bm=bA[i],um=uA[i];let j=i-1;while(j>=0&&dA[j]>dm){dA[j+1]=dA[j];mA[j+1]=mA[j];fA[j+1]=fA[j];tA[j+1]=tA[j];bA[j+1]=bA[j];uA[j+1]=uA[j];j--}dA[j+1]=dm;mA[j+1]=mm;fA[j+1]=fm;tA[j+1]=tm;bA[j+1]=bm;uA[j+1]=um}
      for(let i=0;i<k;i++){const m=mA[i];PH[de]=m;mv(ca,cb,cc,cd,m);if(p1(de+1,fA[i],tA[i],bA[i],uA[i],(m/3)|0,ca,cb,cc,cd))return true;if(SF)return false;mv(ca,cb,cc,cd,iv(m))}
      return false};
    const ok=p1(0,fl0,tw0,fb0,uc0,6,a0,b0,c0,d0);
    if(ok)return{moves:found,nodes:ND};
    tot+=ND;
  }
  return{moves:null,nodes:tot}}
function tf(c){const o=new Array(54);for(let i=0;i<6;i++)o[9*i+4]=S[i];for(let i=0;i<8;i++)for(let n=0;n<3;n++)o[CF[i][(n+c.co[i])%3]]=CC[c.cp[i]][n];for(let i=0;i<12;i++)for(let n=0;n<2;n++)o[EF[i][(n+c.eo[i])%2]]=EC[c.ep[i]][n];return o.join('')}
function ic(c){const a=new Array(8),b=new Array(8),e=new Array(12),d=new Array(12);for(let i=0;i<8;i++){a[c.cp[i]]=i;b[c.cp[i]]=(3-c.co[i])%3}for(let i=0;i<12;i++){e[c.ep[i]]=i;d[c.ep[i]]=c.eo[i]}return{cp:a,co:b,ep:e,eo:d}}
const im=m=>m.slice().reverse().map(x=>iv(x));
function fp2(i){const f=(i/9)|0,r=((i%9)/3)|0,c=i%3;if(f===0)return[c-1,1,r-1,0,1,0];if(f===1)return[1,1-r,1-c,1,0,0];if(f===2)return[c-1,1-r,1,0,0,1];if(f===3)return[c-1,-1,1-r,0,-1,0];if(f===4)return[-1,1-r,c-1,-1,0,0];return[1-c,1-r,-1,0,0,-1]}
const FP=[];for(let i=0;i<54;i++)FP.push(fp2(i));
function rs(s,k){
  const fm=k==='x'?{U:'F',F:'D',D:'B',B:'U',R:'R',L:'L'}:{U:'L',L:'D',D:'R',R:'U',F:'F',B:'B'};
  const o=new Array(54);
  for(let i=0;i<54;i++){const[x,y,z,nx,ny,nz]=FP[i];let X,Y,Z,NX,NY,NZ;
    if(k==='x'){X=x;Y=-z;Z=y;NX=nx;NY=-nz;NZ=ny}else{X=-y;Y=x;Z=z;NX=-ny;NY=nx;NZ=nz}
    let f,r,c;
    if(NY===1){f=0;r=Z+1;c=X+1}else if(NY===-1){f=3;r=1-Z;c=X+1}
    else if(NX===1){f=1;r=1-Y;c=1-Z}else if(NX===-1){f=4;r=1-Y;c=Z+1}
    else if(NZ===1){f=2;r=1-Y;c=X+1}else{f=5;r=1-Y;c=1-X}
    o[9*f+3*r+c]=fm[s[i]]}
  return o.join('')}
const MX=[5,1,0,2,4,3],MZ=[1,3,2,4,0,5];
const mb=(ms,ax)=>ax==='o'?ms:ms.map(m=>{const f=(m/3)|0,p=m%3,t=ax==='x'?MX[f]:MZ[f];return t*3+p});
const AX=['o','x','z','oi','xi','zi'];
let REM=45000000;
function trySolve(s,D,d1s,cap){
  for(const d1 of d1s){
    for(const ax of AX){
      if(REM<=0)return null;
      const base=ax.replace('i','');
      const sR=base==='o'?s:rs(s,base);
      const s2=ax.endsWith('i')?tf(ic(fp(sR))):sR;
      const cube=fp(s2);if(!cube)continue;
      const bud=Math.min(cap,REM);
      const r=sv(cube,D,[d1],bud);
      REM-=r.nodes;
      if(r.moves){let back=mb(r.moves,base);if(ax.endsWith('i'))back=im(back);return back}
    }
  }
  return null}
const IND=process.env.MAKEFUN_INPUT_DIR||'/input',OUTD=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const best=new Map();
const ids=readdirSync(IND).sort();
const cubes=new Map();
for(const id of ids)cubes.set(id,readFileSync(join(IND,id,'cube.txt'),'utf8').trim());
const passes=[[20,[12,11,13],2000000,0,10000000],[16,[10,11,12],2000000,0,9000000],[17,[10,11,12],2000000,0,25000000],[16,[13],12000000,18,2000000],[17,[13],12000000,18,1000000]];
for(const[D,d1s,cap,mc,pc]of passes){
  let used=0;
  for(const id of ids){
    const cur=best.get(id);
    if(cur&&D>=cur.length)continue;
    if(cur&&cur.length<mc)continue;
    if(REM<=0||used>=pc)break;
    const before=REM;
    const r=trySolve(cubes.get(id),D,d1s,Math.min(cap,pc-used));
    used+=before-REM;
    if(r&&(!cur||r.length<cur.length))best.set(id,r);
  }
  if(REM<=0)break;
}
for(const[id,ms]of best){
  mkdirSync(join(OUTD,id),{recursive:true});
  writeFileSync(join(OUTD,id,'solution.txt'),ms.map(m=>S[(m/3)|0]+['','2',"'"][m%3]).join(' '));
}
