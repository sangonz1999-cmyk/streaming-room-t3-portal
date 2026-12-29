/* Tutoriales y buscador de ConsolaOBS. Cada paso se repite hasta tocar "siguiente". */
const TOC=matchMedia("(pointer:coarse)").matches,CHI=()=>innerWidth<=900&&innerHeight>innerWidth,DER=TOC?"Mantené apretado":"Hacé clic derecho en",KD=TOC?"Mantener apretado":"Clic derecho";
const caj=id=>$(`.cd[data-f="${id}"]`),en=(id,s)=>()=>[caj(id)?.querySelector(s)],car=id=>()=>[caj(id)],uno=s=>()=>[$(s)],pdn=(n,g)=>()=>[$(`${g?`.gp[data-g="${g}"] `:""}.pd[data-p="${S.pad.find(p=>p.n===n)?.id}"]`)],item=t=>()=>[MN.map(m=>[...m.children].find(b=>b.dataset.n&&b.dataset.n.startsWith(t))).filter(Boolean).pop()],vent=()=>[$("#vens").lastElementChild],enV=s=>()=>[$("#vens").lastElementChild?.querySelector(s)];
const cl=(s,t,d,k)=>({s,t,d,c:1,k}),ve=(s,t,d)=>({s,t,d}),der=(s,t)=>cl(s,t,()=>{const e=s()[0],r=e.getBoundingClientRect();ctx(e,r.left+r.width*.55,r.top+Math.min(r.height*.55,120))},KD),toca=(s,t)=>cl(s,t,()=>s()[0].click());
const esp=ms=>new Promise(r=>setTimeout(r,ms));
async function mueve(id,a,ya){const f=src(id),r=TV.run;while(f.db!==a){movFader(f,Math.abs(a-f.db)<=.5||ya?a:f.db+Math.sign(a-f.db)*.5);if(!ya){await esp(55);if(r!==TV.run)throw"corte"}}}
async function rango(s,a,ya){const e=s()[0],r=TV.run,d=+e.value,n=ya?1:24;for(let i=1;i<=n;i++){e.value=d+(a-d)*i/n;e.dispatchEvent(new Event("input",{bubbles:true}));if(!ya){await esp(45);if(r!==TV.run)throw"corte"}}}
async function escribe(s,t,ya){const r=TV.run;for(let i=ya?t.length:1;i<=t.length;i++){const e=s()[0];if(!e)return;e.value=t.slice(0,i);e.dispatchEvent(new Event("input",{bubbles:true}));if(!ya){await esp(95);if(r!==TV.run)throw"corte"}}}
const abreBib=(t="Tranquila")=>{S.bib.on=true;S.bib.tab=t;pintaBib();pintaMini()},fila=(n,l="bi")=>()=>[$(`#bib [data-l="${l}"] .r[data-i="${TEMAS.find(t=>t.n===n).id}"]`)];
/* ventanas de OBS: son capturas, con las zonas que se van marcando */
const OBSV={menu:[490,269,{herr:[198,26,294,51],ws:[202,228,464,256]}],apagado:[675,600,{hab:[172,43,378,67]}],prendido:[675,600,{hab:[172,43,378,67],pue:[174,177,656,211],con:[174,247,498,281],inf:[174,289,656,323],ace:[412,554,494,588]}],datos:[451,432,{ip:[5,11,362,46],pue:[5,53,362,88],con:[5,95,362,130]}]};
const PAN=[420,235,{est:[8,24,130,60],car:[12,70,408,116],vin:[10,172,72,200],rei:[304,172,411,200]}];for(const k of["sin","esp"])OBSV["panel-"+k]=PAN;OBSV["panel-ok"]=[420,235,{est:[8,14,130,50],car:[12,70,408,106],arc:[12,132,408,160],vin:[10,183,72,209],rei:[304,183,411,209]}];OBSV["panel-caido"]=[420,235,{car:[12,80,408,116],rei:[304,154,411,180]}];
for(const k in OBSV)new Image().src=`img/consola/obs-${k}.webp`;
function vObs(k){const[w,h,z]=OBSV[k],g=k.startsWith("panel"),v=ven("obs",g?"OBS en la PC del stream · panel ConsolaOBS Sync":"OBS en la PC del stream",g?560:w,`<div class="ob"><div style="--m:${Math.min(w,g?0:460)}px"><img src="img/consola/obs-${k}.webp" width="${w}" height="${h}" alt="">${Object.entries(z).map(([n,r])=>`<i data-z="${n}" style="left:${r[0]/w*100}%;top:${r[1]/h*100}%;width:${(r[2]-r[0])/w*100}%;height:${(r[3]-r[1])/h*100}%"></i>`).join("")}</div></div>`);return v}
const zo=n=>()=>[$(`.vn[data-v=obs] [data-z=${n}]`)],cObs=()=>$$(".vn[data-v=obs]").forEach(e=>e.remove()),aj=i=>()=>[$$("#vens nav button")[i]],cmp=i=>()=>[$$(".vn[data-v=aj] label.f")[i]],inp=i=>()=>[$$(".vn[data-v=aj] label.f input")[i]],sws=i=>()=>[$$(".vn[data-v=aj] .sw")[i]];
const REC=[
 {id:"conectar",gr:"Lo primero",t:"Conectar la consola con OBS",k:"conectar;conexion;desconectado;obs;websocket;servidor;host;puerto;contraseña;clave;ip;no aparecen las fuentes",r:"En OBS se prende el servidor WebSocket. Después se copian la IP, el puerto y la contraseña en Ajustes › Conexión.",p:()=>[
  ve(uno("#chip"),"Si dice DESCONECTADO, la consola todavía no habla con OBS. Se arregla en dos partes: primero en OBS y después acá.",()=>vObs("menu")),
  ve(zo("herr"),"Esto es OBS, en la PC del stream. En el menú de arriba, tocá Herramientas."),
  cl(zo("ws"),"Y entrá en Ajustes del servidor WebSocket.",()=>vObs("apagado")),
  cl(zo("hab"),"Tildá Habilitar servidor WebSocket. Sin ese tilde la consola no se puede conectar.",()=>vObs("prendido")),
  ve(zo("pue"),"El puerto dejalo en 4455."),
  cl(zo("inf"),"Tocá Mostrar información de conexión.",()=>vObs("datos")),
  ve(zo("ip"),"Este número es la IP: va en Host."),
  ve(zo("con"),"Y esta es la contraseña. Con Copiar la copiás entera. No la compartas ni la muestres en pantalla."),
  cl(zo("con"),"Cerrá esa ventana y tocá Aceptar, para que el servidor quede prendido.",()=>vObs("prendido")),
  cl(zo("ace"),"Aceptar. En OBS ya está todo.",cObs),
  toca(uno("#bAj"),"Ahora en la consola: entrá en Ajustes."),
  ve(inp(0),"En Host va la IP que viste en OBS. Si OBS está en esta misma PC, va localhost.",y=>escribe(inp(0),"192.168.1.50",y)),
  ve(inp(1),"En Puerto, 4455."),
  ve(inp(2),"En Contraseña, la que copiaste de OBS.",y=>escribe(inp(2),"•••••••••••••••",y)),
  cl(enV("[data-con]"),"Y tocá CONECTAR.",()=>{if(!S.con)$("#vens [data-con]").click()}),
  ve(uno("#chip"),"Cuando queda azul, ya está. Aparecen las fuentes y la próxima vez se conecta sola.",()=>cierraV())],a:()=>{S.con=false;S.aj.tab=0;S.aj.host="";pinta()}},
 {id:"sinsonido",gr:"Lo primero",t:"No se escuchan los efectos ni la música",k:"no se escucha;no suena;no sale;no hay sonido;stream;publico;efecto;efectos;musica;mudo;ruta;carpeta;sincronizar",r:"Casi siempre es la ruta: OBS busca los sonidos en una carpeta que no existe. Se arregla sincronizando las dos PCs.",p:()=>[
  ve(en("efe",".vu"),"Tocá un efecto y mirá este medidor. Si no se mueve, OBS no está reproduciendo nada."),
  ve(car("efe"),"Lo más común es que OBS busque el sonido en una carpeta que no existe en la PC del stream. Se arregla sincronizando.",()=>vObs("panel-caido")),
  cl(zo("rei"),"En la PC del stream, mirá el panel ConsolaOBS Sync de OBS. Si está en rojo, tocá Reiniciar servidor.",()=>vObs("panel-sin")),
  ve(zo("est"),"Tiene que decir Servidor activo."),
  toca(()=>{cObs();return[$("#bAj")]},"Ahora en la consola: entrá en Ajustes."),
  toca(aj(3),"Sincronización."),
  toca(enV("[data-bus]"),"BUSCAR PCS encuentra la PC del stream. Las dos tienen que estar en la misma red."),
  cl(enV("[data-vin]"),"Si es la primera vez, hay que vincularlas. Primero se toca Vincular en el panel de OBS.",()=>vObs("panel-sin")),
  cl(zo("vin"),"Este es el botón. Te da 120 segundos.",()=>vObs("panel-esp")),
  toca(()=>{cObs();return[$("#vens [data-vin]")]},"Y antes de que pasen, tocás VINCULAR en la consola."),
  toca(enV("[data-sin]"),"Tocá SINCRONIZAR CON LA OTRA PC y esperá a que termine."),
  toca(aj(0),"Volvé a Conexión."),
  ve(cmp(3),"La Carpeta OBS se completó sola. Esa es la ruta que faltaba."),
  cl(pdn("Aplausos"),"Probá otra vez un efecto: ya tiene que sonar.",()=>{cierraV();tocaPad(S.pad[0].id)}),
  ve(car("efe"),"¿Sigue sin sonar? Fijate que esta tarjeta no esté silenciada ni con el auricular en azul, y que la escena tenga el tilde en Escenas permitidas.")],a:()=>{S.aj.host="192.168.1.50"}},
 {id:"sincronizar",gr:"Lo primero",t:"Pasar los efectos y la música a la otra PC",k:"sincronizar;otra pc;copiar;pasar;efectos;musica;vincular;notebook;panel",r:"Con OBS abierto en la PC del stream: buscar, vincular la primera vez y sincronizar.",p:()=>[
  cl(zo("vin"),"En la PC del stream, abrí OBS y buscá el panel ConsolaOBS Sync. La primera vez, tocá Vincular.",()=>vObs("panel-esp")),
  ve(zo("car"),"Queda esperando 120 segundos. Mientras tanto, andá a la consola."),
  toca(()=>{cObs();return[$("#bAj")]},"Entrá en Ajustes."),toca(aj(3),"Sincronización."),
  toca(enV("[data-bus]"),"BUSCAR PCS encuentra la otra. Las dos tienen que estar en la misma red."),
  toca(enV("[data-vin]"),"VINCULAR. Esto se hace una sola vez."),
  toca(enV("[data-sin]"),"Y SINCRONIZAR copia lo que falta de un lado y del otro. Hacelo cada vez que agregues sonidos.",),
  ve(()=>{if(!$(".vn[data-v=obs]")){cierraV();vObs("panel-ok")}return zo("arc")()},"En el panel de OBS queda todo en verde: conectado y con los archivos al día.")],a:()=>vObs("panel-sin")},
 {id:"pantalla",gr:"Lo primero",t:"Qué es cada parte de la pantalla",k:"pantalla;partes;que es;empezar;primera vez;interfaz",r:"A la izquierda las fuentes, a la derecha los efectos, abajo la música y arriba la conexión y los ajustes.",p:()=>[
  ve(uno("#fz"),"Fuentes de audio. Hay una tarjeta por cada sonido de OBS: micrófonos, música, cámaras."),
  ve(uno("#ttl"),"Acá dice qué escena está al aire. La cambia el productor desde OBS."),
  ve(uno("#pz"),"Efectos de sonido. Cada botón hace sonar uno y se llama pad."),
  ve(uno("#mini"),"El reproductor de la música de fondo."),
  ve(uno("#chip"),"La conexión con OBS. En azul está todo bien."),
  ve(uno("#bAj"),"Y los ajustes.")]},
 {id:"tarjeta",gr:"Fuentes",t:"Qué es cada parte de una fuente",k:"fuente;fuentes;tarjeta;partes;que es;medidor;parlantito;auricular",r:"Nombre, número, medidor, control de volumen, parlantito y auricular.",p:()=>[
  ve(car("loc"),"Una fuente es algo que suena en OBS. Esta es la de los conductores."),
  ve(en("loc",".hd"),"El nombre. Con un clic la seleccionás para abrir sus filtros o propiedades."),
  ve(en("loc",".db"),"El volumen en decibeles. 0 es el máximo y los números negativos son más bajos."),
  ve(en("loc",".vu"),"El medidor: cuánto suena ahora. Verde está bien, amarillo es fuerte y rojo es demasiado."),
  ve(en("loc",".fa"),"El control para subir y bajar.",y=>mueve("loc",-9,y)),
  ve(en("loc",".mt"),"El parlantito la silencia para todos."),
  ve(en("loc",".mo"),"El auricular elige si la escuchás vos, el público o los dos."),
  ve(car("esc"),"Si está en gris, está silenciada o es de una escena que ahora no está al aire.")]},
 {id:"escucho",gr:"Fuentes",t:"Qué escucha el público y qué escuchás vos",k:"audio;publico;stream;escuchar;parlantes;auriculares;monitoreo;que escucha",r:"El público escucha lo que sale por OBS. Lo tuyo se elige con el auricular de cada fuente y en Ajustes › Audio.",p:()=>[
  ve(car("loc"),"El público escucha todas las fuentes de la escena que no estén silenciadas. Vos no siempre escuchás lo mismo."),
  ve(en("loc",".mo"),"Con el auricular apagado, la fuente sale al aire pero vos no la escuchás."),
  toca(en("loc",".mo"),"En verde la escuchan los dos: vos y el público."),
  cl(en("loc",".mo"),"En azul la escuchás solo vos. Sirve para probar algo antes de que salga.",()=>monit(src("loc"),1)),
  toca(uno("#bAj"),"Los efectos y la música tienen su propia opción. Entrá en Ajustes."),
  toca(aj(2),"Audio."),
  ve(sws(0),"Escuchar acá es para los efectos en tus parlantes."),
  ve(sws(2),"Y Música en PC es para la música. Ninguna de las dos cambia lo que escucha el público.")]},
 {id:"mezcla",gr:"Fuentes",t:"Que la música no tape las voces",k:"mezcla;equilibrar;tapa;musica fuerte;voz;no se entiende;niveles;audio",r:"Primero se deja bien la voz y después se baja la música hasta que quede atrás.",p:()=>[
  ve(en("loc",".vu"),"Empezá por la voz. Cuando hablan, el medidor tiene que llegar al amarillo sin pasar al rojo."),
  ve(en("loc",".fa"),"Si hace falta, corregila con el control.",y=>mueve("loc",-5,y)),
  ve(en("mus",".fa"),"Después bajá la música hasta que la voz se entienda bien por encima.",y=>mueve("mus",-28,y)),
  ve(en("efe",".fa"),"Con los efectos es igual: que se noten, pero que no sean más fuertes que las voces.",y=>mueve("efe",-9,y))]},
 {id:"volumen",gr:"Fuentes",t:"Subir o bajar el volumen de una fuente",k:"volumen;fader;fuerte;bajo;bajar;subir;microfono;voz;medidor;db;decibeles",r:"Se arrastra el control blanco de la tarjeta y se mira el medidor para no pasarse.",p:()=>[
  ve(car("loc"),"Cada tarjeta es una fuente de sonido de OBS. Esta es la de los conductores."),
  ve(en("loc",".vu"),"El medidor muestra cuánto suena ahora. Lo normal es que la voz llegue al amarillo."),
  ve(en("loc",".fa"),"Arrastrá el control hacia abajo para bajar el volumen.",y=>mueve("loc",-15,y)),
  ve(en("loc",".fa"),"Y hacia arriba para subirlo. El cambio se hace al instante en OBS.",y=>mueve("loc",-3,y)),
  ve(en("loc",".db"),"Acá está el número: 0 es el máximo del control. Si queda en el rojo, bajalo un poco.")]},
 {id:"silenciar",gr:"Fuentes",t:"Silenciar un micrófono",k:"mute;mutear;silenciar;callar;apagar;microfono;desmutear",r:"Con el parlantito de la tarjeta. En rojo está silenciada; otro clic y vuelve.",p:()=>[
  toca(en("loc",".mt"),"Tocá el parlantito para silenciar la fuente."),
  ve(car("loc"),"Quedó roja y en gris: el público no la escucha. El medidor se sigue moviendo, así sabés que el micrófono anda."),
  toca(en("loc",".mt"),"Tocalo de nuevo y vuelve a sonar.")]},
 {id:"auricular",gr:"Fuentes",t:"Escuchar una fuente por los auriculares",k:"auricular;auriculares;monitoreo;monitor;escuchar;solo yo;stream;verde;azul",r:"Clic en el auricular: en verde la escuchás vos y el público. En azul la escuchás solo vos.",p:()=>[
  toca(en("nav",".mo"),"Tocá el auricular. En verde, vos también la escuchás y sigue saliendo en el stream."),
  der(en("nav",".mo"),DER+(TOC?" el auricular para ver las tres opciones.":" el auricular para ver las tres opciones.")),
  cl(item("🎧 SOLO YO"),"SOLO YO sirve para probar algo sin que salga al aire.",()=>{cierraM();monit(src("nav"),1)}),
  ve(en("nav",".mo"),"Ojo: en azul el público no la escucha. Antes de salir al aire, volvé a dejarla en verde o apagada.")],a:()=>{S.esc=2;S.ord.esc=1;pinta()}},
 {id:"filtros",gr:"Fuentes",t:"Una voz se escucha bajita o con ruido",k:"filtro;filtros;ruido;ganancia;bajita;baja;subir;compresor;limpiar;voz;fondo;zumbido",r:"Se agregan filtros a la fuente: Eliminación de ruido para limpiar y Ganancia para subirla.",p:()=>[
  cl(en("pro",".hd"),"Tocá el nombre de la fuente para seleccionarla.",()=>{S.sel="pro";pintaF()}),
  toca(uno("#bFil"),"Después, tocá Filtros."),
  toca(enV("[data-h=mas]"),"El + agrega un filtro nuevo."),
  toca(item("Eliminación de ruido"),"Eliminación de ruido saca el ruido de fondo."),
  ve(enV(".cs"),"En Método dejá RNNoise, que es el que mejor limpia las voces."),
  toca(enV("[data-h=mas]"),"Si además suena bajita, agregá otro."),
  toca(item("Ganancia"),"Ganancia la hace sonar más fuerte."),
  ve(enV("input[type=range]"),"Subila de a poco, mirando que el medidor no llegue al rojo.",y=>rango(enV("input[type=range]"),6,y)),
  toca(enV(".li [data-o]"),"El ojito apaga y prende cada filtro, para comparar cómo suena con y sin él."),
  toca(enV(".cs [data-c]"),"Listo. Los filtros quedan guardados en OBS.")]},
 {id:"propiedades",gr:"Fuentes",t:"Cambiar qué micrófono usa una fuente",k:"propiedades;dispositivo;microfono;cambiar;entrada;focusrite;elegir",r:"Doble clic en el nombre de la fuente y elegís el dispositivo.",p:()=>[
  cl(en("loc",".hd"),TOC?"Tocá el nombre de la fuente y después el botón Propiedades.":"Hacé doble clic en el nombre de la fuente. También sirve el botón Propiedades.",()=>{S.sel="loc";pintaF();vProp(src("loc"))},TOC?"":"Doble clic"),
  ve(enV("select"),"En Dispositivo elegís el micrófono o la placa.",()=>{$("#vens select").selectedIndex=1}),
  toca(enV("[data-s]"),"Y Aceptar para guardarlo.")]},
 {id:"ordenar",gr:"Fuentes",t:"Ordenar las fuentes",k:"orden;ordenar;primero;mover;arrastrar;grises;otras escenas;tarjetas",r:"En ☰ elegís qué va primero. También podés arrastrar las tarjetas.",p:()=>[
  toca(uno("#hF"),"Tocá ☰ para elegir el orden."),
  toca(item("Escena actual"),"Escena actual primero pone adelante las que suenan en la escena que está al aire."),
  toca(item("Fuentes de otras escenas"),"Y si te molestan las grises, acá las sacás de la vista."),
  ve(uno("#fu"),"Quedan solo las de esta escena. Si querés tu propio orden, arrastrá las tarjetas desde el nombre.",()=>cierraM())]},
 {id:"ocultar",gr:"Fuentes",t:"Ocultar una fuente que no se usa",k:"ocultar;esconder;sacar;fuente;mostrar",r:"Clic derecho en la tarjeta › Ocultar fuente. Se silencia y va al final.",p:()=>[
  der(en("vid",".hd"),DER+" la fuente."),toca(item("Ocultar"),"Elegí Ocultar fuente."),
  ve(car("vid"),"Queda silenciada, apagada y al final de todo."),der(en("vid",".hd"),"Para que vuelva, lo mismo."),toca(item("Mostrar"),"Mostrar fuente la deja como estaba antes.")]},
 {id:"etiqueta",gr:"Fuentes",t:"Ponerle nombre y color a una fuente",k:"renombrar;nombre;color;etiqueta;cambiar nombre",r:"Todo está en el menú de clic derecho de la tarjeta.",p:()=>[
  der(en("cd",".hd"),DER+" la fuente."),toca(item("Renombrar"),"Renombrar le cambia el nombre. También cambia en OBS."),
  ve(en("cd",".hd"),"Escribís el nombre nuevo y apretás Enter.",async y=>{await escribe(()=>[caj("cd").querySelector("input")],"Mic cámara 1",y);src("cd").n="Mic cámara 1";pintaF()}),
  der(en("cd",".hd"),"Para el color, abrí el menú de nuevo."),toca(item("Color de etiqueta"),"Entrá en Color de etiqueta."),
  cl(()=>[$$(".pal button")[3]],"Y elegí uno. Ayuda a encontrarla rápido.",()=>{cierraM();src("cd").col=3;pintaF()}),ve(car("cd"),"Así queda.")]},
 {id:"agregar",gr:"Fuentes",t:"Agregar una fuente de audio nueva",k:"agregar;nueva;fuente;microfono;crear;sumar",r:"Clic derecho en el fondo del panel › Agregar fuente.",p:()=>[
  cl(uno("#fz"),DER+(TOC?" una parte vacía del panel.":" una parte vacía del panel."),()=>{const r=$("#fz").getBoundingClientRect();menuP(r.left+r.width*.4,r.top+r.height*.4)},KD),
  toca(item("Agregar fuente"),"Entrá en Agregar fuente."),toca(item("Captura de entrada"),"Para un micrófono es Captura de entrada audio."),
  ve(enV(".tx"),"Ponele un nombre que se entienda.",y=>escribe(enV(".tx"),"Invitado",y)),toca(enV("[data-s]"),"Y Agregar."),
  ve(()=>[$("#fu").lastElementChild],"Ya aparece en la consola y también en la escena de OBS.")]},
 {id:"efecto",gr:"Efectos",t:"Hacer sonar un efecto",k:"efecto;efectos;sonido;pad;aplausos;boton;soundboard;tocar;cortar",r:"Un clic lo hace sonar y otro clic lo apaga de a poco.",p:()=>[
  cl(pdn("Viento"),"Tocá un pad y suena para vos y para el público.",()=>tocaPad(S.pad.find(p=>p.n==="Viento").id)),
  ve(pdn("Viento"),"La barra y el número muestran cuánto le falta."),
  cl(pdn("Viento"),"Si lo querés cortar antes, tocalo otra vez: se apaga de a poco, en dos segundos.",()=>{if(SON){SON.t0-=.5;tocaPad(SON.id)}}),
  ve(car("efe"),"Todos los efectos salen por esta tarjeta. Si suenan muy fuerte, bajalos desde acá.",y=>mueve("efe",-10,y))]},
 {id:"buscar",gr:"Efectos",t:"Encontrar un efecto rápido",k:"buscar;encontrar;buscador;efecto;rapido",r:"Con el buscador de arriba de los efectos.",p:()=>[
  ve(uno(".bus"),"Escribí una parte del nombre.",y=>escribe(uno("#qE"),"cam",y)),ve(uno("#pz"),"Queda solo lo que coincide. También encuentra los que están ocultos."),
  cl(uno("#qX"),"Con la ✕ vuelven todos.",()=>{$("#qE").value="";pintaPads()})]},
 {id:"pad",gr:"Efectos",t:"Agregar un efecto nuevo",k:"agregar;nuevo;pad;sonido;imagen;asignar;detectar;carpeta",r:"AGREGAR PAD, tocás el pad vacío y elegís el audio.",p:()=>[
  cl(uno("[data-a=agr]"),"Abajo de todo está AGREGAR PAD.",()=>{$("[data-a=agr]").click()}),
  cl(()=>[$(".pd.va")],"Aparece un pad vacío. Tocalo para ponerle un sonido.",()=>vSon(S.pad[S.pad.length-1])),
  toca(()=>[$$("#vens .ls button")[8]],"Elegí el archivo de audio."),
  der(pdn("Golpe"),"Con clic derecho se le puede cambiar la imagen, el nombre y el volumen.".replace("Con clic derecho",TOC?"Manteniéndolo apretado":"Con clic derecho")),
  toca(item("Color de etiqueta"),"También el color del borde."),cl(()=>[$$(".pal button")[2]],"Los del mismo color quedan juntos.",()=>{cierraM();const p=S.pad.find(q=>q.n==="Golpe");p.c=2;pintaPads()}),
  ve(uno("[data-a=det]"),"Otra forma: copiás los audios en la carpeta de sonidos y DETECTAR SONIDOS arma los pads solo.")]},
 {id:"secciones",gr:"Efectos",t:"Agrupar los efectos en secciones",k:"seccion;secciones;grupo;agrupar;ordenar;carpetas;organizar",r:"Se crean en ☰ › Gestionar secciones y cada pad se mueve con clic derecho.",p:()=>[
  toca(uno("#hE"),"Tocá ☰ en Efectos de sonido."),toca(item("Gestionar"),"Entrá en Gestionar secciones."),
  ve(enV(".nv"),"Escribí el nombre de la sección.",y=>escribe(enV(".nv"),"Risas",y)),toca(enV("[data-ag]"),"Y Agregar. Ya podés cerrar la ventana."),
  cl(pdn("Risa"),(TOC?"Mantené apretado":"Ahora hacé clic derecho en")+" el sonido que va ahí.",()=>{cierraV();const e=pdn("Risa")()[0],r=e.getBoundingClientRect();ctx(e,r.left+r.width*.5,r.top+40)},KD),
  toca(item("Mover a sección"),"Mover a sección…"),toca(item("Risas"),"…y elegís cuál."),ve(()=>[...pdn("Risa")()],"Listo, quedó en su grupo.")]},
 {id:"favorito",gr:"Efectos",t:"Tener a mano los efectos más usados",k:"favorito;favoritos;estrella;usados;arriba",r:"Los favoritos aparecen arriba de todo.",p:()=>[
  der(pdn("Campana"),DER+" el efecto."),toca(item("Agregar a favoritos"),"Agregar a favoritos."),ve(pdn("Campana","fav"),"Ahora también está arriba de todo. En su lugar de siempre lleva una estrella.")]},
 {id:"musica",gr:"Música",t:"Poner música de fondo",k:"musica;fondo;tema;cancion;biblioteca;reproducir;poner;spotify",r:"Se abre Biblioteca, se elige un tema y el volumen se maneja con la tarjeta Música.",p:()=>[
  toca(uno("#mini .bl"),"Tocá Biblioteca."),toca(uno('#bib [data-t="Tranquila"]'),"Cada pestaña es una carpeta de música."),
  toca(fila("Lluvia en la ventana"),"Un clic en el tema y empieza a sonar."),
  ve(uno("#mini .bq"),"Con estos botones pausás, pasás de tema o la cortás."),
  ve(CHI()?uno("#mini .bl"):en("mus",".fa"),CHI()?"El volumen que escucha el público se cambia en la tarjeta Música. El parlantito de acá al lado es solo para tus parlantes.":"El volumen que escucha el público es el de la tarjeta Música. El parlantito del reproductor es solo para tus parlantes.",y=>{if(CHI()){S.bib.on=false;pintaBib();pintaMini()}return mueve("mus",-26,y)})]},
 {id:"playlist",gr:"Música",t:"Armar la playlist del programa",k:"playlist;lista;temas;armar;agregar;orden;repetir;aleatorio;mezclar",r:"Se agregan temas con clic derecho o arrastrándolos a la lista de la izquierda.",p:()=>[
  der(fila("Tarde de estudio"),DER+" un tema."),toca(item("Agregar a la playlist"),"Agregar a la playlist. También podés arrastrarlo."),
  ve(fila("Tarde de estudio","pl"),"Ya está en la lista. Los temas suenan en ese orden."),
  toca(uno("#mini [data-m=modo]"),"Con este botón elegís: repetir la lista, mezclar los temas o que pare al terminar."),
  toca(uno("[data-b=cam]"),"Cambiar pasa de tu playlist a la carpeta. Cada una sigue por donde iba.")],a:()=>abreBib()},
 {id:"permitidas",gr:"Escenas",t:"Elegir en qué escenas salen los efectos y la música",k:"escena;escenas;permitidas;permitida;efectos;musica;no sale",r:"Clic derecho en el fondo del panel › Escenas permitidas.",p:()=>[
  cl(uno("#fz"),DER+" una parte vacía del panel de fuentes.",()=>{const r=$("#fz").getBoundingClientRect();menuP(r.left+r.width*.4,r.top+r.height*.3)},KD),
  toca(item("Escenas permitidas"),"Entrá en Escenas permitidas."),ve(enV(".ls"),"Efectos y Música salen solo en las escenas que tienen el tilde."),
  toca(()=>[$$("#vens .ls button")[2]],"Si en una no los querés, sacáselo.")]},
 {id:"ajustes",gr:"Ajustes",t:"Qué hay en Ajustes",k:"ajustes;configuracion;opciones;que es;pestañas",r:"Cinco partes: Conexión, Apariencia, Audio, Sincronización y Actualización.",p:()=>[
  toca(uno("#bAj"),"Ajustes está arriba a la derecha."),
  toca(aj(0),"Conexión tiene los datos para unir la consola con OBS."),
  toca(aj(1),"Apariencia cambia el tamaño, el diseño y el estilo."),
  toca(aj(2),"Audio elige qué suena en tu computadora."),
  toca(aj(3),"Sincronización copia los efectos y la música entre las dos PCs."),
  toca(aj(4),"Y Actualización busca versiones nuevas.")]},
 {id:"audioaj",gr:"Ajustes",t:"Elegir qué suena en tu computadora",k:"audio;escuchar aca;nivelar;musica en pc;parlantes;no escucho",r:"En Ajustes › Audio hay tres opciones: Escuchar acá, Nivelar efectos y Música en PC.",p:()=>[
  ve(()=>[$("#vens nav .on")],"Esto está en Ajustes › Audio."),
  ve(sws(0),"Escuchar acá: los efectos suenan también en tus parlantes."),
  ve(sws(1),"Nivelar efectos: los deja a todos con un volumen parecido. Conviene tenerlo prendido."),
  cl(()=>[$$(".vn[data-v=aj] .sw button")[2]],"Música en PC: prendelo si querés escuchar la música de fondo.",()=>{if(!S.aj.mpc)$$(".vn[data-v=aj] .sw button")[2].click()}),
  ve(sws(2),"Nada de esto cambia lo que escucha el público.")],a:()=>vAj(2)},
 {id:"carpeta",gr:"Ajustes",t:"Para qué sirve la Carpeta OBS",k:"carpeta obs;ruta;probar ruta;assets;donde estan los sonidos",r:"Le dice a OBS en qué carpeta de su PC están los sonidos. Se completa sola al sincronizar.",p:()=>[
  ve(cmp(3),"La consola no le manda el sonido a OBS: le dice qué archivo tiene que reproducir. Esta es la carpeta donde OBS lo busca."),
  ve(cmp(3),"Si está vacía o es de otra PC, OBS no encuentra los sonidos y no se escucha nada."),
  toca(enV("[data-ruta]"),"PROBAR RUTA te dice si está bien."),
  toca(aj(3),"Lo mejor es no escribirla a mano: sincronizá y se completa sola.")],a:()=>{S.aj.carp="C:\\ConsolaOBS-OBS\\assets";vAj(0)}},
 {id:"noencuentra",gr:"Ajustes",t:"Las dos PCs no se encuentran",k:"no aparece;no encuentra;buscar pcs;firewall;red;wifi;ip",r:"Tienen que estar en la misma red, con OBS abierto y el panel en Servidor activo. Si no, FIREWALL.",p:()=>[
  ve(zo("est"),"Primero mirá el panel ConsolaOBS Sync en la PC del stream. Tiene que decir Servidor activo.",()=>{cObs();vAj(3)}),
  ve(enV("[data-bus]"),"Las dos PCs tienen que estar en la misma red. Después probá otra vez con BUSCAR PCS."),
  ve(()=>[$$("#vens .bf button").find(b=>b.textContent.includes("FIREWALL"))],"Si no aparece, tocá FIREWALL. Le da permiso en Windows para comunicarse."),
  toca(enV("[data-bus]"),"Y buscá de nuevo.")],a:()=>vObs("panel-sin")},
 {id:"actualizar",gr:"Ajustes",t:"Actualizar la consola",k:"actualizar;version;nueva;update",r:"Se fija sola al abrir. También se puede buscar en Ajustes › Actualización.",p:()=>[
  toca(uno("#bAj"),"Entrá en Ajustes."),toca(aj(4),"Actualización."),
  ve(()=>[$$("#vens .bf button")[0]],"Tocá BUSCAR ACTUALIZACIONES. Si hay una versión nueva, se instala sin borrar tu configuración.")]},
 {id:"tamano",gr:"Ajustes",t:"Agrandar las tarjetas o cambiar el diseño",k:"tamaño;agrandar;chico;grande;diseño;apariencia;interfaz;moderna;profesional;verde",r:"En Ajustes › Apariencia. Se aplica en el acto.",p:()=>[
  toca(uno("#bAj"),"Entrá en Ajustes."),toca(()=>[$$("#vens nav button")[1]],"Tocá Apariencia."),
  ve(enV("[data-k=ico]"),"Íconos agranda o achica las tarjetas y los pads.",()=>cam("ico","Grande")),ve(enV("[data-k=alto]"),"Alto hace más largas las tarjetas, para ver mejor el medidor.",()=>cam("alto","Alto")),ve(enV("[data-k=dis]"),"Diseño cambia de lado las fuentes y los efectos.",()=>cam("dis","Fuentes derecha")),
  ve(enV("[data-k=int]"),"Y en Interfaz está el estilo Profesional, en verde.",()=>cam("int","Profesional"))]}];
const cam=(k,v)=>{const s=$(`#vens [data-k=${k}]`);s.value=v;s.dispatchEvent(new Event("change",{bubbles:true}))};
const FAQ=[
 {id:"grises",gr:"Dudas",t:"¿Por qué hay tarjetas en gris?",k:"gris;grises;apagada;apagadas;no se puede",r:"Porque están silenciadas o porque son de una escena que ahora no está al aire. Las podés mover igual. Si te molestan, en ☰ sacás las de otras escenas.",tour:"ordenar"},
 {id:"nomusica",gr:"Dudas",t:"Puse música y yo no la escucho",k:"no escucho;musica;parlantes;pc;auriculares",r:"La música sale por el stream, no por tus parlantes. Para escucharla vos también, prendé Ajustes › Audio › Música en PC.",f:()=>vAj(2),fb:"Abrir Ajustes › Audio"},
 {id:"rojo",gr:"Dudas",t:"El medidor llega al rojo",k:"rojo;satura;fuerte;distorsion;explota;pico",r:"Está demasiado fuerte y puede sonar roto. Bajá el control de esa fuente. Si tiene un filtro de Ganancia, bajalo primero.",tour:"volumen"},
 {id:"conductor",gr:"Dudas",t:"El micrófono se mueve pero no se escucha",k:"no se escucha;microfono;conductor;silenciado;mudo",r:"Mirá el parlantito: si está rojo, está silenciado. Después el auricular: en azul lo escuchás solo vos.",tour:"silenciar"}];
const TODO=[...REC,...FAQ];
/* ---------- buscador ---------- */
function busca(q){const ws=nor(q).split(/\s+/).filter(w=>w.length>2);if(!ws.length)return[];return TODO.map(h=>{const t=nor(h.t),k=nor(h.k),r=nor(h.r);let s=0;for(const w of ws)s+=t.includes(w)?3:k.includes(w)?2:r.includes(w)?1:0;return[h,s]}).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,6).map(x=>x[0])}
const bq=$("#bq"),br=$("#br"),fl=h=>`<button data-id="${h.id}">${h.t}<small>${h.p?"Te lo muestro paso a paso":"Respuesta corta"}</small></button>`;
const lista=l=>{br.innerHTML=l.length?l.map(fl).join(""):"<button disabled>No encontré eso. Probá con otras palabras o mirá la lista de Aprender.</button>";br.classList.add("on")};
const sug=()=>bq.value.trim()?lista(busca(bq.value)):lista(["volumen","silenciar","musica","efecto","sinsonido"].map(i=>TODO.find(h=>h.id===i)));
bq.addEventListener("input",sug);bq.addEventListener("focus",sug);bq.addEventListener("keydown",e=>{if(e.key==="Enter"){const b=br.querySelector("[data-id]");b&&b.click()}if(e.key==="Escape"){br.classList.remove("on");bq.blur()}});
br.addEventListener("click",e=>{const b=e.target.closest("[data-id]");if(b){br.classList.remove("on");bq.value="";bq.blur();abre(b.dataset.id)}});document.addEventListener("click",e=>{if(!e.target.closest(".pre"))br.classList.remove("on")});
$("#bTut").onclick=bajo($("#bTut"),(x,y)=>{const f=[];let g="";for(const h of TODO){if(h.gr!==g)f.push({h:g=h.gr});f.push({t:h.t,u:h.p?"▸":"?",f:()=>abre(h.id)})}menu(x,y,f)});
document.body.insertAdjacentHTML("beforeend",`<div id="ans" role="dialog"></div><div id="velo"><div id="luz"></div><div id="mano"><svg viewBox="0 0 24 24"><path d="M5 2l14 11-6.5 1L9 21z"/></svg><i></i><b></b></div><div id="dice" role="dialog" aria-live="polite"><div class="ba"><i></i></div><button class="cerrar" data-v="fin" aria-label="Cerrar" title="Cerrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><b class="ti"></b><p></p><small class="rp">Se repite hasta que toques ›</small><div class="bo2"><button data-v="ant" aria-label="Paso anterior">‹</button><button data-v="pau">Pausa</button><button data-v="sig" aria-label="Paso siguiente">›</button><span></span></div></div></div>`);
function abre(id){const h=TODO.find(x=>x.id===id);if(!h)return;cierraM();if(h.p)return ver(h);const a=$("#ans");a.innerHTML=`<button class="cerrar"  aria-label="Cerrar" title="Cerrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><h3>${h.t}</h3><p>${h.r}</p><div class="bo">${h.tour?'<button data-t="1">Mostrámelo</button>':""}${h.f?`<button data-f="1">${h.fb}</button>`:""}</div>`;a.classList.add("on");a.onclick=e=>{const b=e.target.closest("button");if(!b)return;a.classList.remove("on");if(b.dataset.t)abre(h.tour);if(b.dataset.f)h.f()}}
/* ---------- reproductor de tutoriales ---------- */
const TV={on:false,run:0,i:0,rec:null,pasos:[],pausa:false,ya:false,rep:false,fin:false};
const luz=$("#luz"),mano=$("#mano"),dice=$("#dice"),dq=s=>dice.querySelector(s);
const dormir=(ms,run)=>new Promise((ok,no)=>{let q=ms;const t=()=>{if(run!==TV.run)return no("corte");if(!TV.pausa)q-=40;q<=0?ok():setTimeout(t,40)};t()});
let BF=null;const bl=()=>{try{return((BF&&BF())||[]).filter(Boolean)}catch(e){return[]}};
const union=l=>{const r=l.filter(e=>e.isConnected).map(e=>e.getBoundingClientRect());return r.length?{l:Math.max(0,Math.min(...r.map(x=>x.left))),t:Math.max(0,Math.min(...r.map(x=>x.top))),r:Math.min(innerWidth,Math.max(...r.map(x=>x.right))),b:Math.min(innerHeight,Math.max(...r.map(x=>x.bottom)))}:null};
function sigue(){if(!TV.on||!BF)return;const u=union(bl());if(!u||u.r<=u.l||u.b<=u.t){luz.style.opacity=0;return}luz.style.opacity=1;Object.assign(luz.style,{left:u.l-4+"px",top:u.t-4+"px",width:u.r-u.l+8+"px",height:u.b-u.t+8+"px"});mano.style.transform=`translate(${(u.l+u.r)/2}px,${u.t+Math.min((u.b-u.t)/2,130)}px)`}
setInterval(sigue,70);
function lleva(){const e=bl()[0],m=e&&e.closest(".mn");if(m&&m.scrollHeight>m.clientHeight+2)m.scrollTop=e.offsetTop-m.clientHeight/2;if(!e||e.closest(".mn,.vt")||e.id==="fz"||e.id==="fu"||e.id==="pz")return;e.scrollIntoView({block:e.closest("#pz")?"center":"nearest",inline:"center"});const f=$("#fz");if(e.closest("#fz")&&innerWidth>900)f.scrollLeft=0}
/* el cartel busca el rincón donde menos tapa */
function cartel(){const w=dice.offsetWidth,h=dice.offsetHeight,W=innerWidth,H=innerHeight,m=8,z=[...bl(),...MN,...$("#vens").children].map(e=>e.getBoundingClientRect()),u=union(bl());const c=[[W/2-w/2,H-h-m],[W-w-m,H-h-m],[m,H-h-m],[W/2-w/2,52],[W-w-m,52],[m,52],[W-w-m,H/2-h/2],[m,H/2-h/2]];if(u)c.push([u.r+18,lim(u.t,m,H-h-m)],[u.l-w-18,lim(u.t,m,H-h-m)],[lim(u.l,m,W-w-m),u.b+18],[lim(u.l,m,W-w-m),u.t-h-18]);
 const tapa=(x,y)=>z.reduce((s,r,i)=>s+Math.max(0,Math.min(x+w+14,r.right)-Math.max(x-14,r.left))*Math.max(0,Math.min(y+h+14,r.bottom)-Math.max(y-14,r.top))*(i<1?4:1),0)+(u?Math.hypot(x+w/2-(u.l+u.r)/2,y+h/2-(u.t+u.b)/2)*.6:0);const[x,y]=c.filter(([x,y])=>x>=0&&y>=0&&x+w<=W&&y+h<=H).sort((a,b)=>tapa(...a)-tapa(...b))[0]||[m,H-h-m];dice.style.left=x+"px";dice.style.top=y+"px"}
function dibuja(){const s=TV.pasos[TV.i],n=TV.pasos.length;dq(".ti").textContent=TV.rec.t;dq("p").textContent=s.t;dq(".ba i").style.width=(TV.i+1)/n*100+"%";dq("[data-v=ant]").disabled=!TV.i;dq(".rp").hidden=false;dq(".fi")?.remove();dq("[data-v=pau]").hidden=false;dq("[data-v=pau]").textContent=TV.pausa?"Seguir":"Pausa";dq(".bo2 span").textContent=`${TV.i+1} de ${n}`}
const lectura=t=>1300+t.split(" ").length*380;
async function hace(s){if(s.d)await s.d(TV.ya)}
async function paso(run){const s=TV.pasos[TV.i];dibuja();BF=s.s;lleva();sigue();cartel();await dormir(700,run);lleva();sigue();cartel();const L=lectura(s.t)*(TV.rep?.55:1);await dormir(L*(s.c?.55:.3),run);if(s.k){mano.querySelector("b").textContent=s.k;mano.classList.add("tk")}if(s.c){mano.classList.add("clic");await dormir(260,run);mano.classList.remove("clic")}await hace(s);mano.classList.remove("tk");await dormir(L*(s.c?.45:.7),run)}
function limpio(){$("#avi").classList.remove("on");cierraM();cierraV();cortaPad(1);$("#qE").value="";qM="";S=nuevo();pinta();$("#pz").scrollTop=0;if(TV.rec.a)TV.rec.a()}
async function rehace(n){TV.ya=true;try{for(let j=0;j<n;j++){BF=TV.pasos[j].s;await hace(TV.pasos[j])}}finally{TV.ya=false}}
async function jugar(n){const run=++TV.run;TV.i=n;TV.rep=false;try{for(;;){await paso(run);await dormir(1700,run);limpio();await rehace(TV.i);TV.rep=true}}catch(x){if(x!=="corte")console.error(TV.rec.id,TV.i+1,x)}}
async function salta(n){const run=++TV.run;TV.fin=TV.pausa=false;mano.classList.remove("tk","clic");limpio();try{await rehace(n)}catch(x){console.error(TV.rec.id,x)}if(run===TV.run)jugar(n)}
function cierre(){TV.run++;TV.fin=true;dq(".rp").hidden=true;dq("[data-v=pau]").hidden=true;if(!dq(".fi"))dq("p").insertAdjacentHTML("afterend",`<div class="fi"><em>${TV.rec.r}</em><button data-v="pro">Probarlo vos</button><button data-v="otra" style="background:#ffffff1f">Ver de nuevo</button></div>`);cartel()}
let FOTO=null,VUELVE=false;
function ver(h){if(!TV.on){FOTO=cop(S);VUELVE=EXP;if(EXP)modoExp(false,1)}TV.rec=h;TV.on=true;TV.fin=TV.pausa=false;sacaTip();document.documentElement.classList.add("tour");limpio();TV.pasos=h.p();mano.style.transform=`translate(${innerWidth/2}px,${innerHeight*.6}px)`;luz.style.opacity=0;jugar(0)}
function salir(pr){if(!TV.on)return;TV.run++;TV.on=false;BF=null;document.documentElement.classList.remove("tour");cierraM();cierraV();cortaPad(1);$("#qE").value="";S=FOTO;pinta();if(VUELVE&&!pr)modoExp(true,1);else if(pr)modoExp(false)}
$("#velo").addEventListener("click",e=>{e.stopPropagation();const v=e.target.closest("[data-v]"),k=v&&v.dataset.v;if(k==="ant")salta(Math.max(0,TV.i-1));else if(k==="sig"){TV.i>=TV.pasos.length-1?cierre():salta(TV.i+1)}else if(k==="otra")ver(TV.rec);else if(k==="fin")salir();else if(k==="pro")salir(1);else if(k==="pau"){TV.pausa=!TV.pausa;v.textContent=TV.pausa?"Seguir":"Pausa"}});
addEventListener("keydown",e=>{if(!TV.on)return;const k={ArrowLeft:"ant",ArrowRight:"sig"," ":"pau",Escape:"fin"}[e.key];if(k){e.preventDefault();e.stopPropagation();const b=dq(`[data-v=${k}]`);b&&!b.disabled&&b.click()}},true);
addEventListener("resize",()=>{if(TV.on)cartel()});
const h0=location.hash.match(/^#ver-(.+)$/);if(h0)setTimeout(()=>abre(h0[1]),300);
