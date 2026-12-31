/* ============ APRENDER, DEFINICIONES Y PROBLEMAS ============
   La misma entrada para todos los programas interactivos. Primero los niveles, de lo más fácil a lo más difícil; después el programa completo, para saber qué es cada cosa;
   y aparte los problemas, que salen al azar y usan todo lo aprendido. La ayuda (primera.js) queda en su botón.
   APRENDER({n, caja, lab, guia, niveles, prob, def, va}) devuelve {abre(p), cierra, pinta, get p}
   n: nombre · caja: dónde van las pestañas · guia: {h, q, hecho(), f()} la idea básica, si la hay · sub: la frase de arriba de la lista · niveles(): [{h, q, y, f}] · def(): muestra el programa completo · va(p): antes de cambiar de pestaña
   prob: {q, n(), N, f(), l()} · l: listas por tema [{h, e, f}], si las hay */
function APRENDER(o){
 const H=document.documentElement,S=document.createElement("section"),T=[["apr","Aprender"],["def","Definiciones"],["pro","Problemas"]];S.id="apr";S.setAttribute("aria-label","Aprender "+o.n);
 const SI='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',PL='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.500v13l11-6.500z"/></svg>';
 const tabs=o.caja?T.map(([k,t])=>{const b=document.createElement("button");b.dataset.apr=k;b.textContent=t;b.onclick=e=>{e.stopPropagation();abre(k)};return b}):[];if(o.caja)o.caja.prepend(...tabs);document.body.append(S);
 let p="",L=[];
 const lista=()=>[...(o.guia?[{...o.guia,y:o.guia.hecho(),g:1}]:[]),...o.niveles()];
 function pinta(){L=lista();const h=L.filter(l=>l.y).length,s=L.findIndex(l=>!l.y),N=L.length;
  S.innerHTML=p==="pro"?`<div class="ap0 solo"><header><h1 tabindex="-1">Problemas</h1><p>${o.prob.q}</p>${h<N?`<p class="fal">${h?`Te ${N-h===1?"falta 1 nivel":`faltan ${N-h} niveles`}`:"Todavía no hiciste ningún nivel"}. Conviene terminarlos primero, porque acá se usa todo lo que enseñan.</p>`:""}<div class="apz"><button class="apg" data-a="pro">${o.prob.n()?"Otro problema":"Dame un problema"}</button>${h<N?'<button data-a="apr">Ir a los niveles</button>':""}</div>${o.prob.n()?`<small>Resolviste ${o.prob.n()} de ${o.prob.N}</small>`:""}</header>${o.prob.l?`<div class="ap1"><h2>O elegí un tema</h2><ol>${o.prob.l().map((l,i)=>`<li><button data-t="${i}"><b>${l.h}</b><em>${l.e||""}</em></button></li>`).join("")}</ol></div>`:""}</div>`
   :`<div class="ap0"><header><h1 tabindex="-1">Aprendé ${o.n}</h1><p>${s<0?"Terminaste todos los niveles. Podés repasarlos o pasar a los problemas.":h?"Seguí donde quedaste. Cada nivel usa lo que ya viste y suma algo nuevo.":o.sub||"Arranca de cero y cada nivel suma algo nuevo."}</p><div class="apb" role="img" aria-label="${h} de ${N} niveles hechos"><i style="width:${h/N*100}%"></i></div><small>${h} de ${N} hechos</small><div class="apz"><button class="apg" data-a="${s<0?"pr":"sig"}" data-n="${s}">${s<0?"Ir a los problemas":h?"Seguir":"Empezar"}</button></div></header><ol>${L.map((l,i)=>`<li class="${l.y?"ya":i===s?"si":""}"><button data-n="${i}"><i>${l.y?SI:l.g?PL:o.guia?i:i+1}</i><b>${l.h}</b><span>${l.q}</span><em>${l.y?"Repasar":i===s?"Empezar":""}</em></button></li>`).join("")}</ol></div>`}
 function alto(){const r=(o.caja?.closest(".fq,.top,#aprT")||document.querySelector(".top")).getBoundingClientRect();S.style.top=Math.max(0,r.bottom)+"px"}
 function marca(){H.classList.remove("porapr");tabs.forEach(b=>b.setAttribute("aria-pressed",b.dataset.apr===p));o.marca?.(p)}
 function abre(k){o.va?.(k);p=k;H.classList.toggle("enapr",k!=="def");if(k==="def")o.def?.();else{pinta();alto();S.scrollTop=0;S.querySelector("h1").focus({preventScroll:true});S.firstChild.animate([{opacity:0,transform:"translateY(8px)"},{}],{duration:220,easing:"ease-out"})}marca()}
 function cierra(k){if(k)p=k;H.classList.remove("enapr");marca()}
 S.addEventListener("click",e=>{e.stopPropagation();const b=e.target.closest("button");if(!b)return;const d=b.dataset;if(d.a==="pro"){cierra("pro");o.prob.f()}else if(d.a==="apr")abre("apr");else if(d.a==="pr")abre("pro");else if(d.t){cierra("pro");o.prob.l()[d.t].f()}else{cierra("apr");L[d.n].f()}});
 addEventListener("resize",()=>H.classList.contains("enapr")&&alto());new ResizeObserver(()=>H.classList.contains("enapr")&&alto()).observe(document.querySelector(".top"));
 /* un tutorial de Ayuda, una respuesta o un problema necesitan el programa a la vista */
 new MutationObserver(()=>{if(H.classList.contains("enapr")&&/\b(tour|enreto|viaja)\b/.test(H.className))cierra(H.classList.contains("enreto")?"pro":"def")}).observe(H,{attributes:true,attributeFilter:["class"]});
 return{abre,cierra,pinta,get p(){return p},get on(){return H.classList.contains("enapr")}}}
/* lo que ya se hizo queda guardado en el navegador de cada uno */
const HECHO=k=>{let l=[];try{l=JSON.parse(localStorage[k]||"[]")}catch(e){}return{tiene:i=>l.includes(i),suma(i){if(l.includes(i))return;l.push(i);try{localStorage[k]=JSON.stringify(l)}catch(e){}},get n(){return l.length}}};
