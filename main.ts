const fs=require("fs");
const P=process.env,I=P.MAKEFUN_INPUT_DIR||"/input",O=P.MAKEFUN_OUTPUT_DIR||"/output",T=Math.trunc;
const E=c=>({e:c}),X=v=>v&&v.e,VE=E("#VALUE!"),DE=E("#DIV/0!"),RE=E("#REF!"),NE=E("#NAME?"),AE=E("#N/A"),UE=E("#NUM!"),CE=E("#CIRC!");
const rc=r=>[r.charCodeAt(0)-65,+r.slice(1)-1],rf=(c,r)=>String.fromCharCode(65+c)+(r+1);
function tn(v){if(typeof v!="string")return X(v)?v:v===null?0:+v;let t=v.trim(),u=t.replace(/%$/,""),x=+u;if(!/^[+-]?[\d.eE]+$/.test(u)||x!==x)return VE;return t===u?x:x/100}
function tt(v){if(X(v))return v;if(v===null||typeof v=="string")return v||"";if(typeof v=="boolean")return v?"TRUE":"FALSE";return+v.toPrecision(15)+""}
function tb(v){if(typeof v!="string")return X(v)?v:v===null?false:!!v;return{true:true,false:false}[v.toLowerCase()]??VE}
function cp(a,b){a=a??(b===null?0:typeof b=="number"?0:typeof b=="string"?"":false);b=b??(typeof a=="number"?0:typeof a=="string"?"":false);let x="nsb".indexOf((typeof a)[0]),y="nsb".indexOf((typeof b)[0]);if(x!==y)return x-y;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)}
let s,j,S={},F={},R=[],M={},CI=new Set(),col={},ord=[],pth=[];
function ws(){while(s[j]==" ")j++}
function e(p){ws();let l,c=s[j];
if(c=="-"||c=="+"){j++;l=c=="-"?["o","*",["n",-1],e(6)]:e(6)}
else if(/\d/.test(c)){let m=/^[\d.]+/.exec(s.slice(j));j+=m[0].length;l=["n",+m[0]]}
else if(c=='"'){let m=/^"((?:""|[^"])*)"/.exec(s.slice(j));j+=m[0].length;l=["s",m[1].replace(/""/g,'"')]}
else if(c=="("){j++;l=e(0);ws();if(s[j]==")")j++}
else{let m=/^\$?([A-Za-z]+)\$?(\d*)/.exec(s.slice(j)),w=m[1].toUpperCase(),d=m[2];j+=m[0].length;ws();
if(s[j]=="("&&!d){j++;let g=[];for(;s[j]!=")";){g.push(e(0));ws();if(s[j]==",")j++;ws()}j++;l=["f",w,g]}
else if(d&&w.length<2){let r=w+d;ws();if(s[j]==":"){j++;ws();let q=/^\$?[A-Za-z]\$?\d+/.exec(s.slice(j));j+=q[0].length;l=["g",r,q[0].toUpperCase().replace(/\$/g,"")]}else l=["r",r]}
else l=w=="TRUE"?["b",true]:w=="FALSE"?["b",false]:["e",NE]}
for(;;){ws();
if(s[j]=="%"){j++;l=["o","/",l,["n",100]];continue}
let m=/^(<>|<=|>=|[=<>&+\-*/^])/.exec(s.slice(j));if(!m)return l;let o=m[0],q=[1,1,1,2,3,3,4,4,5]["=<>&+-*/^".indexOf(o[0])];if(q<=p)return l;j+=o.length;l=["o",o,l,e(q)]}
return l}
function vl(r){return r in F?M[r]:r in S?S[r]:null}
function cn(t){let a=rc(t[1]),b=rc(t[0]=="g"?t[2]:t[1]);return[Math.min(a[0],b[0]),Math.max(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[1],b[1])]}
function rg(q){let o=[];for(let r=q[2];r<=q[3];r++)for(let c=q[0];c<=q[1];c++)o.push(rf(c,r));return o}
function lk(v,cs,t){let L=-1,i=0;for(let c of cs){if(c!==null&&!X(c)&&typeof c===typeof v){let d=cp(c,v);if(!t){if(!d)return i}else{if(d&&(t>0)==(d>0))break;L=i}}i++}return L}
function dp(u){let o=[],w=n=>{if(Array.isArray(n)){if(n[0]=="r")o.push(n[1]);else if(n[0]=="g")o.push(...rg(cn(n)));else n.forEach(w)}};w(F[u]);return o.filter(v=>v in F)}
function dfs(u){col[u]=1;pth.push(u);for(let v of dp(u))!col[v]?dfs(v):col[v]==1&&pth.slice(pth.indexOf(v)).forEach(k=>CI.add(k));pth.pop();col[u]=2;ord.push(u)}
function ev(n){let k=n[0];
if(k=="n"||k=="s"||k=="b")return n[1];
if(k=="e")return n[1];
if(k=="r")return vl(n[1]);
if(k=="g")return VE;
if(k=="o"){let o=n[1],a=ev(n[2]);if(X(a))return a;let b=ev(n[3]);if(X(b))return b;
if(o=="&")return tt(a)+tt(b);
if("<=>".includes(o[0])){let c=cp(a,b);return[c==0,c!=0,c<0,c>0,c<=0,c>=0][["=","<>","<",">","<=",">="].indexOf(o)]}
if(X(a=tn(a)))return a;if(X(b=tn(b)))return b;
if(o=="/"&&b===0)return DE;
if(o=="^"&&a===0)return b===0?UE:b<0?DE:0;
let r=o=="^"?Math.pow(a,b):eval("("+a+o+"("+b+"))");
if(!isFinite(r))return UE;return r===0?0:r}
return fn(n[1],n[2])}
function ag(n){return n[0]=="g"?rg(cn(n)).map(vl):n[0]=="r"?[vl(n[1])]:[ev(n)]}
function sm(g,m){let s=0,c=0,a=1/0,b=-1/0,o="";for(let x of g){let f=x[0]=="r"||x[0]=="g";for(let v of ag(x)){let n=typeof v=="number";if(X(v)){if(m==4)continue;return v}if(m==4){if(n||!f&&(typeof v=="boolean"||typeof v=="string"&&!X(tn(v))))c++;continue}if(m==5){o+=tt(v);continue}let y=n?v:f?null:tn(v);if(y===null)continue;if(X(y))return y;s+=y;c++;a=y<a?y:a;b=y>b?y:b}}return m==5?o:m==4?c:m==1?c?s/c:DE:m==2?c?a:0:m==3?c?b:0:isFinite(s)?s:UE}
function lu(g){let v=ev(g[0]);if(X(v))return v;if(v===null)return AE;let t=g[1];if(t[0]!="g"&&t[0]!="r")return VE;return[v,cn(t)]}
function fn(w,g){
if(w=="IF"){if(g.length<2||g.length>3)return VE;let c=tb(ev(g[0]));return X(c)?c:c?ev(g[1]):g.length>2?ev(g[2]):false}
let m="SUM AVERAGE MIN MAX COUNT CONCAT".split(" ").indexOf(w);if(m>=0){if(!g.length)return VE;return sm(g,m)}
if(w=="LEN"){if(g.length!=1)return VE;let v=tt(ev(g[0]));return X(v)?v:v.length}
if(w=="LEFT"||w=="RIGHT"){if(g.length<1||g.length>2)return VE;let v=tt(ev(g[0]));if(X(v))return v;let n=g.length>1?tn(ev(g[1])):1;if(X(n))return n;n=T(n);if(n<0)return VE;return w=="LEFT"?v.slice(0,n):v.slice(-n||v.length)}
if(w=="DATE"){if(g.length!=3)return VE;let a=[];for(let x of g){let y=tn(ev(x));if(X(y))return y;a.push(T(y))}if(a[0]<1900||a[0]>9999)return UE;let q=Date.UTC(a[0],a[1]-1,a[2])/864e5+25569;return q>=61&&q<=2958465?q:UE}
if(w=="YEAR"||w=="MONTH"||w=="DAY"){if(g.length!=1)return VE;let v=tn(ev(g[0]));if(X(v))return v;v=Math.floor(v);if(!(v>=61&&v<=2958465))return UE;let d=new Date((v-25569)*864e5);return w[0]=="Y"?d.getUTCFullYear():w[0]=="M"?d.getUTCMonth()+1:d.getUTCDate()}
if(w=="VLOOKUP"){if(g.length<3||g.length>4)return VE;let z=lu(g);if(X(z))return z;let v=z[0],q=z[1],c=tn(ev(g[2])),p=g.length>3?tb(ev(g[3])):true;if(X(c))return c;if(X(p))return p;c=T(c);if(c<1)return VE;if(c>q[1]-q[0]+1)return RE;let i=lk(v,rg([q[0],q[0],q[2],q[3]]).map(vl),p?1:0);return i<0?AE:vl(rf(q[0]+c-1,q[2]+i))}
if(w=="INDEX"){if(g.length<2||g.length>3)return VE;let t=g[0];if(t[0]!="g"&&t[0]!="r")return VE;let q=cn(t),a=tn(ev(g[1]));if(X(a))return a;a=T(a);let b=g.length>2?tn(ev(g[2])):0;if(X(b))return b;let k=q[3]==q[2]&&q[1]>q[0],r=g.length>2?a:k?1:a,y=g.length>2?T(b):k?a:1;if(r<1||y<1)return VE;if(r>q[3]-q[2]+1||y>q[1]-q[0]+1)return RE;return vl(rf(q[0]+y-1,q[2]+r-1))}
if(w=="MATCH"){if(g.length<2||g.length>3)return VE;let z=lu(g);if(X(z))return z;let x=g.length>2?tn(ev(g[2])):1;if(X(x))return x;let y=Math.sign(T(x)),q=z[1];if(q[3]>q[2]&&q[1]>q[0])return AE;let i=lk(z[0],rg(cn(g[1])).map(vl),y);return i<0?AE:i+1}
return NE}
let ex=fs.existsSync,DS=ex(I+"/workbook.txt")?[I]:fs.readdirSync(I).filter(d=>ex(I+"/"+d+"/workbook.txt")).map(d=>I+"/"+d).sort();
for(let dd of DS){S={};F={};R=[];M={};CI=new Set();col={};ord=[];pth=[];
let id=dd.split("/").pop();if(id=="input")id="";
for(let ln of fs.readFileSync(dd+"/workbook.txt","utf8").split("\n")){if(!ln)continue;let[r,c]=ln.split("\t");if(c[0]=="="){s=c.slice(1);j=0;F[r]=e(0);R.push(r)}else if(c[0]=="'")S[r]=c.slice(1);else if(c=="TRUE"||c=="FALSE")S[r]=c=="TRUE";else if(/^-?\d+(\.\d+)?$/.test(c))S[r]=+c;else S[r]=c}
for(let u of R)if(!col[u])dfs(u);
for(let u of ord)M[u]=CI.has(u)?CE:ev(F[u]);
let D=id?O+"/"+id:O,out="";
for(let u of R){let v=M[u];out+=u+"\t"+(v===null?"0":X(v)?v.e:typeof v=="number"?v+"":v===true?"TRUE":v===false?"FALSE":JSON.stringify(v))+"\n"}
fs.mkdirSync(D,{recursive:!0});fs.writeFileSync(D+"/values.txt",out)}
