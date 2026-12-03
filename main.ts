import*as fs from'node:fs';
const N=v=>({t:'n',v}),S=v=>({t:'s',v}),B=v=>({t:'b',v:v?1:0}),E=v=>({t:'e',v}),Z={t:'z'};
const[D,V,F,M,A,Q,H]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(E);
const tc=Math.trunc,DS=Date.UTC(1899,11,30);
const AR={SUM:19,AVERAGE:19,MIN:19,MAX:19,COUNT:19,CONCAT:19,IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};
function ps(s,out){let p=0;const n=s.length;
const sp=()=>{while(p<n&&s[p]<=' ')p++};
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function ex(mn){let l=un();
while(p<n){sp();if(p>=n)break;const c=s[p];
if(c==='%'){p++;l={k:'p',e:l};continue}
let o=s.slice(p,p+2);if(!BP[o])o=c;const b=BP[o];if(b===undefined||b<mn)break;p+=o.length;l={k:'o',o,l,r:ex(b+1)}}
return l}
function un(){sp();const c=s[p];if(c==='-'||c==='+'){p++;const e=un();return c==='-'?{k:'u',e}:e}return prim()}
function wd(){sp();const m=/^[\$A-Za-z]*[0-9]*/.exec(s.slice(p));const w=m[0].toUpperCase();p+=w.length;return[w,/^\$?([A-Z])\$?(\d+)$/.exec(w)]}
function prim(){sp();if(p>=n)throw 0;const c=s[p];
if(c>='0'&&c<='9'){const m=/^\d+\.?\d*/.exec(s.slice(p));p+=m[0].length;return{k:'n',v:+m[0]}}
if(c==='"'){p++;let o='';for(;;){const j=s.indexOf('"',p);o+=s.slice(p,j);p=j+1;if(s[p]==='"'){o+='"';p++}else break}return{k:'s',v:o}}
if(c==='('){p++;const e=ex(0);sp();p++;return e}
const[w,m]=wd();
if(m){const cc=m[1].charCodeAt(0)-65,rr=+m[2]-1;sp();if(s[p]===':'){p++;const[,m2]=wd();const c2=m2[1].charCodeAt(0)-65,r2=+m2[2]-1,a1=Math.min(cc,c2),a2=Math.max(cc,c2),b1=Math.min(rr,r2),b2=Math.max(rr,r2);for(let r=b1;r<=b2;r++)for(let x=a1;x<=a2;x++)out.add(x+','+r);return{k:'R',c1:a1,c2:a2,r1:b1,r2:b2}}out.add(cc+','+rr);return{k:'r',c:cc,r:rr}}
if(w==='TRUE')return{k:'b',v:1};if(w==='FALSE')return{k:'b',v:0};
sp();if(s[p]==='('){p++;const a=[];sp();if(s[p]!==')')while(1){a.push(ex(0));sp();if(s[p]===','){p++;continue}break}sp();p++;return{k:'f',n:w,a}}
return{k:'w',v:w}}
return ex(0)}
function U(v){if(v.t!=='s')return v.t==='n'?v.v:v.t==='b'?v.v|0:0;
const m=/^([+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?)(%?)$/i.exec(v.v.trim());
if(!m)throw V;let x=+m[1];if(m[4])x/=100;return x}
function Tx(v){if(v.t!=='n')return v.t==='s'?v.v:v.t==='z'?'':v.v?'TRUE':'FALSE';return ''+(+v.v.toPrecision(15))}
function Ob(v){if(v.t!=='s')return v.t==='b'?v.v:v.t==='n'?v.v!==0:false;const l=v.v.toLowerCase();if(l==='true'||l==='false')return l[0]==='t';throw V}
function cp(a,b){const nz=(v,o)=>v.t==='z'?({n:N(0),s:S(''),b:B(0)}[o.t]||Z):v;
a=nz(a,b);b=nz(b,a);
if(a.t==='z')return 0;
if(a.t!==b.t)return 'nsb'.indexOf(a.t)-'nsb'.indexOf(b.t);
if(a.t==='n')return a.v<b.v?-1:a.v>b.v?1:0;
if(a.t==='s'){const x=a.v.toLowerCase(),y=b.v.toLowerCase();return x<y?-1:x>y?1:0}
return a.v===b.v?0:a.v?1:-1}
function bn(o,l,r){
if(o==='&')return S(Tx(l)+Tx(r));
if('=<>'.includes(o[0])){const c=cp(l,r);return B({'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o])}
const x=U(l),y=U(r);let z;
if(o==='^'){if(x===0&&y===0)throw Q;if(x===0&&y<0)throw D;z=Math.pow(x,y);if(isNaN(z))throw Q}
else{if(o==='/'&&y===0)throw D;z={'+':x+y,'-':x-y,'*':x*y,'/':x/y}[o]}
if(!isFinite(z))throw Q;return N(z)}
function ec(nd,f){if(nd.k==='r')return f(nd.c,nd.r),1;
if(nd.k==='R'){for(let r=nd.r1;r<=nd.r2;r++)for(let c=nd.c1;c<=nd.c2;c++)f(c,r);return 1}
return 0}
function lk(v,list,ty){let c=-1;
for(let i=0;i<list.length;i++){const x=list[i];
if(x.t!==v.t)continue;
const k=cp(x,v);
if(ty===0){if(!k)return i}else if(k*ty>0)break;else c=i}
return c}
function ev(nd,C){switch(nd.k){
case 'n':case 's':case 'b':return{t:nd.k,v:nd.v};
case 'w':throw M;
case 'r':{const v=C.val(nd.c,nd.r);if(v.t==='e')throw v;return v}
case 'R':throw V;
case 'p':case 'u':{const x=U(ev(nd.e,C));return N(nd.k==='p'?x/100:-x)}
case 'o':return bn(nd.o,ev(nd.l,C),ev(nd.r,C));
case 'f':{const v=fn(nd.n,nd.a,C);if(v.t==='e')throw v;return v}}}
function fn(n,a,C){
const q=AR[n];if(!q)throw M;if(a.length<(q/10|0)||a.length>(q%10>8?99:q%10))throw V;
const IA=i=>tc(U(ev(a[i],C)));
const tb=i=>{const t=a[i];if(t.k!=='r'&&t.k!=='R')throw V;return[t.r??t.r1,t.r??t.r2,t.c??t.c1,t.c??t.c2]};
const L2=(a,b,c,d)=>{const o=[];for(let r=a;r<=b;r++)for(let x=c;x<=d;x++)o.push(C.val(x,r));return o};
const it=(f,sk)=>{for(const arg of a){
if(ec(arg,(c,r)=>{const v=C.val(c,r);if(v.t==='e'){if(!sk)throw v;return}f(v,1)}))continue;
let v;try{v=ev(arg,C)}catch(e){if(e&&e.t==='e'&&sk)continue;throw e}f(v,0)}};
if(n==='SUM'||n==='AVERAGE'||n==='MIN'||n==='MAX'){
let vs=[];it((v,r)=>{if(r){if(v.t==='n')vs.push(v.v)}else vs.push(U(v))});
if(n==='SUM'||n==='AVERAGE'){let s=0;for(const x of vs)s+=x;if(!isFinite(s))throw Q;
if(n==='SUM')return N(s);if(!vs.length)throw D;return N(s/vs.length)}
if(!vs.length)return N(0);let m=vs[0];for(const x of vs)m=n==='MIN'?Math.min(m,x):Math.max(m,x);
if(!isFinite(m))throw Q;return N(m)}
if(n==='COUNT'){let k=0;it((v,r)=>{if(r){if(v.t==='n')k++}else if(v.t==='n'||v.t==='b')k++;else if(v.t==='s'){try{U(v);k++}catch(e){}}},1);return N(k)}
if(n==='IF')return Ob(ev(a[0],C))?ev(a[1],C):a.length>2?ev(a[2],C):B(false);
if(n==='VLOOKUP'){const v=ev(a[0],C);if(v.t==='z')throw A;
const[r1,r2,c1,c2]=tb(1);const ci=IA(2);
let ap=true;if(a.length>3)ap=Ob(ev(a[3],C));
if(ci<1)throw V;if(ci>c2-c1+1)throw F;
const ix=lk(v,L2(r1,r2,c1,c1),ap?1:0);if(ix<0)throw A;return C.val(c1+ci-1,r1+ix)}
if(n==='INDEX'){const[r1,r2,c1,c2]=tb(0);
const rows=r2-r1+1,cols=c2-c1+1;let ri,ci;
if(a.length===2){const x=IA(1);if(rows===1&&cols>1){ri=1;ci=x}else{ri=x;ci=1}}
else{ri=IA(1);ci=IA(2)}
if(ri<1)throw V;if(ri>rows)throw F;if(ci<1)throw V;if(ci>cols)throw F;
return C.val(c1+ci-1,r1+ri-1)}
if(n==='MATCH'){const v=ev(a[0],C);if(v.t==='z')throw A;
const[r1,r2,c1,c2]=tb(1);
let ty=1;if(a.length>2){const s=IA(2);ty=s>0?1:s<0?-1:0}
if(r2-r1+1>1&&c2-c1+1>1)throw A;
const ix=lk(v,L2(r1,r2,c1,c2),ty);if(ix<0)throw A;return N(ix+1)}
if(n==='CONCAT'){let o='';it(v=>{o+=Tx(v)});return S(o)}
if(n==='LEFT'||n==='RIGHT'){const s=Tx(ev(a[0],C));let m=1;
if(a.length>1)m=IA(1);
if(m<0)throw V;return S(n==='LEFT'?s.slice(0,m):m===0?'':s.slice(-m))}
if(n==='LEN')return N(Tx(ev(a[0],C)).length);
if(n==='DATE'){const y=IA(0),m=IA(1),d=IA(2);if(y<1900||y>9999)throw Q;
const s=(Date.UTC(y,m-1,d)-DS)/864e5;
if(!(s>=61&&s<=2958465))throw Q;return N(s)}
const s=Math.floor(U(ev(a[0],C)));
if(!(s>=61&&s<=2958465))throw Q;const w=new Date(DS+s*864e5);
return N(n==='YEAR'?w.getUTCFullYear():n==='MONTH'?w.getUTCMonth()+1:w.getUTCDate())}
function rb(text){
const cells=new Map(),order=[];
for(const line of text.split('\n'))if(line){
const[ref,content]=line.split('\t');
const c=ref.charCodeAt(0)-65,r=+ref.slice(1)-1,key=c+','+r;
if(content[0]==='='){const s=new Set();cells.set(key,{f:ps(content.slice(1),s),s});order.push([c,r,ref]);continue}
cells.set(key,{v:content[0]==="'"?S(content.slice(1)):content==='TRUE'?B(1):content==='FALSE'?B(0):/^-?\d+(\.\d+)?$/.test(content)?N(+content):S(content)})}
const edges=new Map();
for(const[k,cell]of cells){if(!cell.f)continue;edges.set(k,[...cell.s].filter(x=>cells.get(x)?.f))}
const onCycle=new Set();
for(const k of edges.keys()){const seen=new Set,st=[k];let hit=false;
while(st.length){const x=st.pop();if(seen.has(x))continue;seen.add(x);for(const y of edges.get(x)){if(y===k)hit=true;st.push(y)}}
if(hit)onCycle.add(k)}
const memo=new Map();
const C={val(c,r){const k=c+','+r,cell=cells.get(k);if(!cell)return Z;if(cell.v)return cell.v;
const w=memo.get(k);if(w)return w;
if(onCycle.has(k))return H;
try{const v=ev(cell.f,C);memo.set(k,v);return v}catch(e){if(e&&e.t==='e'){memo.set(k,e);return e}throw e}}};
const fm=v=>v.t==='n'?''+v.v:v.t==='s'?JSON.stringify(v.v):v.t==='b'?v.v?'TRUE':'FALSE':v.t==='e'?v.v:'0';
let out='';
for(const[c,r,s]of order)out+=s+'\t'+fm(C.val(c,r))+'\n';
return out}
const inp=process.argv[2]||'/input',outp=process.argv[3]||'/output';
for(let k=1;k<11;k++){const id='i'+('00'+k).slice(-3);
let text;try{text=fs.readFileSync(inp+'/'+id+'/workbook.txt','utf8')}catch{continue}
try{fs.mkdirSync(outp+'/'+id,{recursive:true});fs.writeFileSync(outp+'/'+id+'/values.txt',rb(text))}catch{}}
