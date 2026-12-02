import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',ER=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'],D0=-2209161600000,NR=/^ *([+-]?(\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?) *(%?) *$/,TOK=/ *(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const err=i=>({e:i}),th=e=>{throw e},X=v=>v?.e!==undefined?th(v):v;
let m,u;
const N=v=>typeof v=='number'?v:v===null?0:typeof v=='boolean'?+v:(m=NR.exec(X(v)))?m[3]?+m[1]/100:+m[1]:th(err(1));
const T=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +X(v).toPrecision(15);
const B=v=>typeof v=='boolean'?v:v===null?false:typeof v=='number'?v!==0:(u=X(v).toUpperCase())==='TRUE'||u==='FALSE'?u==='TRUE':th(err(1));
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2,z=(v,t)=>v===null?[0,'',false][rk(t)]:v,ord=(a,b)=>{X(a);X(b);a=z(a,b);b=z(b,a);const x=rk(a),y=rk(b);if(x-y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(src,dp){const ts=[...src.matchAll(TOK)];let i=0;
const op=v=>ts[i]?.[5]===v;
const bn=(nx,ops)=>()=>{let a=nx();while(ops.includes(ts[i]?.[5]))a=['b',ts[i++][5],a,nx()];return a;};
const cp=['^','*/','+-','&','=<> < > <= >='].reduce((n,o)=>bn(n,o),un);
function un(){let a;if(op('-')){i++;a=['b','-',["l",0],un()];}else if(op('+')){i++;a=un();}else a=pr();while(op('%')){i++;a=['b','/',a,['l',100]];}return a;}
function pr(){const t=ts[i++];
if(t[1]!==undefined)return['l',+t[1]];
if(t[2]!==undefined)return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]!==undefined){const s=t[3].replaceAll('$','').split(':'),a=at(s[0]),b=s[1]?at(s[1]):a,n=s[1]?['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:['g',a[0],a[1],a[0],a[1],1];dp.push(n.slice(0,5));return n;}
if(t[4]!==undefined){const w=t[4].toUpperCase();if(op('(')){i++;const a=[];for(;!op(')');a.push(cp()))if(op(','))i++;i++;return['f',w,a];}return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['f',w,[]];}
const e=cp();i++;return e;}
return cp();}
function wb(text){const cs={},od=[];
text.split('\n').filter(Boolean).forEach(line=>{const[ref,s]=line.split('\t'),[c,r]=at(ref),x={c,r,ref,dp:[]};
if(s[0]==='='){x.v=ps(s.slice(1),x.dp);od.push(x);}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;cs[r*32+c]=x;});
for(const f of od){const o=[];for(const n of f.dp)for(const y of od)if(y.c>=n[1]&&y.c<=n[3]&&y.r>=n[2]&&y.r<=n[4])o.push(y);f.d=o;}
for(const f of od){const s=[f],q=[...f.d];let x;while(x=q.pop()){if(x===f){f.cc=1;break;}if(!s.includes(x)){s.push(x);q.push(...x.d);}}}
const vl=(c,r)=>{const x=cs[r*32+c];if(!x)return null;if(x.cc)return err(6);if(Array.isArray(x.v)){try{x.v=ev(x.v)??0;}catch(e){x.v=e;}}return x.v;};
const rc=n=>n[0]==='g'?n:null,al=q=>{const[,a,b,c,d]=q,o=[];for(let r=b;r<=d;r++)for(let x=a;x<=c;x++)o.push(vl(x,r));return o;};
const lk=(v,l,t)=>{let f=-1;for(const k in l){const x=l[k];if(rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return+k;continue;}if(t>0?o<=0:o>=0)f=+k;else break;}return f;};
const Z=n=>Math.trunc(N(ev(n))),W=(a,l,h)=>{if(a.length<l||a.length>h)th(err(1))},S=x=>x.reduce((s,v)=>s+v,0);
const G=a=>{const o=[];a.forEach(n=>{const q=rc(n);if(q){al(q).forEach(v=>typeof v=='number'?o.push(v):X(v));}else o.push(N(ev(n)));});return o;};
const pt=(a,k)=>{W(a,1,1);const n=Z(a[0]);if(n<61||n>2958465)th(err(5));const d=new Date(D0+n*864e5);return+d.toJSON().slice(0,10).split('-')[k];};
const sd=(a,l)=>{W(a,1,2);const t=T(ev(a[0]));const n=a[1]?Z(a[1]):1;if(n<0)th(err(1));return l?t.slice(0,n):n===0?'':t.slice(-n);};
const VT=(a,l,h)=>{W(a,l,h);const v=ev(a[0]);X(v);if(v===null)th(err(4));const q=rc(a[1]);if(!q)th(err(1));return[q,v];};
const F={SUM:a=>fin(S(G(a))),AVERAGE:a=>(x=>x.length?fin(S(x)/x.length):err(0))(G(a)),MIN:a=>(x=>x.reduce((m,v)=>v<m?v:m,x[0]||0))(G(a)),MAX:a=>(x=>x.reduce((m,v)=>v>m?v:m,x[0]||0))(G(a)),COUNT:a=>{let n=0,v;a.forEach(x=>{const q=rc(x);if(q){al(q).forEach(v=>typeof v=='number'?n++:0);}else{try{n+=(v=ev(x))===+v||typeof v=='boolean'||typeof v=='string'&&(N(v),1)?1:0;}catch{}}});return n;},IF:a=>{W(a,2,3);return B(ev(a[0]))?ev(a[1]):a.length===3?ev(a[2]):false;},VLOOKUP:a=>{const[q,v]=VT(a,3,4);const col=Z(a[2]);const ap=a.length===4?B(ev(a[3])):true;if(col<1||col>q[3]-q[1]+1)th(err(col<1?1:2));const k=lk(v,al(['g',q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)th(err(4));return vl(q[1]+col-1,q[2]+k);},INDEX:a=>{W(a,2,3);const q=rc(a[0]);if(!q)th(err(1));let row=Z(a[1]),col=1;if(a.length===3)col=Z(a[2]);else if(q[2]===q[4]&&q[3]>q[1]){col=row;row=1;}const h=q[4]-q[2]+1,w=q[3]-q[1]+1;if(row<1||col<1||row>h||col>w)th(err(row<1||col<1?1:2));return vl(q[1]+col-1,q[2]+row-1);},MATCH:a=>{const[q,v]=VT(a,2,3);const t=a.length===3?Math.sign(Z(a[2])):1;if(q[2]-q[4]&&q[1]-q[3])th(err(4));const k=lk(v,al(q),t);return k<0?err(4):k+1;},CONCAT:a=>{let s='';a.forEach(n=>{const q=rc(n);(q?al(q):[ev(n)]).forEach(v=>s+=T(v));});return s;},LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>a.length-1?err(1):T(ev(a[0])).length,DATE:a=>{W(a,3,3);const p=a.map(Z);if(p[0]<1900||p[0]>9999)th(err(5));const s=(Date.UTC(p[0],p[1]-1,p[2])-D0)/864e5;if(!(s>=61&&s<=2958465))th(err(5));return s;},YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const fin=x=>Number.isFinite(x)?x:err(5);
const bi=(op,a,b)=>{const o=ord(a,b),c={'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0,'&':T(a)+T(b)}[op];if(c!==undefined)return c;const x=N(a),y=N(b),r={'+':fin(x+y),'-':fin(x-y),'*':fin(x*y),'/':y===0?err(0):fin(x/y)}[op];if(r!==undefined)return r;if(x===0&&y<=0)return err(y?0:5);return fin(x**y);};
function ev(n){const k=n[0];if(k==='l')return n[1];if(k==='g')return n[5]?vl(n[1],n[2]):th(err(1));if(k==='f')return(F[n[1]]||(()=>err(3)))(n[2]);return bi(n[1],ev(n[2]),ev(n[3]));}
const fm=v=>v?.e!==undefined?ER[v.e]:typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?v?'TRUE':'FALSE':''+v;
return od.map(x=>x.ref+'\t'+fm(vl(x.c,x.r))+'\n').join('');
}
fs.readdirSync(I).forEach(id=>{fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));});
