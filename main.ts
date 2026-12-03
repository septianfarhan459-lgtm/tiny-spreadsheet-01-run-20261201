import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const er=c=>({e:c}),ie=v=>v?.e!==undefined;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)],fl=Math.floor;
function parse(s){const t=[];let m,i=0;TK.lastIndex=0;while(m=TK.exec(s))t.push(m);
const op=v=>t[i]?.[5]===v,bin=(n,o)=>()=>{let a=n();while(o.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a};
const pr=()=>{const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replace(/""/g,'"')];
if(x[3]){const[p,q=p]=x[3].replace(/\$/g,'').split(':').map(at);return q===p?['r',p[0],p[1]]:['g',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])];}
if(x[4]){const w=x[4].toUpperCase();if(!op('('))return['l',{TRUE:true,FALSE:false}[w]??er('#NAME?')];const a=[];for(i++;!op(')');op(',')&&i++)a.push(cm());i++;return['f',w,a];}
const e=cm();i++;return e};
const un=()=>op('+')||op('-')?['u',t[i++][5],un()]:pr();
const pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};
const cm=bin(bin(bin(bin(bin(pc,'^'),'* /'),'+-'),'&'),'<><=>=');
return cm()}
const days=(y,m,d)=>{const t=new Date(0);t.setUTCFullYear(y,m-1,d);return t/864e5+25569};
const civ=n=>new Date((n-25569)*864e5).toISOString().slice(0,10).split('-').map(Number);
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tN=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(ie(v))return v;if(typeof v==='boolean')return v?1:0;const m=NR.exec(v);return m===null?er('#VALUE!'):m[2]==='%'?+m[1]/100:+m[1]};
const nT=n=>''+ +n.toPrecision(15);
const tT=v=>typeof v==='string'?v:v===null?'':ie(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):nT(v);
const tB=v=>typeof v==='boolean'?v:ie(v)?v:v===null?false:typeof v==='number'?v!==0:v.toUpperCase()==='TRUE'?true:v.toUpperCase()==='FALSE'?false:er('#VALUE!');
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const nz0=(v,o)=>v===null?typeof o==='number'?0:typeof o==='string'?'':false:v;
const c=(a,b)=>a<b?-1:a>b?1:0;
const ord=(a,b)=>{a=nz0(a,b);b=nz0(b,a);const x=rk(a),y=rk(b);if(x!==y)return c(x,y);if(x===1)return c(a.toLowerCase(),b.toLowerCase());return c(+a,+b)};
const fin=x=>Number.isFinite(x)?x:er('#NUM!');
const ct=(a,l,h)=>a.length>=l&&a.length<=h;
function wb(t){
const C=new Map(),od=[];
for(const l of t.split('\n')){if(!l)continue;const[rf,s]=l.split('\t'),[c,r]=at(rf),x={c,r};
if(s[0]==='='){x.a=parse(s.slice(1));od.push(rf)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(r*32+c,x)}
const Fm=[...C.values()].filter(x=>x.a),dp=new Map();
const nm=(n,o)=>{if(n[0]==='r'){const x=C.get(n[2]*32+n[1]);if(x&&x.a)o.add(x)}else if(n[0]==='g'){for(const x of Fm)if(x.c>=n[1]&&x.c<=n[3]&&x.r>=n[2]&&x.r<=n[4])o.add(x)}else if(n[0]==='b'){nm(n[2],o);nm(n[3],o)}else if(n[0]==='u')nm(n[2],o);else if(n[0]==='p')nm(n[1],o);else if(n[0]==='f')for(const a of n[2])nm(a,o)};
for(const f of Fm){const o=new Set();nm(f.a,o);dp.set(f,[...o])}
const ci=new Set();
for(const f of Fm){const sn=new Set([f]),sk=[...dp.get(f)];let c=0;while(sk.length){const w=sk.pop();if(w===f){c=1;break}if(sn.has(w))continue;sn.add(w);for(const u of dp.get(w))sk.push(u)}if(c)ci.add(f)}
const get=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(ci.has(x))return er('#CIRC!');if(x.v===undefined){const v=ev(x.a);x.v=v===undefined?er('#VALUE!'):v===null?0:v}return x.v};
const rc=n=>n[0]==='g'?n.slice(1):n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
const co=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o};
const nb=a=>{const o=[];for(const x of a){const q=rc(x);if(q!==null){for(const v of co(q)){if(ie(v))return v;typeof v==='number'&&o.push(v)}}else{const v=tN(ev(x));if(ie(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||ie(x)||ie(v)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const sm=x=>x.reduce((s,y)=>s+y,0);
const nz=(a,f)=>{const x=nb(a);return ie(x)?x:f(x)};
const W=x=>{const v=tN(ev(x));return ie(v)?v:Math.trunc(v)};
const F={
SUM:a=>nz(a,x=>fin(sm(x))),
AVERAGE:a=>nz(a,x=>x.length?fin(sm(x)/x.length):er('#DIV/0!')),
MIN:a=>nz(a,x=>x.length?Math.min(...x):0),
MAX:a=>nz(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q!==null)for(const v of co(q))typeof v==='number'&&n++;else{const v=ev(x);if(v!==null&&!ie(v)&&(typeof v!=='string'||!ie(tN(v))))n++}}return n},
IF:a=>{if(!ct(a,2,3))return er('#VALUE!');const c=tB(ev(a[0]));if(ie(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(!ct(a,3,4))return er('#VALUE!');const v=ev(a[0]);if(ie(v))return v;if(v===null)return er('#N/A');const q=rc(a[1]);if(q===null)return er('#VALUE!');const c=W(a[2]);if(ie(c))return c;const p=a.length===4?tB(ev(a[3])):true;if(ie(p))return p;if(c<1||c>q[2]-q[0]+1)return er(c<1?'#VALUE!':'#REF!');const k=lk(v,co([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return er('#N/A');return get(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(!ct(a,2,3))return er('#VALUE!');const q=rc(a[0]);if(q===null)return er('#VALUE!');let r=W(a[1]);if(ie(r))return r;let c=1;if(a.length===3){c=W(a[2]);if(ie(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1||r>q[3]-q[1]+1||c>q[2]-q[0]+1)return er(r<1||c<1?'#VALUE!':'#REF!');return get(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(!ct(a,2,3))return er('#VALUE!');const v=ev(a[0]);if(ie(v))return v;if(v===null)return er('#N/A');const q=rc(a[1]);if(q===null)return er('#VALUE!');let t=a.length===3?W(a[2]):1;if(ie(t))return t;t=Math.sign(t);if(q[1]!==q[3]&&q[0]!==q[2])return er('#N/A');const k=lk(v,co(q),t);return k<0?er('#N/A'):k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q!==null?co(q):[ev(x)]){const t=tT(v);if(ie(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(!ct(a,1,1))return er('#VALUE!');const t=tT(ev(a[0]));return ie(t)?t:t.length},
DATE:a=>{if(!ct(a,3,3))return er('#VALUE!');const p=a.map(W),e=p.find(ie);if(e)return e;const[y,m,d]=p;if(y<1900||y>9999)return er('#NUM!');const w=fl((y*12+m-1)/12),s=days(w,y*12+m-w*12,1)+d-1;return s<61||s>2958465?er('#NUM!'):s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function sd(a,l){if(!ct(a,1,2))return er('#VALUE!');const t=tT(ev(a[0]));if(ie(t))return t;const n=W(a[1]??['l',1]);if(ie(n))return n;if(n<0)return er('#VALUE!');return l?t.slice(0,n):t.slice(-n||9e9)}
function pt(a,k){if(!ct(a,1,1))return er('#VALUE!');let n=tN(ev(a[0]));if(ie(n))return n;return(n=fl(n))<61||n>2958465?er('#NUM!'):civ(n)[k]}
function ev(n){const k=n[0];
if(k==='l')return n[1];
if(k==='r')return get(n[1],n[2]);
if(k==='g')return er('#VALUE!');
if(k==='u'){const v=ev(n[2]);if(n[1]==='+')return v;const x=tN(v);return ie(x)?x:-x||0}
if(k==='p'){const x=tN(ev(n[1]));return ie(x)?x:x/100}
if(k==='f')return(F[n[1]]||(()=>er('#NAME?')))(n[2]);
return bn(n[1],ev(n[2]),ev(n[3]))}
function bn(op,a,b){
if(op==='&'){const s=tT(a),t=tT(b);return ie(s)?s:ie(t)?t:s+t}
if('<><=>='.includes(op)){if(ie(a))return a;if(ie(b))return b;const o=ord(a,b);return{['=']:o===0,['<>']:o!==0,['<']:o<0,['>']:o>0,['<=']:o<=0,['>=']:o>=0}[op]}
const x=tN(a);if(ie(x))return x;const y=tN(b);if(ie(y))return y;
const A={'+':x+y,'-':x-y,'*':x*y};if(op in A)return fin(A[op]);
if(op==='/')return y===0?er('#DIV/0!'):fin(x/y);
if(x===0&&y===0)return er('#NUM!');if(x===0&&y<0)return er('#DIV/0!');
const p=Math.pow(x,y);return Number.isNaN(p)?er('#NUM!'):fin(p)}
const fm=v=>ie(v)?v.e:typeof v==='string'?JSON.stringify(v):v===null?'0':typeof v==='number'?''+(v||0):v?'TRUE':'FALSE';
return od.map(rf=>{const[c,r]=at(rf);return rf+'\t'+fm(get(c,r))+'\n'}).join('')}
for(const d of readdirSync(I)){mkdirSync(O+'/'+d,{recursive:true});writeFileSync(O+'/'+d+'/values.txt',wb(readFileSync(I+'/'+d+'/workbook.txt','utf8')))}
