/* ============ LOS CABLES DE LAS GUÍAS ============
   Unen con luz lo que entra con lo que sale. Los usan la guía de Matrix y la de OBS.
   l: {a: de dónde sale, b: a dónde llega, k: color, c: "on" unido, "op" se puede unir, "nu" se une ahora, "ap" unido pero en segundo plano, "ini" llega hasta la mitad}
   v: van de arriba hacia abajo */
const CABLES=(Z,l,v)=>{const s=Z.querySelector(".cbs");if(!s)return;const o=Z.getBoundingClientRect(),cj=e=>{const r=e.getBoundingClientRect();return v?[r.top-o.top,r.bottom-o.top,(r.left+r.right)/2-o.left]:[r.left-o.left,r.right-o.left,(r.top+r.bottom)/2-o.top]},P=(x,y)=>v?`${y} ${x}`:`${x} ${y}`;
 /* los del fondo primero, así el que se está mirando queda arriba de todos */
 const or={op:0,ap:1,on:2,ini:3,nu:4},tr=new Set();
 s.innerHTML=[...l].sort((a,b)=>or[a.c]-or[b.c]).map(({a,b,k,c})=>{const A=cj(a),B=cj(b),x0=A[1]-3,x1=B[0]+3,n=x0+(x1-x0)*.2,m=(n+x1)/2,cu=`M${P(n,A[2])}C${P(m,A[2])} ${P(m,B[2])} ${P(x1,B[2])}`,re=`M${P(x0,A[2])}L${P(n,A[2])}`;
  if(c==="op")return`<path class="op" d="${cu}"/>`;
  const g=(d,c)=>`<g class="cb ${c}" style="--k:${k}">${[1,2,3].map(j=>`<path class="c${j}" pathLength="1" d="${d}"/>`).join("")}<path class="c4" d="${d}"/></g>`,t=tr.has(a)||c==="nu"&&l.some(q=>q.a===a&&q.c==="on");tr.add(a);
  return c==="ini"?g(`M${P(x0,A[2])}L${P(m,A[2])}`,"nu"):(t?"":g(re,c==="nu"?"on":c))+g(cu,c)}).join("")};
