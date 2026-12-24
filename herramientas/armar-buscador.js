/* Arma buscador-datos.js, lo que lee el buscador del portal.
   Se corre cada vez que cambia una guía o la explicación de un equipo:   node herramientas/armar-buscador.js
   Las opciones de OBS salen de herramientas/obs-opciones.json (se saca de obs.html con sueltos()). */
const fs=require("fs"),path=require("path"),vm=require("vm");
const P=path.join(__dirname,".."),lee=f=>fs.readFileSync(path.join(P,f),"utf8");
const ENT={amp:"&",lt:"<",gt:">",quot:'"',nbsp:" ",laquo:"«",raquo:"»",hellip:"…",ndash:"–",mdash:"—",rarr:"→"};
const limpio=h=>h.replace(/<(p|div)([^>]*)>\s*<b>(Importante|Cuidado|Consejo|Nota|Dato|Ojo)<\/b>/g,"<$1$2>$3:").replace(/<span class="n\b[^>]*>\d+<\/span>/g,"").replace(/<br\s*\/?>/g," · ").replace(/<\/t[dh]>\s*<t[dh][^>]*>/g,": ").replace(/<\/(li|p|tr|h\d|figcaption|div)>/g," ¶ ").replace(/<[^>]+>/g,"")
 .replace(/&#(\d+);/g,(_,n)=>String.fromCharCode(n)).replace(/&(\w+);/g,(m,n)=>ENT[n]||m).replace(/\s+/g," ").replace(/(\s*¶\s*)+/g,"¶").replace(/(^|¶)(<[^>]+>|\s)*\d+: ?/g,"$1").replace(/([.!?:]) ?: /g,"$1 ").replace(/^[¶ ]+|[¶ ]+$/g,"");
/* saca un <div class="..."> entero, con lo que tenga adentro */
function sinDiv(h,cl){for(;;){const i=h.search(new RegExp(`<div class="[^"]*\\b${cl}\\b[^"]*"`));if(i<0)return h;let n=0,j=i;const r=/<\/?div\b[^>]*>/g;r.lastIndex=i;for(let m;m=r.exec(h);){n+=m[0][1]==="/"?-1:1;if(!n){j=r.lastIndex;break}}if(j===i)return h;h=h.slice(0,i)+h.slice(j)}}
const num=t=>t.replace(/^\d+(\.\d+)*\.?\s+/,"").replace(/^Problema:\s*/,"");

/* ---- guías: [guía, sección, título de la sección, subtítulo, texto, 1 si es un problema] ---- */
const g=[];
for(const f of fs.readdirSync(path.join(P,"guias")).filter(f=>f.endsWith(".html"))){
 const slug=f.slice(0,-5),h=sinDiv(lee("guias/"+f),"pend").replace(/<figure[\s\S]*?<\/figure>/g,m=>(m.match(/<figcaption>[\s\S]*?<\/figcaption>/)||[""])[0]).replace(/<thead>[\s\S]*?<\/thead>/g,"");
 let sec="",secT="",x=0;
 for(const s of h.split(/(?=<h2[ >])/)){const m=/^<h2(?: id="([^"]+)")?[^>]*>([\s\S]*?)<\/h2>/.exec(s);let r=s;if(m){sec=m[1]||"x"+x;x++;secT=num(limpio(m[2]));r=s.slice(m[0].length)}
  for(const b of r.split(/(?=<h[34][ >])/)){const k=/^<h[34][^>]*>([\s\S]*?)<\/h[34]>/.exec(b),sub=k?num(limpio(k[1])):"",t=limpio(k?b.slice(k[0].length):b).replace(/^En resumen\s*/,"");
   if(t.length>12)g.push([slug,sec,secT,sub,t,/class="causa"/.test(b)?1:0])}}}

/* ---- las partes de cada equipo: [equipo, parte, qué es, cuándo usarlo, en la sala, cuidado] ---- */
const c={window:{}};vm.createContext(c);vm.runInContext(lee("conexiones-botones.js")+"\n"+lee("conexiones-guia.js")+";globalThis.O={AY,GUI}",c);
const {AY,GUI}=c.O,EQ={placa:"placa",mixer:"mixer",prod:"mc4u",amps:"amp0"},p=[];
for(const k in EQ)for(const q of AY[k].l){const y=(GUI[EQ[k]]||[]).filter(z=>z.b===q.n);p.push([EQ[k],q.n,q.q,q.u||"",q.s||"",q.c||"",y.map(z=>z.n+". "+z.t).join(" ")])}

/* ---- Matrix: los recorridos de matrix.html ---- */
const m=[...lee("matrix.html").matchAll(/\{id:"([\w-]+)",[^\n]*?t:"([^"]+)"[^\n]*\n\s*k:"([^"]*)",\s*r:"([^"]*)"/g)].map(x=>x.slice(1,5));

/* ---- ConsolaOBS: los tutoriales y las preguntas de consola-recorridos.js ---- */
const q=[...lee("consola-recorridos.js").matchAll(/^ \{id:"([\w-]+)",gr:"[^"]*",t:"([^"]+)",k:"([^"]*)",r:"([^"]*)"/gm)].map(x=>x.slice(1,5));

/* ---- OBS: cada opción suelta ---- */
const o=JSON.parse(lee("herramientas/obs-opciones.json")).map(x=>[x.id.slice(2),x.t,x.r,x.p,x.l]);

const sal="/* Lo arma herramientas/armar-buscador.js: no se edita a mano */\nwindow.BUS="+JSON.stringify({g,p,m,q,o})+";\n";
fs.writeFileSync(path.join(P,"buscador-datos.js"),sal);
/* el índice de guías queda con títulos y secciones: el texto ya está en buscador-datos.js */
global.window={};eval(lee("guias-index.js"));for(const k in window.GI)delete window.GI[k].x;fs.writeFileSync(path.join(P,"guias-index.js"),"window.GI="+JSON.stringify(window.GI)+";\n");
console.log(`guías ${g.length} · partes ${p.length} · Matrix ${m.length} · ConsolaOBS ${q.length} · OBS ${o.length} · ${(sal.length/1024|0)} KB`);
