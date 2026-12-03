import fs from'node:fs';
const q=process.env,I=q.MAKEFUN_INPUT_DIR??'/input',O=q.MAKEFUN_OUTPUT_DIR??'/output';
const E0={d:{e:'#DIV/0!'},v:{e:'#VALUE!'},r:{e:'#REF!'},n:{e:'#NAME?'},a:{e:'#N/A'},u:{e:'#NUM!'},c:{e:'#CIRC!'}};
const E=v=>v&&v.e,F=x=>isFinite(x)?x:E0.u;
let m,u;
const R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v==null?0:E(v)?v:typeof v=='boolean'?v?1:0:(m=R.exec(v))?m[2]?+m[1]/100:+m[1]:E0.v;
const T=v=>typeof v=='string'?v:v==null?'':E(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:E(v)?v:v==null?false:typeof v=='number'?v!=0:(u=v.toUpperCase())=='TRUE'||u=='FALSE'?u=='TRUE':E0.v;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=t=>typeof t=='number'?0:typeof t=='string'?'':false;
const K=(a,b)=>{a??=z(b);b??=z(a);const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const EP=Date.UTC(1899,11,30);
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){
  const ts=[],rs=[];let i=0;
  TOK.lastIndex=0;
  while(TOK.lastIndex<s.length&&(m=TOK.exec(s)))ts.push(m);
  const op=v=>ts[i]?.[5]==v;
  const bin=(nx,ops)=>()=>{let a=nx();while(ts[i]&&ops.includes(ts[i][5]))a=[6,ts[i++][5],a,nx()];return a;};
  const prim=()=>{
    const t=ts[i++];
    if(t[1])return[0,+t[1]];
    if(t[2])return[0,t[2].slice(1,-1).replaceAll('""','"')];
    if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(at),nd=[1,[p[0]<q[0]?p[0]:q[0],p[1]<q[1]?p[1]:q[1],p[0]>q[0]?p[0]:q[0],p[1]>q[1]?p[1]:q[1]],p==q];rs.push(nd);return nd;}
    if(t[4]){
      const w=t[4].toUpperCase();
      if(!op('('))return w=='TRUE'?[0,true]:w=='FALSE'?[0,false]:[2,w];
      const a=[];
      for(i++;!op(')');op(',')&&i++)a.push(cmp());
      i++;
      return[5,w,a];
    }
    const e=cmp();return i++,e;
  };
  const un=()=>{let a=op('-')||op('+')?[3,ts[i++][5],un()]:prim();for(;op('%');i++)a=[4,a];return a;};
  const cmp=bin(bin(bin(bin(bin(un,'^'),'*/'),'+-'),'&'),'=<> < > <= >=');
  const t=cmp();t.rs=rs;return t;
}
function w(t){
  const C=new Map(),L=[];
  for(const line of t.split('\n')){
    if(!line)continue;
    const[ref,s]=line.split('\t'),[c,r]=at(ref),x={c,r,ref};
    if(s[0]=='='){x.ast=P(s.slice(1));L.push(x);}
    else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
    C.set(r*32+c,x);
  }
  for(const f of L){
    f.d=[];
    for(const n of f.ast.rs){
      const q=n[1];
      for(let r=q[1];r<=q[3];r++)for(let cc=q[0];cc<=q[2];cc++){const g=C.get(r*32+cc);g&&g.ast&&f.d.push(g);}
    }
  }
  const Y=new Set();
  for(const f of L){
    const seen=new Set(),st=[...f.d];
    while(st.length){
      const v=st.pop();
      if(v==f){Y.add(f);break;}
      if(seen.has(v))continue;
      seen.add(v);
      st.push(...v.d);
    }
  }
  const get=(c,r)=>{
    const x=C.get(r*32+c);
    if(!x)return null;
    if(!x.ast)return x.v;
    if(Y.has(x))return E0.c;
    x.v??=e(x.ast)??0;
    return x.v;
  };
  const Q=n=>n[0]==1?n[1]:null;
  const A=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o;};
  const V=a=>{const o=[];for(const n of a){const q=Q(n);for(const v of q?A(q):[N(e(n))]){if(E(v))return v;if(typeof v=='number')o.push(v);}}return o;};
  const Lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||E(x)||rk(x)!=rk(v))continue;const o=K(x,v);if(t==0){if(o==0)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;};
  const sm=x=>x.reduce((s,y)=>s+y,0);
  const Z=x=>{const v=N(e(x));return E(v)?v:Math.trunc(v);};
  const Cn=(a,l,h)=>a.length>=l&&a.length<=h;
  const D=(a,l)=>{if(!Cn(a,1,2))return E0.v;const t=T(e(a[0]));if(E(t))return t;const n=a.length==2?Z(a[1]):1;if(E(n))return n;if(n<0)return E0.v;return l?t.slice(0,n):n==0?'':t.slice(-n);};
  const J=(a,k)=>{if(!Cn(a,1,1))return E0.v;let n=N(e(a[0]));if(E(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E0.u;const t=new Date(EP+n*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k];};
  const G=(a,f)=>{const x=V(a);return E(x)?x:f(x);};
  const U={
    SUM:a=>G(a,x=>F(sm(x))),
    AVERAGE:a=>G(a,x=>x.length?F(sm(x)/x.length):E0.d),
    MIN:a=>G(a,x=>x.length?x.reduce((p,y)=>y<p?y:p):0),
    MAX:a=>G(a,x=>x.length?x.reduce((p,y)=>y>p?y:p):0),
    COUNT:a=>{let n=0;for(const x of a){const q=Q(x);for(const v of q?A(q):[e(x)]){if(typeof v=='number')n++;else if(!q&&(typeof v=='boolean'||(typeof v=='string'&&!E(N(v)))))n++;}}return n;},
    IF:a=>{if(!Cn(a,2,3))return E0.v;const c=B(e(a[0]));if(E(c))return c;if(c)return e(a[1]);return a.length==3?e(a[2]):false;},
    VLOOKUP:a=>{
      if(!Cn(a,3,4))return E0.v;
      const v=e(a[0]);if(E(v))return v;if(v==null)return E0.a;
      const q=Q(a[1]);if(!q)return E0.v;
      const c=Z(a[2]);if(E(c))return c;
      const p=a.length==4?B(e(a[3])):true;if(E(p))return p;
      if(c<1||c>q[2]-q[0]+1)return c<1?E0.v:E0.r;
      const k=Lk(v,A([q[0],q[1],q[0],q[3]]),p?1:0);
      if(k<0)return E0.a;
      return get(q[0]+c-1,q[1]+k);
    },
    INDEX:a=>{
      if(!Cn(a,2,3))return E0.v;
      const q=Q(a[0]);if(!q)return E0.v;
      let r=Z(a[1]);if(E(r))return r;
      let c=1;
      if(a.length==3){c=Z(a[2]);if(E(c))return c;}
      else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1;}
      if(r<1||c<1)return E0.v;
      if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E0.r;
      return get(q[0]+c-1,q[1]+r-1);
    },
    MATCH:a=>{
      if(!Cn(a,2,3))return E0.v;
      const v=e(a[0]);if(E(v))return v;if(v==null)return E0.a;
      const q=Q(a[1]);if(!q)return E0.v;
      let t=1;
      if(a.length==3){t=Z(a[2]);if(E(t))return t;t=Math.sign(t);}
      if(q[1]!=q[3]&&q[0]!=q[2])return E0.a;
      const k=Lk(v,A(q),t);
      return k<0?E0.a:k+1;
    },
    CONCAT:a=>{let s='';for(const x of a){const q=Q(x);for(const v of q?A(q):[e(x)]){const t=T(v);if(E(t))return t;s+=t;}}return s;},
    LEFT:a=>D(a,1),
    RIGHT:a=>D(a,0),
    LEN:a=>{if(!Cn(a,1,1))return E0.v;const t=T(e(a[0]));return E(t)?t:t.length;},
    DATE:a=>{
      if(!Cn(a,3,3))return E0.v;
      const[y,mo,d]=a.map(Z);
      for(const v of[y,mo,d])if(E(v))return v;
      if(y<1900||y>9999)return E0.u;
      const ms=y*12+mo-1,yy=Math.floor(ms/12),Y=yy<100?yy+400:yy,s=Math.round((Date.UTC(Y,ms-yy*12,1)-EP)/864e5)-(yy<100?146097:0)+d-1;
      return s!=s||s<61||s>2958465?E0.u:s;
    },
    YEAR:a=>J(a,0),
    MONTH:a=>J(a,1),
    DAY:a=>J(a,2)
  };
  function e(n){
    const k=n[0];
    if(k==0)return n[1];
    if(k==1)return n[2]?get(n[1][0],n[1][1]):E0.v;
    if(k==2)return E0.n;
    if(k==3){const v=e(n[2]);if(n[1]=='+')return v;const x=N(v);return E(x)?x:-x||0;}
    if(k==4){const x=N(e(n[1]));return E(x)?x:x/100;}
    if(k==5)return Object.hasOwn(U,n[1])?U[n[1]](n[2]):E0.n;
    const o=n[1],a=e(n[2]),b=e(n[3]);
    if(o=='&'){const s=T(a);if(E(s))return s;const t=T(b);return E(t)?t:s+t;}
    if('=<>'.includes(o[0])){if(E(a))return a;if(E(b))return b;const d=K(a,b);return{'=':d==0,'<>':d!=0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o];}
    const x=N(a);if(E(x))return x;const y=N(b);if(E(y))return y;
    if(o=='/')return y==0?E0.d:F(x/y);
    if(o!='^')return F(o=='+'?x+y:o=='-'?x-y:x*y);
    if(x==0&&y==0)return E0.u;
    if(x==0&&y<0)return E0.d;
    const p=x**y;
    return p!=p?E0.u:F(p);
  }
  const fmt=v=>E(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+v;
  return L.map(x=>x.ref+'\t'+fmt(get(x.c,x.r))+'\n').join('');
}
for(const id of fs.readdirSync(I).sort()){
  const d=O+'/'+id;
  fs.mkdirSync(d,{recursive:true});
  fs.writeFileSync(d+'/values.txt',w(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
}
