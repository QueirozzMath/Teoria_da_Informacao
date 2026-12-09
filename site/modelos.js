(function(root){'use strict';
const H=p=>-p.reduce((s,x)=>x>0?s+x*Math.log2(x):s,0),hb=p=>H([p,1-p]);
const KL=(p,q)=>p.reduce((s,x,i)=>!x?s:q[i]===0?Infinity:s+x*Math.log2(x/q[i]),0);
const cross=(p,q)=>H(p)+KL(p,q);
const norm=w=>{const s=w.reduce((a,b)=>a+b,0);return s?w.map(x=>x/s):null;};
function rng(seed){let a=seed>>>0;return()=>{a+=0x6D2B79F5;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
const normal=r=>Math.sqrt(-2*Math.log(Math.max(r(),1e-15)))*Math.cos(2*Math.PI*r());
function huffman(weights){let nodes=weights.map((w,i)=>({w,id:i,name:'ABCD'[i]})),history=[nodes.map(n=>n.name+':'+n.w)],next=4;while(nodes.length>1){nodes.sort((a,b)=>a.w-b.w||a.id-b.id);const a=nodes.shift(),b=nodes.shift();nodes.push({w:a.w+b.w,id:next++,left:a,right:b,name:a.name+b.name});history.push(nodes.map(n=>n.name+':'+n.w));}const codes={};function walk(n,s){if(!n.left)codes[n.name]=s||'0';else{walk(n.left,s+'0');walk(n.right,s+'1');}}walk(nodes[0],'');return{root:nodes[0],history,codes};}
function arith(message,p){let lo=0,hi=1,rows=[];for(const ch of message){const i='ABC'.indexOf(ch),width=hi-lo,c=p.slice(0,i).reduce((a,b)=>a+b,0);const oldLo=lo,oldHi=hi;hi=lo+width*(c+p[i]);lo=lo+width*c;rows.push({ch,oldLo,oldHi,lo,hi,bits:-Math.log2(hi-lo)});}let tag=null;if(message.length){for(let m=1;m<=52;m++){const unit=2**(-m),k=Math.ceil(lo/unit);if((k+1)*unit<=hi+1e-16){tag={m,k,bits:k.toString(2).padStart(m,'0')};break;}}}return{lo,hi,rows,tag};}
function binom(n,p){let a=[];for(let k=0;k<=n;k++){let logc=0;for(let j=1;j<=k;j++)logc+=Math.log((n-j+1)/j);a.push(p===0?+(k===0):p===1?+(k===n):Math.exp(logc+k*Math.log(p)+(n-k)*Math.log1p(-p)));}return a;}
function typical(n,p,eps){const masses=binom(n,p);let count=0,mass=0,rows=[];for(let k=0;k<=n;k++){const info=-(k*Math.log2(p)+(n-k)*Math.log2(1-p))/n,yes=Math.abs(info-hb(p))<=eps;let c=1;for(let j=1;j<=k;j++)c*=((n-j+1)/j);if(yes){count+=Math.round(c);mass+=masses[k];}rows.push({k,info,yes,count:Math.round(c),mass:masses[k]});}return{count,mass,rows};}
function encodeH(data){const b=Array(8).fill(0);[3,5,6,7].forEach((pos,i)=>b[pos]=data[i]);for(const p of [1,2,4]){let v=0;for(let i=1;i<=7;i++)if((i&p)&&i!==p)v^=b[i];b[p]=v;}return b.slice(1);}
function syndrome(bits){let s=0;bits.forEach((b,i)=>{if(b)s^=(i+1);});return s;}
const api={H,hb,KL,cross,norm,rng,normal,huffman,arith,binom,typical,encodeH,syndrome};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.TI=api;
})(typeof window!=='undefined'?window:globalThis);
