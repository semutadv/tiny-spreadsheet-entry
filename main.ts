import*as fs from'node:fs';
const[D,V,R,M,A,U,C]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e})),E=v=>v&&typeof v==='object';
const N=v=>typeof v==='number'?v:typeof v==='boolean'?+v:v===null?0:E(v)?v:(m=>!m?V:(m[5]?0.01:1)*+(m[1]+m[2]+(m[4]||'')))(/^\s*([+-]?)(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?(\s*%)?\s*$/.exec(v)),T=v=>typeof v==='string'?v:v===null?'':typeof v==='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+'',B=v=>typeof v==='boolean'?v:typeof v==='string'?/^true$/i.test(v)?true:/^false$/i.test(v)?false:V:N(v)!==0;
const cp=(a,b)=>{const z=(v,o)=>v===null?(typeof o==='number'?0:typeof o==='string'?'':false):v;a=z(a,b);b=z(b,a);const x=typeof a,y=typeof b;if(x!==y)return'nsb'.indexOf(x[0])-'nsb'.indexOf(y[0]);if(x==='string')a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0},RC=(c,r)=>String.fromCharCode(64+c)+r,co=r=>r.charCodeAt(0)-64,ro=r=>+r.slice(1);
const P=(s,dep)=>{let i=0;const ws=()=>{while(s[i]===' ')i++};
const OPS='<>|<=|>=|=|<|>|&|+|-|*|/|^'.split('|'),ex=min=>{let l=pr();for(;;){ws();if(s[i]==='%'){i++;l=[5,l];continue}const k=OPS.findIndex(o=>s.startsWith(o,i));if(k<0)return l;const o=OPS[k],p=+"111111233445"[k];if(p<min)return l;i+=o.length;l=[6,o,l,ex(p+1)]}};
const pr=()=>{ws();const c=s[i];
if(c==='-'||c==='+'){i++;return[c==='-'?3:4,pr()]}
const lm=/^(\d+(\.\d*)?)|^"(([^"]|"")*)"/.exec(s.slice(i));
if(lm){i+=lm[0].length;return lm[1]?+lm[1]:lm[3].replace(/""/g,'"')}
if(c==='('){i++;const x=ex(0);i++;return x}
const m=/^\$?([A-Za-z]+)\$?(\d*)/.exec(s.slice(i));if(!m)return M;i+=m[0].length;
if(m[2]&&!m[1][1]&&m[1]<'a'){const ref=m[1]+ +m[2];ws();
if(s[i]===':'){i++;ws();const n=/^\$?([A-Z])\$?(\d+)/.exec(s.slice(i));if(!n)return M;const c1=co(ref),r1=ro(ref),c2=co(n[1]),r2=+n[2],x=[2,c1<c2?c1:c2,r1<r2?r1:r2,c1<c2?c2:c1,r1<r2?r2:r1];i+=n[0].length;each(rq(x),r=>dep.push(r));return x}
dep.push(ref);return[1,ref]}
const nm=(m[1]+m[2]).toUpperCase();ws();
if(s[i]==='('){i++;const a=[];ws();if(s[i]!==')'){do{a.push(ex(0))}while(s[i]===','&&++i)}i++;return[7,nm,a]}
return nm==='TRUE'?true:nm==='FALSE'?false:M};
return ex(0)};
let G;
const cv=r=>{const c=G.get(r);return!c?null:'v'in c?c.v:c.v=ev(c.a)},rq=x=>x[0]===1?[co(x[1]),ro(x[1]),co(x[1]),ro(x[1])]:[x[1],x[2],x[3],x[4]],iR=x=>x[0]===1||x[0]===2,each=(q,f)=>{for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const z=f(RC(c,r));if(E(z))return z}return null},sc=(a,f)=>{for(const x of a){const z=iR(x)?each(rq(x),r=>f(cv(r),1)):f(ev(x));if(E(z))return z}return null},AO={'+':(a,b)=>a+b,'-':(a,b)=>a-b,'*':(a,b)=>a*b,'/':(a,b)=>b===0?D:a/b,'^':(a,b)=>a===0?b===0?U:b<0?D:0:Math.pow(a,b)},ev=x=>{if(!Array.isArray(x))return x;const t=x[0];
if(t===1)return cv(x[1]);if(t===2)return V;if(t===4)return ev(x[1]);
if(t===7){const nm=x[1],a=x[2],g=({SUM:0,AVERAGE:1,MIN:2,MAX:3})[nm];if(g>=0)return ag(a,g);const f=FN[nm];return!Array.isArray(f)?M:a.length<~~(f[0]/10)||a.length>f[0]%10?V:f[1](a)}
if(t===6){const l=ev(x[2]);if(E(l))return l;const o=x[1],A=AO[o],a=N(l);if(A&&E(a))return a;const r=ev(x[3]);if(E(r))return r;
if(A){const b=N(r);if(E(b))return b;const s=A(a,b);return E(s)?s:isFinite(s)?s:U}
if(o==='&')return T(l)+T(r);const c=cp(l,r);return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}
const v=ev(x[1]),n=E(v)?v:N(v);return E(n)?n:t===3?-n:n/100},ia=x=>{const n=N(ev(x));return E(n)?n:Math.trunc(n)},ag=(a,md)=>{let s=0,c=0,b=md===2?Infinity:-Infinity;
const bad=sc(a,(v,rf)=>{if(E(v))return v;const n=rf?v:N(v);if(E(n))return n;if(typeof n==='number'){s+=n;c++;if(md%2?n>b:n<b)b=n}});
return bad?bad:md===0?isFinite(s)?s:U:md===1?c===0?D:isFinite(s)?s/c:U:c?b:0},look=(a,mode)=>{const val=ev(a[0]);if(E(val))return val;if(val===null)return A;const t=a[1];if(!iR(t))return V;const q=rq(t),W=q[2]-q[0]+1;let ty=1,col=0;
if(mode===0){col=ia(a[2]);if(E(col))return col;
if(a.length===4){const av=ev(a[3]),ab=E(av)?av:B(av);if(E(ab))return ab;ty=ab?1:0}
if(col<1||col>W)return col<1?V:R}
else{if(a.length===3){const tn=ia(a[2]);if(E(tn))return tn;ty=Math.sign(tn)}
if(q[3]-q[1]+1>1&&W>1)return A}
const L=[];each(q,r=>L.push(cv(r)));
let p=-1,ci=0,st=mode?1:W;
for(let i=0;i<L.length;i+=st){const c=L[i];if(E(c)||typeof c!==typeof val){ci++;continue}const r=cp(c,val);
if(ty===0){if(!r){p=ci;break}}else{if(ty===1?r>0:r<0)break;p=ci}ci++}
return p<0?A:mode===0?cv(RC(q[0]+col-1,q[1]+p)):p+1},EP=Date.UTC(1899,11,30),ym=(a,pt)=>{const s=ia(a[0]);if(E(s))return s;if(s<61||s>2958465)return U;const d=new Date(EP+s*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][pt]},lr=(a,lf)=>{const v=ev(a[0]);if(E(v))return v;const s=T(v);let n=a.length>1?ia(a[1]):1;
if(E(n))return n;
return n<0?V:lf?s.slice(0,n):s.slice(n?-n:9e9)},FN={
COUNT:[,a=>{let n=0;sc(a,(v,rf)=>{if(typeof v==='number'||!rf&&(typeof v==='boolean'||typeof v==='string'&&!E(N(v))))n++});return n}],
CONCAT:[,a=>{let s='';return sc(a,v=>{if(E(v))return v;s+=T(v)})||s}],
IF:[23,a=>{const c=ev(a[0]),b=E(c)?c:B(c);return E(b)?b:b?ev(a[1]):a.length===3?ev(a[2]):false}],
VLOOKUP:[34,a=>look(a,0)],INDEX:[23,a=>{const t=a[0];if(!iR(t))return V;const q=rq(t),w=q[2]-q[0]+1,h=q[3]-q[1]+1;let row=ia(a[1]);if(E(row))return row;let col=1;if(a.length===3){col=ia(a[2]);if(E(col))return col}else if(h===1&&w>1){col=row;row=1}return row<1||col<1?V:row>h||col>w?R:cv(RC(q[0]+col-1,q[1]+row-1))}],MATCH:[23,a=>look(a,1)],LEFT:[12,a=>lr(a,1)],RIGHT:[12,a=>lr(a,0)],
LEN:[11,a=>{const v=ev(a[0]);return E(v)?v:T(v).length}],
DATE:[33,a=>{const ns=a.map(ia),e=ns.find(E);if(e)return e;const[yy,mo,dd]=ns,s=yy<1900||yy>9999?0:(Date.UTC(yy,mo-1,dd)-EP)/864e5;return s>=61&&s<=2958465?s:U}],
YEAR:[11,a=>ym(a,0)],MONTH:[11,a=>ym(a,1)],DAY:[11,a=>ym(a,2)]};
for(const id of fs.readdirSync('/input')){
G=new Map();const od=[];
for(const line of fs.readFileSync('/input/'+id+'/workbook.txt','utf8').split('\n')){if(!line)continue;const t=line.indexOf('\t'),ref=line.slice(0,t),s=line.slice(t+1);
if(s[0]==='='){const dep=[];G.set(ref,{a:P(s.slice(1),dep),d:dep});od.push(ref)}
else G.set(ref,{v:s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s})}
const depsOf=r=>G.get(r).d.filter(d=>G.get(d)?.a!=null);
for(const r of od){const sn=new Set(),st=[...depsOf(r)];while(st.length){const w=st.pop();if(w===r){G.get(r).v=C;break}if(!sn.has(w)){sn.add(w);st.push(...depsOf(w))}}}
let out='';for(const r of od){const v=cv(r);out+=r+'\t'+(E(v)?v.e:v===!!v?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):v===null?'0':v+'')+'\n'}
const p='/output/'+id;fs.mkdirSync(p,{recursive:true});fs.writeFileSync(p+'/values.txt',out)}
