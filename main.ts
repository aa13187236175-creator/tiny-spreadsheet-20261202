import fs from'node:fs';
const fl=Math.floor,DV='#DIV/0!',VA='#VALUE!',NM='#NAME?',NA='#N/A',NU='#NUM!';
const E=c=>({e:c}),X=v=>v&&v.e,nu=v=>typeof v==='number',st=v=>typeof v==='string',bo=v=>typeof v==='boolean';
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){let t=[],m,i=0;T.lastIndex=0;while(T.lastIndex<s.length&&(m=T.exec(s)))t.push([...m]);
const o=v=>t[i]?.[5]===v,K=(n,p)=>()=>{let a=n();while(t[i]&&p.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const r=()=>{let x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){let[a,b=a]=x[3].replaceAll('$','').split(':').map(at);return['g',{c1:Math.min(a[0],b[0]),r1:Math.min(a[1],b[1]),c2:Math.max(a[0],b[0]),r2:Math.max(a[1],b[1])},a===b]}
if(x[4]){let w=x[4].toUpperCase(),a=[];if(!o('('))return['l',w==='TRUE'?true:w==='FALSE'?false:E(NM)];for(i++;!o(')');o(',')&&i++)a.push(C());i++;return['f',w,a]}
let e=C();i++;return e};
const u=()=>o('-')||o('+')?['n',t[i++][5],u()]:r();
const p=()=>{let a=u();for(;o('%');i++)a=['p',a];return a};
const C=K(K(K(K(K(p,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return C()}
const D=(y,m,d)=>{y-=m<=2?1:0;let e=fl(y/400),o=y-e*400;return e*146097+o*365+fl(o/4)-fl(o/100)+fl((153*(m+(m>2?-3:9))+2)/5)+d-1-719468};
const Y=z=>{z+=719468;let e=fl(z/146097),q=z-e*146097,o=fl((q-fl(q/1460)+fl(q/36524)-fl(q/146096))/365),w=q-(365*o+fl(o/4)-fl(o/100)),n=fl((5*w+2)/153),m=n+(n<10?3:-9);return[o+e*400+(m<=2?1:0),m,w-fl((153*n+2)/5)+1]};
function W(text){let m=new Map(),o=[];
for(let l of text.split('\n')){if(!l)continue;let t=l.indexOf('\t'),s=l.slice(t+1),[c,r]=at(l.slice(0,t)),x={c,r};
if(s[0]==='='){x.a=P(s.slice(1));x.f=1;o.push([l.slice(0,t),c,r])}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
m.set(r*32+c,x)}
let f=[...m.values()].filter(x=>x.f),d=new Map();
for(let F of f){let s=new Set();
const w=n=>{let k=n[0];
if(k==='g'){let q=n[1];
if(n[2]){let g=m.get(q.r1*32+q.c1);if(g&&g.f)s.add(g)}else for(let g of f)if(g.c>=q.c1&&g.c<=q.c2&&g.r>=q.r1&&g.r<=q.r2)s.add(g)}
else if(k==='f')for(let a of n[2])w(a);
else if(k==='b'){w(n[2]);w(n[3])}
else if(k==='n')w(n[2]);
else if(k==='p')w(n[1])};
w(F.a);d.set(F,s)}
let y=new Set();
for(let F of f){let s=new Set([F]),q=[...d.get(F)];
while(q.length){let x=q.pop();if(x===F){y.add(F);break}if(s.has(x))continue;s.add(x);q.push(...d.get(x))}}
const g=(c,r)=>{let x=m.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(y.has(x))return E('#CIRC!');
if(x.v===undefined){let v=V(x.a);x.v=v==null?0:v}return x.v};
const N=v=>{if(nu(v))return v;if(v==null)return 0;if(X(v))return v;if(bo(v))return v?1:0;
let q=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);if(!q)return E(VA);return q[2]?+q[1]/100:+q[1]};
const S=v=>{if(st(v))return v;if(v==null)return'';if(X(v))return v;if(bo(v))return v?'TRUE':'FALSE';return v===0?'0':String(Number(v.toPrecision(15)))};
const B=v=>{if(bo(v))return v;if(X(v))return v;if(v==null)return false;if(nu(v))return v!==0;
let u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:E(VA)};
const k=v=>nu(v)?0:st(v)?1:2;
const z0=(v,w)=>v==null?(nu(w)?0:st(w)?'':false):v;
const O=(a,b)=>{if(a==null||b==null){a=z0(a,b);b=z0(b,a)}
let u=k(a),w=k(b);if(u!==w)return u<w?-1:1;
if(u===1){let l=a.toLowerCase(),q=b.toLowerCase();return l<q?-1:l>q?1:0}
let p=Number(a),q=Number(b);return p<q?-1:p>q?1:0};
const z=x=>Number.isFinite(x)?x:E(NU);
const t=n=>n[0]==='g'?n[1]:null;
const C=q=>{let o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(g(c,r));return o};
const A=a=>{let o=[];for(let x of a){let q=t(x);
if(q){for(let v of C(q)){if(X(v))return v;if(nu(v))o.push(v)}}
else{let v=N(V(x));if(X(v))return v;o.push(v)}}return o};
const L=(v,l,t)=>{let f=-1;for(let n=0;n<l.length;n++){let x=l[n];if(x==null||v==null||X(x)||X(v)||k(x)!==k(v))continue;let o=O(x,v);
if(t===0){if(o===0)return n}else if(t===1?o<=0:o>=0)f=n;else break}return f};
const h=v=>X(v)?v:Math.trunc(v);
const ct=(a,l,u)=>a.length<l||a.length>u;
function sd(a,l){if(ct(a,1,2))return E(VA);let t=S(V(a[0]));if(X(t))return t;
let n=a.length===2?h(N(V(a[1]))):1;if(X(n))return n;if(n<0)return E(VA);return l?t.slice(0,n):n===0?'':t.slice(-n)}
function pt(a,n){if(ct(a,1,1))return E(VA);let x=N(V(a[0]));if(X(x))return x;x=fl(x);
if(x<61||x>2958465)return E(NU);return Y(x-25569)[n]}
const U={SUM:a=>{let x=A(a);if(X(x))return x;let s=0;for(let y of x)s+=y;return z(s)},
AVERAGE:a=>{let x=A(a);if(X(x))return x;if(!x.length)return E(DV);let s=0;for(let y of x)s+=y;return z(s/x.length)},
MIN:a=>{let x=A(a);if(X(x))return x;let n=x.length?x[0]:0;for(let y of x)if(y<n)n=y;return n},
MAX:a=>{let x=A(a);if(X(x))return x;let n=x.length?x[0]:0;for(let y of x)if(y>n)n=y;return n},
COUNT:a=>{let n=0;for(let x of a){let q=t(x);
if(q){for(let v of C(q))if(nu(v))n++;continue}
let v=V(x);if(nu(v))n++;else if(bo(v)||st(v)&&!X(N(v)))n++}return n},
IF:a=>{if(ct(a,2,3))return E(VA);let c=B(V(a[0]));if(X(c))return c;return c?V(a[1]):a.length===3?V(a[2]):false},
VLOOKUP:a=>{if(ct(a,3,4))return E(VA);let v=V(a[0]);if(X(v))return v;if(v==null)return E(NA);
let q=t(a[1]);if(!q)return E(VA);let c=h(N(V(a[2])));if(X(c))return c;
let p=a.length===4?B(V(a[3])):true;if(X(p))return p;if(c<1)return E(VA);if(c>q.c2-q.c1+1)return E('#REF!');
let n=L(v,C({c1:q.c1,r1:q.r1,c2:q.c1,r2:q.r2}),p?1:0);if(n<0)return E(NA);return g(q.c1+c-1,q.r1+n)},
INDEX:a=>{if(ct(a,2,3))return E(VA);let q=t(a[0]);if(!q)return E(VA);
let r=h(N(V(a[1])));if(X(r))return r;let c=1;
if(a.length===3){c=h(N(V(a[2])));if(X(c))return c}else if(q.r1===q.r2&&q.c2>q.c1){c=r;r=1}
if(r<1||c<1)return E(VA);if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return E('#REF!');return g(q.c1+c-1,q.r1+r-1)},
MATCH:a=>{if(ct(a,2,3))return E(VA);let v=V(a[0]);if(X(v))return v;if(v==null)return E(NA);
let q=t(a[1]);if(!q)return E(VA);let n=1;
if(a.length===3){n=h(N(V(a[2])));if(X(n))return n;n=Math.sign(n)}
if(q.r1!==q.r2&&q.c1!==q.c2)return E(NA);let k=L(v,C(q),n);return k<0?E(NA):k+1},
CONCAT:a=>{let s='';for(let x of a){let q=t(x);for(let v of q?C(q):[V(x)]){let n=S(v);if(X(n))return n;s+=n}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(ct(a,1,1))return E(VA);let n=S(V(a[0]));return X(n)?n:n.length},
DATE:a=>{if(ct(a,3,3))return E(VA);let p=[];for(let x of a){let y=h(N(V(x)));if(X(y))return y;p.push(y)}
let[y,m,d]=p;if(y<1900||y>9999)return E(NU);let n=y*12+m-1,w=fl(n/12),s=D(w,n-w*12+1,1)+d-1+25569;
if(s<61||s>2958465)return E(NU);return s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function V(n){let k=n[0];
if(k==='l')return n[1];
if(k==='g')return n[2]?g(n[1].c1,n[1].r1):E(VA);
if(k==='n'){let v=V(n[2]);if(n[1]==='+')return v;let x=N(v);return X(x)?x:x===0?0:-x}
if(k==='p'){let x=N(V(n[1]));return X(x)?x:x/100}
if(k==='f'){let f=U[n[1]];return f?f(n[2]):E(NM)}
return bn(n[1],V(n[2]),V(n[3]))}
function bn(op,a,b){
if(op==='&'){let s=S(a);if(X(s))return s;let t=S(b);return X(t)?t:s+t}
if(op==='='||op==='<>'||op==='<'||op==='>'||op==='<='||op==='>='){if(X(a))return a;if(X(b))return b;
let o=O(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}
let x=N(a);if(X(x))return x;let y=N(b);if(X(y))return y;
if(op==='+')return z(x+y);if(op==='-')return z(x-y);if(op==='*')return z(x*y);
if(op==='/')return y===0?E(DV):z(x/y);
if(x===0&&y===0)return E(NU);if(x===0&&y<0)return E(DV);
let p=Math.pow(x,y);return Number.isNaN(p)?E(NU):z(p)}
const fm=v=>X(v)?v.e:bo(v)?v?'TRUE':'FALSE':st(v)?JSON.stringify(v):v==null?'0':String(v===0?0:v);
return o.map(a=>a[0]+'\t'+fm(g(a[1],a[2]))+'\n').join('')}
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(let id of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
