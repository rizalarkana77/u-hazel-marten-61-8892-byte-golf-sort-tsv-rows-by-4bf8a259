let s="";process.stdin.setEncoding("utf8").on("data",d=>s+=d).on("end",()=>{
let r=s?s.replace(/\r?\n$/,"").split(/\r?\n/):[],k=x=>x.split("\t")[1]||"";
let c=(a,b)=>{a=a.match(/\d+|\D+/g)||[];b=b.match(/\d+|\D+/g)||[];
for(let i=0;;i++){if(!a[i]||!b[i])return a.length-b.length;
let x=a[i],y=b[i];if(x==y)continue;
if(/\d/.test(x[0])&&/\d/.test(y[0])){x=x.replace(/^0+/,"");y=y.replace(/^0+/,"");
if(x.length!=y.length)return x.length-y.length;if(x!=y)return x<y?-1:1;continue}
return x<y?-1:1}};
r.sort((a,b)=>c(k(a),k(b)));
if(r.length)process.stdout.write(r.join("\n")+"\n")})
