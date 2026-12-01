// faithful reimpl
import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
let m;
const E=c=>({e:c}),R=v=>v&&v.e,at=s=>[s.charCodeAt(0)-64,+s.slice(1)],J=x=>Number.isFinite(x)?x:E('#NUM!');
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const N=v=>typeof v=='number'?v:v==null?0:R(v)?v:typeof v=='boolean'?(v?1:0):(m=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v))?(m[2]?+m[1]/100:+m[1]):E('#VALUE!'),Q=n=>n==0?'0':''+Number(n.toPrecision(15)),S=v=>typeof v=='string'?v:v==null?'':R(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):Q(v),B=v=>typeof v=='boolean'?v:R(v)?v:v==null?false:typeof v=='number'?v!=0:(m=v.toUpperCase())=='TRUE'?true:m=='FALSE'?false:E('#VALUE!'),K=v=>typeof v=='number'?0:typeof v=='string'?1:2,D0=v=>typeof v=='number'?0:typeof v=='string'?'':false,C=(a,b)=>{a??=D0(b);b??=D0(a);const x=K(a),y=K(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
function P(s){
let t=[],i=0;T.lastIndex=0;
while(T.lastIndex<s.length&&(m=T.exec(s)))t.push(m);
const op=v=>t[i]?.[5]==v;
const bin=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a;};
const pr=()=>{
const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const[p,q=p]=x[3].replaceAll('$','').split(':').map(at);return['g',[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])],p===q];}
if(x[4]){
const w=x[4].toUpperCase(),a=[];
if(!op('('))return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['w',w];
for(i++;!op(')');op(',')&&i++)a.push(cm());
i++;
return['f',w,a];
}
const e=cm();i++;return e;
};
const un=()=>{let a=op('-')||op('+')?['u',t[i++][5],un()]:pr();for(;op('%');i++)a=['u','%',a];return a;};
const cm=bin(bin(bin(bin(bin(un,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cm();
}
const W=(n,s,q)=>{
const k=n[0];
if(k=='g'){if(n[2])s.push(n[1]);else q.push(n[1]);}
else if(k=='b'){W(n[2],s,q);W(n[3],s,q);}
else if(k=='u')W(n[2],s,q);
else if(k=='f')for(const a of n[2])W(a,s,q);
};
function WB(text){
const M=new Map(),FC=[];
for(const l of text.split('\n')){
if(!l)continue;
const j=l.indexOf('\t'),r=l.slice(0,j),s=l.slice(j+1),[c,rr]=at(r),x={c,r:rr,ref:r};
if(s[0]=='='){x.a=P(s.slice(1));FC.push(x);}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M.set(rr*32+c,x);
}
const D=new Map(),Y2=new Set();
for(const f of FC){
const s=[],q=[];W(f.a,s,q);
const d=new Set();
for(const x of s){const g=M.get(x[1]*32+x[0]);if(g&&g.a)d.add(g);}
for(const r of q)for(const g of FC)if(g.c>=r[0]&&g.c<=r[2]&&g.r>=r[1]&&g.r<=r[3])d.add(g);
D.set(f,d);
}
for(const f of FC){
const sn=new Set([f]),st=[...D.get(f)];let c;
while(st.length){const x=st.pop();if(x===f){c=1;break;}if(sn.has(x))continue;sn.add(x);st.push(...D.get(x));}
if(c)Y2.add(f);
}
const G=(c,r)=>{
const x=M.get(r*32+c);
if(!x||!x.a)return x&&x.v;
if(Y2.has(x))return E('#CIRC!');
if('v'in x)return x.v;
const v=ev(x.a);return x.v=v==null?0:v;
};
const H=a=>a[0]=='g'?a[1]:null,W2=v=>R(v)?v:Math.trunc(v),Z=(a,l,h)=>a.length>=l&&a.length<=h;
const A=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(G(c,r));return o;};
const U=a=>{const o=[];for(const x of a){const q=H(x);if(q){for(const v of A(q)){if(R(v))return v;if(typeof v=='number')o.push(v);}}else{const v=N(ev(x));if(R(v))return v;o.push(v);}}return o;};
const L=(v,l,t)=>{let f=-1;const w=K(v);for(let k=0;k<l.length;k++){const x=l[k];if(x==null||R(x)||K(x)!=w)continue;const o=C(x,v);if(t==0){if(o==0)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;};
const D2=(a,l)=>{if(!Z(a,1,2))return E('#VALUE!');const t=S(ev(a[0]));if(R(t))return t;const n=a.length==2?W2(N(ev(a[1]))):1;if(R(n))return n;if(n<0)return E('#VALUE!');return l?t.slice(0,n):n==0?'':t.slice(-n);};
const P2=(a,k)=>{if(!Z(a,1,1))return E('#VALUE!');let n=N(ev(a[0]));if(R(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E('#NUM!');const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const F2={
SUM:a=>{const x=U(a);return R(x)?x:J(x.reduce((s,v)=>s+v,0));},
AVERAGE:a=>{const x=U(a);return R(x)?x:x.length?J(x.reduce((s,v)=>s+v,0)/x.length):E('#DIV/0!');},
MIN:a=>{const x=U(a);return R(x)?x:x.reduce((g,v)=>v<g?v:g,x.length?x[0]:0);},
MAX:a=>{const x=U(a);return R(x)?x:x.reduce((g,v)=>v>g?v:g,x.length?x[0]:0);},
COUNT:a=>{let n=0;for(const x of a){const q=H(x);if(q){for(const v of A(q))if(typeof v=='number')n++;continue;}const v=ev(x);if(typeof v=='number')n++;else if(typeof v!='object'&&!R(N(v)))n++;}return n;},
IF:a=>{if(!Z(a,2,3))return E('#VALUE!');const c=B(ev(a[0]));if(R(c))return c;if(c)return ev(a[1]);return a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{if(!Z(a,3,4))return E('#VALUE!');const v=ev(a[0]);if(R(v))return v;if(v==null)return E('#N/A');const q=H(a[1]);if(!q)return E('#VALUE!');const c=W2(N(ev(a[2])));if(R(c))return c;const p=a.length==4?B(ev(a[3])):true;if(R(p))return p;if(c<1)return E('#VALUE!');if(c>q[2]-q[0]+1)return E('#REF!');const k=L(v,A([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return E('#N/A');return G(q[0]+c-1,q[1]+k);},
INDEX:a=>{if(!Z(a,2,3))return E('#VALUE!');const q=H(a[0]);if(!q)return E('#VALUE!');let r=W2(N(ev(a[1])));if(R(r))return r;let c=1;if(a.length==3){c=W2(N(ev(a[2])));if(R(c))return c;}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return E('#VALUE!');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E('#REF!');return G(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{if(!Z(a,2,3))return E('#VALUE!');const v=ev(a[0]);if(R(v))return v;if(v==null)return E('#N/A');const q=H(a[1]);if(!q)return E('#VALUE!');let t=1;if(a.length==3){t=W2(N(ev(a[2])));if(R(t))return t;t=Math.sign(t);}if(q[1]!=q[3]&&q[0]!=q[2])return E('#N/A');const k=L(v,A(q),t);return k<0?E('#N/A'):k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=H(x);for(const v of q?A(q):[ev(x)]){const t=S(v);if(R(t))return t;s+=t;}}return s;},
LEFT:a=>D2(a,1),
RIGHT:a=>D2(a,0),
LEN:a=>{if(!Z(a,1,1))return E('#VALUE!');const t=S(ev(a[0]));return R(t)?t:t.length;},
DATE:a=>{if(!Z(a,3,3))return E('#VALUE!');const p=[];for(const x of a){const v=W2(N(ev(x)));if(R(v))return v;p.push(v);}if(p[0]<1900||p[0]>9999)return E('#NUM!');const s=Math.floor(Date.UTC(p[0],p[1]-1,p[2])/864e5)+25569;if(s<61||s>2958465)return E('#NUM!');return s;},
YEAR:a=>P2(a,0),
MONTH:a=>P2(a,1),
DAY:a=>P2(a,2),
};
const ev=n=>{
const k=n[0];
if(k=='l')return n[1];
if(k=='w')return E('#NAME?');
if(k=='g')return n[2]?G(n[1][0],n[1][1]):E('#VALUE!');
if(k=='u'){const o=n[1];if(o=='+')return ev(n[2]);const x=N(ev(n[2]));if(R(x))return x;return o=='%'?x/100:x==0?0:-x;}
if(k=='f'){const f=F2[n[1]];return f?f(n[2]):E('#NAME?');}
return Q2(n[1],ev(n[2]),ev(n[3]));
},Q2=(o,a,b)=>{
if(o=='&'){const x=S(a);if(R(x))return x;const y=S(b);return R(y)?y:x+y;}
if(!'+-*/^'.includes(o)){if(R(a))return a;if(R(b))return b;const c=C(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0;}
const x=N(a);if(R(x))return x;const y=N(b);if(R(y))return y;
if(o=='+')return J(x+y);
if(o=='-')return J(x-y);
if(o=='*')return J(x*y);
if(o=='/')return y==0?E('#DIV/0!'):J(x/y);
if(x==0&&y==0)return E('#NUM!');
if(x==0&&y<0)return E('#DIV/0!');
const p=Math.pow(x,y);
return Number.isNaN(p)?E('#NUM!'):J(p);
},FM=v=>typeof v=='string'?JSON.stringify(v):v==null?'0':R(v)||(v===true?'TRUE':v===false?'FALSE':''+v);
return FC.map(x=>x.ref+'\t'+FM(G(x.c,x.r))+'\n').join('');
}
for(const id of readdirSync(I)){
const d=O+'/'+id;mkdirSync(d,{recursive:true});
writeFileSync(d+'/values.txt',WB(readFileSync(I+'/'+id+'/workbook.txt','utf8')));
}
