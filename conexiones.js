/* ============ EL MAPA, LOS PANELES, LOS RECORRIDOS Y EL JUEGO DE FALLAS ============ */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const lim=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),IM=n=>`img/equipos/${n}.webp${/^(mixer|hugel|fader)/.test(n)?"?v=2":/^(mic|mano|pc|placa|amp8|lap)/.test(n)?"?v=4":""}`;
/* quieto: Windows o el celular tienen apagadas las animaciones. Se sacan los adornos, pero el sonido viaja igual: es lo que explica el mapa */
/* las animaciones se quitan con el botón del pie de la página, no por el ajuste de Windows */
const quieto=(()=>{try{return localStorage.quieto==="1"}catch(e){return false}})();
const suave=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;

/* ---------- equipos: grupo, foto, lugar en el mapa (1500 x 1030) y cuándo se enciende ---------- */
const XL=[100,215,330,445,560];
const EQ=[
 ...XL.map((x,i)=>({id:"a"+i,g:"amps",f:"auris",x:x-41,y:66,w:82,d:2.1+i*.06,n:"Auriculares del conductor "+(i+1)})),
 ...XL.map((x,i)=>({id:"m"+i,g:"mics",f:"mic",x:x-29,y:250,w:58,d:.1+i*.07,n:"Micrófono del conductor "+(i+1)})),
 {id:"amp0",g:"amps",f:"amp8",x:664,y:284,w:276,d:1.7,n:"Amplificador de auriculares"},
 {id:"mixer",g:"mixer",f:"mixer-m",x:44,y:520,w:360,d:.6,n:"Mixer de los conductores"},
 {id:"placa",g:"placa",f:"placa",x:540,y:546,w:260,d:1.05,n:"Focusrite"},
 {id:"mc4u",g:"prod",f:"hugel-m",x:546,y:778,w:160,d:.75,n:"Mixer del sonidista"},
 {id:"mprod",g:"prod",f:"mano",x:458,y:764,w:42,d:.45,n:"Micrófono del sonidista"},
 {id:"pc",g:"pc",f:"pc",x:940,y:430,w:210,d:1.45,n:"PC del stream"},
 {id:"mcha",g:"charla",f:"mano",x:1212,y:764,w:42,d:1.2,n:"Micrófono del productor"},
 {id:"aprod",g:"aurip",f:"auris",x:1330,y:800,w:90,d:2,n:"Auriculares del productor"},
 {id:"ason",g:"lap",f:"auris",x:1026,y:800,w:90,d:2.2,n:"Auriculares del sonidista"},
 {id:"lap",g:"lap",f:"lap",x:736,y:776,w:270,d:1.9,n:"Notebook del sonidista"}];
const ZO=[["Mesa de los conductores",30,44,606,372,0],["Puesto del sonidista",424,750,716,240,.3],["Puesto del productor",1180,750,286,240,1.6]];
/* color del cable (los de la guía) y color de la luz cuando pasa sonido */
const C={ve:["#1c9a60","#8dffc4"],ce:["#2b93cf","#a6e4ff"],ro:["#d63c40","#ffb9ad"],ne:["#0b0e18","#d5e2ff"],na:["#e07b22","#ffd7a0"],az:["#2549bd","#a9c3ff"],gr:["#8390b8","#e0e8ff"]};
/* cada voz tiene su color (conductores 1 a 5, sonidista y productor) y lo lleva por todos los cables; lo que no es de una sola voz va con el color de su cable */
const TV=["#ffd23f","#ff86cf","#b4f25c","#ff9248","#5ccfff","#b79bff","#2ee6bd"],BL="#eef2ff",tono=q=>q<0?BL:TV[q];
/* el cable de cada micrófono es del color de su voz: vivo en el aro de la ficha y, sin sonido, el mismo color pero oscuro */
const CV=["#8a6508","#8c2c66","#4a7a1a","#97400c","#176a96","#5a3dab","#0c7a63"].map((o,i)=>[TV[i],"#fff",o]);
const VIVO_C=new Map([[C.ve,"#38e594"],[C.ce,"#4fc3ff"],[C.ro,"#ff5f66"],[C.ne,"#93a6e0"],[C.na,"#ff9d3c"],[C.az,"#6b8dff"],[C.gr,"#b9c6ee"]]),luzDe=(c,q)=>q==null||q<0?VIVO_C.get(c.c)||c.c[0]:TV[q];
/* cables: dibujados en el sentido en que viaja el sonido. Al final: ficha, sin cable, cuándo se enchufa */
const CA=[
 ...[78.1,120.9,163.8,206.6,249.5].map((d,i)=>["v"+i,CV[i],`M${XL[i]-14.8} 361V${[446,446,460,474,488][i]}H${d}V558`,1,0,.35+i*.07]),
 ["mix",C.ce,"M325 545V507H470V690H567.6V601",1,0,.9],
 ["n1",CV[5],"M479.2 899V950H526V760H573.1V805",1,0,.6],["n2",CV[5],"M655.5 805V696H640.9V600",1,0,.95],
 ["usb",C.ne,"M788 582H1010",0,0,1.3],
 ["ida",C.ro,"M752 556V420H966V212H915.1V288",1,0,1.4],
 ...[[703.8,221],[730.2,211.5],[756.2,202],[782.4,192.5],[809.1,183]].map(([d,y],i)=>["o"+i,C.ce,`M${d} 288V${y}H${XL[i]-11}V160`,0,0,1.75+i*.05]),
 ["az1",CV[6],"M1233.2 899V950H1292V690H1080",0,0,1.4],["az2",C.az,"M1080 640H1442V944H1362V903",0,0,1.6],
 ["w1",C.na,"M946 628Q820 628 820 772",0,1,1.7],["w2",C.na,"M820 772Q820 628 946 628",0,1,1.7],
 ["as",C.az,"M900 944H1058V903",0,0,2],
 ["aire",C.gr,"M1052 418Q1052 140 1232 140",0,1,1.8]];

const recto=d=>{ /* lo inalámbrico va en una sola curva; los cables, con esquinas redondeadas */
 if(d.includes("Q")){const n=d.match(/[\d.]+/g).map(Number);return [d,[n.slice(0,2),n.slice(2,4),n.slice(4)]]}
 const p=[];let x=0,y=0;for(const [,c,a] of d.matchAll(/([MHV])([\d. ]+)/g)){const n=a.trim().split(" ").map(Number);if(c==="M")[x,y]=n;else if(c==="H")x=n[0];else y=n[0];p.push([x,y])}
 let o="M"+p[0];for(let i=1;i<p.length-1;i++){const [a,b,c]=[p[i-1],p[i],p[i+1]];/* un corrimiento chiquito va en una sola curva, sin escalón */if(i<p.length-2&&Math.abs(c[0]-b[0])<20&&c[1]===b[1]){const v=b[1]>a[1]?20:-20;o+=`L${b[0]},${b[1]-v}C${b} ${c} ${c[0]},${c[1]+v}`;i++;continue}const r=k=>{const l=Math.hypot(k[0]-b[0],k[1]-b[1]),q=Math.min(20,l/2)/l;return [b[0]+(k[0]-b[0])*q,b[1]+(k[1]-b[1])*q]};o+="L"+r(a)+"Q"+b+" "+r(c)}
 return [o+"L"+p.at(-1),p]};
/* ---------- nada se muestra por partes: la caja queda con el circulito hasta que llegaron todas sus fotos ---------- */
const nEsp=new WeakMap,fotoLista=i=>i.decode().catch(()=>i.complete?0:new Promise(r=>{i.addEventListener("load",r,{once:true});i.addEventListener("error",r,{once:true})}));
const pide=n=>{const i=new Image;i.src=n;return i};
function espera(caja,l){const n={};nEsp.set(caja,n);if(!l.length){caja.classList.remove("carga");return Promise.resolve()}
 if(!$(":scope>.giro",caja))caja.insertAdjacentHTML("beforeend",'<i class="giro" role="status" aria-label="Cargando"></i>');caja.classList.add("carga");
 /* si algo no baja nunca, a los 25 segundos se muestra lo que haya */
 return new Promise(ok=>{const fin=()=>{clearTimeout(t);if(nEsp.get(caja)===n)caja.classList.remove("carga");ok()},t=setTimeout(fin,25000);
  Promise.all(l.map(fotoLista)).then(()=>requestAnimationFrame(()=>requestAnimationFrame(fin)))})}
const mundo=$("#mundo"),mapa=$("#mapa"),pan=$("#pan"),raiz=document.documentElement;
/* celular: zonas, fotos y cables se dibujan juntos en un solo lienzo, para que acercar y alejar no trabe */
const CEL=raiz.classList.contains("cel")||innerWidth<=820;mundo.classList.toggle("lz",CEL);
mundo.innerHTML=ZO.map(([n,x,y,w,h,d],i)=>`<div class="zona" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;--d:${d}s"><b class="${i?"ab":"ar"}">${n}</b></div>`).join("")
 +EQ.map(e=>`<button class="eq" data-id="${e.id}" data-g="${e.g}" style="left:${e.x}px;top:${e.y}px;width:${e.w}px;--d:${e.d}s" aria-label="${e.n}"><img src="${IM(e.f+"-s")}" alt="" draggable="false"></button>`).join("")
 +`<div id="aire" style="--d:2.2s"><b><i></i>En vivo</b><small>Lo que escucha el público</small></div><div id="eti"></div>`;
/* el color de cada voz va también al lado del nombre de su micrófono */
const VOZ={m0:0,m1:1,m2:2,m3:3,m4:4,mprod:5,mcha:6};
const NOM={amp0:"Amplificador",mixer:"Mixer de los conductores",placa:"Focusrite",mc4u:"Mixer",mprod:"Micrófono",pc:"PC del stream",mcha:"Micrófono",aprod:"Auriculares",ason:"Auriculares",lap:"Notebook"};
mapa.insertAdjacentHTML("beforeend",'<div id="capa"></div>');
const capa=$("#capa");
const EL=Object.fromEntries($$(".eq").map(e=>[e.dataset.id,e]));
/* PC: al pasar el mouse ya se va bajando la foto normal, así el equipo abre sin esperar */
if(!CEL)for(const e of EQ)EL[e.id].addEventListener("pointerenter",()=>pide(IM(e.f)),{once:true});
/* el nombre va en una capa propia para que los cables no lo tapen */
{const t=$("#eti"),ver=b=>{if(!capa.classList.contains("lejos"))return; /* el nombre fijo ya está a la vista */const e=EQ.find(q=>q.id===b.dataset.id),ab=e.y>700;t.textContent=e.n;t.style.cssText=`opacity:1;left:${lim(e.x+e.w/2,120,1380)}px;top:${ab?e.y-12:b.offsetTop+b.offsetHeight+9}px;transform:translate(-50%,${ab?"-100%":"0"})`},no=()=>t.style.opacity=0;
 $$(".eq").forEach(b=>{b.onpointerenter=e=>{if(e.pointerType==="mouse")ver(b)};b.onpointerleave=no;b.onfocus=()=>{if(b.matches(":focus-visible"))ver(b)};b.onblur=no;b.addEventListener("click",no)})}
/* algunas fotos tardan: el alto sale de la proporción real */
const ALTO={auris:350/300,mic:571/229,mano:562/177,pc:708/520,"mixer-m":731/1035,amp8:300/940,placa:279/866,"hugel-m":1338/1300,lap:571/760};

/* ---------- cámara: viaja entre equipos alejándose un poco en el camino ---------- */
capa.innerHTML=EQ.map(e=>`<span class="nom${e.f==="auris"?e.id[1]>"9"?" au der":" au":""}" data-n="${e.id}" style="--c:${e.x+(e.w>85?33.5:30)}px;left:${e.x+e.w/2}px;top:${e.y+e.w*ALTO[e.f]+(e.f==="mano"?62:5)}px">${VOZ[e.id]!=null?`<i style="--t:${TV[VOZ[e.id]]}"></i>`:""}${NOM[e.id]||"Cond. "+(+e.id[1]+1)}</span>`).join("")+'<span class="nom" id="nomwifi" style="left:776px;top:648px">Wi-Fi</span>';
const caj=$("#caj"),riel=$("#riel"),mos=$("#mos");let menu="no"; /* no: solo el mapa · abre · oculto */
const tar=$("#tar"),acostado=()=>innerHeight<=500&&innerWidth>innerHeight;
const parado=()=>innerWidth<=820&&innerHeight>innerWidth;
function libre(){const W=mapa.clientWidth,H=mapa.clientHeight,t=arriba(),p=parado(),ab=menu==="abre";if(menu==="ruta")return acostado()?{t,W:W-tar.offsetWidth-10,H:H-t-6}:{t,W,H:H-t-tar.offsetHeight-22};return {t,W:W-(ab&&!p?caj.offsetWidth+(innerHeight>500?14:0):0),H:H-t-(ab?(p?caj.offsetHeight-8:0):menu==="no"&&modo==="ver"?riel.offsetHeight:50)}}
const cam={x:0,y:0,k:1,todo:true},via={on:false,ya:false};
const arriba=()=>parseFloat(getComputedStyle(raiz).getPropertyValue("--cab"))||0;
let sucio=true,letraK=0,tQuieta=0,moviendo=false;const bTodo=$("#todo");
/* cambiar el tamaño de los carteles obliga a acomodar todo de nuevo: en el celular se hace de a saltos y al frenar */
function letras(){const k=lim(cam.k,.42,1.4);if(k===letraK)return;letraK=k;mundo.style.setProperty("--k",k);capa.style.setProperty("--k",k)}
/* mover el mapa solo se anota: fotos, carteles y cables se acomodan juntos en el mismo cuadro, si no los cables quedan uno atrás */
let camCambia=false;function pinta(){camCambia=sucio=true;if(via.ya)acomodaMapa()}
function acomodaMapa(){if(!camCambia)return;camCambia=false;if(bTodo.hidden!==cam.todo){bTodo.hidden=cam.todo;document.body.classList.toggle("decerca",!cam.todo)}mundo.style.transform=capa.style.transform=`translate(${cam.x}px,${cam.y}px) scale(${cam.k})`;
 if(!CEL){letras();afina()}else{if(Math.abs(Math.log(lim(cam.k,.42,1.4)/(letraK||1e-9)))>.16)letras();moviendo=true;clearTimeout(tQuieta);tQuieta=setTimeout(()=>{moviendo=false;letras();sucio=true},180)}
 capa.classList.toggle("lejos",cam.k<.47);sucio=true}
function centro(){const l=libre();return [l.W/2,l.t+l.H/2]}
function encuadra([x,y,X,Y],max=1.5,ms=1050){
 const {W,H}=libre();if(W<40||H<40)return;const [a,b]=centro();cam.todo=x===TODO[0]&&X===TODO[2];
 const k=Math.min(W/(X-x),H/(Y-y),max),F={cx:(x+X)/2,cy:(y+Y)/2,k};
 const I={cx:(a-cam.x)/cam.k,cy:(b-cam.y)/cam.k,k:cam.k};
 if(!ms||via.ya){via.on=false;cam.k=k;cam.x=a-F.cx*k;cam.y=b-F.cy*k;pinta();return}
 Object.assign(via,{on:true,c:[a,b],t:performance.now(),ms,I,F,lejos:Math.min(1,Math.hypot(F.cx-I.cx,F.cy-I.cy)*Math.min(k,I.k)/520)})}
function viaja(t){if(!via.on)return;const p=lim((t-via.t)/via.ms),e=suave(p),{I,F}=via,m=(u,v)=>u+(v-u)*e,[a,b]=via.c;
 cam.k=Math.exp(m(Math.log(I.k),Math.log(F.k)))*(1-.17*via.lejos*Math.sin(Math.PI*e));cam.x=a-m(I.cx,F.cx)*cam.k;cam.y=b-m(I.cy,F.cy)*cam.k;if(p>=1)via.on=false;pinta()}
const TODO=[10,-14,1490,1030];
let ult=ms=>encuadra(TODO,1.5,ms);
const caja=(ids,m)=>{const e=EQ.filter(q=>ids.includes(q.id));return [Math.min(...e.map(q=>q.x))-m,Math.min(...e.map(q=>q.y))-m,Math.max(...e.map(q=>q.x+q.w))+m,Math.max(...e.map(q=>q.y+q.w*ALTO[q.f]))+m]};
function mira(ids,m=90){ult=ms=>encuadra(ids.length?caja(ids,mapa.clientHeight<370?46:m):TODO,1.5,ms);ult()}
new ResizeObserver(()=>{raiz.style.setProperty("--riel",riel.offsetHeight+"px");ult(0);indica();if(fo)encaja(0)}).observe(mapa);
let pasoRueda=()=>{};
{const ps=new Map();let mov=0,ini=null,dedo=false,tm=0,largo=false;
 const zoom=(f,cx,cy)=>{via.on=false;cam.todo=false;const k=lim(cam.k*f,.15,7);cam.x=cx-(cx-cam.x)*k/cam.k;cam.y=cy-(cy-cam.y)*k/cam.k;cam.k=k;pinta()};
 mapa.addEventListener("pointerdown",e=>{if(e.target.closest("#zum"))return;ps.set(e.pointerId,[e.clientX,e.clientY]);if(ps.size===1){mov=0;ini=[e.clientX,e.clientY]}
  /* un toque o un clic abre el menú del equipo; con el dedo, mantener apretado va directo a probarlo.
     Los micrófonos y los auriculares muestran su camino con cualquiera de los dos; el resto, con el botón «Por dónde pasa» */
  dedo=e.pointerType!=="mouse";clearTimeout(tm);noAprieta();largo=false;if(ARMAR.on){const b=ps.size===1&&(e.target.closest(".eq")||cerca(e));ARMAR.tira=b?{id:b.dataset.id,p:null}:null;return}if(!dedo||ps.size>1||ruta||modo==="fal")return;
  const b=e.target.closest(".eq")||cerca(e);if(b)aprieta(e.clientX,e.clientY);if(b)tm=setTimeout(()=>{noAprieta();if(mov||ps.size!==1)return;largo=true;navigator.vibrate?.(25);tocan(b.dataset.g,$("img",b),b.dataset.id)},480)});
 mapa.addEventListener("contextmenu",e=>{if(dedo)e.preventDefault()});
 addEventListener("pointermove",e=>{const a=ps.get(e.pointerId);if(!a)return;const b=[e.clientX,e.clientY];if(ps.size===1&&Math.hypot(b[0]-ini[0],b[1]-ini[1])<7&&!mov)return;mov=1;clearTimeout(tm);noAprieta();mapa.classList.add("arr");
  if(ARMAR.tira&&ps.size===1){if(!ARMAR.tira.p)marca([ARMAR.tira.id]);const r=mapa.getBoundingClientRect();ARMAR.tira.p=[b[0]-r.left,b[1]-r.top];sucio=true}
  else if(ps.size===1){via.on=false;cam.todo=false;cam.x+=b[0]-a[0];cam.y+=b[1]-a[1];pinta()}
  else{const o=[...ps].find(([i])=>i!==e.pointerId)[1],r=mapa.getBoundingClientRect(),d=p=>Math.hypot(p[0]-o[0],p[1]-o[1]);zoom(d(b)/Math.max(1,d(a)),(b[0]+o[0])/2-r.left,(b[1]+o[1])/2-r.top)}
  ps.set(e.pointerId,b)});
 const fin=e=>{if(ARMAR.tira&&ps.has(e.pointerId)){if(ARMAR.tira.p){const q=document.elementFromPoint(e.clientX,e.clientY),b=e.type==="pointerup"&&(q?.closest(".eq")||cerca(e));ARMAR.suelta(b&&b.dataset.id)}else{const id=ARMAR.tira.id;ARMAR.tira=null;if(e.type==="pointerup")ARMAR.toca(id)}}clearTimeout(tm);noAprieta();ps.delete(e.pointerId);if(!ps.size)mapa.classList.remove("arr")};addEventListener("pointerup",fin);addEventListener("pointercancel",fin);
 /* la rueda acerca de a poco, sin saltos */
 let rz=0,rx=0,ry=0;pasoRueda=dt=>{if(!rz)return;const p=Math.abs(rz)<.004?rz:rz*(1-Math.pow(.78,dt/16.7));rz-=p;zoom(Math.exp(p),rx,ry)};
 mapa.addEventListener("wheel",e=>{e.preventDefault();const r=mapa.getBoundingClientRect();rx=e.clientX-r.left;ry=e.clientY-r.top;rz=lim(rz-Math.sign(e.deltaY)*Math.min(.2,Math.abs(e.deltaY)/500),-.6,.6)},{passive:false});
 mapa.addEventListener("click",e=>{if(e.target.closest("#zum"))return;if(largo){largo=false;return}if(mov&&e.detail){mov=0;return}if(ruta){const o=ruta.r.solo&&e.target.closest(".eq");if(o&&o.dataset.id!==ruta.r.solo&&SOLO.test(o.dataset.id))solo(o.dataset.id);else avanza(1);return}
  const b=e.target.closest(".eq")||cerca(e);if(ARMAR.on){/* el toque ya se atendió al soltar; acá entra solo el teclado */if(b&&!e.detail)ARMAR.toca(b.dataset.id);return}if(modo==="fal"){if(b&&falla)tocan(b.dataset.g,$("img",b),b.dataset.id);return}
  if(b){pon("ver",b.dataset.g,b,b.dataset.id);if(fo)fo.t=performance.now()}});
 /* con el dedo no hace falta acertarle justo: vale el equipo más cercano */
 const cerca=e=>{let m=null,d=26;for(const b of Object.values(EL)){const r=b.getBoundingClientRect(),x=Math.max(r.left-e.clientX,0,e.clientX-r.right),y=Math.max(r.top-e.clientY,0,e.clientY-r.bottom),h=Math.hypot(x,y);if(h<d){d=h;m=b}}return m};
 const paso=f=>{const [a,b]=centro(),I={cx:(a-cam.x)/cam.k,cy:(b-cam.y)/cam.k,k:cam.k};cam.todo=false;Object.assign(via,{on:true,c:[a,b],t:performance.now(),ms:260,I,F:{...I,k:lim(cam.k*f,.15,7)},lejos:0})};
 $("#mas").onclick=()=>paso(1.6);$("#menos").onclick=()=>paso(1/1.6);
}

/* ---------- cables y la voz viajando adentro ---------- */
const VEL=1500,NH=160,TIC=1000/30; /* unidades por segundo; memoria de cada cable */
/* los cables enchufados en la foto, hechos en 3D: [x, y, radio, imagen]. En ENI: alto sobre ancho, altura donde entra al equipo, ancho en radios y dónde está el centro */
const ENI={"c_arj":[7.0043,0.9417,5.875,0.2702],"f_aur":[5.253,0.075,5.5867,0.2852],"f_ab1":[5.253,0.075,5.5867,0.2852],"f_ab2":[4.9504,0.0752,5.9133,0.3247],"m_ab1":[1.4615,0.2895,5.2,0.5],"m_ab2":[1.4615,0.2895,5.2,0.5],"n_ar1":[5.3879,0.9243,5.8818,0.2705],"n_ar2":[5.3864,0.9242,5.8818,0.2705],"v_ar1":[7.068,0.9423,5.8818,0.2705],"v_ar2":[7.085,0.9424,5.8818,0.2705],"v_ar3":[7.0835,0.9424,5.8818,0.2705],"c_pa1":[8.8696,0.9699,5.6222,0.3182],"c_pa2":[8.8698,0.97,5.6333,0.3176],"c_pa3":[8.8735,0.9699,5.6222,0.3182],"c_pa4":[8.4642,0.9699,5.8889,0.3491],"c_pa5":[8.8834,0.97,5.6222,0.3182],"r_pa1":[8.854,0.9699,5.6333,0.3176]};
const ENCH={placa:[[92,185,50,"f_ab1"],[336,185,50,"f_ab2"]],mixer:[...["v_ar1","v_ar2","v_ar3","v_ar2","v_ar1"].map((f,i)=>[96.4+i*123.6,105,29,f]),[810.6,63.2,17,"c_arj"]],mc4u:[[222.7,219.6,62,"n_ar1"],[903,219.6,62,"n_ar2"]],amp0:[...[135.5,225.3,314,403.3,494.3].map((x,i)=>[x,12.4,21.5,"c_pa"+(i+1)]),[855.3,11.4,21.5,"r_pa1"]]};
/* el grosor del cable */
/* los cables de auriculares son más finos que los de micrófono */
const GC=5.6,gc=id=>/^(o\d|az2|as)$/.test(id)?3.9:GC,TRES=!!gl3(),CHICA={amp0:.82,mix:.8},FOT={placa:866,mixer:1035,mc4u:1300,amp0:940,mprod:42,mcha:42,m0:58,m1:58,m2:58,m3:58,m4:58};
/* las mismas fichas 3D, en el mapa: [cable, equipo, cuál de ENCH]. Se recorta la punta, sin su cable: entra el del mapa.
   Las de la Focusrite (m_ab) ya vienen sin cable: en ese lugar traen solo el relieve, que se pierde hacia abajo.
   PUN: hacia dónde sale (1 abajo, -1 arriba), dónde nace el cable y su grosor, en radios */
const PLUG=[...[0,1,2,3,4].map(i=>["v"+i,"mixer",i]),["mix","mixer",5],["mix","placa",0],["n2","placa",1],["n1","mc4u",0],["n2","mc4u",1],...[0,1,2,3,4].map(i=>["o"+i,"amp0",i]),["ida","amp0",5],...[0,1,2,3,4].map(i=>["v"+i,"m"+i,0]),["n1","mprod",0],["az1","mcha",0]];
const PUN=f=>f[0]==="f"?[1,1.95,.84]:f[0]==="m"?[1,1.95,.82]:/^[vn]/.test(f)?[-1,1.72,.83]:f==="c_arj"?[-1,1.45,.86]:[-1,4.42,.78];
/* qué puntos de la imagen son cable: lo de color que está pegado al cable. La goma negra, el aro y la sombra quedan afuera */
function soloCable(p,w,h,cy,d,ini,pr){const N=w*h,al=new Float32Array(N),ok=new Uint8Array(N),pila=[],lejos=(ini+1)*pr;
 for(let k=0;k<N;k++){const o=k*4,y=(Math.floor(k/w)-cy)*d;if(y<(ini-.9)*pr||p[o+3]<120)continue;
  const col=Math.max(p[o],p[o+1],p[o+2])-Math.min(p[o],p[o+1],p[o+2]);al[k]=lim((p[o+3]-120)/90)*(y>lejos?1:lim((col-16)/30));if(y>lejos&&al[k]>.05){ok[k]=1;pila.push(k)}}
 while(pila.length){const k=pila.pop(),u=k%w;for(const j of [u?k-1:-1,u<w-1?k+1:-1,k-w,k+w])if(j>=0&&j<N&&!ok[j]&&al[j]>.05){ok[j]=1;pila.push(j)}}
 return {al,ok}}
const PUNTA={};function punta(f){if(PUNTA[f])return PUNTA[f].l;const i=new Image,o=PUNTA[f]={l:null,i};i.onload=()=>{
  const [,ay,n]=ENI[f],W=i.naturalWidth,H=i.naturalHeight,pr=W/n,[d,ini]=PUN(f),b=f[0]==="m"?9:ini+1.8,cy=H*ay,y0=Math.max(0,Math.round(d>0?0:cy-b*pr)),y1=Math.min(H,Math.round(d>0?cy+b*pr:H)),l=[],z=CEL?.5:1;
  const lista=f[0]==="m";let c=document.createElement("canvas");const w=c.width=Math.round(W*z),h=c.height=Math.round((y1-y0)*z);let x=c.getContext("2d",{willReadFrequently:true});x.drawImage(i,0,y0,W,y1-y0,0,0,w,h);
  /* se le saca su pedacito de cable: en ese lugar se ve el cable del mapa, que entra por debajo de la goma */
  if(!lista){const I=x.getImageData(0,0,w,h),p=I.data,cz=(cy-y0)*z,{al,ok}=soloCable(p,w,h,cz,d,ini,pr*z),R=Math.max(1,Math.round(pr*z*.04)),borde=(ini+.12)*pr*z;
  for(let y=0;y<h;y++)for(let u=0;u<w;u++){const k=y*w+u,q=k*4;if(!p[q+3])continue;if(ok[k]){p[q+3]*=1-al[k]}
   let cerca=ok[k]>0;for(let j=1;j<=R&&!cerca;j++)cerca=(u>=j&&ok[k-j])||(u+j<w&&ok[k+j])||(y>=j&&ok[k-j*w])||(y+j<h&&ok[k+j*w]);if(!cerca)continue;
   if((y-cz)*d>borde&&!ok[k])p[q+3]=0;else p[q]=p[q+1]=p[q+2]=Math.min(p[q],p[q+1],p[q+2])*.6}
  x.putImageData(I,0,0);
  const g=x.createLinearGradient(0,cz+d*(ini+.3)*pr*z,0,cz+d*b*pr*z);g.addColorStop(0,"#000");g.addColorStop(1,"transparent");x.globalCompositeOperation="destination-in";x.fillStyle=g;x.fillRect(0,0,w,h)}l.push(c);
  /* a las de la Focusrite se les abre la boca de la goma a todo el ancho del cable: así no queda un hueco oscuro al costado */
  if(lista){const X=w*ENI[f][3],Y=(cy-y0)*z,R=pr*z;x.globalCompositeOperation="destination-out";x.fillStyle="#000";x.beginPath();x.ellipse(X,Y+2.4*R,.405*R,.47*R,0,Math.PI,0);x.lineTo(X+.405*R,h);x.lineTo(X-.405*R,h);x.fill();x.globalCompositeOperation="source-over"}
  /* copias a la mitad, para que de lejos no se vea serruchada */
  for(let k=0;k<4;k++){const m=document.createElement("canvas");m.width=Math.max(1,c.width>>1);m.height=Math.max(1,c.height>>1);x=m.getContext("2d");x.imageSmoothingQuality="high";x.drawImage(c,0,0,m.width,m.height);l.push(m);c=m}
  o.arr=(cy-y0)/pr;o.alto=(y1-y0)/pr;o.l=l;sucio=true};i.src="img/conector/"+f+".webp";return null}
/* se cargan al arrancar, sin esperar al primer dibujo */
if(C3G.mal||!gl3())Object.keys(ENI).filter(f=>f[0]!=="f").forEach(punta);
/* dónde está cada ficha en el mapa y por dónde le sale el cable. El agujero de la goma se modela a la medida del cable (boca, en radios) */
function lugarF(cb,eq,n){const [ex,ey,r0,tp]=F3[eq][n],e=EQ.find(q=>q.id===eq),k=e.w/FOT[eq],r=r0*k*(CHICA[eq]||(eq==="mixer"&&CHICA[cb])||1),X=e.x+ex*k,Y=e.y+ey*k,v=V3[eq],l=Math.hypot(...v.eje),boca=+(gc(cb)/2/r).toFixed(3),
  /* las que se ven de costado tapan la punta del cable; en las que apuntan para acá, el cable sale por delante */
  z=C3.finDe(tp,boca)-(v.plana?.5:.1),f=1/(1-v.eje[2]/l*z/34);
 return {X,Y,r,boca,x:X+v.eje[0]/l*z*f*r,y:Y-v.eje[1]/l*z*f*r,s:[v.eje[0]/l,-v.eje[1]/l]}}
/* cada cable termina justo en su ficha */
const PTA={};
if(TRES)for(const c of CA){for(const [cb,eq,n] of PLUG){if(cb!==c[0])continue;const p=lugarF(cb,eq,n),N=c[2].match(/[MHV][\d. ]+/g),t=v=>v.toFixed(2);
  if(eq==="mixer"&&cb!=="mix"||eq==="placa"||eq==="mc4u"&&cb==="n1"||cb==="ida"){N[N.length-1]="V"+t(p.y);N[N.length-2]="H"+t(p.x)}
  else{const q=Math.abs(p.s[0])>.05,X=q?p.x+p.s[0]*26:p.x;N[0]=`M${t(X)} ${t(p.y)}`;if(q)c.p=p}
  c[2]=N.join("")}
 if(c.p)PTA[c[2]]=c.p}
/* los auriculares: dónde nace la gomita, abajo de la carcasa de la copa abierta, metida por detrás, como en los auriculares de verdad. El cable llega en una sola curva, con la inclinación de la goma */
const GOMA=[...XL.map((X,i)=>[X-10.7,156,"a"+i,"o"+i]),[1363.2,898.8,"aprod","az2"],[1059.2,898.8,"ason","as"]],PTB={};
{const v=V3.goma.eje,l=Math.hypot(...v),r=F3.goma[0][2],S=[v[0]/l,-v[1]/l];for(const q of GOMA){const [X,Y,,cb]=q,c=CA.find(c=>c[0]===cb),s=S,x=X+s[0]*2.9*r,y=Y+s[1]*2.9*r;c[2]=c[2].replace(/H[\d.]+V[\d.]+$/,`H${x.toFixed(1)}V${y.toFixed(1)}`);PTB[c[2]]={x,y,s,X,Y}}}
const mide=d=>{let [o,p]=recto(d);const f=PTB[d];if(f){const [A,B]=[p.at(-3),p.at(-2)],sg=Math.sign(A[0]-B[0]),h=B[1]-f.y,/* siempre el mismo ángulo y un tramo recto al salir; recién después dobla, para el lado que sea */T=Math.min(h-5.5,17),W=T,m=f.s[0]/f.s[1],q=f.x+m*h,x=q+sg*W;o=recto(d.replace(/H[\d.]+V[\d.]+$/,`H${x.toFixed(1)}`))[0]+`C${q+sg*W*.45},${B[1]} ${q-m*T*.45},${B[1]-T*.45} ${q-m*T},${B[1]-T}L${f.x},${f.y}L${f.X},${f.Y}`}
 /* si la ficha está inclinada, el cable arranca inclinado y se endereza */const q=PTA[d];if(q)o=o.replace(/^M[^L]+/,`M${q.x},${q.y}C${q.x+q.s[0]*18},${q.y+q.s[1]*18} ${p[0][0]},${q.y+22} ${p[0][0]},${q.y+46}`);
 const s=document.createElementNS("http://www.w3.org/2000/svg","path");s.setAttribute("d",o);const len=s.getTotalLength(),n=Math.ceil(len/(f?4:CEL?6:5)),pts=[];for(let i=0;i<=n;i++){const q=s.getPointAtLength(len*i/n);pts.push([q.x,q.y])}return {o,p,len,n,pts}};
/* un pedacito del cable alrededor del punto i, en curva: así de cerca no se le ven los quiebres */
const medio=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
function trozo(P,p,i,nuevo){if(nuevo)P.moveTo(...(i?medio(p[i-1],p[i]):p[0]));if(!i)P.lineTo(...medio(p[0],p[1]));else if(i===p.length-1)P.lineTo(...p[i]);else P.quadraticCurveTo(...p[i],...medio(p[i],p[i+1]))}
function curva(p,n=p.length-1,fin){const P=new Path2D;for(let i=0;i<=n;i++)trozo(P,p,i,!i);if(fin)P.lineTo(...fin);return P}
/* las fichas del mapa salen del mismo modelo en 3D (conector3d.js): se dibuja una vez cada una y se guardan copias a la mitad para verla de lejos */
const SELLO={};
function sello(eq,n,col,boca){const [,,,tp,ar]=F3[eq][n],k=[eq,tp,ar,col,boca].join();if(k in SELLO)return SELLO[k];const o=sello3(eq,n,col,CEL?56:84,boca);if(!o)return SELLO[k]=null;const l=[o.c];let c=o.c;
 for(let i=0;i<4;i++){const m=document.createElement("canvas");m.width=Math.max(1,c.width>>1);m.height=Math.max(1,c.height>>1);const x=m.getContext("2d");x.imageSmoothingQuality="high";x.drawImage(c,0,0,m.width,m.height);l.push(m);c=m}return SELLO[k]={...o,l}}
const LUGF=TRES?PLUG.map(p=>lugarF(...p)):[];
/* cual: 0 las que apuntan para acá (van debajo del cable) · 1 las que se ven de costado (tapan la punta del cable) */
function plugs3(x,D,cual){
 PLUG.forEach(([cb,eq,n],i)=>{const v=V3[eq],sf=ARMAR.ficha(cb,eq);if(sf===null||(!!v.plana||!ARMAR.on&&sf>0)!==!!cual)return;const c=CO[cb],{X,Y:Y0,r,boca}=LUGF[i];if(CEL&&!ve(X-6*r,Y0-10*r,12*r,16*r))return;
  const o=sello(eq,n,c.c[0],boca);if(!o)return;const w=o.an*r,Y=Y0-v.lado*sf*r,px=w*D*cam.k;
  let m=0;while(m<o.l.length-1&&o.l[m+1].width>=px)m++;x.globalAlpha=LUZEQ[eq];x.imageSmoothingQuality="high";const mano=eq==="mprod"||eq==="mcha";if(mano)enMango(x,X,EQ.find(q=>q.id===eq).y+133);x.drawImage(o.l[m],X-w/2,Y-o.arr*r,w,o.alto*r);
  if(mano){const y=EQ.find(q=>q.id===eq).y+132.5,G=x.createLinearGradient(0,y,0,y+3.4);G.addColorStop(0,"#000b");G.addColorStop(1,"#0000");x.fillStyle=G;if(sf<.5)x.fillRect(X-r*.985,y,r*1.97,3.4);x.restore()}});
 x.globalAlpha=1}
/* en los micrófonos de mano la ficha entra en el mango: solo se dibuja lo que queda por debajo del borde */
function enMango(x,X,y){x.save();x.beginPath();x.moveTo(X-11,y-.8);x.quadraticCurveTo(X,y+.7,X+11,y-.8);x.lineTo(X+30,y+90);x.lineTo(X-30,y+90);x.closePath();x.clip()}
/* la gomita por donde sale el cable de los auriculares */
/* la copa va por delante de la goma: se vuelve a poner ese pedacito de la foto */
function tapaCopa(x,X,Y,eq,D){if(cam.k<.9)return;const e=EQ.find(q=>q.id===eq),h=e.w*ALTO.auris;x.save();x.beginPath();x.rect(X-9,Y-9,20,16);x.clip();if(CEL)ponFoto(x,e,D,0);else{const i=EL[eq].firstChild;x.globalAlpha=1;x.globalCompositeOperation="destination-out";if(i.complete&&i.naturalWidth)x.drawImage(i,e.x,e.y,e.w,h)}x.restore()}
function gomas(x,D){for(const [X,Y,eq,cb] of GOMA){if(!ve(X-8,Y-4,16,20))continue;
  const r=F3.goma[0][2],o=TRES&&sello("goma",0,"#20242e",+(gc(cb)/2/r).toFixed(3));if(o){const w=o.an*r;let m=0;while(m<o.l.length-1&&o.l[m+1].width>=w*D*cam.k)m++;x.globalAlpha=LUZEQ[eq];x.imageSmoothingQuality="high";x.drawImage(o.l[m],X-w/2,Y-o.arr*r,w,o.alto*r);tapaCopa(x,X,Y,eq,D);continue}
  /* sin placa de video */
  x.save();x.translate(X,Y);x.rotate(-.075);x.scale(.7,.7);x.translate(-X,-Y);  const h=11,G=x.createLinearGradient(X-4.6,0,X+4.6,0);G.addColorStop(0,"#0b0d12");G.addColorStop(.3,"#5a6072");G.addColorStop(.55,"#23262f");G.addColorStop(1,"#07080c");x.globalAlpha=LUZEQ[eq];x.fillStyle=G;
  x.beginPath();x.moveTo(X-4.6,Y);x.lineTo(X+4.6,Y);x.lineTo(X+3.5,Y+h);x.quadraticCurveTo(X,Y+h+1.2,X-3.5,Y+h);x.closePath();x.fill();x.strokeStyle="#0009";x.lineWidth=.8;for(let j=1;j<4;j++){const y=Y+j*2.7,a=4.6-1.1*(y-Y)/h;x.beginPath();x.moveTo(X-a,y);x.quadraticCurveTo(X,y+1,X+a,y);x.stroke()}x.restore();tapaCopa(x,X,Y,eq,D)}x.globalAlpha=1}
function plugs(x,t,D){ /* sin placa de video: las fichas ya dibujadas */
 for(const [cb,eq,n] of PLUG){if(!ENCH[eq]||ARMAR.ficha(cb,eq)===null)continue;const c=CO[cb];const [ex,ey,r0,f0]=ENCH[eq][n],f=f0.replace(/^f/,"m"),l=punta(f);if(!l)continue;
  const e=EQ.find(q=>q.id===eq),k=e.w/FOT[eq],r=r0*k,X=e.x+ex*k,Y=e.y+ey*k,[,,nr,ax]=ENI[f],o=PUNTA[f],w=nr*r,[d,ini,gr]=PUN(f),px=w*D*cam.k;
  let m=0;while(m<l.length-1&&l[m+1].width>=px)m++;
  x.globalAlpha=LUZEQ[eq];x.imageSmoothingQuality="high";x.drawImage(l[m],X-w*ax,Y-o.arr*r,w,o.alto*r);
  /* el hueco de la goma, por detrás del cable */
  if(f[0]!=="m"){x.globalCompositeOperation="destination-over";x.fillStyle="#0b0d14";x.beginPath();x.ellipse(X,Y+d*(ini+.06)*r,gr*r*.5,gr*r*.26,0,0,7);x.fill();x.globalCompositeOperation="source-over"}}
 x.globalAlpha=1}
const CAB=CA.map(([id,c,d,ficha,wi,ini])=>{const {o,p,len,n,pts}=mide(d);
 return {id,d,c,wi,ficha,ini,len,paso:len/n,pts,P:new Path2D(o),pl:TRES,bb:(()=>{const X=pts.map(q=>q[0]),Y=pts.map(q=>q[1]),x=Math.min(...X),y=Math.min(...Y);return [x,y,Math.max(...X)-x,Math.max(...Y)-y]})(),fin:p.at(-1),de:p.at(-2),h:new Float32Array(NH),q:new Int8Array(NH).fill(-1),tin:-1,al:1,meta:1,cometa:0,sal:0,vuelta:1,vc:760,rev:false,solo:false,una:false}});
const CO=Object.fromEntries(CAB.map(c=>[c.id,c]));
/* lo que va sin cable: un camino de puntos finos, para que se vea de dónde a dónde va, con el símbolo de Wi-Fi en el medio.
   La ida y la vuelta de la notebook usan el mismo camino: lo que cambia es para qué lado avanza la luz */
const SENAL={};for(const c of CAB)if(c.wi){const v=c.id==="w1",P=v?[...c.pts].reverse():c.pts,en=q=>{const u=lim(q/c.paso,0,P.length-1.001),i=Math.floor(u),f=u-i;return [0,1].map(j=>P[i][j]+(P[i+1][j]-P[i][j])*f)},M=c.len/2,[X,Y]=en(M),R=[],n=Math.round((M-34)/13);
 for(const lado of [-1,1])for(let i=0;i<=n;i++){const q=M+lado*(32+(M-34)*i/n);R.push({p:en(q),s:v?c.len-q:q})}
 for(const r of [0,10,19,28])R.push({p:[X,Y+13],r,s:M+(r-14)*.5});
 SENAL[c.id]=R;c.bb=[c.bb[0]-40,c.bb[1]-40,c.bb[2]+80,c.bb[3]+80]}
/* cada punto o arco; e: cuánta luz lleva · h: el resplandor de alrededor */
function pieza(x,o,g,e,h){const r=Math.sqrt(g);x.beginPath();if(o.r){x.lineWidth=(3.8+e+h*5)*r;x.arc(o.p[0],o.p[1],o.r,-Math.PI/2-.76,-Math.PI/2+.76);x.stroke()}else{x.arc(o.p[0],o.p[1],((o.r===0?3.4:2.3)+e*(o.r===0?.6:1.3)+h*3)*r,0,7);x.fill()}}
let TK=0,tkT=0;
/* Un solo reloj para todo. Cada voz sale del micrófono y tarda lo que mide el camino: acá está
   cuánto tarda cada fuente (conductores 0 a 4, sonidista, efecto, aviso, charla, música) en llegar a cada lugar.
   Los cables, las luces de los equipos, los medidores del panel y el sonido miran esta misma tabla. */
const HV=Array.from({length:10},()=>new Float32Array(NH)),LL=k=>CO[k].len/VEL*1000,mas=(p,k)=>p.map(v=>v+LL(k)),INF=(NH-3)*TIC;
const PT={};
PT.mixer=[0,1,2,3,4].map(i=>LL("v"+i)).concat([INF,INF,INF,INF,INF]);
PT.mc4u=[INF,INF,INF,INF,INF,LL("n1"),INF,INF,INF,INF];
PT.placa=[0,1,2,3,4].map(i=>PT.mixer[i]+LL("mix")).concat([PT.mc4u[5]+LL("n2"),INF,INF,INF,INF]);
PT.pc=[0,1,2,3,4,5].map(i=>PT.placa[i]+LL("usb")).concat([LL("w2"),0,LL("az1"),0]);
PT.ida=mas(PT.pc,"usb");PT.dir=PT.placa; /* de vuelta por el USB, o derecho por el botón directo */
PT.amp0=mas(PT.ida,"ida");
for(let i=0;i<5;i++)PT[i]=mas(PT.amp0,"o"+i);
PT.prod=mas(PT.pc,"az2");PT.notebook=mas(PT.pc,"w1");PT.son=mas(PT.notebook,"as");PT.aire=mas(PT.pc,"aire");
const OI={},AQ=new Int8Array(NH).fill(-1); /* AQ: quién tenía la palabra en cada latido */
function escucha(){for(const k in PT){const w=OI[k]||(OI[k]={v:[0,0,0,0,0]}),e=n=>{const a=lim(PT[k][n]/TIC,0,NH-3),j=Math.floor(a),f=a-j,h=HV[n];return h[(TK-j+NH*9)%NH]*(1-f)+h[(TK-j-1+NH*9)%NH]*f};
 for(let i=0;i<5;i++)w.v[i]=e(i);w.p=e(5);w.efe=e(6);w.win=e(7);w.cha=e(8);w.mus=e(9);if(S.cu){for(let i=0;i<5;i++)w.v[i]*=puesto("v"+i);w.p*=puesto("n1")}w.q=-1;for(let i=0;i<6;i++)if(puesto(i<5?"v"+i:"n1")&&PT[k][i]<INF&&AQ[(TK-Math.round(PT[k][i]/TIC)+NH*9)%NH]===i)w.q=i}}
/* El sonido suena cuando la voz llega al equipo que está abierto, así coincide con su luz y sus medidores.
   Con el mapa completo suena al salir del micrófono. La música, los efectos y el micrófono del productor, al momento. */
let LUGAR=null;
const DONDE={mixer:"mixer",placa:"placa",amps:"amp0",prod:"placa",pc:"pc",charla:"amp0",aurip:"prod",lap:"son"};
function tarde(n){const p=PT[LUGAR];return p&&(n<6||n===7)&&p[n]<INF?p[n]/1000:0}
/* cuánto sonido hay en un punto del cable: es el que salió hace un rato */
function enCable(c,t,s){
 let v=0;if(!c.solo){const a=s/VEL*1000-(t-tkT)+TIC,i=lim(a/TIC,0,NH-2),j=Math.floor(i),f=i-j;v=c.h[(TK-j+NH*9)%NH]*(1-f)+c.h[(TK-j-1+NH*9)%NH]*f}
 if(c.cometa){let e=(t-c.cometa)/1000;if(e>0){if(!c.una)e%=c.vuelta;const d=(e-c.sal)*c.vc-(c.rev?c.len-s:s);if(d>0&&d<190)v=Math.max(v,Math.pow(1-d/190,.7))}}
 return v}
/* de quién es la voz que va por ese punto del cable */
const deCable=(c,t,s)=>c.cometa&&DUE[c.id]!=null?DUE[c.id]:c.solo?c.tin:c.q[(TK-Math.round(lim((s/VEL*1000-(t-tkT)+TIC)/TIC,0,NH-2))+NH*9)%NH];
const luzc=$("#luzc"),lx=luzc.getContext("2d");
const LUZEQ={}; /* brillo de cada equipo, sigue al foco */
EQ.forEach(e=>LUZEQ[e.id]=1);let tDib=0,luzAire=1,hayFoco=false,focoIds=[],focoCs=[];
/* ---------- las fotos tienen tres tamaños y se usa el que hace falta para el zoom, en celular y en PC ----------
   -s (de lejos) · la normal · -xl (solo cuando se frena muy cerca). Si se cambia una foto hay que rehacer también su -s */
const FOTOS={},TIT={};let nFoto=0;
function trae(n){let o=FOTOS[n];if(!o){o=FOTOS[n]={i:new Image,ok:false};o.i.src=IM(n);o.i.decode().then(()=>{o.ok=true;nFoto++;sucio=true},()=>{delete FOTOS[n]})}return o.ok?o.i:null}
function fotoDe(e,D){const px=e.w*cam.k*D,s=trae(e.f+"-s");if(px<=e.w*1.55)return s;const m=trae(e.f)||s,g=GRANDE[e.f];
 if(g&&px>e.w*(CERCA[e.f]||4.6)){if(FOTOS[g]||!moviendo)return trae(g)||m}return m}
/* PC: cada foto del mapa es un <img>; al frenar el zoom se cambia por la que corresponde, ya lista para que no parpadee */
let tFoto=0;const nomFoto=(e,px)=>px<=e.w*1.55?e.f+"-s":GRANDE[e.f]&&px>e.w*(CERCA[e.f]||4.6)?GRANDE[e.f]:e.f;
function afina(){clearTimeout(tFoto);tFoto=setTimeout(()=>{for(const e of EQ){const n=nomFoto(e,e.w*cam.k*(devicePixelRatio||1)),im=$("img",EL[e.id]);
 if((im.dataset.n||e.f+"-s")===n||n!==e.f+"-s"&&!ve(e.x,e.y,e.w,e.w*ALTO[e.f]))continue;im.dataset.n=n;const p=pide(IM(n));p.decode().then(()=>{if(im.dataset.n===n)im.src=p.src},()=>{if(im.dataset.n===n)delete im.dataset.n})}},140)}
const ve=(x,y,w,h)=>{const m=30;return (x+w+m)*cam.k+cam.x>0&&(x-m)*cam.k+cam.x<mapaW&&(y+h+m)*cam.k+cam.y>0&&(y-m)*cam.k+cam.y<mapaH};let mapaW=0,mapaH=0,zonaL=1;
function ponFoto(x,e,D,t){const h=e.w*ALTO[e.f];if(!ve(e.x,e.y,e.w,h))return;const i=fotoDe(e,D);if(!i)return;x.globalAlpha=LUZEQ[e.id];x.imageSmoothingQuality="high";x.drawImage(i,e.x,e.y,e.w,h);
 if(TIT[e.id]){const p=(t-TIT[e.id])/1040;if(p>=1)delete TIT[e.id];else{x.globalCompositeOperation="lighter";x.globalAlpha=.6*Math.abs(Math.sin(p*Math.PI*2));x.drawImage(i,e.x,e.y,e.w,h);x.globalCompositeOperation="source-over"}}}
function fondo(x,D,t){for(const [,a,b,w,h] of ZO){if(!ve(a,b,w,h))continue;const z=x.createLinearGradient(0,b,0,b+h);z.addColorStop(0,"#5a6894");z.addColorStop(1,"#434f79");x.globalAlpha=zonaL;x.fillStyle=z;x.beginPath();x.roundRect(a,b,w,h,26);x.fill();x.strokeStyle="#ffffff30";x.lineWidth=1.5;x.beginPath();x.moveTo(a+24,b+1);x.lineTo(a+w-24,b+1);x.stroke()}
 for(const e of EQ)if(e.id!=="pc"&&e.id!=="lap")ponFoto(x,e,D,t);x.globalAlpha=1}
/* nitidez del lienzo: arranca alta y baja sola si el teléfono no llega */
const NIT=[2,1.6,1.25];let nit=0,lentos=0;try{nit=+sessionStorage.mapaNit||0}catch(e){}
function mideRitmo(d){if(!CEL||d>200||nit>=NIT.length-1)return;lentos=Math.max(0,lentos+(d>25?1:-1.5));if(lentos>45){lentos=0;nit++;try{sessionStorage.mapaNit=nit}catch(e){}}}
/* lo que no cambia entre cuadros (fotos y cables apagados) se guarda hecho */
const hecho=document.createElement("canvas"),hx=hecho.getContext("2d");let claveH="",claveA="";
function cables(x,listo,g){x.lineJoin="round";for(const c of listo){if(CEL&&!ve(...c.bb))continue;
  x.globalAlpha=c.al;
  if(c.wi){const otro=CO[c.id==="w1"?"w2":"w1"];if(c.id!=="aire"&&(c.al<otro.al||c.id==="w1"&&c.al===otro.al))continue;
   x.globalAlpha=Math.min(1,c.al/.6)*.5;x.setLineDash([]);x.lineCap="round";x.strokeStyle=x.fillStyle="#c3cdf0";for(const o of SENAL[c.id])pieza(x,o,g,0,0);continue}
  x.setLineDash([]);x.lineCap="round";
  /* el cable apagado es opaco y más oscuro: si fuera transparente se vería lo de atrás. Solo se va cuando se mira otro camino */
  const a=x.globalAlpha=Math.min(1,c.al/.6);
  x.save();x.translate(gc(c.id)<GC?-1.7:1.4,3);x.strokeStyle="#05081a";const pa=cam.k>2.4?12:cam.k>1.6?6:2;x.globalAlpha=a*.36/pa;for(let i=0;i<pa;i++){x.lineWidth=(gc(c.id)+(gc(c.id)<GC?3.6:4.6)-5*(i+.5)/pa)*g;x.stroke(c.P)}x.restore();
  x.globalAlpha=a*lim(2.4/cam.k,.72,1);x.strokeStyle=c.c===C.ne?"#8f9dc6":"#0a0e1c";x.lineWidth=gc(c.id)*g+1.5*Math.max(g*.9,.8)*lim(2.2/cam.k,.66,1);x.stroke(c.P);
  x.globalAlpha=a;x.strokeStyle=apaga(c.c[2]||c.c[0],c.al,c.c[2]?.88:.66);x.lineWidth=gc(c.id)*g;x.stroke(c.P);x.lineCap="butt"}}
const APA={};function apaga(c,al,b){const n=Math.round(lim((al-.6)/.4)*8),k=c+n;return APA[k]||(APA[k]="rgb("+[1,3,5].map(i=>Math.round(parseInt(c.slice(i,i+2),16)*(b+.12*n/8))).join()+")")}
/* la luz y la sombra de un caño redondo: de cerca, en pasos finos para que no se vean franjas */
/* el lado oscuro del cable: una franja pegada al borde que se afina sola cuando el cable va a favor de la luz */
const SOMB=new WeakMap;function sombraDe(p,GC){let S=SOMB.get(p);if(S)return S;const N=p.length,h=GC*.5+.2,q=p.map((_,i)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(N-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,n=[-(b[1]-a[1])/l,(b[0]-a[0])/l];return [n,n[0]+n[1]]});
 const linea=(P,l,sig)=>{sig?P.lineTo(...l[0]):P.moveTo(...l[0]);for(let i=1;i<l.length-1;i++)P.quadraticCurveTo(...l[i],...medio(l[i],l[i+1]));P.lineTo(...l.at(-1))};
 S=[.1,.16,.22,.28,.34,.4,.46,.52,.58,.64].map(w=>{const P=new Path2D;let A=[],B=[],sg=0;const cierra=()=>{if(A.length>1){linea(P,A);linea(P,B.reverse(),true);P.closePath()}A=[];B=[]};
  for(let i=0;i<N;i++){const [n,k]=q[i],z=Math.sign(k)||1;if(z!==sg){/* cambia de lado: termina y empieza en punta */const pu=z=>{const m=medio(p[i-1],p[i]),o=[m[0]+n[0]*z*h,m[1]+n[1]*z*h];A.push(o);B.push(o)};if(sg)pu(sg);cierra();if(sg)pu(z);sg=z}const T=GC*w*Math.min(1,Math.abs(k)),e=(d)=>[p[i][0]+n[0]*z*d,p[i][1]+n[1]*z*d];/* en las dos puntas sigue la forma redondeada */
   const tapa=(L,f)=>{for(const t of L){const o=Math.sqrt(1-t*t)*h,u=[n[1]*f*t*h,-n[0]*f*t*h],su=v=>[v[0]+u[0],v[1]+u[1]];A.push(su(e(o)));B.push(su(e(Math.min(o,h-T))))}};
   if(!i)tapa([1,.95,.8,.55,.3],-1);A.push(e(h));B.push(e(h-T));if(i===N-1)tapa([.3,.55,.8,.95,1],1)}cierra();return P});SOMB.set(p,S);return S}
function bulto(x,h,tr,a,p,gr){const S=p&&cam.k>1.6&&gr===1&&sombraDe(p,h);const n=cam.k>2.4?10:cam.k>1.6?5:1,m=5/n,al=v=>1-Math.pow(1-v,1/n);x.save();x.strokeStyle="#05071a";x.globalAlpha=a*al(n>1?.4:.26);if(S){x.fillStyle="#05071a";x.globalAlpha=a*.067;for(const P of S)x.fill(P)}else for(let i=0;i<n;i++){const d=h*(n>1?.36-i*m*.045:.27);x.save();x.translate(d,d);tr(h*(n>1?.1+i*m*.07:.3));x.restore()}
 x.translate(-h*.19,-h*.19);x.strokeStyle="#fff";x.globalAlpha=a*al(n>1?.5:.42);for(let i=0;i<n;i++)tr(h*(n>1?.07+i*m*.075:.17));x.restore()}
const CR0=id=>ARMAR.creciendo(id);
/* el relieve va al final, encima del color de la voz: brillo arriba a la izquierda y sombra del otro lado */
function relieve(x,listo,g){x.lineCap="round";for(const c of listo){if(c.wi||CEL&&!ve(...c.bb))continue;const a=Math.min(1,c.al/.6);bulto(x,gc(c.id)*g,w=>{x.lineWidth=w;x.stroke(c.P)},a,CR0(c.id)?null:c.pts,g)}x.lineCap="butt"}
function dibujaMapa(t){
 const W=mapa.clientWidth,H=mapa.clientHeight,D=Math.min(CEL?NIT[nit]:1.75,devicePixelRatio||1),x=lx;mapaW=W;mapaH=H;
 if(luzc.width!==Math.round(W*D)||luzc.height!==Math.round(H*D)){luzc.width=Math.round(W*D);luzc.height=Math.round(H*D)}
 x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,luzc.width,luzc.height);x.setTransform(D*cam.k,0,0,D*cam.k,D*cam.x,D*cam.y);
 const g=lim(.6/cam.k,1,2.3);x.lineJoin="round";
 const listo=[],sig=1-Math.exp(-lim(t-tDib,0,100)/130);tDib=t; /* el foco cambia parejo en cualquier pantalla */
 for(const e of EQ)LUZEQ[e.id]+=((!hayFoco||focoIds.includes(e.id)?1:.16)-LUZEQ[e.id])*sig;luzAire+=((!hayFoco||focoCs.includes("aire")?1:.22)-luzAire)*sig;
 for(const c of CAB){
  c.al+=(c.meta-c.al)*sig;c.av=hayFoco?c.al:Math.min(1,c.al*1.6);if(c.al>=.09)listo.push(c)}
 const cre=ARMAR.crece(t);
 const base=X=>{if(TRES)plugs3(X,D,0);cables(X,listo,g)};
 if(!CEL)base(x);
 else{zonaL+=((hayFoco?.42:1)-zonaL)*sig;
  const clave=[cam.x,cam.y,cam.k,luzc.width,luzc.height,nFoto,zonaL.toFixed(2),...EQ.map(e=>LUZEQ[e.id].toFixed(2)),...CAB.map(c=>c.al.toFixed(2)),cre,modo+Object.keys(S.sin).filter(k=>S.sin[k]),ARMAR.on?ARMAR.HE.size:-1].join(),igual=clave===claveA&&!Object.keys(TIT).length&&!moviendo;claveA=clave;
  if(!igual){fondo(x,D,t);base(x)}
  else{if(claveH!==clave){claveH=clave;hecho.width=luzc.width;hecho.height=luzc.height;hx.setTransform(D*cam.k,0,0,D*cam.k,D*cam.x,D*cam.y);fondo(hx,D,t);base(hx)}
   x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.drawImage(hecho,0,0);x.restore()}}
 /* mientras alguien habla, el cable se pinta entero de su color, hasta donde ya llegó la voz */
 if(FL)pintaFL(x,t,g);
 else for(const c of listo){if(c.wi)continue;const N=c.pts.length,L=[];let u=-1;
  for(let i=0;i<N;i++){const q=deCable(c,t,i*c.paso);if(q<0){u=-1;continue}const P=L[q]||(L[q]=new Path2D);trozo(P,c.pts,i,u!==q);u=q}
  L.forEach((P,q)=>{x.globalAlpha=c.av*(c.solo?.5:1);x.strokeStyle=TV[q];x.lineWidth=(gc(c.id)+.4)*g;x.lineCap="round";x.stroke(P)})}
 const gl=lim(1.3/cam.k,.2,1)*lim((4.2-cam.k)/2,0,1); /* de cerca el resplandor se angosta */
 /* la luz: un trazo ancho y tenue más uno fino y brillante, agrupados por intensidad */
 x.lineCap="butt";
 if(!FL)for(const c of listo){if(CEL&&!ve(...c.bb))continue;
  const N=c.pts.length,V=[];let hay=false;for(let i=0;i<N;i++){V[i]=enCable(c,t,i*c.paso);if(c.wi&&deCable(c,t,i*c.paso)>=0)V[i]=Math.max(V[i],c.solo?.12:.45);if(V[i]>.04)hay=true}if(!hay)continue;
  const B=[];let u=-1;for(let i=0;i<N;i++){const v=V[i]*.5+(V[i-1]??V[i])*.25+(V[i+1]??V[i])*.25,q=v<.04?-1:(deCable(c,t,i*c.paso)+1)*12+Math.min(11,Math.floor(v*11));if(q<0){u=-1;continue}const P=B[q]||(B[q]=new Path2D);trozo(P,c.pts,i,u!==q);u=q}
  B.forEach((P,k)=>{const q=k%12,v=(q+.6)/11.6;x.strokeStyle=luzDe(c,Math.floor(k/12)-1);if(!c.wi)for(const [w,a] of CEL?[[14,.2]]:[[25,.07],[16,.12],[9,.17]]){x.globalAlpha=c.av*a*v*1.25;x.lineWidth=(gc(c.id)+(w-gc(c.id))*gl)*g;x.stroke(P)}
   if(!c.wi){x.globalAlpha=c.av*Math.min(1,.3+v);x.lineWidth=gc(c.id)*.68*g;x.stroke(P)}});
  if(c.wi){x.lineCap="round";for(const o of SENAL[c.id]){const i=Math.min(N-1,Math.max(0,Math.round(o.s/c.paso))),v=V[i];if(v<=.05)continue;
   const e=Math.min(1,.3+v);x.strokeStyle=x.fillStyle=luzDe(c,deCable(c,t,i*c.paso));x.globalAlpha=c.av*e*.2;pieza(x,o,g,e,1);x.globalAlpha=c.av*e;pieza(x,o,g,e,0)}}
}
 const CH=[];if(!FL)energias(x,listo,t,g,CH);relieve(x,listo,g);for(const q of CH)chispa(x,...q);
 /* la PC y la notebook van por delante de los cables: se borra lo que cae encima de su foto */
 if(CEL){for(const e of EQ)if(e.id==="pc"||e.id==="lap")ponFoto(x,e,D,t)}else{x.globalAlpha=1;x.globalCompositeOperation="destination-out";for(const k of ["pc","lap"]){const e=EQ.find(q=>q.id===k),i=EL[k].firstChild;if(i.complete&&i.naturalWidth)for(let n=0;n<2;n++)x.drawImage(i,e.x,e.y,e.w,e.w*i.naturalHeight/i.naturalWidth)}x.globalCompositeOperation="source-over"}
 /* lo que sale de atrás de la Focusrite: la foto tapa el comienzo del cable */
 {const e=EQ.find(q=>q.id==="placa"),h=e.w*ALTO.placa;x.save();x.beginPath();x.rect(730,540,44,26);x.rect(776,566,24,32);x.clip();if(CEL)ponFoto(x,e,D,t);else{const i=EL.placa.firstChild;x.globalAlpha=1;x.globalCompositeOperation="destination-out";if(i.complete&&i.naturalWidth)for(let n=0;n<2;n++)x.drawImage(i,e.x,e.y,e.w,h)}x.restore();x.globalAlpha=1}
 pantallaViva(x,EQ.find(q=>q.id==="lap"),t);
 if(TRES)plugs3(x,D,1);else plugs(x,t,D);gomas(x,D);
 /* al pie de cada micrófono, el color de esa voz (en 3D ya lo muestran la ficha y el cable) */
 if(!TRES)for(const c of listo){const q=ORIG[c.id];if(q==null)continue;const [a,b]=c.pts[2];x.globalAlpha=c.av;x.fillStyle="#0a0e1b";x.beginPath();x.arc(a,b,10.5,0,7);x.fill();x.fillStyle=TV[q];x.beginPath();x.arc(a,b,7,0,7);x.fill()}
 luces(x,t);ARMAR.dibuja(x,g)}
const ORIG={v0:0,v1:1,v2:2,v3:3,v4:4,n1:5,az1:6};
/* al mostrar un camino, los cables de un solo micrófono van siempre con el color de esa voz */
const DUE={...ORIG,n2:5};
/* la columna de cada conductor en la foto del mixer (1035 x 731): se marca con su color cuando su voz llega */
const COL=[[40,160],[164,282],[286,405],[409,529],[533,653]],COLY=[20,682];
/* las dos entradas de la Focusrite (866 x 279): la 1 toma el color del conductor que habla y la 2, el del sonidista */
const ENT=[[27,262],[272,508]],ENTY=[84,263];
const entra=i=>{const q=OI.placa.q;return i?(q===5&&S.mc>.03&&S.mm>.03&&puesto("n2")?5:-1):q>=0&&q<5&&mesa(q)*puesto("mix")>.05?q:-1},nEntra=i=>lim(i?OI.placa.p*prod():Math.max(...OI.placa.v.map((v,k)=>v*voz(k))));
/* el aro de la Focusrite, recortado de la foto y teñido del color que toca */
const ARO={},AROI=[1,2].map(n=>{const i=new Image;i.src=IM("placa-aro"+n);return i});
function aroLuz(k,c){const n=k+c,i=AROI[k];if(ARO[n]||!i.complete||!i.naturalWidth)return ARO[n];
 const l=ARO[n]=document.createElement("canvas");l.width=i.naturalWidth;l.height=i.naturalHeight;const x=l.getContext("2d");x.drawImage(i,0,0);x.globalCompositeOperation="source-in";x.fillStyle=c;x.fillRect(0,0,l.width,l.height);return l}
/* las luces propias de los equipos: medidor del mixer, aros de la Focusrite, wifi y el vivo */
function luces(x,t){
 {const n=enCable(CO.mix,t,0);x.globalAlpha=LUZEQ.mixer;for(const X of [838,893])[[378,.12,"#46f08c"],[363,.3,"#46f08c"],[347,.5,"#46f08c"],[331,.85,"#ffd95a"],[316,1.05,"#ff5b52"]].forEach(([Y,u,c])=>{if(n>u){const a=44+X*.3478,b=520+Y*.3478;x.fillStyle=c;x.fillRect(a-2.6,b-1.9,5.2,3.8);x.save();x.globalAlpha*=.35;x.beginPath();x.arc(a,b,6,0,7);x.fill();x.restore()}})}
 [[enCable(CO.mix,t,CO.mix.len)*peri(S.g1,.5),roto()],[enCable(CO.n2,t,CO.n2.len)*peri(S.g2,.5),false]].forEach(([v,r],k)=>{const a=v<.06?null:aroLuz(k,r&&v>.2?"#ff5b52":"#46f08c");if(!a)return;const q=.3002/3,[X,Y,W,H]=AROS[k];x.globalAlpha=LUZEQ.placa;x.drawImage(a,540+X*q,546+Y*q,W*q,H*q)});
 {const c=CO.aire,bw=4,a=1254,w=198,m=178;x.globalAlpha=luzAire;
  /* cada barra son dos latidos ya guardados: se corre suave y no cambia de alto en el camino */
  const P=(TK+(t-tkT)/TIC-c.len/VEL*1000/TIC-1)/2,B=Math.floor(P);x.save();x.beginPath();x.rect(a,m-26,w,52);x.clip();const G=[];
  for(let i=0;i<=w/bw;i++){const q=(B-i)*2,h=1.6+21*Math.min(1,q<1||TK-q>NH-2?0:Math.max(c.h[q%NH],c.h[(q-1)%NH]));const u=q<1||TK-q>NH-2?0:c.q[q%NH]+1;(G[u]||(G[u]=new Path2D)).roundRect(a+w-(P-B+i)*bw,m-h,bw-1.4,h*2,1.3)}
  G.forEach((p,u)=>{x.fillStyle=roto()?"#ff7385":tono(u-1);x.fill(p)});x.restore()}
 x.globalAlpha=1}
function luz(ids,cs){hayFoco=!!ids;focoIds=ids||[];focoCs=cs||[];mundo.classList.toggle("foco",hayFoco);for(const k in EL){const v=hayFoco&&focoIds.includes(k);EL[k].classList.toggle("luz",v);$(`[data-n="${k}"]`,capa).classList.toggle("luz",v)}capa.classList.toggle("foco",hayFoco);sinFL();
 for(const c of CAB){c.meta=!hayFoco?.62:focoCs.includes(c.id)?1:.07;c.cometa=0;c.solo=c.una=c.rev=false}
 $("#nomwifi").classList.toggle("luz",hayFoco&&focoCs.some(k=>k==="w1"||k==="w2"));
 $("#aire").style.opacity=!hayFoco||focoCs.includes("aire")?1:.22;if(via.ya)CAB.forEach(c=>c.al=c.meta)}
/* qué cable alimenta a cuál: el destello sigue ese orden */
const ANTES={mix:["v0","v1","v2","v3","v4"],n2:["n1"],usb:["mix","n2"],ida:["usb"],o0:["ida"],o1:["ida"],o2:["ida"],o3:["ida"],o4:["ida"],az2:["usb"],w1:["usb"],as:["w1"],aire:["usb"]};
const marca=ids=>{for(const k in EL)EL[k].classList.toggle("sel",ids.includes(k))};
/* un destello que recorre los cables: en bucle para mostrar el camino, o una sola vez */
/* "-usb": el mismo cable, recorrido al revés */
const cb=k=>k.replace("-","");
function destello(cs,una){const t=performance.now()+(una||via.ya?0:480),L=cs.map(k=>[CO[cb(k)],k[0]==="-"]),H=L.map(([c])=>c),vc=una?1500:760;
 const vuelve=L.some(([,b])=>b),sal=c=>Math.max(0,...(ANTES[c.id]||[]).filter(k=>H.includes(CO[k])&&!(vuelve&&k==="usb"&&c.id!=="ida")).map(k=>sal(CO[k])+CO[k].len/vc));
 const S0=H.map(sal),T=Math.max(...H.map((c,i)=>S0[i]+c.len/vc))+.55;
 L.forEach(([c,b],i)=>Object.assign(c,{cometa:t,sal:S0[i],vuelta:T,vc,rev:b,una:!!una,solo:!una,tin:VIVO.fijo??(S.charla?6:-1)}));
 if(una)setTimeout(()=>H.forEach(c=>{if(c.una&&c.cometa===t)c.cometa=0}),T*1000+200)}
/* ---------- el recorrido: el sonido llena el cable de a poco, llega al equipo y sigue por el próximo cable ----------
   Solo se pintan los cables: nada por adentro de los equipos. LLEGO: a qué equipo llega cada uno · SALE: de qué equipo sale */
const LLEGO={v0:"mixer",v1:"mixer",v2:"mixer",v3:"mixer",v4:"mixer",mix:"placa",n1:"mc4u",n2:"placa",usb:"pc","-usb":"placa",ida:"amp0",o0:"a0",o1:"a1",o2:"a2",o3:"a3",o4:"a4",az1:"pc",az2:"aprod",w1:"lap",w2:"pc",as:"ason",aire:"aire"};
const SALE={mix:"mixer",n2:"mc4u",usb:"placa",ida:"placa","-usb":"pc",az2:"pc",w1:"pc",aire:"pc",as:"lap",o0:"amp0",o1:"amp0",o2:"amp0",o3:"amp0",o4:"amp0"};
const TRAZO={},trazo=(d,rev)=>TRAZO[d+(rev?"-":"")]||(TRAZO[d+(rev?"-":"")]=(()=>{const m=mide(d);if(rev)m.pts.reverse();m.P=curva(m.pts);return m})());
let FL=null;const FLT=[];
const sinFL=()=>{FLT.splice(0).forEach(clearTimeout);FL=null};
/* un equipo titila cuando le llega el sonido */
function titila(id){const e=id==="aire"?$("#aire"):EL[id];if(!e)return;if(CEL&&id!=="aire"){TIT[id]=performance.now();return}(id==="aire"?e:e.firstChild).animate([{filter:"brightness(1)"},{filter:"brightness(1.55) drop-shadow(0 0 16px #ffe08a)"},{filter:"brightness(1)"}],{duration:520,iterations:2,easing:"ease-in-out"})}
/* pasos ya vistos: llenos · el paso k: se llena ahora · todo: el camino entero de corrido */
function llena(pasos,k,q,todo){
 sinFL();const L=[],V=new Set(),av=[];let fin=0;
 /* si el paso muestra solo de dónde sale, el sonido queda a mitad de camino y sigue en el paso siguiente */
 const mitad=(i,c)=>!todo&&pasos[i]&&pasos[i+1]&&pasos[i][1].includes(c)&&pasos[i+1][1].includes(c)&&!pasos[i][0].includes(LLEGO[c]);
 pasos.forEach((p,i)=>{if(!todo&&i>k)return;const viejo=!todo&&i<k,base=todo?fin:0;let ult=base;const llega={};
  const pon=(key,ini)=>{const c=CO[cb(key)],rev=key[0]==="-",m=trazo(c.d,rev),f0=!viejo&&mitad(i-1,key)?.4:0,f1=!viejo&&mitad(i,key)?.4:1,dur=todo?CEL?lim(m.len/250,.7,2.6):lim(m.len/240,.45,2.2):lim(m.len*(f1-f0)/130,.9,3.6);
   L.push({f0,f1,m,rev,wi:c.wi,key,ini:viejo?-1e6:ini,dur,col:luzDe(c,DUE[cb(key)]??q)});ult=Math.max(ult,ini+dur);return ini+dur};
  let hubo=false;for(const c of p[1]){if(V.has(c)||(i<k&&i===k-1&&mitad(i,c)))continue;hubo=true;const s=SALE[c];let t=base;if(s&&llega[s])t=Math.max(base,llega[s]+.25);
   t=pon(c,t);V.add(c);llega[LLEGO[c]]=Math.max(llega[LLEGO[c]]||0,t);if(!viejo&&!mitad(i,c))av.push([LLEGO[c],t])}
  if(!hubo){ult=base+.6;if(!viejo)av.push([p[0].at(-1),base])}
  fin=viejo?0:ult});
 /* los pasos con muchos cables se apuran un poco */
 const z=Math.min(1,(todo?CEL?14:9:10)/Math.max(fin,.1));for(const l of L)if(l.ini>=0){l.ini*=z;l.dur*=z}fin*=z;
 /* el cable queda apagado hasta que el sonido pasa: así se ve por dónde va */
 for(const l of L)if(l.ini>=0&&!(l.rev&&V.has("usb")))CO[cb(l.key)].meta=.34;
 const esp=via.ya?0:todo?CEL?750:150:800;FL={t0:performance.now()+esp,L,fin,lleno:{}};
 const ya={};for(const [e,t] of av)ya[e]=Math.max(ya[e]||0,t*z);for(const e in ya)FLT.push(setTimeout(()=>titila(e),esp+ya[e]*1000));
 return esp+fin*1000}
/* la energía: por dentro del caño corren pulsos con el centro casi blanco y alrededor queda un resplandor del color de la voz.
   Cada pulso son rayas de distinto largo, una encima de la otra y centradas: así se apaga suave en las puntas a cualquier zoom. */
const pulso=(n,f0,f1,w0,w1,al,b)=>Array.from({length:n},(_,i)=>{const u=n>1?i/(n-1):0;return [f0+(f1-f0)*u,w0+(w1-w0)*u,al/n,b]});
const PULSO={cerca:[...pulso(6,1.05,.15,.86,.6,.95,0),...pulso(9,.95,.06,.44,.26,1.5,1)],lejos:[...pulso(2,.95,.5,.84,.7,.7,0),...pulso(4,.9,.12,.5,.36,1.4,1)]};
const CLAE={},tinteE=(c,k,f)=>CLAE[c+k]||(CLAE[c+k]="rgb("+[1,3,5].map(i=>Math.round(f(parseInt(c.slice(i,i+2),16)/255)*255)).join()+")"),claroE=(c,n)=>tinteE(c,n,v=>v+(1-v)*n),vivoE=c=>tinteE(c,"v",v=>Math.pow(v,2.4));
function energia(x,P,G,g,col,s0,t,a){if(a<.03)return;const cerca=cam.k>1.6,L=cerca?62:92,v=quieto?0:t*.11,la=quieto?1:.88+.12*Math.sin(t/310);
 x.save();x.lineCap="round";x.lineJoin="round";x.globalCompositeOperation="lighter";x.strokeStyle=vivoE(col);x.setLineDash([]);
 const n=cam.k>2.4?26:cerca?18:cam.k>.8?12:5,h=cerca?19:15/Math.sqrt(g);for(let i=0;i<n;i++){const u=(i+.5)/n;x.globalAlpha=a*la*2.3*(1-u)*(1-u)/n;x.lineWidth=(G+h*u)*g;x.stroke(P)}
 /* el caño se repinta encima del resplandor: así cada voz conserva su color */x.globalCompositeOperation="source-over";x.globalAlpha=a;x.strokeStyle=claroE(col,.12);x.lineWidth=(G+.3)*g;x.stroke(P);
 for(const [f,w,al,b] of PULSO[cerca?"cerca":"lejos"]){const l=Math.max(.1,L*f*.8-G*w*g*.5);x.setLineDash([l,L-l]);x.lineDashOffset=l/2+s0-v;x.strokeStyle=claroE(col,b?.86:.45);x.globalAlpha=a*al;x.lineWidth=G*w*g;x.stroke(P)}
 x.restore()}
/* el filo de luz de cada pulso, por encima del relieve */
function chispa(x,P,G,g,s0,t,a){const cerca=cam.k>1.6;if(a<.03)return;const L=cerca?62:92,v=quieto?0:t*.11,n=cerca?6:2;x.save();x.lineCap="round";x.strokeStyle="#fff";
 for(let i=0;i<n;i++){const u=i/(n-1),w=G*(.3-.14*u),l=Math.max(.1,L*(.56-.5*u)-w*g*.5);x.setLineDash([l,L-l]);x.lineDashOffset=l/2+s0-v;x.globalAlpha=a*.95/n;x.lineWidth=w*g;x.stroke(P)}x.restore()}
/* por dónde va pasando sonido ahora, en tramos de una misma voz */
function energias(x,listo,t,g,CH){for(const c of listo){if(c.wi||!ve(...c.bb))continue;const N=c.pts.length;let i0=0,q0=-2;
 for(let i=0;i<=N;i++){let q=-2;if(i<N){q=deCable(c,t,i*c.paso);if(q<0)q=enCable(c,t,i*c.paso)>.06?-1:-2}
  if(q!==q0||i===N){if(q0>-2&&i-i0>1){let P=c.P;if(i0||i<N){P=new Path2D;for(let j=i0;j<i;j++)trozo(P,c.pts,j,j===i0)}const a=c.av*(c.solo?.55:1);energia(x,P,gc(c.id),g,luzDe(c,q0),i0*c.paso,t,a);CH.push([P,gc(c.id),g,i0*c.paso,t,a])}i0=i;q0=q}}}}
function pintaFL(x,t,g){const s=(t-FL.t0)/1000;x.lineJoin="round";
 for(const l of FL.L){const f=l.f0+(l.f1-l.f0)*lim((s-l.ini)/l.dur);if(f<=0)continue;if(f>=1)FL.lleno[l.key]=l.col;
  const {pts}=l.m,n=f*(pts.length-1),j=Math.floor(n),a=pts[j],b=pts[Math.min(j+1,pts.length-1)],px=a[0]+(b[0]-a[0])*(n-j),py=a[1]+(b[1]-a[1])*(n-j);
  let P=l.m.P;if(f<1)P=curva(pts,j-1,[px,py]);
  x.save();if(l.rev)x.translate(0,10); /* la vuelta va por al lado de la ida */
  x.strokeStyle=l.col;const tr=(w,al)=>{x.globalAlpha=al;x.lineWidth=w*g;x.stroke(P)};
  if(l.wi){const k=cb(l.key),L=CO[k].len;x.lineCap="round";x.fillStyle=l.col;
   for(const o of SENAL[k]){const v=lim((f*L-o.s)/20+.5,0,1)*(quieto||f<1?1:.55+.45*Math.max(0,Math.cos((t/900-o.s/L)*Math.PI*2)));if(!v)continue;x.globalAlpha=v*.22;pieza(x,o,g,v,1);x.globalAlpha=v;pieza(x,o,g,v,0)}}
  else{const z=lim(1.3/cam.k,.2,1)*lim((4.2-cam.k)/2,0,1),G=gc(cb(l.key));x.lineCap="butt";tr(G+(20-G)*z,.1);tr(G+(12-G)*z,.2);x.lineCap="round";tr(l.rev?4.4:G+.4,1);energia(x,P,l.rev?4.4:G,g,l.col,0,t,1);if(!l.rev)bulto(x,G*g,w=>{x.lineWidth=w;x.stroke(P)},1,f>=1?l.m.pts:null,g);chispa(x,P,l.rev?4.4:G,g,0,t,1);}
  x.setLineDash([]);
  if(f<1){x.fillStyle=l.col;for(const [r,al] of [[24,.16],[14,.35]]){x.globalAlpha=al;x.beginPath();x.arc(px,py,r*Math.sqrt(g),0,7);x.fill()}x.globalAlpha=1;x.fillStyle="#fff";x.beginPath();x.arc(px,py,5.6*Math.sqrt(g),0,7);x.fill()}
  x.restore()}x.globalAlpha=1}
/* la foto del equipo vuela del mapa al panel */
let volando=[];
function vuela(a,b){if(CEL||quieto||via.ya||!a||!b)return;const i=$("img",b),r=a.getBoundingClientRect(),q=i.getBoundingClientRect();if(!r.width||!q.width||!q.height)return;
 const c=i.cloneNode();c.style.cssText=`position:fixed;z-index:20;left:0;top:0;width:${q.width}px;height:${q.height}px;max-width:none;max-height:none;margin:0;transform-origin:0 0;pointer-events:none;filter:drop-shadow(0 18px 18px #0009)`;document.body.append(c);b.style.opacity=0;
 const fin=()=>{c.remove();b.style.transition="none";b.style.opacity=""};volando.push(fin);
 c.animate([{transform:`translate(${r.left}px,${r.top}px) scale(${r.width/q.width},${r.height/q.height})`},{transform:`translate(${q.left}px,${q.top-12}px) scale(1)`}],{duration:620,easing:"cubic-bezier(.3,.75,.2,1)",fill:"both"}).onfinish=fin}

/* ---------- controles: perillas y faders que se arrastran ---------- */
let vivos=[],cada=[]; /* vivos: en cada latido · cada: en cada cuadro */
const HAY=new Map(); /* control → función que lo repinta */
function cambia(){HAY.forEach(f=>f());ajusta();revisa()}
/* el ajuste normal de un control es el del arranque: se lee sobre un estado nuevo */
const normal=lee=>{const s=S;S=nuevoEstado();const v=lee();S=s;return v};
function control(cls,img,x,y,w,nom,lee,pone,pint,alto){
 const b=document.createElement("div");b.className="ctl "+cls;b.tabIndex=0;b.setAttribute("role","slider");b.setAttribute("aria-label",nom);b.setAttribute("aria-valuemin",0);b.setAttribute("aria-valuemax",100);
 b.style.cssText=`left:${x}%;top:${y}%;width:${w}%`;if(img)b.innerHTML=`<img src="${IM(img)}" alt="" draggable="false">`;
 const rep=()=>{const v=lee();b.style.setProperty("--v",v.toFixed(3));b.setAttribute("aria-valuenow",Math.round(v*100));pint(b,v)};rep();HAY.set(b,rep);
 const da=v=>{pone(lim(v));cambia()},yo={b,nom,lee,da,nor:normal(lee)};let q=null;MANDOS.push(yo);b.addEventListener("focus",()=>elige(yo));b.addEventListener("dblclick",()=>da(yo.nor));
 b.addEventListener("pointerdown",e=>{q=[e.clientX,e.clientY,lee()];elige(yo);b.setPointerCapture(e.pointerId);b.closest(".nuevo")?.classList.remove("nuevo");e.preventDefault();b.focus({preventScroll:true})});
 b.addEventListener("pointermove",e=>{if(q)da(q[2]+((q[1]-e.clientY)+(alto?0:e.clientX-q[0]))/(alto?alto(b)*ZK:130))});
 b.addEventListener("pointerup",()=>q=null);b.addEventListener("pointercancel",()=>q=null);
 b.addEventListener("keydown",e=>{const d={ArrowUp:.04,ArrowRight:.04,ArrowDown:-.04,ArrowLeft:-.04,Home:-1,End:1}[e.key];if(d){e.preventDefault();da(lee()+d)}});
 return b}
const perilla=(f,img,x,y,w,nom,lee,pone,base)=>f.append(control("per val",img,x,y,w,nom,lee,pone,(b,v)=>b.firstChild.style.transform=`rotate(${v*270-135-base}deg)`));
/* todo lo que se movió vuelve a su lugar */
function vuelveTodo(){const {us,usb,dm,nc,eng,cx,charla,con}=S;S=Object.assign(nuevoEstado(),{us,usb,dm,nc,eng,cx,charla,con});const f=$(".mesa",pan);f?.classList.add("vuelve");setTimeout(()=>f?.classList.remove("vuelve"),400);cambia()}
/* perillas de la Focusrite: la foto está en perspectiva, así que la perilla queda quieta y gira solo su raya blanca.
   Medidas sobre la foto de 2598x837: [centro x, centro y, radio x, radio y] de la tapa y [dx, dy] hasta la base del cilindro */
const AROS=[[520,262,222,194],[1240,262,232,194]];
/* botones de la Focusrite: clave, entrada, nombre, dónde está el botón y qué se prende (en píxeles de una foto de 2576x830) */
const TEC=[["v48",-1,"48V",1675,340,[[1634,270,88,48,"#ff4a3d"]]],["inst",0,"INST",535,655,[[482,578,106,52,"#ff4a3d"]]],["air",0,"AIR",713,655,[[670,578,86,52,"#ffc62e"]]],["inst",1,"INST",1255,655,[[1202,578,106,52,"#ff4a3d"]]],["air",1,"AIR",1432,655,[[1390,578,86,52,"#ffc62e"]]],["dm",-1,"DIRECT MONITOR",1672,655,[[1570,574,62,62,"#2ff08a"],[1712,574,70,62,"#2ff08a"]]]];
/* una palabra de la Focusrite: toma la letra de la foto y la pinta apagada (gris) o prendida, sin tocar el fondo */
function letrero(e,[X,Y,W,H],col,aros){
 /* los aros del directo se dibujan enteros: en la foto uno viene prendido y con el resplandor pegado */
 if(aros){const k=3,x=e.getContext("2d");let on=null;e.width=W*k;e.height=H*k;x.scale(k,k);
  return v=>{if(v===on)return;on=v;x.clearRect(0,0,W,H);const g=x.createRadialGradient(W/2,H/2,H*.36,W/2,H/2,H*.5);g.addColorStop(0,"#383d3f");g.addColorStop(1,"#383d3f00");x.fillStyle=g;x.fillRect(0,0,W,H);
   x.lineWidth=3.6;x.strokeStyle=v?col:"#c4c8ce";for(const c of aros){x.beginPath();x.arc(c-X,604-Y,12.5,0,7);x.stroke()}e.classList.toggle("on",v)}}
 const im=new Image,x=e.getContext("2d",{willReadFrequently:true}),C=[1,3,5].map(n=>parseInt(col.substr(n,2),16));let D=null,on=null;
 const dibuja=()=>{if(!D)return;const o=x.createImageData(W,H),K=on?C:[196,200,206];
  for(let p=0;p<D.length;p+=4){const a=lim((Math.max(D[p],D[p+1],D[p+2])-82)/110);for(let n=0;n<3;n++)o.data[p+n]=[56,61,63][n]*(1-a)+K[n]*a;o.data[p+3]=255*lim(a*8)}
  x.putImageData(o,0,0);e.classList.toggle("on",on)};
 e.width=W;e.height=H;im.onload=()=>{const k=im.naturalWidth/2576;x.drawImage(im,X*k,Y*k,W*k,H*k,0,0,W,H);D=x.getImageData(0,0,W,H).data;dibuja()};im.src=IM("placa-p");
 return v=>{if(v!==on){on=v;dibuja()}}}
const van=(k,j)=>k==="dm"?S.dm:k==="v48"?S.v48:S[k][j];
/* las luces de los botones sobre una foto de la Focusrite: grises si están apagados, con su color si están activos */
const lucesF=f=>{for(const [k,j,,,,pal] of TEC)pal.forEach(([X,Y,W,H,c],q)=>{const e=document.createElement("canvas");e.className="pal";e.style.cssText=`left:${X/25.76}%;top:${Y/8.3}%;width:${W/25.76}%;height:${H/8.3}%;--c:${c}`;const pinta=letrero(e,[X,Y,W,H],c,k==="dm"&&(q?[1737,1757]:[1601]));f.append(e);HAY.set(e,()=>pinta(van(k,j)===(k==="dm"?q+1:1)));HAY.get(e)()})};
/* el cable de los auriculares que se enchufan adelante de la Focusrite: aparece cuando hace falta */
const VIO="#a78bff",AUR={id:"fono",c:["#8f6bff"],len:600,h:new Float32Array(NH),q:new Int8Array(NH).fill(-1),cometa:0};VIVO_C.set(AUR.c,VIO);
function auricular(f,niv){
 if(TRES){vivos.push(()=>{const j=TK%NH,z=mezcla("fono"),o=S.eng?OI.ida:OI.dir;AUR.h[j]=S.jack?lim(niv()):0;AUR.q[j]=S.jack&&S.fono>.03?deQuien(z,o):-1});return}
 const [k,ay,n,ax]=ENI.f_aur,r=25,w=n*r,d=document.createElement("div"),im=new Image;d.className="jack";im.alt="";im.src="img/conector/f_aur.webp";
 im.style.cssText=`left:${(795-w*ax)/8.66}%;top:${(208.5-w*k*ay)/2.79}%;width:${w/8.66}%`;d.append(im);$(".ench",f).append(d);fluye(d,im,AUR,r,"f_aur",false);
 vivos.push(()=>{const j=TK%NH,z=mezcla("fono"),o=S.eng?OI.ida:OI.dir;AUR.h[j]=S.jack?lim(niv()):0;AUR.q[j]=S.jack&&S.fono>.03?deQuien(z,o):-1});
 /* desenchufados quedan flotando al lado, listos para volver a ponerlos */
 if(modo==="fal"){d.style.opacity=0;HAY.set(d,()=>d.style.opacity=S.jack)}
 else{d.classList.add("ficha");d.style.cssText=`--x:.5%;--y:${3.4*r/2.79}%;--g:5deg;transform-origin:${795/8.66}% ${208.5/2.79}%`;HAY.set(d,()=>d.classList.toggle("fuera",!S.jack))}HAY.get(d)()}
const n1=()=>Math.max(...OI.placa.v.map((v,i)=>v*voz(i))),n2=()=>OI.placa.p*prod();
function aros(f){const col=n=>n>1.1?"#ff4338":n>.05?"#35e07a":"#4a4f5e";[()=>roto()&&n1()>.2?"#ff4338":col(n1()),()=>col(n2())].forEach((fn,k)=>{
 const [x,y,w,h]=AROS[k],a=document.createElement("i"),u=`url(${IM("placa-aro"+(k+1))}) 0 0/100% 100% no-repeat`;a.className="aro";
 a.style.cssText=`left:${x/25.98}%;top:${y/8.37}%;width:${w/25.98}%;height:${h/8.37}%;-webkit-mask:${u};mask:${u}`;f.append(a);vivos.push(()=>a.style.backgroundColor=fn())})}
function girada(f,[X,Y,RX,RY],lado,an,nom,lee,pone){
 let s=$("svg",f);if(!s){s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("viewBox","0 0 2598 837");s.setAttribute("class","rayas");f.append(s)}
 const nu=c=>{const p=document.createElementNS("http://www.w3.org/2000/svg","path");p.setAttribute("fill",c);s.append(p);return p},cu=lado&&nu("#d3d6da"),ta=nu("#f4f6f8");
 const c=control("per val tapa",null,X/25.98,Y/8.37,RX/12.99,nom,lee,pone,(b,v)=>{
  const g=(v*270-135)*Math.PI/180,sn=Math.sin(g),cs=Math.cos(g),P=(r,t)=>[X+RX*(sn*r+cs*t),Y+RY*(-cs*r+sn*t)],A=P(.985,-an),B=P(.985,an),d=l=>"M"+l.map(p=>p.map(q=>q.toFixed(1)).join(" ")).join("L")+"Z";
  ta.setAttribute("d",d([A,B,P(.42,an),P(.42,-an)]));
  /* el costado se ve solo cuando la raya mira para el lado del cilindro */
  if(cu)cu.setAttribute("d",sn*lado[0]/RX-cs*lado[1]/RY>.4?d([A,B,[B[0]+lado[0],B[1]+lado[1]],[A[0]+lado[0],A[1]+lado[1]]]):"")});
 c.style.aspectRatio=RX+"/"+RY;f.append(c)}
/* las 47 perillas del mixer de los conductores: centro de cada una en la foto de 2984x2108 */
const PK={gain:[[201,868.9],[548.6,870.8],[899,870.7],[1258.1,871.7],[1616.8,869.5],[2148.5,870.5]],pan:[[198.2,1047.4],[549.5,1049.3],[896.6,1049.1],[1255.3,1051],[1615.6,1050.7],[1970.5,1051.5]],hi:[[373.4,1051.4],[722.6,1050.2],[1076.5,1051],[1434,1051.9],[1793.1,1050.7],[2149.8,1052.4]],mid:[[372.4,1230.5],[724.3,1230.3],[1077.8,1230.1],[1435,1230.7],[1792.8,1229.4],[2149.1,1230.1]],lo:[[370.5,1408.3],[723,1409.9],[1079.2,1410.7],[1433.1,1409.2],[1792.5,1408.9],[2150.4,1410.3]],aux:[[370.7,1587.7],[722.7,1588.3],[1076.6,1588.9],[1434.1,1588.4],[1793.1,1588.8],[2149.7,1589.2]],eff:[[369.7,1770.8],[722.5,1770.3],[1076,1770.8],[1434.1,1771.2],[1794.8,1771.5],[2151,1770.7]]},PG={dl:[2442.8,1160.9],rp:[2590.5,1161.9],ph:[2507.2,1324.3],as:[2506.9,1547.4],es:[2508.7,1771]};
const NK={gain:["GAIN","r"],pan:["PAN","b"],hi:["HIGH","v"],mid:["MID","v"],lo:["LOW","v"],aux:["AUX","c"],eff:["EFF","a"],dl:["DLAY","a"],rp:["REP","a"],ph:["PHONE","r"],as:["AUX SEND","c"],es:["EFF SEND","a"]};
const deQ=i=>i<5?"el conductor "+(i+1):"el canal 6/7",delQ=i=>i<5?"del conductor "+(i+1):"del canal 6/7";
/* qué hizo la última perilla que se movió */
function cuenta([k,i],v){
 const p=Math.round(v*10),db=Math.round((v-.5)*30),d=(db>0?"+":"")+db+" dB",N=NK[k][0]+(i==null?"":" "+delQ(i));
 if(i===5&&!S.usb)return ["En el 6/7 no hay nada sonando. Poné la música de prueba y movela otra vez.",""];
 switch(k){
  case"gain":return v>.74?[N+": muy alta. Se prende PEAK y el sonido se rompe.","mal"]:v<.2?[N+": muy baja, casi no entra.","mal"]:[N+": "+(v>.54?"entra más fuerte.":v<.46?"entra más bajito.":"en su punto."),"bien"];
  case"pan":return Math.abs(v-.5)<.04?[N+": al medio, se escucha en los dos oídos.","bien"]:[N+": "+(v<.03?"todo a la izquierda.":v>.97?"todo a la derecha.":v<.5?"más a la izquierda.":"más a la derecha."),""];
  case"hi":case"mid":case"lo":{const q={hi:"agudos",mid:"medios",lo:"graves"}[k];return [N+": "+(db?d+", "+(db>0?"más ":"menos ")+q+".":"al medio, no cambia nada."),db?"":"bien"]}
  case"aux":return [N+": "+(v<.03?"no sale por AUX.":p+" de 10 en la salida AUX. No cambia lo que va al vivo."),""];
  case"eff":return v<.03?[N+": en cero, sin eco.","bien"]:S.es<.03?["Hay EFF abierto, pero EFF SEND está en cero: no se escucha el eco.",""]:[N+": eco en "+p+" de 10.",""];
  case"as":return [N+": volumen de toda la salida AUX, "+p+" de 10."+(S.k.aux.some(x=>x>.03)?"":" Abrí el AUX de algún canal para escuchar algo."),""];
  case"ph":return v<.03?["PHONE: en cero. Los auriculares del mixer quedan mudos, pero al vivo sale igual.",""]:["PHONE: volumen de los auriculares del mixer, "+p+" de 10. No cambia lo que va al vivo.",""]}
 const sin=S.k.eff.some(x=>x>.03)?"":" Abrí el EFF de algún canal para escucharlo.";
 return [{dl:"DLAY: el eco vuelve "+(v<.35?"enseguida.":v>.65?"tarde.":"a un ritmo medio."),rp:"REP: "+(v<.1?"se repite una sola vez.":v>.7?"se repite muchas veces.":"se repite algunas veces."),es:v<.03?"EFF SEND: en cero, ninguna voz tiene eco.":"EFF SEND: volumen general del eco, "+p+" de 10."}[k]+sin,""]}
function tablero(f,oye){
 const una=(k,i,[x,y],lee,pone)=>{const c=control("per val kn","aguja-"+NK[k][1],x/29.84,y/21.08,3.2,NK[k][0]+(i==null?" general":i<5?" del canal "+(i+1):" del canal 6/7"),lee,v=>{
   pone(v);S.ult=[k,i];if(modo!=="fal"){if(i!=null&&i<5)VIVO.fijo=i;
    /* se pasa solo a la salida donde esa perilla se nota */
    oye(k==="aux"||k==="as"?"aux":k==="ph"?"fon":OIDO==="aux"&&!["gain","hi","mid","lo"].includes(k)?"main":OIDO)}},(b,v)=>b.firstChild.style.transform=`rotate(${v*300-150}deg)`);f.append(c)};
 for(const k in PK)PK[k].forEach((c,i)=>una(k,i,c,()=>S.k[k][i],v=>S.k[k][i]=v));
 for(const k in PG)una(k,null,PG[k],()=>S[k],v=>S[k]=v)}
/* las 20 perillas del mixer del sonidista: centro de cada una en la foto de 2472x2544 */
const UK={gain:[[318.5,1033.8],[757.5,1034.5],[1189.5,1035.4]],pan:[[539.5,1034.1],[976,1034.9],[1186,1767.5]],hi:[[312,1269.1],[749.5,1272.8],[1188,1275]],mid:[[312,1512.1],[751.5,1513.7]],lo:[[312,1763],[751,1764.5],[1186.5,1515.6]],fx:[[312,2009.3],[750.5,2011.2],[1184.5,2011.6]]},UG={pa:[1637.5,1904.2],le:[1637.5,2119.3],uf:[1900.5,2119.7]};
const UN={gain:["GAIN","r"],pan:["PAN","b"],hi:["HIGH","v"],mid:["MID","v"],lo:["LOW","v"],fx:["AUX/FX","n"],pa:["PARAMETER","n"],le:["LEVEL del FX","n"],uf:["PHONES","r"]};
function cuentaU([k,i],v){
 const p=Math.round(v*10),db=Math.round((v-.5)*30),N=UN[k][0]+(i==null?"":[" del sonidista"," del canal 2"," del canal 3/4"][i]);
 if(i&&!S.us[i])return ["En el "+["","2","3/4"][i]+" no hay nada sonando. Poné la música de prueba y movela otra vez.",""];
 switch(k){
  case"gain":return v>.74?[N+": muy alta. Se prende PEAK y el sonido se rompe.","mal"]:v<.2?[N+": muy baja, casi no entra.","mal"]:[N+": "+(v>.54?"entra más fuerte.":v<.46?"entra más bajito.":"en su punto."),"bien"];
  case"pan":return Math.abs(v-.5)<.04?[N+": al medio, se escucha en los dos oídos.","bien"]:[N+": "+(v<.03?"todo a la izquierda.":v>.97?"todo a la derecha.":v<.5?"más a la izquierda.":"más a la derecha."),""];
  case"hi":case"mid":case"lo":{const q={hi:"agudos",mid:"medios",lo:"graves"}[k];return [N+": "+(db?(db>0?"+":"")+db+" dB, "+(db>0?"más ":"menos ")+q+".":"al medio, no cambia nada."),db?"":"bien"]}
  case"fx":return v<.03?[N+": en cero, sin efecto.","bien"]:OIDO==="uaux"?[N+": "+p+" de 10 en la salida AUX.",""]:S.le<.03?["Hay AUX/FX abierto, pero el LEVEL del FX está en cero: no se escucha el efecto.",""]:[N+": efecto en "+p+" de 10.",""];
  case"uf":return v<.03?["PHONES: en cero. Los auriculares del mixer quedan mudos, pero al vivo sale igual.",""]:["PHONES: volumen de los auriculares del mixer, "+p+" de 10. No cambia lo que va al vivo.",""]}
 return [(k==="pa"?"PARAMETER: el efecto "+(v<.1?"se corta enseguida.":v>.7?"dura mucho.":"dura un poco."):v<.03?"LEVEL del FX: en cero, no hay efecto en ningún canal.":"LEVEL del FX: volumen del efecto, "+p+" de 10.")+(S.u.fx.some(x=>x>.03)?"":" Abrí el AUX/FX de algún canal para escucharlo."),""]}
function tableroU(f,oye){
 const una=(k,i,[x,y],lee,pone)=>f.append(control("per val kn hu","perno-"+UN[k][1],x/24.72,y/25.44,4.05,UN[k][0]+(i==null?"":[" del canal 1"," del canal 2"," del canal 3/4"][i]),lee,v=>{
   pone(v);S.ult=[k,i];if(modo!=="fal")oye(k==="uf"?"ufon":OIDO==="aire"||OIDO==="uaux"&&(i==null||k==="pan")?"umain":OIDO)},(b,v)=>b.firstChild.style.transform=`rotate(${v*280-140}deg)`));
 for(const k in UK)UK[k].forEach((c,i)=>una(k,i,c,()=>S.u[k][i],v=>S.u[k][i]=v));
 for(const k in UG)una(k,null,UG[k],()=>S[k],v=>S[k]=v)}
const des=(f,img,x,nom,lee,pone)=>f.append(control("fad",img,x/29.84,50,3.42,nom,lee,v=>{S.ult=null;pone(v)},(b,v)=>b.style.top=(633-186*v)/7.31+"%",b=>b.parentNode.clientHeight*186/731));
const led=(f,x,y,c,fn)=>{const i=document.createElement("i");i.className="led";i.style.cssText=`left:${x}%;top:${y}%;--c:${c}`;f.append(i);vivos.push(()=>i.style.opacity=fn()?1:0)};
/* el borde de color sobre una parte de la foto. fn: de quién es la voz que entra ahí, o -1 */
const tira=(f,[a,b],[c,d],W,H,fn,niv)=>{const e=document.createElement("i");e.className="tira";e.style.cssText=`left:${a/W*100}%;width:${(b-a)/W*100}%;top:${c/H*100}%;height:${(d-c)/H*100}%`;f.append(e);
 vivos.push(()=>{const q=fn();e.classList.toggle("si",q>=0);if(q>=0)e.style.setProperty("--c",TV[q]);e.style.setProperty("--l",niv().toFixed(2))})};
const barras=l=>`<div class="barras">${l.map(([n])=>`<span>${n}</span><div><i></i><b></b></div>`).join("")}</div>`;
/* sube rápido, baja despacio y deja marcado el pico, como un medidor de verdad */
/* en los mixers: la barra del canal es lo que entra. Si por la salida elegida no llega a salir, queda en gris */
const noSale=(r,out,l)=>{const d=$$(".barras div",r),s=$$(".barras span",r);d[l.length].classList.add("fin");s[l.length].classList.add("fin");
 vivos.push(()=>{const z=mezcla(out());l.forEach((f,i)=>{const c=f(z)<.02;if(d[i].cor!==c){d[i].cor=c;d[i].classList.toggle("nosale",c);s[i].classList.toggle("nosale",c)}})})};
const mueve=(r,l)=>$$(".barras div",r).forEach((d,k)=>{const i=d.firstChild,b=d.lastChild;let s=0,p=0,v=0,ul="";vivos.push(()=>v=lim(l[k][1]()));
 cada.push((t,dt)=>{s+=(v-s)*(1-Math.exp(-dt/(v>s?28:130)));p=Math.max(p-dt*.00033,s);const q=(s*100).toFixed(1)+(p*100).toFixed(1);if(q===ul)return;ul=q;d.style.setProperty("--n",(s*100).toFixed(1)+"%");d.style.setProperty("--p",(p*100).toFixed(1)+"%");b.style.opacity=p>.02?.85:0})});
const suma=(z,w)=>{const n=nivel(z,w);return Math.max(n.voz*.75,n.mus*.9,n.efe*.9,n.cha*.8,n.win*.9)};
const Lo=["Conductor 1","Conductor 2","Conductor 3","Conductor 4","Conductor 5"];
const dice=(r,fn)=>{const d=$(".dice",r);HAY.set(d,()=>{const [t,c]=avisoFicha(fn);if(d.dataset.t!==t){d.dataset.t=t;const e=document.createElement("span");e.textContent=t;d.replaceChildren(e)}d.className="dice "+(c||"")});HAY.get(d)()};
const guia=(s,t)=>`<a href="./#guia/${s}">${t}</a>`;

/* ---------- la PC del stream por dentro ----------
   m: marca y modelo. Está vacío hasta anotarlo en la PC del stream; al completarlo aparece solo en la página. */
const COMP=[
 {n:"Procesador",m:"",q:"Lleva todo lo que está abierto a la vez: OBS, Matrix, Sonar y las ventanas del programa.",x:"Si no da abasto, OBS avisa que la codificación está sobrecargada y la imagen va a los saltos."},
 {n:"Placa de video",m:"",q:"Arma cada escena de OBS y comprime el video con NVENC, así el procesador queda más libre.",x:"Si está al límite, OBS pierde cuadros aunque internet ande bien."},
 {n:"Memoria RAM",m:"",q:"Tiene a mano lo que cada programa está usando en ese momento.",x:"Si se llena, todo se pone lento. Cerrá lo que no haga falta antes de salir al aire."},
 {n:"Disco",m:"",q:"Guarda las grabaciones, los videos y las imágenes de las escenas.",x:"Si se queda sin lugar, la grabación se corta. Mirá el espacio libre antes de empezar."},
 {n:"Placa de red",m:"",q:"Sube el vivo a internet y conecta la PC con la notebook del sonidista.",x:"Si la subida no alcanza, el vivo se corta o baja de calidad."},
 {n:"Puertos USB",m:"",q:"Por ahí entran la Focusrite y las cámaras.",x:"Si una cámara se ve negra o la Focusrite no aparece, desconectá ese cable y volvé a conectarlo."}];
function componentes(d){
 d.innerHTML=`<h3>Qué tiene adentro</h3><div class="comp">${COMP.map((c,i)=>`<div><button aria-expanded="false" aria-controls="co${i}"><b>${c.n}</b>${c.m?`<span>${c.m}</span>`:""}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><div class="ab" id="co${i}"><div><p>${c.q}</p><p class="nota">${c.x}</p></div></div></div>`).join("")}</div>${COMP.some(c=>!c.m)?`<p class="nota">A completar: la marca y el modelo de cada pieza, que hay que mirar en la PC del stream.</p>`:""}`;
 const L=$$(".comp>div",d);L.forEach(e=>$("button",e).onclick=()=>{const v=!e.classList.contains("si");L.forEach(o=>{const s=o===e&&v;o.classList.toggle("si",s);$("button",o).setAttribute("aria-expanded",s)})})}

/* ---------- qué hace cada equipo ---------- */
const G={
mics:{t:"Micrófonos",pf:0,n:"Micrófonos de los conductores",f:"mic",c:"Uno por conductor",e:["m0","m1","m2","m3","m4","mixer"],s:["m0","m1","m2","m3","m4"],co:["v0","v1","v2","v3","v4"],o:"aire",
 h:`<p>Son cinco y cada uno va con su cable de micrófono (XLR) a un canal del mixer. Acercá o alejá al conductor 1 y mirá cómo cambia su voz.</p>
 <div class="mesa nuevo"><canvas id="cerca" style="height:190px;touch-action:none;cursor:grab" tabindex="0" role="slider" aria-label="Distancia del conductor 1 al micrófono" aria-valuemin="0" aria-valuemax="100"></canvas></div><div class="dice"></div>`+barras([["Voz del conductor 1"]]),
 i(r){if(modo==="ver")VIVO.fijo=0;cercania($("#cerca",r));MANDOS.push({nom:"Distancia del conductor 1",lee:()=>S.dist[0],da:v=>{S.dist[0]=lim(v);cambia()},nor:.5});mueve(r,[["",()=>VIVO.v[0]*boca(S.dist[0])*.75]]);salida(r,()=>({e:VIVO.v[0]*.75,s:VIVO.v[0]*boca(S.dist[0])*.75,q:0,r:VIVO.v[0]*boca(S.dist[0])>1.3}));
  dice(r,()=>S.dist[0]<.34?["Muy lejos: la voz llega bajita y se pierde.","mal"]:S.dist[0]>.78?["Muy pegado: suena mucho más fuerte que los demás.","mal"]:["Buena distancia: la voz llega clara y pareja.","bien"])}},
mixer:{t:"Mixer",pf:0,n:"Mixer de los conductores",f:"mixer-m",c:"Junta los cinco micrófonos",e:["mixer","m0","m1","m2","m3","m4","placa"],s:["mixer"],co:["v0","v1","v2","v3","v4","mix"],o:"aire",
 h:`<p>Junta las cinco voces en una sola señal. Cada palanca blanca es el volumen de un conductor y la roja, el de todos juntos. Las perillas también andan: girá una y escuchá qué cambia.</p><div class="mesa nuevo ancha"><div class="foto"><img src="${IM("mixer")}" alt="Mixer de siete canales"></div></div><p class="nota desl">Deslizá la foto hacia el costado para ver todo el mixer.</p><div class="dice"></div><div class="salidas" role="group" aria-label="Qué salida del mixer escuchar"><span>Salida</span>${[["main",`MAIN<span class="larga">, lo que va al vivo</span>`],["fon","PHONES"],["aux","AUX"]].map(([k,t])=>`<button class="bot g" data-o="${k}">${t}</button>`).join("")}<button class="bot g solo" hidden>Que hablen todos</button></div><button class="bot g" id="mus67"></button>`+barras([...Lo.map((x,i)=>[`<em class="pt" style="--t:${TV[i]}"></em>`+x]),["Canal 6/7"],['<em class="sal"></em>']])+`<p class="nota">En la sala no hay nada enchufado en AUX ni en el 6/7: acá podés probarlos igual.</p>`,
 i(r){const f=$(".foto",r);
  COL.forEach((c,i)=>tira(f,c,COLY,1035,731,()=>OI.mixer.q===i?i:-1,()=>OI.mixer.v[i]));
  [189,541,894,1250,1608].forEach((x,i)=>{des(f,"fader",x,"Volumen del conductor "+(i+1),()=>S.fad[i],v=>S.fad[i]=v);led(f,[112.4,235,358,481.7,605.9][i]/10.35,652.5/7.31,"#ff4338",()=>OI.mixer.v[i]*capta(i)>1.05)});des(f,"fader",1966,"Volumen del canal 6/7",()=>S.f6,v=>S.f6=v);led(f,729/10.35,652.5/7.31,"#ff4338",()=>S.usb&&VIVO.mus*gan(S.k.gain[5])>1.05);
  des(f,"fader-r",2326.5,"Volumen de todos",()=>S.main,v=>S.main=v);
  const t=()=>Math.max(...OI.mixer.v.map((v,i)=>v*mesa(i)),usb()*VIVO.mus);
  /* el medidor tiene una columna por lado: PAN las separa */
  const lado=d=>Math.max(...OI.mixer.v.map((v,i)=>v*mesa(i)*Math.min(1,2*(d?S.k.pan[i]:1-S.k.pan[i]))),usb()*VIVO.mus*Math.min(1,2*(d?S.k.pan[5]:1-S.k.pan[5])));
  const sale=()=>{const n=nivel(mezcla(["fon","aux"].includes(OIDO)?OIDO:"main"),{...OI.mixer,mus:VIVO.mus});return Math.max(n.voz,n.mus)*.75},so=$(".salidas .solo",r);HAY.set("solo",()=>{so.hidden=VIVO.fijo==null||modo==="fal"});HAY.get("solo")();so.onclick=()=>{VIVO.fijo=null;HAY.get("solo")()};
  const oye=o=>{if(o!==OIDO){OIDO=o;HAY.get("oy")?.()}$(".sal",r).textContent="Sale por "+({fon:"PHONES",aux:"AUX"}[OIDO]||"MAIN");$$("[data-o]",r).forEach(b=>{b.classList.toggle("on",b.dataset.o===OIDO);b.setAttribute("aria-pressed",b.dataset.o===OIDO)})};oye(OIDO);
  tablero(f,oye);const sa=$(".salidas",r),mb=$("#mus67",r);sa.hidden=modo==="fal";
  $$("[data-o]",r).forEach(b=>b.onclick=()=>{S.ult=null;oye(b.dataset.o);cambia()});mb.onclick=()=>{S.usb=+!S.usb;S.ult=null;if(S.usb&&OIDO==="aux"&&modo!=="fal")oye("main");cambia()};
  HAY.set(mb,()=>{mb.textContent=S.usb?"Sacar la música del 6/7":"Poner música de prueba en el 6/7";mb.classList.toggle("on",!!S.usb)});HAY.get(mb)();if(modo!=="fal")oye("main");
  for(const [x,d] of [[843,0],[896.8,1]])[[368.9,.12,"#35e07a"],[353.2,.3,"#35e07a"],[338.1,.5,"#35e07a"],[321.9,.85,"#ffd23d"],[306.2,1.05,"#ff4338"]].forEach(([y,u,c])=>led(f,x/10.35,y/7.31,c,()=>lado(d)>u));
  noSale(r,()=>["fon","aux"].includes(OIDO)?OIDO:"main",[...Lo.map((_,i)=>z=>z.voz[i]),z=>z.usb||+!S.usb]);
  mueve(r,[...Lo.map((_,i)=>["",()=>OI.mixer.v[i]*capta(i)*fader(S.fad[i])*.75]),["",()=>S.usb*VIVO.mus*gan(S.k.gain[5])*fader(S.f6)*.75],["",sale]]);
  salida(r,()=>{const A=OI.mixer,i=A.q,v=i>=0&&i<5,k=v?i:5;return {e:v?A.v[i]*.75:S.usb*VIVO.mus*.75,s:sale(),q:v&&A.v[i]>.05?i:-1,r:v?A.v[i]*capta(i)>1.05||t()>1.45:S.usb&&VIVO.mus*gan(S.k.gain[5])>1.05,eco:OIDO==="aux"?0:S.k.eff[k]*S.es*1.2,rep:S.rp*.82,dem:Math.max(2,Math.round((.06+S.dl*.54)*30)),t:[S.k.lo[k],S.k.mid[k],S.k.hi[k]].map(eq)}});
  ALEL=n=>{const m=/(?:conductor|canal) (\d)$/.exec(n);if(modo!=="fal")VIVO.fijo=m?m[1]-1:null;HAY.get("solo")?.()};
  dice(r,()=>{if(S.ult){const [k,i]=S.ult;return cuenta(S.ult,i==null?S[k]:S.k[k][i])}const b=S.fad.findIndex(v=>v<.12),a=S.fad.findIndex(v=>v>.9);return S.main<.12?["Con la palanca roja abajo no se escucha a nadie de la mesa.","mal"]:b>=0?[`Al conductor ${b+1} no se lo escucha: su palanca está abajo.`,"mal"]:S.main>.92?["Todo junto está muy fuerte y puede saturar.","mal"]:a>=0?[`El conductor ${a+1} tapa a los demás.`,"mal"]:S.main<.55?["Todos se escuchan bajito: la palanca roja está baja.","mal"]:S.fad.some(v=>v<.55)?[`Al conductor ${S.fad.findIndex(v=>v<.55)+1} se lo escucha más bajito que a los demás.`,"mal"]:(()=>{const g=S.k.gain.slice(0,5),x=g.findIndex(v=>v<.3),y=g.findIndex(v=>v>.7),e=S.k.eff.slice(0,5).findIndex(v=>v>.3);return x>=0?[`Al conductor ${x+1} se lo escucha más bajito que a los demás.`,"mal"]:y>=0?[`El conductor ${y+1} entra demasiado fuerte.`,"mal"]:e>=0?[`La voz del conductor ${e+1} sale con eco.`,"mal"]:["Todos se escuchan parejos.","bien"]})()})}},
placa:{t:"Focusrite",pf:0,n:"Focusrite",f:"placa",c:"La interfaz de audio",e:["placa","mixer","mc4u","amp0","pc"],s:["placa"],co:["mix","n2","usb","ida"],o:0,
 h:`<p>Convierte el sonido de los equipos en algo que la PC entiende, y hace el camino de vuelta hacia los auriculares. La entrada 1 es el mixer de los conductores y la 2, el del sonidista.</p><div class="mesa nuevo"><div class="foto"><img src="${IM("placa-p")}" alt="Interfaz de audio Focusrite de dos entradas"></div></div><div class="dice"></div>`+barras([...["1","2"].map(n=>[`Ent<u class="larga">rada</u><u class="corta">.</u> ${n}`]),...["Cond","Aur"].flatMap(p=>["izq.","der."].map(o=>[`${p}<u class="larga">${p==="Cond"?"uctores":"icular"}</u><u class="corta">.</u> ${o}`]))])+`<h3>El botón directo</h3><p>Pasa el micrófono derecho a los auriculares, sin dar la vuelta por la PC. Sirve para saber si una falla está en los equipos o en los programas.</p><button class="bot g luz" id="dm" style="--c:#2ff08a"></button><button class="bot g luz" id="jk" style="--c:${VIO}"></button><button class="bot g" id="eng"></button>${TEC.map(([k,j,n])=>k==="dm"?"":`<button class="bot g luz tec" data-k="${k}" data-j="${j}" style="--c:${k==="air"?"#ffc62e":"#ff4a3d"}">${n}${j<0?"":" "+(j+1)}</button>`).join("")}`,
 i(r){let ult=null,g0="";const po=()=>[S.g1,S.g2,S.mon,S.fono,S.jack].join(),f=$(".foto",r);ENT.forEach((c,i)=>tira(f,c,ENTY,866,279,()=>entra(i),()=>nEntra(i)));aros(f);
  girada(f,[611,431,81.7,74.5],[18,-46],.055,"Ganancia de la entrada 1",()=>S.g1,v=>S.g1=v);girada(f,[1362,432.7,80.3,73],[-5,-47],.055,"Ganancia de la entrada 2",()=>S.g2,v=>S.g2=v);girada(f,[2071.5,594,191.5,180],null,.03,"Volumen de los conductores",()=>S.mon,v=>{S.mon=v;if(S.jack){ult=["mon"];g0=po()}});girada(f,[2431.5,430.6,80,76],null,.07,"Volumen de auriculares",()=>S.fono,v=>{S.fono=v;S.jack=1;ult=["fono"];g0=po()});
  /* los botones: la palabra o el dibujo se prende en la foto y abajo se cuenta qué cambió */
  const toca=(k,j)=>{if(k==="jack"&&!S.jack)elige(MANDOS[3]);if(k==="dm")S.dm=(S.dm+1)%3;else if(k==="v48")S.v48=+!S.v48;else if(k==="eng"||k==="jack")S[k]=+!S[k];else S[k][j]=+!S[k][j];ult=[k,j];g0=po();$(".nuevo",r)?.classList.remove("nuevo");cambia()};
  lucesF(f);
  for(const [k,j,n,x,y] of TEC){
   const b=document.createElement("button");b.className="tecla";b.setAttribute("aria-label",n+(j<0?"":" de la entrada "+(j+1)));b.style.cssText=`left:${x/25.76}%;top:${y/8.3}%`;b.onclick=e=>{e.stopPropagation();toca(k,j)};f.append(b);HAY.set(b,()=>b.setAttribute("aria-pressed",!!van(k,j)));HAY.get(b)()}
  $$(".tec",r).forEach(b=>{const k=b.dataset.k,j=+b.dataset.j;b.onclick=()=>toca(k,j);HAY.set(b,()=>b.classList.toggle("on",!!van(k,j)));HAY.get(b)()});
  {const d=$("#dm",r),m=$("#eng",r);d.onclick=()=>toca("dm",-1);m.onclick=()=>toca("eng",-1);m.hidden=modo==="fal";HAY.set(d,()=>{d.textContent="Directo: "+["apagado","mono","estéreo"][S.dm];d.classList.toggle("on",!!S.dm);m.textContent=S.eng?"Probar con Matrix caído":"Volver a prender Matrix"});HAY.get(d)()}
  /* qué llega a cada oído: en estéreo, la entrada 1 va al izquierdo y la 2 al derecho, y lo que manda Matrix va a los dos */
  const oido=(d,sal=0)=>{const w=S.eng?OI.ida:OI.dir,z=mezcla(sal),pc=S.eng&&S.cx[0][0]?S.dm===2?.55:1:0,e=[Math.max(...z.voz.map((x,i)=>x*w.v[i])),z.prod*w.p].map((v,j)=>S.dm===1||S.dm===2&&j===d?v:v*pc),n=nivel(z,w);return Math.max(e[0]*.75,e[1]*.75,n.cha*.75,n.mus*.9,n.efe*.75,Math.min(1.5,z.sis)*.1)};
  /* los auriculares de adelante: al enchufarlos se escucha por ahí */
  {const b=document.createElement("button"),k=$("#jk",r);b.className="tecla";b.setAttribute("aria-label","Salida de auriculares");b.style.cssText="left:91.8%;top:74.8%";b.onclick=e=>{e.stopPropagation();toca("jack",-1)};k.onclick=()=>toca("jack",-1);f.append(b);auricular(f,()=>Math.max(oido(0,"fono"),oido(1,"fono")));
   const ba=[$$(".barras span",r),$$(".barras div",r)].flatMap(l=>[...l].slice(4));let ya=null;
   HAY.set(k,()=>{/* se puede tocar el agujero o la ficha */b.style.top=S.jack?"88%":"130%";b.style.height=S.jack?"52%":"135%";k.innerHTML=S.jack?'Auriculares enchufados':'Probar&nbsp;<span class="larga">salida de&nbsp;</span>auriculares';k.classList.toggle("on",!!S.jack);for(const e of [k,b])e.setAttribute("aria-pressed",!!S.jack);for(const e of ba)e.style.display=S.jack?"":"none";
    if(ya!==S.jack){ya=S.jack;if(modo!=="fal"){OIDO=ya?"fono":0;ajusta();HAY.get("oy")?.()}}});HAY.get(k)()}
  mueve(r,[["",()=>Math.max(n1()*.75,S.inst[0]*S.g1*.24)],["",()=>Math.max(n2()*.75,S.inst[1]*S.g2*.24)],["",()=>oido(0)],["",()=>oido(1)],["",()=>oido(0,"fono")],["",()=>oido(1,"fono")]]);
  salida(r,()=>{const A=OI.placa,q=A.q,l=q>=0&&q<5;const j=+(q===5),v=l?n1():n2(),so=S.inst[j]*[S.g1,S.g2][j]*(.2+.12*Math.random());return {e:(l?A.v[q]*mesa(q):A.p*suyo(0)*fader(S.mm))*.75,s:Math.max(v*.75,so),q:v>.05?q:-1,r:v>.2&&(l?roto():S.inst[1]&&S.g2>.2),t:[0,0,S.air[j]*8]}});
  const cuentaT=([k,j])=>{
   if(k==="mon")return S.mon<.1?["La perilla grande está en cero: los conductores no escuchan nada. En los auriculares de adelante se sigue escuchando igual.","mal"]:["La perilla grande cambia lo que sale por atrás, para los conductores. En los auriculares de adelante no cambia nada.",""];
   if(k==="jack"||k==="fono")return !S.jack?["Auriculares desenchufados: volvés a escuchar lo que sale por atrás, como los conductores.",""]:S.fono<.03?["La perilla chica está en cero: en estos auriculares no se escucha nada. Los conductores siguen escuchando igual.","mal"]:k==="jack"?["Auriculares enchufados adelante: ahora escuchás por ahí. Su volumen es la perilla chica.","bien"]:["La perilla chica cambia solo los auriculares enchufados adelante. A los conductores no les cambia nada.","bien"];
   const p=k==="dm"?S.dm:k==="v48"?S.v48:k==="eng"?S.eng:S[k][j];
   if(k==="v48")return p?["48V prendido: la luz se pone roja, pero no cambia nada. En las entradas hay mixers, y no necesitan esa corriente.",""]:["48V apagado. Con mixers enchufados da lo mismo.","bien"];
   if(k==="inst")return p?[`INST prendido: ${j?"el sonidista entra":"los conductores entran"} fortísimo, con la voz rota y con ruido. Es para enchufar una guitarra, no un mixer.`,"mal"]:[`INST apagado en la entrada ${j+1}: así tiene que estar.`,"bien"];
   if(k==="air")return p?[`AIR prendido: ${j?"el sonidista suena":"los conductores suenan"} con más brillo en los agudos. También se nota más el ruido de fondo.`,""]:[`AIR apagado en la entrada ${j+1}: la voz queda natural.`,"bien"];
   if(!S.eng&&!S.dm)return ["Con Matrix caído nadie se escucha en los auriculares. Prendé el directo y fijate qué pasa.","mal"];
   if(k==="eng")return S.eng?["Matrix anda de nuevo: las voces van a la PC y vuelven.","bien"]:["Matrix está caído y se escucha igual, por el directo. Entonces los equipos andan bien.","bien"];
   return [["Directo apagado: las voces van a la PC y vuelven por Matrix.",""],["Directo en mono: lo que entra va derecho a los auriculares, a los dos oídos."+(S.eng?" Como Matrix también lo manda, se escucha doble.":""),S.eng?"":"bien"],["Directo en estéreo: los conductores van al oído izquierdo y el sonidista, al derecho."+(S.eng?" Con Matrix caído se nota más.":""),""]][S.dm]};
  dice(r,()=>ult&&g0===po()?cuentaT(ult):S.inst[0]||S.inst[1]?cuentaT(["inst",S.inst[0]?0:1]):roto()?["La entrada 1 está pasada: el aro rojo avisa que la voz se rompe.","mal"]:S.g1<.15?["La entrada 1 está cerrada: no entra ningún conductor.","mal"]:S.g2<.15?["La entrada 2 está cerrada: no entra el sonidista.","mal"]:S.mon<.1?["La perilla grande está en cero: los conductores quedan mudos.","mal"]:modo==="fal"&&S.dm&&S.eng?["Las voces les llegan a los conductores por dos caminos.","mal"]:["Aros en verde: el sonido entra bien.","bien"])}},
amps:{t:"Auriculares y amplificador",pf:0,n:"Amplificador y auriculares",f:"amp8",c:"Reparte el sonido a los cinco conductores",e:["amp0","a0","a1","a2","a3","a4","placa"],s:["amp0"],co:["ida","o0","o1","o2","o3","o4"],o:0,
 h:`<p>El sonido sale de la Focusrite por un solo cable. El amplificador lo reparte, y cada perilla es el volumen de un conductor.</p><div class="mesa nuevo am"><div class="foto"><img src="${IM("amp8-b")}" alt="Amplificador de auriculares"></div><div class="quien" style="padding:0 5% 0 9.8%">${Lo.map((_,i)=>`<span>Cond. ${i+1}</span>`).join("")}<span>Libre</span><span>Libre</span><span>Libre</span></div></div><p class="nota">Tiene ocho salidas. Acá se usan cinco, una por conductor.</p><div class="dice"></div>`+barras(Lo.map(x=>[x])),
 i(r){let libre=0;for(let i=0;i<8;i++)perilla($(".foto",r),"amp8-p",(283.1+i*200.4)/18.8,472/6,96/18.8,i<5?"Volumen del conductor "+(i+1):"Volumen de la salida libre "+(i+1),()=>S.amp[i],v=>{S.amp[i]=v;libre=i<5?0:i+1},0);
  mueve(r,Lo.map((_,i)=>["",()=>suma(mezcla(i),OI.amp0)]));let cu=0;ALEL=n=>{const k=(/(\d)$/.exec(n)?.[1]||1)-1;libre=k<5?0:k+1;HAY.get($(".dice",r))?.();if(k>4)return;cu=k;if(modo!=="fal"){OIDO=cu;ajusta();HAY.get("oy")?.()}};
  salida(r,()=>{/* una salida libre suena igual que la del conductor 1, con su propia perilla */if(libre){const con=v=>{const b=S.amp[0];S.amp[0]=v;const n=suma(mezcla(0),OI.amp0);S.amp[0]=b;return n};return {e:con(.6),s:con(S.amp[libre-1]),q:deQuien(mezcla(0),OI.amp0)}}const a=S.amp[cu],s=suma(mezcla(cu),OI.amp0);S.amp[cu]=.6;const e=suma(mezcla(cu),OI.amp0);S.amp[cu]=a;return {e,s,q:deQuien(mezcla(cu),OI.amp0)}});
  dice(r,()=>{if(libre)return[`La salida ${libre} está libre: no tiene auriculares enchufados. Moverla no le cambia nada a nadie.`,""];const L=S.amp.slice(0,5),n=L.findIndex(v=>v<.08),b=L.findIndex(v=>v<.25);return n<0&&b>=0?[`El conductor ${b+1} se escucha muy bajito en los auriculares.`,"mal"]:n>=0?[`El conductor ${n+1} no escucha nada, y los demás siguen igual.`,"mal"]:["Cada uno se escucha a sí mismo y a los demás.","bien"]})}},
prod:{t:"Mixer del sonidista",pf:0,n:"Micrófono y mixer del sonidista",f:"hugel-m",c:"Para cuando el sonidista habla al aire",e:["mc4u","mprod","placa"],s:["mc4u","mprod"],co:["n1","n2"],o:"aire",
 h:`<p>El sonidista tiene su mixer aparte. Así ajusta su volumen sin tocar el de los conductores, y entra por la segunda entrada de la Focusrite. Su micrófono va en el canal 1 y la palanca roja es la general. Las perillas también andan: girá una y escuchá qué cambia.</p><div class="mesa nuevo ancha hu"><div class="foto"><img src="${IM("hugel")}" alt="Mixer Hügel MQ04 de cuatro canales"></div></div><p class="nota desl">Deslizá la foto hacia el costado para ver todo el mixer.</p><div class="dice"></div><div class="salidas" role="group" aria-label="Qué escuchar"><span>Salida</span>${[["umain","MAIN"],["ufon","PHONES"],["uaux","AUX"],["aire","El vivo, con la mesa"]].map(([k,t])=>`<button class="bot g" data-o="${k}">${t}</button>`).join("")}</div><div class="salidas">${[1,2].map(i=>`<button class="bot g" data-m="${i}"></button>`).join("")}</div>`+barras([["Sonidista"],["Canal 2"],["Canal 3/4"],['<em class="sal"></em>'],["Conductores, al vivo"]])+`<p class="nota">La música en el 2 y en el 3/4 es solo para probar. De los 16 efectos que trae, acá suena un eco.</p>`,
 i(r){const f=$(".foto",r),A=OI.placa,mu=()=>VIVO.mus,en=i=>(i?S.us[i]*mu():A.p)*gan(S.u.gain[i]);
  const pal=(img,x,w,nom,lee,pone)=>f.append(control("fad",img,x/24.72,50,w,nom,lee,v=>{S.ult=null;pone(v)},(b,v)=>b.style.top=(1090-362*v)/13.38+"%",b=>b.parentNode.clientHeight*362/1338));
  pal("hugel-f",544.5,5.46,"Volumen del sonidista, canal 1",()=>S.mc,v=>S.mc=v);pal("hugel-f",975.5,5.46,"Volumen del canal 2",()=>S.m2,v=>S.m2=v);pal("hugel-f",1414,5.46,"Volumen del canal 3/4",()=>S.m3,v=>S.m3=v);pal("hugel-fr",2174.5,5.3,"Volumen general del mixer",()=>S.mm,v=>S.mm=v);
  [264.5,701.6,1135.5].forEach((x,i)=>led(f,x/24.72,2187.6/25.44,"#ff4338",()=>en(i)>1.05));
  const lado=d=>Math.max(...[0,1,2].map(i=>(i?mu():A.p)*suyo(i)*Math.min(1,2*(d?S.u.pan[i]:1-S.u.pan[i]))))*fader(S.mm);
  for(const [x,d] of [[1817.7,0],[1979,1]])[[1969.8,.12,"#35e07a"],[1913.3,.3,"#35e07a"],[1855.3,.5,"#35e07a"],[1798.8,.85,"#ffd23d"],[1742.4,1.05,"#ff4338"]].forEach(([y,u,c])=>led(f,x/24.72,y/25.44,c,()=>lado(d)>u));
  const sale=()=>{const n=nivel(mezcla(["ufon","uaux"].includes(OIDO)?OIDO:"umain"),{...A,mus:mu()});return Math.max(n.voz,n.mus)*.75};
  const oye=o=>{if(o!==OIDO){OIDO=o;HAY.get("oy")?.()}$(".sal",r).textContent="Sale por "+({ufon:"PHONES",uaux:"AUX"}[o]||"MAIN");if(modo!=="fal"){const v=o==="aire";VIVO.fijo=v?null:5;VIVO.pref=v?5:null}$$("[data-o]",r).forEach(b=>{b.classList.toggle("on",b.dataset.o===OIDO);b.setAttribute("aria-pressed",b.dataset.o===OIDO)})};
  tableroU(f,oye);$(".salidas",r).hidden=modo==="fal";
  $$("[data-o]",r).forEach(b=>b.onclick=()=>{S.ult=null;oye(b.dataset.o);cambia()});
  $$("[data-m]",r).forEach(b=>{const i=+b.dataset.m;b.onclick=()=>{S.us[i]=+!S.us[i];S.ult=null;if(S.us[i]&&OIDO==="uaux"&&modo!=="fal")oye("umain");cambia()};
   HAY.set(b,()=>{b.textContent=(S.us[i]?"Sacar la música del ":"Poner música en el ")+["","2","3/4"][i];b.classList.toggle("on",!!S.us[i])});HAY.get(b)()});
  oye(modo!=="fal"?"umain":OIDO);
  noSale(r,()=>["ufon","uaux"].includes(OIDO)?OIDO:"umain",[z=>z.prod,z=>z.m[0]||+!S.us[1],z=>z.m[1]||+!S.us[2]]);
  mueve(r,[...[0,1,2].map(i=>["",()=>(i?mu():A.p)*suyo(i)*.75]),["",sale],["",()=>Math.max(...A.v.map((v,i)=>v*voz(i)))*.75]]);
  salida(r,()=>({e:A.p*.75,s:sale(),q:A.p>.05?5:-1,r:en(0)>1.05,eco:OIDO==="uaux"?0:S.u.fx[0]*S.le*1.2,rep:S.pa*.85,dem:9,t:[S.u.lo[0],S.u.mid[0],S.u.hi[0]].map(eq)}));
  dice(r,()=>{if(S.ult){const [k,i]=S.ult;return cuentaU(S.ult,i==null?S[k]:S.u[k][i])}return S.mc<.12||S.mm<.12?[S.mm<.12?"La palanca roja está abajo: de este mixer no sale nada.":"El sonidista no sale al aire. Los conductores siguen igual.","mal"]:S.mc>.92||S.mm>.92?["El sonidista suena más fuerte que la mesa.","mal"]:suyo(0)*fader(S.mm)<.6?["El sonidista se escucha más bajito que la mesa.","mal"]:["El sonidista se escucha parejo con la mesa.","bien"]})}},
pc:{t:"PC del stream",pf:1,n:"PC del stream",f:"pc",c:"Matrix, Sonar y OBS",e:["pc","placa","mcha","aprod","lap"],s:["pc"],co:["usb","az1","az2","w1","w2","aire"],o:"aire",
 h:`<p>Recibe todo el sonido, lo reparte, limpia la voz y la manda al vivo.</p><div class="cad"><div><img src="${IM("placa")}" alt="">Focusrite</div><u></u><div><img src="img/matrix.png" alt="">Matrix</div><u></u><div><img src="img/sonar.png" alt="" style="filter:invert(1)">Sonar</div><u></u><div><img src="img/obs.png" alt="">OBS</div></div>
 <h3>Sonar limpia la voz</h3><canvas class="onda" id="onda"></canvas><button class="bot" id="nc" style="margin-top:12px"></button><p class="nota" id="nct"></p>
 <div id="mta"><h3>Matrix reparte los sonidos</h3><p>Decide quién escucha cada cosa. Entrá para ver los cables por adentro y cambiarlos.</p><button class="bot">Entrar a Matrix</button></div>`,
 i(r){
  /* la luz pasa por los programas en orden: llega de la Focusrite, sigue a Sonar y después a OBS */
  const us=$$(".cad u",r),hi=[];vivos.push(()=>{hi.unshift(Math.max(...OI.pc.v.map((v,i)=>v*voz(i)),OI.pc.p*prod())*S.eng);hi.length=Math.min(hi.length,12);us.forEach((u,i)=>u.style.setProperty("--l",lim(hi[i*4]||0).toFixed(2)))});
  onda($("#onda",r));const nc=$("#nc",r);nc.onclick=()=>{S.nc=+!S.nc;cambia()};
  HAY.set(nc,()=>{nc.textContent=S.nc?"Apagar la limpieza":"Prender la limpieza";nc.classList.toggle("on",!S.nc);$("#nct",r).textContent=S.nc?"Entre palabra y palabra queda silencio.":"Aparece el soplido de fondo, incluso cuando nadie habla."});HAY.get(nc)();
  $("#mta button",r).onclick=entraM}},
charla:{t:"Micrófono del productor",pf:1,n:"Micrófono del productor",f:"mano",c:"Para hablar sin salir al aire",e:["mcha","pc","placa","amp0","a0","a1","a2","a3","a4"],s:["mcha"],co:["az1","usb","ida","o0","o1","o2","o3","o4"],o:0,
 h:`<p>Se enchufa directo atrás de la PC, y OBS no lo mezcla. Sirve para hablarles a los conductores sin que el público se entere.</p><button class="hablar" id="hab">Mantené apretado para hablar</button><div class="oye"><div data-q="0">Conductores<small></small></div><div data-q="son">Sonidista<small></small></div><div data-q="aire">Público<small></small></div></div><p class="nota">Con el sonido activado, escuchás lo que dice el productor.</p>`,
 i(r){const b=$("#hab",r),p=v=>{if(S.charla===v)return;S.charla=v;b.classList.toggle("on",!!v);b.textContent=v?"Hablando con los conductores":"Mantené apretado para hablar";cambia()};
  b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);p(1)};b.onpointerup=b.onpointercancel=b.onblur=()=>p(0);b.oncontextmenu=e=>e.preventDefault();b.onkeydown=e=>{if(e.key===" "||e.key==="Enter"){e.preventDefault();p(1)}};b.onkeyup=()=>p(0);
  $$(".oye div",r).forEach(d=>{const q=d.dataset.q;HAY.set(d,()=>{const o=mezcla(q==="0"?0:q).cha>0;d.classList.toggle("si",o);$("small",d).textContent=S.charla?(o?"Lo escuchan":"No se entera"):"En silencio"});HAY.get(d)()})}},
aurip:{t:"Auriculares del productor",pf:1,n:"Auriculares del productor",f:"auris",c:"Tienen su propia salida de la PC",e:["aprod","pc"],s:["aprod"],co:["az2"],o:"prod",
 h:`<p>Van conectados a la salida normal de la PC, separados de los de los conductores. Al productor le llega todo: los cinco micrófonos, el del sonidista, lo que suena en la PC y lo que sale de la notebook. Por eso se entera primero si algo falla.</p>`+barras([["OBS"],["Música y videos"],["Avisos de Windows"]])+`<button class="bot" id="avi">Hacer sonar un aviso de Windows</button><div class="oye"><div data-q="0">Conductores<small></small></div><div data-q="prod">Productor<small></small></div><div data-q="aire">Público<small></small></div></div>`,
 i(r){const z=()=>nivel(mezcla("prod"),OI.prod);mueve(r,[["",()=>z().voz*.75],["",()=>z().mus*.9],["",()=>z().win]]);$("#avi",r).onclick=aviso;
  $$(".oye div",r).forEach(d=>{const q=d.dataset.q==="0"?0:d.dataset.q;vivos.push(()=>{const w=OI.prod.win>.06,o=w&&mezcla(q).win>0,t=w?(o?"Lo escucha":"No le llega"):"Sin avisos";d.classList.toggle("si",o);const s=$("small",d);if(s.textContent!==t)s.textContent=t})})}},
lap:{t:"Notebook del sonidista",pf:1,n:"Notebook del sonidista",f:"lap",c:"Efectos y control por Wi-Fi",e:["lap","ason","pc"],s:["lap","ason"],co:["w2","usb","ida","o0","o1","o2","o3","o4","az2","aire","w1","as"],o:"son",
 h:`<p>Se conecta por Wi-Fi con la PC del stream a través de Matrix. Tocá un efecto: primero viaja a la PC, y desde ahí les llega a los conductores, al productor y al público.</p><div class="pads">${Object.keys(EFE).map(n=>`<button data-e="${n}">${n}</button>`).join("")}</div><div class="oye"><div data-q="0">Conductores<small></small></div><div data-q="prod">Productor<small></small></div><div data-q="aire">Público<small></small></div></div>`+barras([["Conductores"],["Productor"],["Público"]])+`<p>Lo que sale de esta notebook lo escuchan todos, incluido el público: antes de poner algo, fijate que no quede otro sonido abierto.</p><h3>Qué escucha el sonidista</h3><p>Solo lo que sale de la PC: el sonido de OBS, o sea, lo mismo que sale al aire. Le llega por Wi-Fi, sin pasar por la Focusrite. Con ConsolaOBS también maneja las fuentes de audio a distancia, sin usar la PC del productor.</p>`,
 i(r){$$(".pads button",r).forEach(b=>b.onclick=()=>{dispara(b.dataset.e);b.classList.add("on");setTimeout(()=>b.classList.remove("on"),220)});mueve(r,[0,"prod","aire"].map(q=>["",()=>nivel(mezcla(q),OI[q]).efe]));
  $$(".oye div",r).forEach(d=>{const q=d.dataset.q;vivos.push(()=>{const o=nivel(mezcla(q==="0"?0:q),OI[q]).efe>.06,t=o?"Lo escucha"+(q==="0"?"n":""):"En silencio",s=$("small",d);d.classList.toggle("si",o);if(s.textContent!==t)s.textContent=t})})}}
};
const ORD=["mics","mixer","placa","amps","prod","pc","charla","aurip","lap"];
const OYE={fono:"los auriculares enchufados en la Focusrite",aire:"lo que sale al aire",main:"la salida MAIN del mixer",fon:"los auriculares del mixer (PHONES)",aux:"la salida AUX del mixer",umain:"la salida MAIN del mixer del sonidista",ufon:"los auriculares del mixer del sonidista (PHONES)",uaux:"la salida AUX del mixer del sonidista",0:"los auriculares de un conductor",prod:"los auriculares del productor",son:"los auriculares del sonidista"};

/* ---------- dibujos en vivo: el conductor que se acerca y la onda de Sonar ---------- */
const lienzo=c=>{const d=Math.min(2,devicePixelRatio||1),w=c.clientWidth,h=c.clientHeight;if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}const x=c.getContext("2d");x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);return [x,w,h]};
const FO={};
function cercania(c){for(const n of ["mic","auris"])FO[n]||=pide(IM(n));
 const olas=[];let ant=0,q=null;const da=v=>{S.dist[0]=lim(v);c.setAttribute("aria-valuenow",Math.round(S.dist[0]*100));cambia()},px=w=>w-52-(w-190)*S.dist[0];
 vivos.push(t=>{if(VIVO.v[0]>.25&&t-ant>130){ant=t;olas.push([t,VIVO.v[0]])}});
 cada.push(t=>{const [x,w,h]=lienzo(c),X=px(w),y=h*.4;
  while(olas.length&&t-olas[0][0]>520)olas.shift();x.lineCap="round";
  for(const [t0,v] of olas){const r=16+Math.max(0,t-t0)*.62,m=X-42-r;if(m<74)continue;x.strokeStyle=`rgba(205,221,255,${lim(1-(t-t0)/520)*v})`;x.lineWidth=2+3*v;x.beginPath();x.arc(X-30,y,r+12,Math.PI*.84,Math.PI*1.16);x.stroke()}
  if(FO.mic.complete)x.drawImage(FO.mic,14,h*.06,h*.88*229/571,h*.88);if(FO.auris.complete)x.drawImage(FO.auris,X-44,y-46,88,103);
  x.fillStyle="#dfe6fb";x.font="500 13.5px Segoe UI,sans-serif";x.textAlign="center";x.fillText("Arrastrá",X,h-12)});
 c.onpointerdown=e=>{q=[e.clientX,S.dist[0]];c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(q)da(q[1]+(q[0]-e.clientX)/(c.clientWidth-190))};c.onpointerup=c.onpointercancel=()=>q=null;
 c.onkeydown=e=>{const d={ArrowLeft:.05,ArrowRight:-.05}[e.key];if(d){e.preventDefault();da(S.dist[0]+d)}}}
function onda(c){const p=[];let R=S.nc?0:1;vivos.push(()=>{const w=OI.pc;p.push([Math.max(...w.v.map((v,i)=>Math.min(1.1,v*voz(i))),w.p*prod())*(.7+Math.random()*.3),Math.random()]);if(p.length>400)p.shift()});
 cada.push((t,dt)=>{R+=((S.nc?0:1)-R)*(1-Math.exp(-dt/220));const [x,w,h]=lienzo(c),m=h/2,n=Math.min(p.length,Math.ceil(w/3.4)+3),D=w+3.4*(1-lim((t-tkT)/TIC));
 const forma=(f,c)=>{x.fillStyle=c;x.beginPath();x.moveTo(D,m);for(const s of [-1,1]){for(let i=0;i<n;i++){const k=s<0?i:n-1-i;x.lineTo(D-k*3.4,m+s*f(p[p.length-1-k]))}}x.closePath();x.fill()};
 x.fillStyle="#ffffff1f";x.fillRect(0,m-.5,w,1);if(n<2)return;
 if(R>.02)forma(a=>(.1+.2*a[1])*h*R,"#ff7385b0");
 const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,"#6f90ff");g.addColorStop(.5,"#dbe6ff");g.addColorStop(1,"#6f90ff");forma(a=>a[0]*h*.42+.6,g)})}

/* ---------- menú emergente: aparece al elegir algo y se puede ocultar ---------- */
function ponMenu(m,quedate){menu=m;document.body.dataset.menu=m;caj.inert=m!=="abre"&&m!=="lleno";foco.inert=m!=="foco";$(".top").inert=mapa.inert=m==="foco"||m==="lleno";if(m==="matriz"||m==="caminos")mapa.inert=true;if(MX.v)MX.v.inert=m!=="matriz";if(CAM.MX.v)CAM.MX.v.inert=m!=="caminos";$("span",$("#ocu")).textContent=m==="lleno"?"Mapa":"Ocultar menú";mos.hidden=m!=="oculto";riel.inert=m!=="no";if(m!=="abre")sinTip();if(!quedate)ult(via.ya?0:520)}
const abreMenu=()=>ponMenu("abre"),nomMenu=t=>$("span",mos).textContent=t;
function cierra(){if(modo==="fal"&&falla&&actual)return panelFalla();const f=[caj,foco,tar].some(x=>x.contains(document.activeElement));pon("ver");if(f||document.activeElement===document.body)$("button",riel).focus({preventScroll:true})}
$("#ocu").onclick=()=>{if(menu==="lleno")return cierra();ponMenu("oculto");mos.focus({preventScroll:true})};mos.onclick=()=>{abreMenu();$("#ocu").focus({preventScroll:true})};$("#cer").onclick=cierra;$("#rst").onclick=vuelveTodo;$("#son2").onclick=()=>$("#son").click();
addEventListener("keydown",e=>{if(e.key!=="Escape"||menu==="no")return;const x=$(".x",tar);if(!tar.hidden&&x)x.click();else if(!EXPL.hidden)noExplica();else if($(".banco.viendo",pan))cuadritos(false);else cierra()});
/* en el celular la barra se arrastra: abajo oculta, arriba agranda */
{const as=$("#asa");let y0=null;as.addEventListener("pointerdown",e=>{if(!parado()||e.target.closest("button"))return;y0=e.clientY;as.setPointerCapture(e.pointerId);caj.style.transition="none"});
 as.addEventListener("pointermove",e=>{if(y0!==null)caj.style.transform=`translateY(${Math.max(-30,e.clientY-y0)}px)`});
 const f=e=>{if(y0===null)return;const d=e.clientY-y0;y0=null;caj.style.transition=caj.style.transform="";const alto=caj.classList.contains("alto");if(d>50)alto?caj.classList.remove("alto"):ponMenu("oculto");else if(d<-30||Math.abs(d)<5&&!alto)caj.classList.add("alto");else if(Math.abs(d)<5)caj.classList.remove("alto");if(menu==="abre")setTimeout(()=>ult(420),60)};
 as.addEventListener("pointerup",f);as.addEventListener("pointercancel",f)}

/* ---------- la tarjeta: el único texto en pantalla, y aparece recién al tocar algo ---------- */
function tarjeta(o){const f=tar.contains(document.activeElement);
 tar.innerHTML=`<button class="x" aria-label="Cerrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>${o.N?`<div class="pr" aria-label="Paso ${o.k+1} de ${o.N}">${Array.from({length:o.N},(_,i)=>`<i class="${i<=o.k?"ya":""}"></i>`).join("")}</div>`:""}<h3>${o.n}</h3>${o.d?`<p class="d">${o.d}</p>`:""}<p>${o.t}</p>${o.mas?`<button class="sab" aria-expanded="false">Saber más</button><div class="mas" hidden>${o.mas}</div>`:""}<div class="nv">${o.b.map(([t,,p],i)=>`<button class="bot${p?"":" g"}" data-b="${i}">${t}</button>`).join("")}</div>`;
 tar.hidden=false;tar.scrollTop=0;$(".x",tar).onclick=o.x;$$("[data-b]",tar).forEach((b,i)=>b.onclick=o.b[i][1]);
 const s=$(".sab",tar);if(s)s.onclick=()=>{const m=$(".mas",tar);m.hidden=!m.hidden;s.setAttribute("aria-expanded",!m.hidden);s.textContent=m.hidden?"Saber más":"Mostrar menos";fo?encaja():ult(400)};
 if(f)(($(".nv .bot:not(.g)",tar)||$(".x",tar))).focus({preventScroll:true})}
/* deslizar la tarjeta también avanza */
{let a=null;tar.addEventListener("pointerdown",e=>a=[e.clientX,e.clientY]);tar.addEventListener("pointerup",e=>{if(!a)return;const x=e.clientX-a[0],y=e.clientY-a[1];a=null;if(Math.abs(x)>55&&Math.abs(x)>2*Math.abs(y))mueve1(x<0?1:-1)})}
/* la guía de Matrix o la de Conectar, la que esté abierta */
const guiaM=d=>{const q=menu==="matriz"?{MX,pasoM}:menu==="caminos"?CAM:null;if(!q||q.MX.g<0)return false;q.pasoM(q.MX.g+d);return true};
const mueve1=d=>{if(ruta)avanza(d);else if(fo&&fo.i>=0)paso(fo.i+d);else guiaM(d)};

/* ---------- un equipo a pantalla completa ---------- */
const foco=$("#foco"),obj=$("#obj"),AYID={placa:"placa",mixer:"mixer",mc4u:"prod",amp0:"amps"};let fo=null;
const marco=p=>{const x=p[0]-p[2]/2,y=p[1]-p[3]/2,w=p[2],h=p[3],r=Math.min(w,h)*.22;return `M${x+r} ${y}h${w-2*r}a${r} ${r} 0 0 1 ${r} ${r}v${h-2*r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w-2*r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h-2*r)}a${r} ${r} 0 0 1 ${r} ${-r}z`};
const TAM={auris:[300,350],mic:[229,571],mano:[177,562],pc:[520,708],lap:[760,571]},INI={mics:"m0",amps:"amp0",prod:"mc4u",charla:"mcha",aurip:"aprod"};
function enchufes(id,W,H){return TRES?'<div class="ench" aria-hidden="true"></div>':'<div class="ench" aria-hidden="true">'+ENCH[id].map(([x,y,r,f])=>{const [k,ay,n,ax]=ENI[f],w=n*r;return `<img src="img/conector/${f}.webp" alt="" style="left:${(x-w*ax)/W*100}%;top:${(y-w*k*ay)/H*100}%;width:${w/W*100}%">`}).join("")+"</div>"}
/* ---------- el sonido pasando por los cables, visto de cerca ----------
   MOLDE: de cada imagen, los puntos que son cable (lo de color que está pegado al cable: la goma negra, el aro y la sombra quedan afuera).
   De cada punto: dónde está (K), cuánto tapa (A), su relieve (G), su distancia a la ficha (Y) y cuánto se atrasa por estar lejos del medio (B): así los bordes salen redondos */
const MOLDE={};
function molde(f){if(MOLDE[f])return MOLDE[f].ok?MOLDE[f]:null;const m=MOLDE[f]={ok:false},i=new Image;i.onload=()=>{
  const [,ay,n]=ENI[f],[d,ini,gr]=PUN(f),w=Math.min(i.naturalWidth,Math.round((CEL?26:45)*n)),h=Math.round(w*i.naturalHeight/i.naturalWidth),pr=w/n,cy=h*ay,c=document.createElement("canvas");c.width=w;c.height=h;
  const x=c.getContext("2d",{willReadFrequently:true});x.drawImage(i,0,0,w,h);const p=x.getImageData(0,0,w,h).data,{al,ok}=soloCable(p,w,h,cy,d,ini,pr);let mx=1;
  const K=[],A=[],G=[],Y=[],B=[];let y0=1e9;
  for(let y=0;y<h;y++){let l=-1,r=-1;for(let u=0;u<w;u++)if(ok[y*w+u]&&al[y*w+u]>.5){if(l<0)l=u;r=u}if(l<0)continue;const R=gr*pr*.5,me=(l+r)/2,yy=(y-cy)*d;
   for(let u=0;u<w;u++){const k=y*w+u;if(!ok[k])continue;const o=k*4,g=p[o]*.3+p[o+1]*.59+p[o+2]*.11,t=lim(Math.abs(u-me)/R);mx=Math.max(mx,g);y0=Math.min(y0,yy);K.push(k);A.push(al[k]);G.push(g);Y.push(yy);B.push(R*(1-Math.sqrt(1-t*t)))}}
  Object.assign(m,{ok:K.length>0,w,h,pr,y0,L:Math.ceil((d>0?h-cy:cy)-y0)+1,K:Uint32Array.from(K),A:Float32Array.from(A),G:Float32Array.from(G,g=>lim(.42+.75*g/mx)),Y:Float32Array.from(Y,y=>y-y0),B:Float32Array.from(B)})};i.src="img/conector/"+f+".webp";return null}
const RGB={},rgbDe=c=>RGB[c]||(RGB[c]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)));
/* pinta cada cable con el color de la voz que lleva, y unos pulsos corren para donde va el sonido */
/* las fichas de un equipo, para dibujarlas en 3D. prob: en Probarlo se pueden sacar */
function lista3(eq,prob,jack=prob){const L=PLUG.filter(p=>p[1]===eq).map(([k,,n])=>{const c=CO[k],entra=LLEGO[k]===eq;return {k,eq,n,col:c.c[0],entra,trabo:()=>prob&&TRABA[k]?.(),afuera:()=>prob&&!!(VAN[k]??S.sin[k]),luz:t=>{const s=entra?c.len:0,v=Math.min(1,enCable(c,t,s)),q=deCable(c,t,s);return [(q>=0?.92:v>=.05?Math.min(.92,.25+v):0)*(prob&&!entra&&(S.sin[k]||eq==="amp0"&&S.sin.ida)?0:1),q>=0||v>=.05?luzDe(c,q):null]}}});
 if(eq==="placa"&&jack)L.push({k:"jack",eq,pos:[795,208,30,"plug",2],col:VIO,afuera:()=>!S.jack,luz:t=>{const v=enCable(AUR,t,0),q=deCable(AUR,t,0);return [S.jack&&(q>=0||v>.05)?.92:0,q>=0||v>=.05?luzDe(AUR,q):null]}});return L}
function pasaPor(caja,id){$$("img",caja).forEach((im,n)=>{const [cb]=PLUG.find(p=>p[1]===id&&p[2]===n)||[],c=CO[cb],[,,r,f]=ENCH[id][n];if(c)fluye(caja,im,c,r,f,LLEGO[cb]===id)})}
function fluye(caja,im,c,r,f,entra){
  const cv=document.createElement("canvas"),LARGO=11*r,x=cv.getContext("2d");cv.style.cssText=im.style.cssText;caja.append(cv);let limpio=true,I,T,S;
  cada.push(t=>{const m=molde(f);if(!m)return;if(!I){cv.width=m.w;cv.height=m.h;cv.style.aspectRatio=m.w+"/"+m.h;I=x.createImageData(m.w,m.h);T=new Float32Array((m.L+1)*5);S=new Float32Array((m.L+1)*5)}
   const u=r/m.pr,L=m.L,P=3,paso=r*5.2,vel=r*.0105;let hay=false;
   /* fila por fila del cable: color, cuánto se ve y pulso */
   for(let y=0;y<=L;y+=P){const e=y*u,s=entra?c.len*lim(1-e/LARGO):e*3,v=Math.min(1,enCable(c,t,s)),q=deCable(c,t,s),va=q>=0||v>=.05,a=va?q>=0?.92:Math.min(.92,.25+v):0,C=va?rgbDe(luzDe(c,q)):null;if(va)hay=true;
    const k=(((entra?e:-e)+t*vel)%paso+paso)%paso,o=Math.min(k,paso-k)/(r*.95),z=va?Math.exp(-o*o)*(.25+.5*v):0;
    for(let j=y;j<y+P&&j<=L;j++){const i=j*5;T[i]=va?C[0]*a:0;T[i+1]=va?C[1]*a:0;T[i+2]=va?C[2]*a:0;T[i+3]=a;T[i+4]=z}}
   if(!hay){if(!limpio){x.clearRect(0,0,m.w,m.h);limpio=true}return}
   limpio=false;
   /* el cambio de un color a otro se funde en un tramo corto */
   const R=Math.max(2,Math.round(m.pr*.22)),W=2*R+1;for(let b=0;b<5;b++){let a=0;for(let j=-R;j<=R;j++)a+=T[lim(j,0,L)*5+b];for(let y=0;y<=L;y++){S[y*5+b]=a/W;a+=T[Math.min(L,y+R+1)*5+b]-T[Math.max(0,y-R)*5+b]}}
   const D=I.data,{K,A,G,Y,B}=m;
   for(let n=0;n<K.length;n++){const y=Math.max(0,Math.min(L,Math.round(entra?Y[n]-B[n]:Y[n]+B[n])))*5,o=K[n]*4,a=S[y+3];if(a<.004){D[o+3]=0;continue}
    const z=S[y+4],g=G[n]*(1-z)/a,w=255*z;D[o]=S[y]*g+w;D[o+1]=S[y+1]*g+w;D[o+2]=S[y+2]*g+w;D[o+3]=255*a*A[n]}
   x.putImageData(I,0,0)})}
const extra=q=>(q.u?`<h4>Cuándo usarlo</h4><p>${q.u}</p>`:"")+(q.s?`<h4>En la sala</h4><p>${q.s}</p>`:"")+(q.c?`<h4 class="oj">Cuidado</h4><p>${q.c}</p>`:"");
/* la foto en grande se pide recién al abrir el equipo: el mapa carga las livianas */
const GRANDE={"mixer-m":"mixer-xl",placa:"placa-xl",amp8:"amp8-xl","hugel-m":"hugel-m-xl",mic:"mic-xl",auris:"auris-xl",mano:"mano-xl",pc:"pc-xl"},CERCA={mic:8.4,auris:9,mano:8,pc:3.6};
/* micrófonos y auriculares no tienen nada para tocar ni explicar: van directo a ver por dónde pasa el sonido, y avanza solo */
const SOLO=/^([ma]\d|mprod|mcha|aprod|ason)$/;
function solo(id){cual=id;actual=EQ.find(q=>q.id===id).g;const r=camino(id);r.solo=id;ruta=null;recorre(r,0);hash(id)}
function enfoca(id,de){
 if(SOLO.test(id))return solo(id);
 const e=EQ.find(q=>q.id===id),a=AY[AYID[id]],n=+id[1]+1,g=/^m\d/.test(id)?GUI.mic(n):/^a\d/.test(id)?GUI.auri(n):GUI[id],img=$("img",obj);
 limpia();const [W,H]=a?[a.W,a.H]:TAM[e.f];
 fo={id,g:e.g,a,W,H,i:-1,todas:false,zona:null,L:g.map(q=>{if(!q.b)return q;const b=a.l.find(z=>z.n===q.b);return {...q,q:b,p:q.k?q.k.map(k=>b.p[k]):b.p}})};
 cual=id;actual=e.g;S=nuevoEstado();{const r=camino(id);OIDO=r.o;VIVO.fijo=r.q??null}LUGAR=DONDE[e.g]??null;ajusta();hash(id);luz(null);marca([]);
 img.src=IM(e.f);
 obj.style.width=W+"px";obj.style.height=H+"px";$(".mk",obj).setAttribute("viewBox",`0 0 ${W} ${H}`);$("h2",foco).textContent=e.n;$$(".tira,.ench,.aro,.pal",obj).forEach(x=>x.remove());if(ENCH[id]){img.insertAdjacentHTML("afterend",enchufes(id,W,H));if(TRES)pon3(obj,foco,W,H,lista3(id,false));else pasaPor($(".ench",obj),id)}
 if(id==="mixer")COL.forEach((c,i)=>tira(obj,c,COLY,W,H,()=>OI.mixer.q===i?i:-1,()=>OI.mixer.v[i]));if(id==="placa"){aros(obj);lucesF(obj);ENT.forEach((c,i)=>tira(obj,c,ENTY,W,H,()=>entra(i),()=>nEntra(i)))}
 /* el equipo aparece entero: su foto, los cables, las luces y las fotos chicas de sus partes */
 {const yo=fo;espera(foco,[img,...$$(".ench img",obj),...fo.L.filter(q=>q.im).map(q=>pide(q.im)),...(id==="placa"?AROI:[])]).then(()=>{
   /* la grande se baja después, para que no demore a la primera */
   const x=GRANDE[e.f];if(x&&fo===yo){const n=pide(IM(x));n.decode().then(()=>{if(fo===yo)img.src=n.src},()=>{})}})}
 $("#fb").innerHTML=`<button class="bot" data-f="camino">Por dónde pasa</button><button class="bot g" data-f="guia">Explicámelo de a poco</button><button class="bot g" data-f="uso">${id==="pc"?"Entrar a Matrix":"Probarlo"}</button>${id==="pc"?'<button class="bot g" data-f="comp">Qué tiene adentro</button>':""}${a?'<button class="bot g" data-f="todas" aria-pressed="false">Todas las partes</button>':""}`;
 const F={guia:()=>paso(0),camino:()=>recorre(camino(id),0),uso:()=>id==="pc"?entraM():abre(e.g,null,id),comp:()=>{abre(e.g,null,id);$("#comp",pan).scrollIntoView()},todas:()=>{fo.todas=!fo.todas;$("[data-f=todas]",foco).setAttribute("aria-pressed",fo.todas);entero()}};$$("[data-f]",foco).forEach(b=>b.onclick=F[b.dataset.f]);
 /* sale del lugar que ocupa en el mapa y crece hasta llenar la pantalla */
 const r=EL[id].getBoundingClientRect(),desde=menu==="no"&&de&&!quieto&&!via.ya;if(desde){obj.style.transition="none";ubica(r.width/W,r.left,r.top);obj.offsetWidth}
 ponMenu("foco",true);entero(desde?620:0);if(!via.ya)$("h2",foco).focus({preventScroll:true})}
const ubica=(k,x,y)=>{fo.v=[k,x,y];obj.style.transform=`translate(${x}px,${y}px) scale(${k})`;obj.style.setProperty("--z",k)};
/* acomoda la foto en el lugar que dejan libre la barra y la tarjeta */
function encaja(ms=560){const la=acostado(),ta=!tar.hidden,t=$("header",foco).offsetHeight,w=innerWidth-(ta&&la?tar.offsetWidth+10:0),h=innerHeight-t-(ta?la?8:tar.offsetHeight+18:$("#fb").offsetHeight+16),{W,H,zona:z}=fo;
 const k0=Math.min(w*.94/W,h*.9/H,1.5);let k=k0,cx=W/2,cy=H/2;
 /* con el celular acostado se achica un poco para que entren los cables, que es por donde se ve pasar el sonido */
 const cb=!z&&(la||fo.id==="amp0")&&{mixer:-95,mc4u:-110,amp0:-170,placa:85}[fo.id];if(cb){const u=Math.abs(cb);k=Math.min(k0,h/(H*1.02+u));cy=H/2+Math.sign(cb)*Math.max(0,u-(h/k-H)/2)}
 if(z){const x=Math.min(...z.map(p=>p[0]-p[2]/2)),X=Math.max(...z.map(p=>p[0]+p[2]/2)),y=Math.min(...z.map(p=>p[1]-p[3]/2)),Y=Math.max(...z.map(p=>p[1]+p[3]/2)),m=Math.max(W,H)*.1;k=Math.max(k0,Math.min(w/(X-x+2*m),h/(Y-y+2*m),Math.max(2.1,k0*1.3)));
  /* sin dejar bordes vacíos de más */
  const eje=(c,T,v)=>T*k<=v?T/2:lim(c,v/2/k-T*.04,T*1.04-v/2/k);cx=eje((x+X)/2,W,w);cy=eje((y+Y)/2,H,h)}
 obj.style.transition=ms&&!quieto&&!via.ya?`transform ${ms}ms cubic-bezier(.3,.75,.2,1)`:"none";ubica(k,w/2-cx*k,t+h/2-cy*k)}
const pinta1=(ps,des)=>{$(".mk",obj).innerHTML=ps?`<path class="os" fill-rule="evenodd" d="M-4000-4000h9999v9999h-9999z${ps.map(marco).join("")}"/>${ps.map(p=>`<path class="an" d="${marco(p)}"/>`).join("")}`:des?fo.a.l.flatMap(q=>q.p).map(p=>`<path class="pu" d="${marco(p)}"/>`).join(""):""};
/* sin nada elegido: la foto entera; los números aparecen recién en "Explicámelo de a poco" */
function entero(ms){fo.i=-1;fo.zona=null;tar.hidden=true;$("#fb").inert=false;foco.classList.remove("ley");pinta1(null,fo.todas);
 $("#pun").innerHTML=fo.todas?"":fo.L.map((q,i)=>q.im?`<button data-i="${i}" class="im" style="left:${q.p[0][0]}px;top:${q.p[0][1]}px" aria-label="${q.n}"><img src="${q.im}" alt=""></button>`:"").join("");encaja(ms)}
const lee=()=>{$("#pun").innerHTML="";$("#fb").inert=true;foco.classList.add("ley")};
function paso(i){const N=fo.L.length,q=fo.L[i];if(i<0)return;lee();
 if(!q){fo.i=N;fo.zona=null;pinta1(null);const s=SIGUE.indexOf(fo.id),z=SIGUE[s+1]||(s<0?SIGUE[0]:null),id=fo.id,g=fo.g;
  tarjeta({n:"Eso es lo principal",t:"Probalo vos, o seguí con el próximo equipo.",x:()=>entero(),b:[id==="pc"?["Entrar a Matrix",entraM]:["Probarlo",()=>abre(g,null,id)],z?["Sigue: "+({placa:"Focusrite",mixer:"mixer",amp0:"amplificador",pc:"PC del stream",mc4u:"mixer del sonidista",lap:"notebook"}[z]),()=>{enfoca(z);paso(0)},1]:["Volver al mapa",cierra,1]]});return encaja()}
 fo.i=i;fo.zona=q.im?null:q.p||null;pinta1(q.p||null);
 if(q.im){$("#pun").innerHTML=`<button class="im es" style="left:${q.p[0][0]}px;top:${q.p[0][1]}px" tabindex="-1"><img src="${q.im}" alt=""></button>`;pinta1(null)}
 else if(q.p){const z=q.p[q.z||0];$("#pun").innerHTML=`<button class="es" style="left:${z[0]-z[2]*.42}px;top:${z[1]-z[3]*.42}px" tabindex="-1">${i+1}</button>`}
 tarjeta({k:i,N,n:q.n,d:q.q?q.q.n:"",t:q.t,mas:q.q?`<p>${q.q.q}</p>${extra(q.q)}`:"",x:()=>entero(),b:[aProbar(fo.id==="pc"&&i===1?"sonar":q.p&&q.p[q.z||0]),...(i?[["Anterior",()=>paso(i-1)]]:[]),["Siguiente",()=>paso(i+1),1]]});encaja()}
/* de la explicación a probarlo, con esa parte ya elegida */
const aProbar=p=>{const {g,id}=fo,z=p&&[...p];return ["Probarlo",()=>id==="pc"&&p!=="sonar"?entraM():abre(g,null,id,p==="sonar"?null:z)]};
/* una parte cualquiera, tocada directo en la foto */
function suelta([i,k]){const q=fo.a.l[i];lee();fo.i=-1;fo.zona=[q.p[k]];pinta1(fo.zona);tarjeta({n:q.n,d:q.m?q.m[k]:"",t:q.q,mas:extra(q),x:()=>entero(),b:[[...aProbar(q.p[k]),1]]});encaja()}
$("#fv").onclick=()=>cierra();
{/* tocar, arrastrar y acercar con dos dedos o con la rueda */
 const ps=new Map();let mov=0,ini;const zoom=(f,cx,cy)=>{const [k,x,y]=fo.v,n=lim(k*f,.15,5);obj.style.transition="none";ubica(n,cx-(cx-x)*n/k,cy-(cy-y)*n/k)};
 foco.addEventListener("pointerdown",e=>{if(e.target.closest("header,#fb"))return;ps.set(e.pointerId,[e.clientX,e.clientY]);if(ps.size===1){mov=0;ini=[e.clientX,e.clientY]}});
 addEventListener("pointermove",e=>{const a=ps.get(e.pointerId);if(!a||!fo)return;const b=[e.clientX,e.clientY];if(ps.size===1&&!mov&&Math.hypot(b[0]-ini[0],b[1]-ini[1])<8)return;mov=1;
  if(ps.size===1){obj.style.transition="none";ubica(fo.v[0],fo.v[1]+b[0]-a[0],fo.v[2]+b[1]-a[1])}else{const o=[...ps].find(([i])=>i!==e.pointerId)[1],d=p=>Math.hypot(p[0]-o[0],p[1]-o[1]);zoom(d(b)/Math.max(1,d(a)),(b[0]+o[0])/2,(b[1]+o[1])/2)}ps.set(e.pointerId,b)});
 const f=e=>ps.delete(e.pointerId);addEventListener("pointerup",f);addEventListener("pointercancel",f);
 foco.addEventListener("wheel",e=>{e.preventDefault();if(fo)zoom(Math.exp(-e.deltaY/600),e.clientX,e.clientY)},{passive:false});
 foco.addEventListener("click",e=>{if(!fo||e.target.closest("header,#fb")||performance.now()-fo.t<450)return;if(mov&&e.detail){mov=0;return}const b=e.target.closest("[data-i]");if(b)return paso(+b.dataset.i);
  const m=fo.a&&cualBoton(fo.a,obj,e);if(m){const i=fo.todas?-1:fo.L.findIndex(q=>q.q===fo.a.l[m[0]]&&q.p.includes(q.q.p[m[1]]));return i>=0?paso(i):suelta(m)}
  if(!tar.hidden)entero();else if(!fo.a&&e.target.closest("#obj"))paso(0)})}
addEventListener("keydown",e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d&&guiaM(d))return e.preventDefault();if(!fo||!d)return;e.preventDefault();if(fo.i>=0)paso(fo.i+d);else if(d>0)paso(0)});

/* ---------- pantallas del panel ---------- */
let modo="ver",actual=null,falla=null,lista=false,ruta=null;
const VOL=t=>`<button class="vol"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>${t}</button>`;
const limpia=()=>{sinFL();noExplica();$("#rst").hidden=true;LUGAR=null;fo=null;tar.hidden=true;tar.className="";rojo();volando.splice(0).forEach(f=>f());vivos=[];cada=[];MUEVE3=false;VIVO.fijo=null;VIVO.pref=modo==="fal"&&falla?falla.q??null:null;HAY.clear();ruta=null;for(const k in EL)EL[k].classList.remove("mira")};
function pone(h){limpia();pan.innerHTML=h;espera(caj,[]);
 /* cuando el menú terminó de armarse, se esperan todas sus fotos */
 if(h)queueMicrotask(()=>{const l=$$("img",pan);if(l.length)espera(caj,[...l,...($(".aro",pan)?AROI:[]),...($(".compu",pan)?[pide("img/equipos/lap.webp?v=4")]:[])])});pan.scrollTop=0;[...pan.children].forEach((e,i)=>e.style.setProperty("--i",Math.min(i,9)))}
const hash=h=>history.replaceState(null,"",h?"#"+h:location.pathname+location.search);
$("#emp").onclick=()=>pon("ver","placa",EL.placa,"placa");
function verCamino(id){const r=camino(id);luz([...new Set(r.p.flatMap(q=>q[0]))],[...new Set(r.p.flatMap(q=>q[1]).map(cb))]);llena(r.p,0,r.q??-1,true)}
if(matchMedia("(pointer:coarse)").matches){const p=$("p",riel);p.className="gestos";p.innerHTML=`<span><i></i>Un toque: abrir su menú</span><span><i class="ma"></i>Mantené apretado: probarlo</span>`}
$("#seg").onclick=()=>pon("rec");
/* pasar por un equipo del estante lo levanta también en el mapa */
const engancha=()=>$$("[data-g]",pan).forEach(b=>{const k=b.dataset.g,m=v=>G[k].s.forEach(i=>EL[i].classList.toggle("mira",v));b.onclick=()=>tocan(k,$("img",b));b.onpointerenter=e=>{if(e.pointerType==="mouse")m(true)};b.onpointerleave=()=>m(false)});
function tocan(g,de,id){if(modo==="fal")abre(g,de,id);else{if(modo!=="ver")pestana("ver");abre(g,null,id||INI[g]||g)}}
function inicio(){
 pone("");ponMenu("no",true);actual=null;OIDO="aire";S=nuevoEstado();ajusta();luz(null);marca([]);mira([]);hash("")}
/* las licencias piden nombrar de dónde salen las voces */
const CRED=`<p class="nota">Voces: personas de Argentina, del corpus <a href="https://www.openslr.org/61/" target="_blank" rel="noopener">SLR61 de Google</a>, recortadas (<a href="https://creativecommons.org/licenses/by-sa/4.0/deed.es" target="_blank" rel="noopener">CC BY-SA 4.0</a>). Música: <a href="https://opengameart.org/content/lofi-hip-hop-loop" target="_blank" rel="noopener">omfgdude</a> (CC0).</p>`;
let cual=null;
const BANCO=["mics","mixer","placa","amps","prod"];
function abre(g,de,id,zona){if(g==="pc"&&modo==="fal"&&falla)return fallaM();
 const e=G[g];if(!e)return modo==="fal"?panelFalla():inicio();
 const fal=modo==="fal";if(!fal&&SOLO.test(id||INI[g]||g))return solo(id||INI[g]||g);const tit=`<h2>${e.n}</h2><p class="sub">${e.c}</p>`;cual=id||INI[g]||g;
 pone(`${fal?'<div id="fal"></div>'+VOL("Volver al mapa"):""}${e.pf?`<div class="cabe"><div>${tit}</div><div class="pf"><img src="${IM(e.f)}" alt=""></div></div>`:tit}${e.h}${g==="pc"&&!fal?'<div id="comp"></div>':""}${g==="mics"?CRED:""}<p class="nota" id="oy"></p>`+(fal?"":`<p class="pie">${g==="pc"?guia("03-2-1","Guía de Matrix")+guia("03-2-2","Guía de Sonar")+'<a href="matrix.html">Matrix interactivo</a>':guia("03-2-3","Ver en la guía")+guia("03-2-4","Preguntas frecuentes")}</p>`));
 actual=g;if(!fal){S=nuevoEstado();hash(cual)}OIDO=fal&&falla?falla.o:e.o;
 if(fal)$(".vol",pan).onclick=panelFalla;if(g==="pc"&&!fal)componentes($("#comp",pan));LUGAR=DONDE[g]??null;ponMenu(fal?"abre":"lleno",true);nomMenu(e.n);
 $("#prb").innerHTML=fal?"":`<i></i>Probando<span> · ${e.n}</span>`;pan.classList.toggle("busca",fal);pan.classList.toggle("fijo",!fal&&(BANCO.includes(g)||g==="lap"));noExplica();$("#qes").hidden=fal;$("#qes").classList.remove("on");$("#qes").setAttribute("aria-pressed",false);
 if(!fal&&g==="lap"){MANDOS=[];ELEG=null;ALEL=null;consola();explicable(g);HAY.set("oy",()=>$("#oy",pan).textContent=AU&&AU.on?"Estás escuchando "+OYE[OIDO]+".":"");HAY.get("oy")();ajusta();return $("#ocu").focus({preventScroll:true})}
 if(!fal&&BANCO.includes(g))banco(g);
 HAY.set("oy",()=>$("#oy",pan).textContent=AU&&AU.on?"Estás escuchando "+OYE[OIDO]+".":"");HAY.get("oy")();
 if(de)vuela(de,$(".pf,.foto",pan));
 {const k={placa:"placa",mixer:"mixer",prod:"mc4u",amps:"amp0"}[g],f=k&&$(".foto",pan),a=k&&AY[AYID[k]];if(f)$("img",f).insertAdjacentHTML("afterend",enchufes(k,a.W,a.H));if(f&&TRES)pon3(f,$(".esc",pan)||pan,a.W,a.H,lista3(k,true,!fal));if(f)fichas(f,k,a.W,a.H)}
 MANDOS=[];ELEG=null;ALEL=null;ZK=1;e.i(pan);if(!fal&&BANCO.includes(g)){const k={placa:"placa",mixer:"mixer",prod:"mc4u",amps:"amp0"}[g];armaBanco(zona,k&&AY[AYID[k]]);HAY.set("rst",()=>$("#rst").hidden=!(MANDOS.some(corrido)||Object.values(S.sin).some(Boolean)||g==="placa"&&(S.v48||S.jack||[...S.inst,...S.air].some(Boolean))));HAY.get("rst")()}if(!fal&&/^a\d$/.test(cual)&&MANDOS[+cual[1]])elige(MANDOS[+cual[1]]);if(!fal&&BANCO.includes(g))explicable(g);if(AY[g])$$(".foto",pan).forEach(f=>ayudita(f,AY[g]));
 ajusta();if(fal){luz(e.e,e.co);marca(e.s);mira(e.e,56);cartel()}else $("#ocu").focus({preventScroll:true})}

/* ---------- el camino completo de cada equipo ---------- */
const V5=["v0","v1","v2","v3","v4"],M5=["m0","m1","m2","m3","m4"],A5=["a0","a1","a2","a3","a4"],O5=["o0","o1","o2","o3","o4"];
const PA={
 placa:[["mixer","placa"],["mix"],"Focusrite, entrada 1","El mixer manda las cinco voces juntas, desde su salida MAIN OUT."],
 usb:[["placa","pc"],["usb"],"PC del stream","La Focusrite las pasa a la PC por el cable USB."],
 mat:[["pc"],["usb"],"Matrix","Adentro de la PC las recibe Matrix, el programa que decide a dónde va cada sonido."],
 son:[["pc"],["usb"],"Sonar","Sonar le saca el ruido de fondo a la voz."],
 obs:[["pc"],["aire"],"OBS y el vivo","OBS toma la voz ya limpia y la manda al vivo junto con la imagen."],
 vue:[["pc","placa"],["-usb"],"Vuelve a la Focusrite","Matrix también la devuelve a la Focusrite, sumada a la música y los efectos."],
 ida:[["placa","amp0"],["ida"],"Amplificador","El cable de audio sale de atrás de la Focusrite. La perilla grande es el volumen de todos."],
 mics:[[...M5,"mixer"],V5,"Los micrófonos de los conductores","Las cinco voces entran al mixer, cada una con su cable de micrófono (XLR)."],
 mson:[["mprod","mc4u","placa"],["n1","n2"],"El micrófono del sonidista","Pasa por su propio mixer y de ahí entra a la Focusrite."],
 junta:[["pc","placa"],["-usb"],"Vuelve a la Focusrite","Matrix junta las voces, la música y los efectos, y los devuelve por el mismo cable USB."],
 oyen:[["pc","placa","amp0",...A5,"aprod","lap","ason"],["-usb","ida",...O5,"az2","w1","as"],"Y a todos los auriculares","Matrix también la reparte: a los cinco conductores por la Focusrite, al productor por la salida de audio de la PC y al sonidista por Wi-Fi."]};
/* todo lo que escucha un conductor, hasta que llega al amplificador */
const LLEGA=[PA.mics,PA.placa,PA.mson,PA.usb,[["mcha","lap","pc"],["az1","w2"],"El productor y los efectos","El micrófono del productor entra directo a la PC. Los efectos del sonidista llegan por Wi-Fi."],PA.junta,PA.ida];
function camino(id){
 const n=+id[1],L="conductor "+(n+1);
 if(id[0]==="m"&&M5.includes(id))return {c:"Al vivo y a todos los auriculares",o:"aire",q:n,p:[
  [[id,"mixer"],["v"+n],"Mixer, canal "+(n+1),`El ${L} habla y su voz va por el cable del micrófono a su canal. Ahí se junta con las otras.`],PA.placa,PA.usb,PA.mat,PA.son,PA.obs,PA.oyen]};
 if(A5.includes(id))return {c:"Escucha a los conductores, al sonidista y al productor",o:n,p:[...LLEGA,
  [["amp0",id],["o"+n],"Auriculares del "+L,`Llega por el cable de sus auriculares. Su volumen es la perilla LEVEL ${n+1} del amplificador.`]]};
 const T={
 mixer:{c:"Junta las cinco voces y las manda",o:"aire",p:[[[...M5,"mixer"],V5,"Entran los cinco micrófonos","Cada conductor llega a su propio canal con un cable de micrófono (XLR)."],PA.placa,PA.usb,PA.mat,PA.son,PA.obs,PA.oyen]},
 placa:{c:"La puerta de entrada y de salida de la PC",o:0,p:[
  [["mixer","placa"],["mix"],"Entrada 1: los conductores","El mixer manda las cinco voces juntas."],[["mc4u","placa"],["n2"],"Entrada 2: el sonidista","Llega la salida de su mixer."],
  PA.usb,PA.vue,PA.ida,[["amp0",...A5],O5,"Auriculares de los conductores","El amplificador lo reparte entre los cinco."]]},
 amp:{c:"Reparte el sonido a los cinco conductores",o:0,p:[...LLEGA,[["amp0",...A5],O5,"Cinco auriculares","Cada perilla es el volumen de una persona."]]},
 prod:{c:"Al vivo y a todos los auriculares",o:"aire",q:5,p:[[["mprod","mc4u"],["n1"],"Su propio mixer","El micrófono entra al canal 1 de un mixer aparte, con su propio volumen."],[["mc4u","placa"],["n2"],"Focusrite, entrada 2","Llega desde la salida MAIN OUT de su mixer, sin mezclarse con el de los conductores."],[["placa","pc"],["usb"],"PC del stream","Desde acá hace el mismo camino que los conductores."],PA.mat,PA.son,PA.obs,PA.oyen]},
 mcha:{c:"Para hablar sin salir al aire",o:0,cha:1,p:[[["mcha","pc"],["az1"],"Derecho a la PC","Se enchufa atrás de la PC. No pasa por el mixer ni por la Focusrite."],[["pc"],["az1"],"Matrix lo recibe aparte","Es una entrada independiente en Matrix. OBS no la toma, así que el público no la escucha."],[["pc","placa"],["-usb"],"Vuelve por la Focusrite","Matrix la manda solo hacia los conductores."],[["placa","amp0"],["ida"],"Amplificador","Sigue el mismo camino que el resto de lo que escuchan."],[["amp0",...A5],O5,"Solo los conductores","La escuchan en sus auriculares y nadie más se entera."]]},
 aprod:{c:"Escucha todo, por su propia salida",o:"prod",p:[PA.mics,PA.placa,PA.mson,PA.usb,[["lap","pc"],["w2"],"La notebook del sonidista","Todo lo que suena en la notebook llega a la PC por Wi-Fi."],[["pc"],[],"Matrix junta todo","A las voces y los efectos les suma lo que suena en la PC: la música, los videos y los avisos de Windows."],[["pc","aprod"],["az2"],"Auriculares del productor","Van enchufados a la salida normal de la PC. No pasa por el amplificador."]]},
 lap:{c:"Cómo llegan sus efectos a todos",o:"aire",efe:1,p:[[["lap","pc"],["w2"],"Sale por Wi-Fi","El Matrix de la notebook manda el sonido por la red al Matrix de la PC del stream. Eso se llama VBAN."],[["pc"],["w2"],"Entra como audio virtual","En la PC del stream aparece como una entrada más de Matrix, como si hubiera un cable enchufado."],[["pc","placa","amp0",...A5,"aprod"],["-usb","ida",...O5,"az2","aire"],"A todos a la vez","Matrix lo reparte desde la PC: a los conductores por la Focusrite, al productor por la salida de audio de la PC y al vivo por OBS."],[["pc","lap"],["w1"],"La vuelta","El sonido de OBS sale por una salida virtual de Matrix y vuelve a la notebook por Wi-Fi."],[["lap","ason"],["as"],"Auriculares del sonidista","Así escucha lo mismo que el público y sabe si algo anda mal."]]},
 ason:{c:"Solo escuchan lo que sale de la PC",o:"son",p:[[["pc"],[],"Todo sale de la PC","OBS ya tiene juntas las voces, la música y los efectos: es lo mismo que sale al vivo. Estos auriculares no se conectan a la Focusrite."],[["pc","lap"],["w1"],"Viaja por Wi-Fi","Matrix manda el sonido de OBS por la red hasta la notebook."],[["lap","ason"],["as"],"Auriculares del sonidista","Lo escucha enchufado a la notebook. Si acá suena mal, al aire también."]]},
 pc:{c:"Todo entra, se reparte y sale",o:"aire",p:[[["placa","pc"],["usb"],"Entran las voces","Conductores y sonidista llegan por la Focusrite."],[["mcha","lap","pc"],["az1","w2"],"Entran los otros sonidos","El micrófono del productor llega por atrás de la PC y los efectos del sonidista, por Wi-Fi."],[["pc"],["usb"],"Matrix reparte","Cada entrada se conecta con las salidas que hagan falta."],[["pc"],["aire"],"Sonar, OBS y el vivo","Sonar limpia la voz y OBS manda todo al aire."],[["pc","placa","amp0",...A5,"aprod","lap","ason"],["-usb","ida",...O5,"az2","w1","as"],"Lo que escuchan los demás","El productor, por la salida de la PC. El sonidista, por Wi-Fi. Los conductores, por la Focusrite."]]}};
 return T[id]||T[{amp0:"amp",mprod:"prod",mc4u:"prod"}[id]]}
/* ---------- recorridos ---------- */
const REC=[
{n:"La voz de un conductor",c:"Al vivo y a todos los auriculares",f:"mic",o:"aire",q:2,p:[
 [["m2"],["v2"],"Micrófono","El conductor 3 habla y su micrófono convierte la voz en electricidad."],
 [["m2","mixer"],["v2"],"Mixer","Por el cable del micrófono llega a su canal. Ahí se junta con las otras cuatro voces."],
 [["mixer","placa"],["mix"],"Focusrite","El mixer manda todo junto, desde su salida MAIN OUT, a la entrada 1."],
 [["placa","pc"],["usb"],"PC del stream","La Focusrite pasa el sonido a la PC por el cable USB."],
 [["pc"],["usb"],"Matrix, Sonar y OBS","Adentro de la PC, Matrix lo recibe, Sonar le saca el ruido y OBS lo toma."],
 [["pc"],["aire"],"Al aire","OBS lo manda al vivo junto con la imagen."],PA.oyen]},
{n:"Cómo se escuchan los conductores",c:"El camino de vuelta",f:"auris",o:0,p:[
 [["pc","placa"],["-usb"],"Vuelve a la Focusrite","El sonido regresa de la PC con las voces, la música y los efectos."],
 [["placa","amp0"],["ida"],"Amplificador","Sale de atrás de la Focusrite y entra al amplificador, que lo reparte."],
 [["amp0","a0","a1","a2","a3","a4"],["o0","o1","o2","o3","o4"],"Cinco auriculares","Cada salida del amplificador lleva el sonido a un conductor. Así se escuchan entre todos."]]},
{n:"La voz del sonidista",c:"Al vivo y a todos los auriculares",f:"hugel-m",o:"aire",q:5,p:[
 [["mprod","mc4u"],["n1"],"Su propio mixer","El micrófono del sonidista entra a un mixer aparte, con su propio volumen."],
 [["mc4u","placa"],["n2"],"Entrada 2","La salida de su mixer va a la segunda entrada de la Focusrite."],
 [["placa","pc"],["usb"],"PC del stream","Desde acá hace el mismo camino que los conductores."],
 [["pc"],["aire"],"Al aire","OBS lo manda al vivo con el resto de las voces."],PA.oyen]},
{n:"Hablar sin salir al aire",c:"El micrófono del productor",f:"mano",o:0,cha:1,p:[
 [["mcha","pc"],["az1"],"Derecho a la PC","Este micrófono no pasa por el mixer ni por la Focusrite."],
 [["pc"],["az1"],"OBS no lo mezcla","Como entra por otro lado, no se junta con las voces del programa."],
 [["pc","placa","amp0","a0","a1","a2","a3","a4"],["-usb","ida","o0","o1","o2","o3","o4"],"Solo para los conductores","Los conductores lo escuchan en sus auriculares. El público no se entera."]]},
{n:"Un efecto del sonidista",c:"De la notebook a todos",f:"lap",o:"aire",efe:1,p:[
 [["lap"],["w2"],"Toca un botón","El sonidista dispara un aplauso en su notebook."],
 [["lap","pc"],["w2"],"Viaja por Wi-Fi","Matrix lo lleva por la red hasta la PC del stream."],
 [["pc","placa","amp0","a0","a1","a2","a3","a4","aprod"],["-usb","ida","o0","o1","o2","o3","o4","az2","aire"],"Lo escuchan todos","Matrix lo reparte desde la PC: llega a los conductores, al productor y al vivo."],
 [["pc","lap","ason"],["w1","as"],"Y vuelve","El sonidista lo escucha en sus auriculares como parte de OBS."]]}];
function menuRec(){
 pone(`<h2>Seguí el sonido</h2><p>Elegí un camino y miralo pasar de un equipo a otro.</p><div class="cam">${REC.map((r,i)=>`<button data-r="${i}"><span class="f"><img src="${IM(r.f)}" alt=""></span><span><b>${r.n}</b><small>${r.c}</small></span></button>`).join("")}</div>${CRED}`);
 actual=null;S=nuevoEstado();OIDO="aire";ajusta();ponMenu("abre",true);nomMenu("Recorridos");luz(null);marca([]);mira([]);hash("recorridos");$$("[data-r]",pan).forEach(b=>b.onclick=()=>recorre(REC[+b.dataset.r],0))}
/* el mapa queda entero y la tarjeta cuenta un tramo por vez */
function recorre(r,k){const auto=ruta&&ruta.r===r?ruta.auto:!!r.solo,N=r.p.length,eq=!REC.includes(r),id=cual,sale=()=>r.solo?cierra():eq?enfoca(id):menuRec();if(!ruta||ruta.r!==r)limpia();ruta={r,k,eq,auto};
 S=nuevoEstado();OIDO=r.o;VIVO.fijo=r.q??null;if(r.cha)S.charla=1;ajusta();const p=r.p[k];
 tarjeta({k,N,n:p[2],t:p[3],x:sale,b:[...(k<N-1?[[auto?"Pausar":"Automático",()=>{ruta.auto=!ruta.auto;ruta.auto?avanza(1):recorre(r,k)}]]:[]),...(k?[["Anterior",()=>avanza(-1)]]:[]),...(r.solo&&k===N-1?[["Verlo otra vez",()=>solo(r.solo)]]:[]),k<N-1?["Siguiente",()=>avanza(1),1]:[r.solo?"Volver al mapa":eq?"Volver al equipo":"Elegir otro recorrido",sale,1]]});
 ponMenu("ruta",true);const vistos=r.p.slice(0,k+1),cs=vistos.flatMap(q=>q[1]).map(cb);luz([...new Set(vistos.flatMap(q=>q[0]))],cs);marca([]);
 /* lo que falta recorrer se ve apagado */
 for(const c of CAB)if(!cs.includes(c.id)&&r.p.some(q=>q[1].map(cb).includes(c.id)))c.meta=.26;
 {const ms=llena(r.p,k,r.q??-1),lee=r.solo?1000+p[3].split(" ").length*220:1400+p[3].split(" ").length*330;FLT.push(setTimeout(()=>{const b=$(".nv .bot:not(.g)",tar);if(b)b.classList.add("sigue")},ms));
  if(ruta.auto&&k<N-1)FLT.push(setTimeout(()=>avanza(1),Math.max(ms+900,lee)));if(k===N-1)ruta.auto=false}
 const cam2=[...new Set([...(k?r.p[k-1][0]:[]),...p[0]])];mira(cam2,cam2.length>1?60:130);if(p[1].includes("aire")&&innerWidth>820)(ult=ms=>{const c=caja(p[0],70);c[2]=1490;c[1]=Math.min(c[1],40);encuadra(c,1.5,ms)})();
 if(r.efe&&p[1].some(c=>c==="w2"||c==="aire"))dispara("Aplausos")}
function avanza(d){if(!ruta)return;const {r}=ruta,k=ruta.k+d;if(k>=0&&k<r.p.length)recorre(r,k)}
addEventListener("keydown",e=>{if(!ruta||e.ctrlKey||e.altKey||e.metaKey)return;const d={" ":1,ArrowRight:1,ArrowLeft:-1}[e.key];if(!d||e.key===" "&&e.target.closest("button,a"))return;e.preventDefault();if(!e.repeat)avanza(d)});
addEventListener("keyup",e=>{if(ruta&&e.key===" "&&!e.target.closest("button,a"))e.preventDefault()});

/* ---------- encontrá la falla ---------- */
const FA=[
{d:"m2",t:"Al conductor 3 no se lo escucha. A los otros cuatro, sí.",g:"mixer",q:2,o:"aire",r:s=>s.fad[2]=0,ok:s=>s.fad[2]>.45,p:"Si es uno solo, buscá donde cada conductor tiene su propio volumen.",f:"La palanca del canal 3 estaba abajo."},
{d:"m",t:"No se escucha a ningún conductor, pero al sonidista sí.",g:"mixer",o:"aire",r:s=>s.main=0,ok:s=>s.main>.45,p:"El sonidista usa otro mixer. Buscá lo que comparten los cinco conductores.",f:"La palanca roja del mixer estaba abajo."},
{d:"m",t:"Las voces de los conductores suenan rotas.",g:"placa",o:"aire",r:s=>s.g1=1,ok:s=>!roto()&&s.g1>.25,p:"Hay algo demasiado fuerte. Buscá un aro rojo.",f:"La ganancia de la entrada 1 estaba al máximo."},
{d:"a",t:"Los cinco conductores tienen los auriculares mudos, pero el vivo sale bien.",g:"placa",o:0,r:s=>s.mon=0,ok:s=>s.mon>.3,p:"Son los cinco a la vez: mirá el equipo que está antes del amplificador.",f:"La perilla grande de la Focusrite estaba en cero."},
{d:"a4",t:"El conductor 5 no escucha nada en sus auriculares.",g:"amps",o:4,r:s=>s.amp[4]=0,ok:s=>s.amp[4]>.25,p:"Seguí el cable de sus auriculares hasta donde termina.",f:"Su perilla del amplificador estaba en cero."},
{d:"mprod",t:"El sonidista habla al aire y no sale.",g:"prod",q:5,o:"aire",r:s=>s.mc=0,ok:s=>s.mc>.45,p:"El sonidista tiene su propio mixer.",f:"La palanca del canal 1 de su mixer estaba abajo."},
{d:"aire",t:"En el vivo se escucha un soplido de fondo todo el tiempo.",g:"pc",o:"aire",r:s=>s.nc=0,ok:s=>s.nc,p:"Hay un programa que se ocupa de limpiar la voz.",f:"La cancelación de ruido de Sonar estaba apagada."},
{d:"ason",t:"El sonidista no escucha nada en sus auriculares.",g:"pc",o:"son",r:s=>s.cx[4][3]=0,ok:s=>s.cx[4][3],p:"Tiene que escuchar lo mismo que sale al vivo, y eso es la fila de OBS.",f:"En Matrix, faltaba el cruce de OBS con el sonidista."},
{d:"a",t:"Los conductores escuchan los avisos de Windows de la PC.",g:"pc",o:0,r:s=>s.cx[5][0]=1,ok:s=>!s.cx[5][0],p:"Los avisos de Windows tienen su propia fila. ¿A quién le tienen que llegar?",f:"En Matrix, Windows estaba conectado a los conductores."},
{d:"a+aire",t:"De golpe no se escucha nada, ni en el vivo ni en los auriculares. Los equipos están prendidos.",g:"pc",o:0,r:s=>s.eng=0,ok:s=>s.eng,p:"Prendé el botón directo de la Focusrite. Si por ahí se escucha, el problema está en Matrix.",f:"Matrix se había trabado y Restart Audio Engine lo destrabó."},
/* un cable suelto: se arregla en Probarlo, tocando la ficha */
{d:"m1",t:"Al conductor 2 no se lo escucha, y su palanca está bien.",g:"mixer",q:1,o:"aire",r:s=>{s.sin.v1=1;s.cu=["v1",""]},ok:s=>!s.sin.v1,p:"Si el volumen está bien, fijate si el sonido entra. Mirá las fichas del mixer.",f:"El cable de su micrófono estaba suelto."},
{d:"a",t:"Los conductores no escuchan nada, y la Focusrite está bien.",g:"amps",o:0,r:s=>{s.sin.ida=1;s.cu=["ida",""]},ok:s=>!s.sin.ida,p:"Entre la Focusrite y los auriculares hay un equipo más. Mirá sus fichas.",f:"Estaba suelto el cable que va de la Focusrite al amplificador."},
{d:"mprod",t:"El mixer del sonidista marca sonido, pero su voz no llega al vivo.",g:"prod",q:5,o:"aire",r:s=>{s.sin.n2=1;s.cu=["n2",""]},ok:s=>!s.sin.n2,p:"El sonido entra a su mixer, pero no llega a la Focusrite. ¿Qué hay entre los dos?",f:"El cable entre su mixer y la Focusrite estaba suelto."},
{d:"m",t:"Ningún conductor sale al vivo, pero su mixer marca sonido.",g:"mixer",o:"aire",r:s=>{s.sin.mix=1;s.cu=["mix",""]},ok:s=>!s.sin.mix,p:"El mixer anda. Seguí el cable que sale de MAIN OUT.",f:"Estaba suelto el cable que va del mixer a la Focusrite."},
{d:"a3",t:"El conductor 4 no escucha nada, y su perilla del amplificador está bien.",g:"amps",o:3,r:s=>{s.sin.o3=1;s.cu=["o3",""]},ok:s=>!s.sin.o3,p:"Le pasa a uno solo. Seguí el cable de sus auriculares.",f:"Sus auriculares estaban desenchufados del amplificador."},
{d:"mprod",t:"El sonidista habla y su mixer no marca nada.",g:"prod",q:5,o:"aire",r:s=>{s.sin.n1=1;s.cu=["n1",""]},ok:s=>!s.sin.n1,p:"Si el mixer no marca, el sonido no está entrando. Empezá por el micrófono.",f:"El cable de su micrófono estaba suelto."},
/* perillas y palancas */
{d:"m0",t:"Al conductor 1 se lo escucha muy bajito, y su palanca está igual que las demás.",g:"mixer",q:0,o:"aire",r:s=>s.k.gain[0]=.1,ok:s=>s.k.gain[0]>.38&&s.k.gain[0]<.65,p:"Antes de la palanca hay otra perilla que decide con cuánta fuerza entra su voz.",f:"La perilla GAIN del canal 1 estaba casi en cero."},
{d:"m3",t:"El conductor 4 suena mucho más fuerte que los demás y se le prende la luz roja.",g:"mixer",q:3,o:"aire",r:s=>s.k.gain[3]=.95,ok:s=>s.k.gain[3]<.62&&s.k.gain[3]>.3,p:"La luz roja avisa que la voz entra demasiado fuerte. Bajar la palanca no alcanza: mirá más arriba.",f:"La perilla GAIN del canal 4 estaba casi al máximo."},
{d:"m1",t:"El conductor 2 tapa a todos los demás, y su GAIN está bien.",g:"mixer",q:1,o:"aire",r:s=>s.fad[1]=1,ok:s=>s.fad[1]<.85&&s.fad[1]>.45,p:"Compará su canal con los de al lado.",f:"La palanca del canal 2 estaba arriba de todo."},
{d:"m",t:"Los cinco conductores salen bajito al vivo.",g:"mixer",o:"aire",r:s=>s.main=.3,ok:s=>s.main>.6&&s.main<.92,p:"Son todos por igual: buscá el volumen que comparten.",f:"La palanca roja del mixer estaba muy baja."},
{d:"m2",t:"La voz del conductor 3 sale con eco.",g:"mixer",q:2,o:"aire",r:s=>s.k.eff[2]=.85,ok:s=>s.k.eff[2]<.1,p:"El eco es un efecto del mixer, y cada canal tiene su perilla para usarlo.",f:"La perilla EFF del canal 3 estaba abierta."},
{d:"m0",t:"Al conductor 1 se lo escucha lejos, y en el mixer está todo bien.",g:"mics",q:0,o:"aire",r:s=>s.dist[0]=.08,ok:s=>s.dist[0]>=.34&&s.dist[0]<=.78,p:"Si los equipos están bien, fijate en la persona y su micrófono.",f:"Estaba hablando muy lejos del micrófono."},
{d:"a1",t:"El conductor 2 escucha muy bajito en sus auriculares. Los demás, bien.",g:"amps",o:1,r:s=>s.amp[1]=.1,ok:s=>s.amp[1]>.38,p:"Cada conductor tiene su propio volumen para escuchar.",f:"Su perilla del amplificador estaba muy baja."},
{d:"mprod",t:"El sonidista se escucha mucho más bajo que la mesa, y sus palancas están bien.",g:"prod",q:5,o:"aire",r:s=>s.u.gain[0]=.1,ok:s=>s.u.gain[0]>.38&&s.u.gain[0]<.65,p:"Mirá la perilla que decide con cuánta fuerza entra su voz.",f:"La perilla GAIN del canal 1 de su mixer estaba casi en cero."},
{d:"mprod",t:"El sonidista no sale, y la palanca de su canal está bien.",g:"prod",q:5,o:"aire",r:s=>s.mm=0,ok:s=>s.mm>.45,p:"Su voz pasa por dos palancas antes de salir del mixer.",f:"La palanca roja de su mixer estaba abajo."},
/* la Focusrite */
{d:"mprod",t:"El sonidista no sale al vivo. Su mixer marca sonido y los cables están puestos.",g:"placa",q:5,o:"aire",r:s=>s.g2=0,ok:s=>s.g2>.25&&s.g2<.85,p:"Él entra por la entrada 2 de la Focusrite.",f:"La ganancia de la entrada 2 estaba en cero."},
{d:"m",t:"Los conductores suenan rotos y con ruido, y la ganancia de la Focusrite está normal.",g:"placa",o:"aire",r:s=>s.inst[0]=1,ok:s=>!s.inst[0],p:"Hay un botón que es para enchufar una guitarra, no un mixer.",f:"El botón INST de la entrada 1 estaba prendido."},
{d:"a",t:"Los conductores se escuchan dobles en sus auriculares, pero el vivo sale bien.",g:"placa",o:0,r:s=>s.dm=1,ok:s=>!s.dm,p:"Les llega la voz por la PC y también por otro camino. ¿Qué botón la manda derecho?",f:"El botón directo de la Focusrite estaba prendido."},
/* Matrix */
{d:"aprod",t:"El productor escucha la música, pero no a los conductores.",g:"pc",o:"prod",r:s=>s.cx[4][2]=0,ok:s=>s.cx[4][2],p:"Las voces le llegan junto con todo lo que sale al vivo: es la fila de OBS.",f:"En Matrix, faltaba el cruce de OBS con el productor."},
{d:"a",t:"Los conductores se escuchan entre ellos, pero no oyen la música ni los efectos.",g:"pc",o:0,r:s=>s.cx[2][0]=s.cx[3][0]=0,ok:s=>s.cx[2][0]&&s.cx[3][0],p:"Son dos sonidos distintos, y cada uno tiene su fila.",f:"En Matrix, la música y los efectos no estaban conectados a los conductores."},
{d:"a",t:"Los conductores se escuchan dobles, y el botón directo está apagado.",g:"pc",o:0,r:s=>s.cx[4][0]=1,ok:s=>!s.cx[4][0],p:"Su voz les vuelve dos veces desde la PC. Mirá qué filas llegan a los conductores.",f:"En Matrix, OBS también estaba conectado a los conductores."},
{d:"aire",t:"El público escucha lo que el productor les dice en privado a los conductores.",g:"pc",o:"aire",r:s=>s.cx[1][1]=1,ok:s=>!s.cx[1][1],p:"El micrófono del productor tiene que llegarle a un solo grupo.",f:"En Matrix, el micrófono del productor estaba conectado al público."},
{d:"a",t:"El productor les habla a los conductores y no lo escuchan.",g:"pc",o:0,r:s=>s.cx[1][0]=0,ok:s=>s.cx[1][0],p:"Su micrófono va derecho a la PC. Fijate a quién le llega desde ahí.",f:"En Matrix, faltaba el cruce del productor con los conductores."},
{d:"aire",t:"Cada vez que llega un mensaje a la PC, el ruidito sale en el vivo.",g:"pc",o:"aire",r:s=>s.cx[5][1]=1,ok:s=>!s.cx[5][1],p:"Ese ruidito es de Windows. ¿Quién lo tiene que escuchar?",f:"En Matrix, Windows estaba conectado al público."},
{d:"aire",t:"En el vivo no se escucha hablar a nadie, pero los conductores se oyen bien entre ellos.",g:"pc",o:"aire",r:s=>s.cx[0][1]=0,ok:s=>s.cx[0][1],p:"Si ellos se oyen, las voces llegan bien a la PC. Lo que falta es que lleguen al público.",f:"En Matrix, faltaba el cruce de las voces con el público."},
{d:"aire",t:"Los efectos del sonidista los escuchan los conductores, pero el público no.",g:"pc",o:"aire",r:s=>s.cx[3][1]=0,ok:s=>s.cx[3][1],p:"Los efectos llegan a la PC. Seguí su fila hasta el público.",f:"En Matrix, faltaba el cruce de los efectos con el público."},
/* más de una cosa a la vez */
{d:"m1",t:"Al conductor 2 no se lo escucha, y esta vez hay dos cosas mal.",g:"mixer",q:1,o:"aire",r:s=>{s.sin.v1=1;s.fad[1]=0;s.cu=["v1",""]},ok:s=>!s.sin.v1&&s.fad[1]>.45,p:"Seguí el camino en orden: primero que el sonido entre, después el volumen.",f:"El cable de su micrófono estaba suelto y su palanca, abajo."}];
let cola=[];
/* la pestaña Problemas: armar la sala entera o buscar qué falla */
function menuProb(){falla=null;limpia();S=nuevoEstado();OIDO="aire";
 pone(`<h2>Resolvé el problema</h2><p>Dos maneras de practicar con la sala.</p><div class="cam"><button data-j="0"><span class="f"><img src="${IM("mixer-m")}" alt=""></span><span><b>Conectar todos los cables</b><small>La sala está desarmada: uní cada equipo con el suyo.</small></span></button><button data-j="1"><span class="f"><img src="${IM("auris")}" alt=""></span><span><b>Encontrar qué falla</b><small>Algo no se escucha. Buscá el equipo y arreglalo.</small></span></button></div>`);
 actual=null;ajusta();ponMenu("abre",true);nomMenu("Problemas");luz(null);marca([]);mira([]);hash("problemas");$$("[data-j]",pan).forEach(b=>b.onclick=()=>b.dataset.j==="1"?nueva():ARMAR.entra())}
function nueva(){if(!cola.length)cola=FA.map((f,i)=>[Math.random(),i]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);falla=FA[cola.pop()];lista=false;pistas=0;S=nuevoEstado();falla.r(S);OIDO=falla.o;panelFalla()}
/* sin menú: el mapa entero, un cartel con lo que pasa y, en rojo, dónde se nota */
let pistas=0;
const dondeF=d=>d.split("+").flatMap(x=>/^[am]$/.test(x)?[0,1,2,3,4].map(i=>x+i):[x]);
const EQUIS='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
function rojo(){const L=modo==="fal"&&falla&&!lista&&!ARMAR.on?pistas>1?G[falla.g].s:dondeF(falla.d):[];
 /* las marcas van en la capa de los nombres: así los cables no las tapan */
 const ya=$$(".mal",capa);if(ya.map(e=>e.dataset.f).join()===L.join())return;ya.forEach(e=>capa.removeChild(e));
 for(const id of L){const e=id==="aire"?$("#aire"):EL[id];capa.insertAdjacentHTML("beforeend",`<i class="mal" data-f="${id}" style="left:${e.offsetLeft-9}px;top:${e.offsetTop-9}px;width:${e.offsetWidth+18}px;height:${e.offsetHeight+18}px"><b>${EQUIS}</b></i>`)}}
function panelFalla(){
 pone("");actual=null;OIDO=falla.o;S.charla=0;ajusta();luz(null);marca([]);hash("falla");
 tar.className="prob"+(lista?" ok":"");
 tar.innerHTML=`<button class="x" aria-label="Cerrar">${EQUIS}</button>`+(lista?`<h3>¡Arreglado!</h3><p>${falla.f}</p>`
  :`<h3>${falla.t}</h3><p>${pistas>1?`<b>${falla.f}</b> Tocá lo que titila y arreglalo.`:pistas?falla.p+(falla.g==="pc"?" Tocá la PC del stream y se abre Matrix.":""):"Lo rojo es donde se nota. Tocá el equipo que creas que lo causa."}</p>`)
  +`<div class="nv">${lista||pistas>1?"":`<button class="bot" id="pis">${pistas?"Ver la solución":"Dame una pista"}</button>`}<button class="bot${lista?"":" g"}" id="otra">Otro problema</button></div>`;
 tar.hidden=false;tar.scrollTop=0;rojo();ponMenu("ruta",true);mira([]);
 $(".x",tar).onclick=menuProb;$("#otra",tar).onclick=nueva;const b=$("#pis",tar);if(b)b.onclick=()=>{pistas++;panelFalla()}}
function cartel(){const f=$("#fal",pan);if(!f||f.dataset.l===String(lista))return;f.dataset.l=lista;f.className=lista?"ok":"";
 f.innerHTML=lista?`<b>Arreglado</b>${falla.f}<div><button class="bot">Otro problema</button></div>`:`<small>El problema que buscás</small><b>${falla.t}</b>`;if(lista){$("button",f).onclick=nueva;pan.scrollTo({top:0,behavior:quieto?"auto":"smooth"})}}
function revisa(){if(modo!=="fal"||!falla||lista||!falla.ok(S)||falla.g==="pc"&&otraM())return;lista=true;rojo();cartel();destello(CAB.map(c=>c.id),true)}

const ind=$("#ind");addEventListener("load",()=>indica());document.fonts?.ready.then(()=>indica());
function indica(){const b=$(".tabs .on");if(b){ind.style.width=b.offsetWidth+"px";ind.style.transform=`translateX(${b.offsetLeft}px)`}}
function pestana(m){if(ARMAR.on)ARMAR.para();modo=m;$$(".tabs button").forEach(b=>{b.classList.toggle("on",b.dataset.m===m);b.setAttribute("aria-selected",b.dataset.m===m)});indica();if(m==="ver")falla=null}
function pon(m,g,de,id){pestana(m);if(m==="ver"){g?enfoca(id||INI[g]||g,de):inicio()}else if(m==="rec")menuRec();else if(m==="mat")entraM();else if(m==="cam")CAM.entra();else menuProb()}
$$(".tabs button").forEach(b=>b.onclick=()=>pon(b.dataset.m));
$("#todo").onclick=()=>{ult=ms=>encuadra(TODO,1.5,ms);ult()};
let bajando=false;
$("#son").onclick=async()=>{if(bajando)return;const b=$("#son");let mal=false;if(AU&&AU.on)calla();else{bajando=true;$("span",b).textContent="Cargando";b.setAttribute("aria-label","Cargando el sonido");try{await prende()}catch(e){mal=true}bajando=false}
 const on=!!(AU&&AU.on),t=on?"Sonido activado":mal?"No cargó, probá otra vez":"Activar sonido";b.classList.toggle("on",on);b.setAttribute("aria-pressed",on);b.setAttribute("aria-label",t);$("span",b).textContent=t;{const c=$("#son2");c.classList.toggle("on",on);c.setAttribute("aria-label",t);c.setAttribute("aria-pressed",on);$("span",c).textContent=t}HAY.get("oy")?.()};
document.addEventListener("visibilitychange",()=>{if(AU)document.hidden?AU.c.suspend():AU.c.resume()});

document.body.append(APR);iniciaExplica();tar.addEventListener("click",ARMAR.clic);
/* ---------- el latido: 30 pasos fijos por segundo, dibujo en cada cuadro ---------- */
const FN={},HA={},HT={};
const halo=(id,v,q=-1)=>{if(CEL)return;if(HT[id]!==q&&v>.05){HT[id]=q;EL[id].style.setProperty("--hc",q<0?"":TV[q])}v=Math.round(lim(v)*20)/20;if(HA[id]!==v){HA[id]=v;EL[id].style.setProperty("--h",v)}};
function niveles(t){
 late();TK++;tkT=t;sona(t);const V=VIVO.v,j=TK%NH;
 V.forEach((v,i)=>HV[i][j]=v);HV[5][j]=VIVO.p;HV[6][j]=VIVO.efe;HV[7][j]=VIVO.win;HV[8][j]=VIVO.cha;HV[9][j]=VIVO.mus;AQ[j]=VIVO.quien;escucha();
 const W=OI.placa,b=Math.max(...W.v.map((v,i)=>v*voz(i))),R=S.eng?OI.ida:OI.dir,ai=mezcla("aire"),n=nivel(ai,OI.pc);
 for(let i=0;i<5;i++){FN["v"+i]=V[i]*boca(S.dist[i]);FN["o"+i]=suma(mezcla(i),OI.amp0)}
 FN.mix=Math.max(...OI.mixer.v.map((v,i)=>v*mesa(i)));FN.n1=VIVO.p;FN.n2=OI.mc4u.p*suyo(0)*fader(S.mm);FN.usb=Math.max(b,W.p*prod());
 const vuelta=w=>S.mon<.03?0:Math.max(S.eng||S.dm?Math.max(...w.v.map((v,i)=>v*voz(i)),w.p*prod()):0,S.eng?Math.max(S.cx[2][0]*w.mus*.62,S.cx[3][0]*w.efe,S.cx[1][0]*w.cha,S.cx[5][0]*w.win):0);
 FN.ida=vuelta(R);
 FN.az1=VIVO.cha;FN.az2=suma(mezcla("prod"),OI.pc);const so=mezcla("son");FN.w1=suma(so,OI.pc);FN.as=suma(so,OI.notebook);FN.w2=VIVO.efe;
 FN.aire=roto()&&Math.max(...OI.pc.v)>.1?1:Math.max(n.voz*.85,n.mus*.55,n.efe*.95,n.sop*1.4);
 const zi={voz:[0,1,2,3,4].map(i=>S.eng||S.dm?voz(i):0),prod:S.eng||S.dm?prod():0,cha:S.eng*S.charla,efe:S.eng},zp=mezcla("prod"),qso=deQuien(so,OI.pc);
 const sale=(q,g)=>q>=0&&g(q)>.05?q:-1;
 const Q={mix:sale(OI.mixer.q,mesa),n1:VIVO.quien===5?5:-1,n2:OI.mc4u.q===5&&S.mc>.03&&S.mm>.03&&puesto("n2")?5:-1,az1:S.charla?6:-1,w2:-1,usb:sale(W.q,q=>q<5?voz(q):prod()),ida:deQuien(zi,R),az2:deQuien(zp,OI.pc),w1:qso,as:deQuien(so,OI.notebook),aire:deQuien(ai,OI.pc)};
 for(let i=0;i<5;i++){Q["v"+i]=VIVO.quien===i?i:-1;Q["o"+i]=deQuien(mezcla(i),OI.amp0)}
 for(const c of CAB){const p=ARMAR.pasa(c.id);c.h[j]=p?lim(FN[c.id]||0,0,1.2):0;c.q[j]=p?Q[c.id]:-1}
 for(let i=0;i<5;i++){halo("m"+i,VIVO.quien===i?.45+V[i]*.5:V[i]*.95,i);const o=CO["o"+i];halo("a"+i,enCable(o,t,o.len)*.7,deCable(o,t,o.len))}halo("mprod",VIVO.quien===5?.45+VIVO.p*.5:VIVO.p*.95,5);halo("mcha",S.charla?.45+VIVO.cha*.5:VIVO.cha,6);halo("aprod",enCable(CO.az2,t,CO.az2.len)*.65,deCable(CO.az2,t,CO.az2.len));halo("ason",enCable(CO.as,t,CO.as.len)*.65,deCable(CO.as,t,CO.as.len));
 for(const f of vivos)f(t)}
let tCua=0,tAnt=0;
function cuadro(t){requestAnimationFrame(cuadro);
 if(t-tkT>250)tkT=t-TIC; /* volvió de otra pestaña: sigue desde acá, sin ponerse al día de golpe */
 const n=t-tkT>=TIC;while(t-tkT>=TIC)niveles(tkT+TIC);pasoRueda(lim(t-tAnt,1,50));viaja(t);acomodaMapa();
 /* quieto, en el celular alcanza con redibujar cuando cambian los niveles */
 mideRitmo(t-tAnt);tAnt=t;
 const map=!CEL||n||sucio||FL&&nit<2;if(map||MUEVE3){if(map)sucio=false;if(map&&menu!=="foco"&&menu!=="lleno"&&menu!=="matriz"&&menu!=="caminos")dibujaMapa(t);const dt=lim(t-tCua,0,100);tCua=t;for(const f of cada)f(t,dt)}}
escucha();
{let t=0;const no=()=>{clearTimeout(t);if(modo==="ver"&&!actual&&hayFoco)luz(null)};
 $$(".eq").forEach(b=>{b.addEventListener("pointerenter",e=>{if(e.pointerType!=="mouse"||modo!=="ver"||actual)return;clearTimeout(t);t=setTimeout(()=>{if(actual||modo!=="ver")return;verCamino(b.dataset.id)},160)});b.addEventListener("pointerleave",no)})}

/* ---------- qué es cada botón: ayuda al pasar por la foto de "Probarlo" ---------- */
/* el control que está debajo del puntero; si hay dos encimados, el más chico */
function cualBoton(a,f,e){const r=f.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*a.W,y=(e.clientY-r.top)/r.height*a.H;let m=null,ar=1e9;a.l.forEach((q,i)=>q.p.forEach((p,k)=>{if(Math.abs(x-p[0])<=p[2]/2&&Math.abs(y-p[1])<=p[3]/2&&p[2]*p[3]<ar){ar=p[2]*p[3];m=[i,k]}}));return m}
const tip=document.createElement("div");tip.id="tip";tip.hidden=true;document.body.append(tip);
const sinTip=()=>{tip.hidden=true};
function ayudita(f,a){let t=0,ult="",p0=null;const muestra=(m,e)=>{if(!EXPL.hidden||$(".viendo",pan))return;const q=a.l[m[0]],d=q.m?q.m[m[1]]:"";tip.innerHTML=`<b>${q.n}${d?`<small>${d}</small>`:""}</b><p>${q.q}</p>${q.s?`<p class="s">${q.s}</p>`:""}`;tip.hidden=false;
  const p=q.p[m[1]],r=f.getBoundingClientRect(),x=r.left+p[0]/a.W*r.width,ar=r.top+(p[1]-p[3]/2)/a.H*r.height,ab=r.top+(p[1]+p[3]/2)/a.H*r.height,w=tip.offsetWidth,h=tip.offsetHeight;
  tip.style.left=lim(x-w/2,8,innerWidth-w-8)+"px";tip.style.top=(ar-h-12>8?ar-h-12:Math.min(ab+12,innerHeight-h-8))+"px"};
 f.addEventListener("pointermove",e=>{if(e.pointerType!=="mouse"){if(p0&&Math.hypot(e.clientX-p0[0],e.clientY-p0[1])>9){clearTimeout(t);p0=null}return}if(e.buttons){clearTimeout(t);sinTip();ult="";return}
  const m=cualBoton(a,f,e),c=m?m.join():"";if(c===ult)return;ult=c;clearTimeout(t);if(!m)return sinTip();t=setTimeout(()=>muestra(m,e),tip.hidden?420:120)});
 f.addEventListener("pointerleave",()=>{clearTimeout(t);ult="";sinTip()});
 f.addEventListener("pointerdown",e=>{sinTip();clearTimeout(t);if(e.pointerType==="mouse"||$(".banco",pan))return;p0=[e.clientX,e.clientY];const m=cualBoton(a,f,e);if(m)t=setTimeout(()=>{if(p0)muestra(m,e)},430)});
 for(const n of ["pointerup","pointercancel"])f.addEventListener(n,()=>{clearTimeout(t);p0=null});
 f.addEventListener("contextmenu",e=>e.preventDefault())}
addEventListener("pointerdown",e=>{if(!e.target.closest(".foto"))sinTip()},true);pan.addEventListener("scroll",sinTip);

/* el mapa entero de una vez: equipos, cables y fichas */
espera(mapa,[...(CEL?[...new Set(EQ.map(e=>e.f))].map(f=>{trae(f+"-s");return FOTOS[f+"-s"].i}):$$("img",mundo)),...Object.values(PUNTA).map(o=>o.i),...AROI]);
via.ya=true;
/* se entra al mapa completo, salvo que la dirección pida algo puntual (así llegan los resultados del buscador):
   #mixer = un equipo · #mixer/gain-perilla-roja = una de sus partes · #recorrido-2 = un recorrido */
{const h=location.hash.slice(1),[id,parte]=h.split("/"),e=EQ.find(q=>q.id===id),r=REC[(/^recorrido-(\d)$/.exec(h)||[])[1]],nom=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/&/g," y ").replace(/[^a-z0-9]+/g," ").trim().replace(/ /g,"-");
 if(e&&parte==="probar"){pon("ver",e.g,null,id);abre(e.g,null,id)} /* #lap/probar = directo a probarlo */
 else if(e){pon("ver",e.g,null,id);const i=parte&&fo&&fo.a?fo.a.l.findIndex(q=>nom(q.n)===parte):-1;if(i>=0)suelta([i,0])}
 else{pon(h==="recorridos"||r?"rec":h==="matrix"?"mat":h==="conectar"?"cam":h==="falla"||h==="cables"||h==="problemas"?"fal":"ver");if(r)recorre(r,0);if(h==="falla")nueva();if(h==="cables")ARMAR.entra()}via.ya=false}
requestAnimationFrame(cuadro);
