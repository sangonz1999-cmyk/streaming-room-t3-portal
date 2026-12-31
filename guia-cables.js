/* ============ LAS LÍNEAS DE LAS GUÍAS ============
   Unen lo que entra con el programa y el programa con lo que sale. Las usan la guía de Matrix y la de OBS.
   l: {a: de dónde sale, b: a dónde llega, k: color, c: "on" unido, "nu" se une ahora, "op" se puede unir (con puntos)} · v: van de arriba hacia abajo */
const CABLES=(Z,l,v)=>{const s=Z.querySelector(".cbs");if(!s)return;const o=Z.getBoundingClientRect(),cj=e=>{const r=e.getBoundingClientRect(),z=e.matches(".caj,.co9,.vi9")?0:v?5:9,q=(e.closest(".ez")||e).getBoundingClientRect();return v?[r.top-o.top-z,r.bottom-o.top+z,(r.left+r.right)/2-o.left,r.top-o.top-z,r.bottom-o.top+z]:[r.left-o.left-z,r.right-o.left+z,(r.top+r.bottom)/2-o.top,Math.min(r.left-z,q.left)-o.left,Math.max(r.right+z,q.right)-o.left]},P=(x,y)=>v?`${y} ${x}`:`${x} ${y}`;
 s.innerHTML=[...l].sort((a,b)=>(b.c==="op")-(a.c==="op")).map(({a,b,k,c})=>{const A=cj(a),B=cj(b),x0=A[4],x1=B[3],m=(x0+x1)/2,/* dobla antes de llegar al nombre, así no lo pisa */ d=`M${P(A[1],A[2])}L${P(x0,A[2])}C${P(m,A[2])} ${P(m,B[2])} ${P(x1,B[2])}L${P(B[0],B[2])}`;
  return c==="op"?`<path class="op" d="${d}"/>`:`<g class="cb ${c}" style="--k:${k}"><path class="c2" pathLength="1" d="${d}"/><path class="c4" d="${d}"/></g>`}).join("")};
/* ============ ACOSTAR EL CELULAR ============
   Va antes de la guía. El navegador solo deja girar la pantalla después de un toque, por eso alcanza con tocar en cualquier lado.
   Si el celular no lo permite, se pide acostarlo a mano. f: lo que sigue, que recién arranca cuando el aviso se fue */
const ACOSTAR=(()=>{const V=matchMedia("(orientation:portrait)"),H=document.documentElement,no=()=>{try{return sessionStorage["guia-parado"]}catch(e){}};let visto=false;
 /* igual: ya eligió seguir parado, así no se le vuelve a pedir en la misma visita */
 if(no())H.classList.add("igual");
 return f=>{if(visto||no()||!V.matches||self!==top||!navigator.maxTouchPoints||Math.min(innerWidth,innerHeight)>=600)return f();
  visto=true;const puede=document.fullscreenEnabled&&screen.orientation&&screen.orientation.lock,g=document.createElement("div");g.id="acostar";g.setAttribute("role","dialog");g.setAttribute("aria-labelledby","acoh");
  g.innerHTML=`<a href="./">‹ Volver</a><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="2" width="11" height="20" rx="2.4"/><path d="M10.8 19.2h2.4"/></svg><h2 id="acoh">Acostá el celular</h2><p>${puede?"Así se ve más grande y se entiende mejor.":"Así se entiende mejor. Si no gira, sacale el bloqueo de rotación."}</p>${puede?'<button class="go">Girar la pantalla</button>':""}<button class="pa">Seguir con el celular parado</button>`;
  document.body.append(g);let ya=0,pide=0;const sigue=()=>{if(ya)return;ya=1;V.removeEventListener("change",gira);g.remove();f()},gira=()=>{if(!V.matches)setTimeout(sigue,120)};V.addEventListener("change",gira);
  g.onclick=async e=>{e.stopPropagation();if(e.target.closest("a"))return;if(e.target.closest(".pa")){try{sessionStorage["guia-parado"]=1}catch(x){}H.classList.add("igual");return sigue()}
   if(pide||!g.querySelector(".go"))return;pide=1;
   try{await H.requestFullscreen();await screen.orientation.lock("landscape");document.body.classList.add("pvgir");document.addEventListener("fullscreenchange",()=>{if(!document.fullscreenElement)document.body.classList.remove("pvgir")});setTimeout(sigue,900)}
   catch(x){if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});if(ya)return;g.querySelector(".go").remove();g.querySelector("p").textContent="Este celular no deja girarla desde acá. Acostalo, y si no gira sacale el bloqueo de rotación."}pide=0}}})();
