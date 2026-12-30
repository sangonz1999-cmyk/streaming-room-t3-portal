/* ============ EL BUSCADOR DEL PORTAL ============
   Entiende preguntas, sinónimos y errores de tipeo. No usa internet: todo sale de buscador-datos.js y de las listas de acá abajo.
   Cada resultado es un lugar exacto: una parte de una guía, un equipo, una perilla, una opción de OBS. */

/* lo que aparece antes de escribir */
const SUGIERE=["¿Cómo funciona el mixer?","No se escucha a un conductor","¿Para qué sirve cada perilla de la Focusrite?","¿Cómo agrego una transmisión?","¿Dónde se guarda la grabación?","Una cámara se ve negra","¿Cómo hago una miniatura?","¿Cómo hablo con los conductores sin salir al aire?"];

/* ---- lugares que no son una guía: [dirección, tipo, título, dónde está, respuesta corta, frases con las que alguien lo buscaría, foto] ---- */
const CX="Guía de conexiones";
const TEMAS=[
 ["conexiones.html#mixer","eq","Mixer de los conductores",CX,"Junta las cinco voces en una sola señal. Cada palanca blanca es el volumen de un conductor y la roja, el de todos juntos. Lo que sale va a la entrada 1 de la Focusrite.","mixer;como funciona el mixer;que es el mixer;para que sirve cada perilla del mixer;mixer ross;consola de sonido;mezcladora;botones del mixer;subir el volumen de un conductor;un conductor se escucha muy bajo;un conductor habla muy fuerte;bajar a un conductor;palancas","mixer-m-s"],
 ["conexiones.html#mc4u","eq","Mixer del sonidista",CX,"El sonidista tiene su mixer aparte. Así ajusta su volumen sin tocar el de los conductores, y entra por la segunda entrada de la Focusrite. Su micrófono va en el canal 1 y la palanca roja es la general.","mixer sonidista;mixer;como funciona el mixer del sonidista;hugel;mixer azul;no se escucha al sonidista;el sonidista no se escucha;voz con eco efecto","hugel-m-s"],
 ["conexiones.html#placa","eq","Focusrite",CX,"Convierte el sonido de los equipos en algo que la PC entiende, y hace el camino de vuelta hacia los auriculares. La entrada 1 es el mixer de los conductores y la 2, el del sonidista.","focusrite;fixture;fixtur;scarlett;placa de sonido;placa de audio;interfaz de audio;para que sirve la focusrite;como funciona la focusrite;perillas de la focusrite;botones de la focusrite;los micros no llegan a la pc","placa-s"],
 ["conexiones.html#amp0","eq","Amplificador de auriculares",CX,"El sonido sale de la Focusrite por un solo cable. El amplificador lo reparte, y cada perilla es el volumen de un conductor.","amplificador;amplificador de auriculares;volumen de los auriculares de un conductor;un conductor no escucha nada;subir los auriculares;repartir auriculares","amp8-s"],
 ["conexiones.html#m0","eq","Micrófonos de los conductores",CX,"Son cinco y cada uno va por su cable verde a un canal del mixer. De muy lejos la voz se pierde y, muy pegado, suena más fuerte que los demás.","microfono;microfonos;microfonos de los conductores;donde se conecta el microfono;a que distancia hablar del microfono;no se escucha a un conductor;no se escucha un conductor;cuantos microfonos hay;un microfono no anda","mic-s"],
 ["conexiones.html#a0","eq","Auriculares de los conductores",CX,"Les llegan las cinco voces de la mesa, el sonidista, el productor, la música y los efectos. Si uno solo no escucha, mirá su perilla del amplificador. Si son los cinco, mirá la perilla grande de la Focusrite.","auriculares;auriculares conductores;los conductores no escuchan nada;un conductor no se escucha en los auriculares;que escuchan los conductores;los conductores no se escuchan entre si;retorno","auris-s"],
 ["conexiones.html#pc","eq","PC del stream",CX,"Recibe todo el sonido, lo reparte con Matrix, limpia la voz con Sonar y la manda al vivo con OBS.","pc;computadora;pc del stream;que programas usa la pc;que hace la computadora con el sonido;como funciona la pc del streaming","pc-s"],
 ["conexiones.html#mcha","eq","Micrófono del productor",CX,"Va por el cable azul. Entra derecho a la PC, y OBS no lo mezcla. Sirve para hablarles a los conductores sin que el público se entere.","microfono del productor;hablar con los conductores sin salir al aire;hablar en privado;hablar sin que el publico escuche;talkback;intercomunicador;el productor habla con los conductores","mano-s"],
 ["conexiones.html#aprod","eq","Auriculares del productor",CX,"Van conectados a la salida normal de la PC, separados de los de los conductores. Al productor le llega todo: los cinco micrófonos, el del sonidista, lo que suena en la PC y lo que sale de la notebook.","auriculares del productor;que escucha el productor;el productor no escucha","auris-s"],
 ["conexiones.html#mprod","eq","Micrófono del sonidista",CX,"Entra a su propio mixer, separado del de los conductores. Va por el cable naranja hasta la entrada 2 de la Focusrite, y de ahí llega al vivo y a todos los auriculares.","microfono del sonidista;la voz del sonidista;el sonidista sale al aire","mano-s"],
 ["conexiones.html#ason","eq","Auriculares del sonidista",CX,"Van enchufados a la notebook. Lo que escucha es lo mismo que el público: le vuelve desde OBS por Wi-Fi.","auriculares del sonidista;que escucha el sonidista;el sonidista no escucha","auris-s"],
 ["conexiones.html#lap","eq","Notebook del sonidista",CX,"Se conecta por Wi-Fi con la PC del stream a través de Matrix. Desde ahí se disparan los efectos, que les llegan a los conductores, al productor y al público.","notebook;laptop;compu del sonidista;poner efectos de sonido;poner musica;aplausos;como poner un efecto;soundboard;botones de sonido;efectos","lap-s"],
 ["conexiones.html","pag","Mapa interactivo de las conexiones",CX,"El mapa de la sala con todos los equipos y los cables. Tocás un equipo y lo probás, o ves por dónde pasa el sonido.","mapa;conexiones;guia de conexiones;como se conecta todo;donde va cada cable;cables;enchufar;conectar los equipos;armar la sala;equipos de la sala;que equipos hay;hardware","placa-s"],
 ["conexiones.html#conectar","pag","Quién escucha a quién",CX,"Los sonidos de un lado y los que escuchan del otro. Conectás y cortás caminos para entender qué hace Matrix.","quien escucha a quien;conectar sonidos;practicar matrix;aprender matrix facil;desafio"],
 ["conexiones.html#falla","pag","Encontrá la falla",CX,"Un juego para practicar: algo anda mal en la sala y hay que encontrar qué equipo es y arreglarlo.","practicar fallas;juego;encontrar la falla;que hago si falla algo;practicar problemas;entrenar;ejercicio"],
 ["conexiones.html#cables","pag","Conectar toda la sala",CX,"Está todo desenchufado y en silencio. Enchufás cada cable en su lugar y subís los volúmenes hasta que se escucha.","conectar todos los cables;armar la sala;juego de cables;practicar conexiones;donde va cada cable;desconectado","mixer-m-s"],
 ["consola.html#practicar","pag","Resolver problemas en ConsolaOBS","ConsolaOBS","Algo se rompe en la consola y hay que encontrar qué es. Con pistas y tareas cortas.","practicar consolaobs;problemas consolaobs;ejercicios consola;juego consola"],
 ["matrix.html#practicar","pag","Resolver problemas en Matrix","Matrix","Situaciones para aprender Matrix desde cero y problemas para encontrar qué falla.","practicar matrix;problemas matrix;ejercicios matrix;juego matrix"],
 ["obs.html#practicar","pag","Resolver problemas en OBS","OBS","Algo sale mal en el vivo y hay que arreglarlo. Con pistas y tareas cortas.","practicar obs;problemas obs;ejercicios obs;juego obs"],
 ["conexiones.html#recorrido-0","rec","Por dónde pasa la voz de un conductor",CX+" › Recorridos","Del micrófono al mixer, del mixer a la Focusrite y de ahí a la PC. Matrix la recibe, Sonar le saca el ruido y OBS la manda al vivo.","recorrido de la voz;por donde pasa el sonido;por donde va el sonido;recorrido del sonido;por donde viaja el sonido;como llega la voz al vivo;camino del audio","mic-s"],
 ["conexiones.html#recorrido-1","rec","Cómo les llega el sonido a los conductores",CX+" › Recorridos","El sonido regresa de la PC a la Focusrite, sale por el cable rojo al amplificador y se reparte a los cinco auriculares.","como se escuchan los conductores;como llega el sonido a los auriculares;camino de vuelta;retorno","auris-s"],
 ["conexiones.html#recorrido-2","rec","Por dónde pasa la voz del sonidista",CX+" › Recorridos","Su micrófono entra a un mixer aparte y va por el cable naranja a la segunda entrada de la Focusrite. Desde la PC hace el mismo camino que los conductores.","camino de la voz del sonidista","hugel-m-s"],
 ["conexiones.html#recorrido-3","rec","Hablar con los conductores sin salir al aire",CX+" › Recorridos","El micrófono del productor entra derecho a la PC. Como OBS no lo mezcla, los conductores lo escuchan en sus auriculares y el público no se entera.","hablar sin salir al aire;hablar con los conductores sin que se escuche;hablar en privado;productor habla;sin que escuche el publico","mano-s"],
 ["conexiones.html#recorrido-4","rec","Cómo llega un efecto del sonidista a todos",CX+" › Recorridos","El sonidista toca un botón en la notebook, el sonido viaja por Wi-Fi a la PC y Matrix lo reparte a los conductores, al productor y al vivo.","efecto de sonido;aplausos;como llega un efecto;wifi","lap-s"],
 ["matrix.html","pag","Matrix interactivo","Matrix","Anda como el Matrix de la sala. Tocás cualquier parte para saber para qué sirve, agregás o sacás dispositivos y los conectás en la grilla.","matrix;practicar matrix;simulador matrix;como funciona matrix;vb audio;como se usa matrix"],
 ["matrix.html#grilla","pag","La grilla de Matrix","Matrix","Cada fila es un sonido que entra y cada columna, una salida. Donde se cruzan está la conexión: son cuatro cuadritos, dos por el lado izquierdo y dos por el derecho.","grilla;routing grid;cuadritos;cuatro cuadritos;filas y columnas;conectar en la grilla;abrir la grilla"],
 ["consola.html","pag","ConsolaOBS interactiva","ConsolaOBS","Una copia de ConsolaOBS para practicar: movés los volúmenes, silenciás, tirás efectos y ponés música sin tocar nada de la sala.","consolaobs;consola obs;consola del sonidista;practicar consola;simulador consola;como funciona consolaobs;como se usa consolaobs;botonera de efectos"],
 ["obs.html","pag","OBS interactivo","OBS","Una copia de OBS para tocar sin miedo: cada botón dice para qué sirve y cómo lo tenemos configurado.","obs;practicar obs;simulador obs;que es cada boton de obs;como funciona obs;como se usa obs;aprender obs"]
];

/* frases y problemas que llevan a una parte de una guía, aunque ahí no esté escrito así. guía/sección o guía/sección/comienzo del subtítulo */
const FRASES={
 "03-1-1-0/s2":"instalar obs;descargar obs;bajar obs;de donde se baja obs;necesito obs en mi casa",
 "03-1-1-1/s1":"que es obs;para que sirve obs;no se por donde empezar con obs;empezar con obs;primera vez con obs",
 "03-1-1-1/s4":"partes de obs;pantalla de obs;interfaz de obs",
 "03-1-1-14/s1":"que hago antes de empezar el programa;que revisar antes de salir al aire;lista antes de empezar;preparar el programa;checklist",
 "03-1-1-14/s2":"que hace el productor durante el programa;durante el vivo",
 "03-1-1-14/s3":"como terminar el programa;cortar la transmision;que hago al terminar",
 "03-1-1-15/s1":"que es un script;que es un lua;archivos lua",
 "03-1-1-15/s5":"agregar un script;agregar un lua;instalar un script",
 "03-1-1-15/s7":"no aparece el panel;no veo consolaobs sync;panel en blanco;desaparecieron los scripts",
 "03-1-1-2/s2":"conectar youtube;clave de transmision;stream key;configurar la transmision",
 "03-1-1-2/s3":"donde quedan los videos grabados;donde se guarda la grabacion;bitrate;calidad del video",
 "03-1-1-3/s2":"que escenas hay;ya comenzamos;nos vemos",
 "03-1-1-3/s4/":"que es una fuente;agregar una imagen;poner un logo;poner texto en obs",
 "03-1-1-3/s9":"overlay;marcos;fondos de los programas;donde estan los archivos de cada programa",
 "03-1-1-4/s1":"mezclador de audio de obs;volumen en obs;medidor",
 "03-1-1-4/s5/El medidor de":"no se escucha el microfono;el microfono no anda;obs no toma el microfono;no hay sonido en obs",
 "03-1-1-4/s5/El medidor llega":"se escucha saturado;se escucha roto;la voz raspa;distorsion",
 "03-1-1-4/s5/En la":"el publico escucha bajo;se escucha bajo en youtube",
 "03-1-1-6/s1":"que no se puede compartir;contrasenas;claves;se filtro la clave",
 "03-1-1-6/s2/":"copia de seguridad;backup;respaldo;se me borraron las escenas",
 "03-1-1-7/s1/Una":"camara negra;no se ve la camara;pantalla negra;la camara no anda",
 "03-1-1-7/s2/OBS dice":"no salgo en youtube;el publico no ve el vivo;no aparece el directo;el stream esta privado",
 "03-1-1-7/s2/La":"se traba el vivo;se corta el stream;va lento internet;pixelado;se ve mal en youtube",
 "03-1-1-7/s6/OBS est":"la pc va lenta;se tilda la pc;cpu alto;se laguea",
 "03-1-1-9/s9/C\u00f3mo agregar":"transmitir en twitch;transmitir en kick;varias plataformas;multistream;agregar una transmision;sumar otra plataforma",
 "03-1-1-10/s6/":"bajar la musica cuando hablan;la musica tapa la voz;ducking;musica de fondo muy fuerte",
 "03-1-1-10/s4/Elim":"ruido de fondo;sacar el ruido del microfono;soplido",
 "03-1-3/s1":"juntar los chats;chat de todas las plataformas",
 "03-1-3/s6":"borrar un mensaje del chat;bloquear a alguien;insultos en el chat;moderar",
 "03-1-3/s7/No":"no aparece el chat;el chat no anda",
 "03-1-4/s5/Qu":"la imagen se ve oscura;la camara se ve muy clara;brillo de la camara;cambiar los colores de la camara;enfoque;desenfocada;borrosa",
 "03-1-8/s1":"que es github;para que sirve github;que es un repositorio;que es un commit",
 "03-1-8/s2":"instalar github;descargar github desktop;crear cuenta en github",
 "03-1-8/s4":"editar la pagina;corregir una guia;cambiar un texto de la pagina;modificar el portal",
 "03-1-8/s5":"subir cambios;hacer un commit;hacer push;subir a github",
 "03-1-8/s6":"pisar cambios;conflicto en github;se borro mi cambio",
 "03-1-8/s8":"volver atras un cambio;deshacer un cambio en github;ver el historial",
 "03-1-8/s11/Subí":"no se actualiza la pagina;no veo mi cambio en la pagina",
 "03-1-5/s3":"conectarme desde casa;controlar la pc desde otro lado;acceso remoto;rustdesk;manejar la pc a distancia",
 "03-1-5/s5/No":"no me puedo conectar con rustdesk;contrasena rustdesk",
 "03-1-6/s3":"donde estan los logos;donde estan los fondos;donde esta la musica;carpetas del drive;donde estan los archivos",
 "03-1-6/s5/No":"no me aparece el drive;no aparece la unidad i",
 "03-1-7/s1":"botonera;stream deck;panel de botones;que hace cada tecla;cambiar de escena con un boton",
 "03-1-7/s5/Una":"un boton no anda;no funciona la botonera;la tecla no hace nada",
 "03-2-1/s1":"que es matrix;para que sirve matrix;vb audio matrix",
 "03-2-1/s8/VBAN":"vban;audio por wifi;audio por red",
 "03-2-1/s9":"wdm;mme;asio;agregar un dispositivo;tipos de conexion",
 "03-2-2/s1":"que es sonar;steelseries;para que sirve sonar;mejorar la voz;mejorar el microfono",
 "03-2-3/s5":"que hace el sonidista;tareas del sonidista",
 "03-2-3/s2":"colores de los cables;que significa el cable verde;cable rojo;cable naranja;cable celeste;cable azul;cable negro",
 "03-2-3/s4":"no se escucha;no se escucha nada;que reviso si no hay sonido;no hay audio;se corto el sonido",
 "03-2-4/s2/Bajar":"volumen general;bajar el volumen de todos los auriculares;los auriculares estan muy fuertes;perilla monitor",
 "03-2-4/s2/La":"los conductores no escuchan nada;no escuchan por los auriculares",
 "03-3-1/s3":"que subir a instagram;que publico en tiktok;cada cuanto publicar;ideas para publicar;reels;redes sociales",
 "03-3-1/s5":"hacer un reel;editar un clip;hacer un video para instagram",
 "03-4-1-1/s1":"que es gimp;photoshop;programa para editar fotos",
 "03-4-1-2/s2":"instalar gimp;descargar gimp",
 "03-4-1-4/s3/":"exportar en gimp;guardar la miniatura;pasar a jpg;pasar a png",
 "03-4-1-4/s4/":"que es una capa;capas",
 "03-4-1-4/s5":"deshacer;me equivoque;volver atras;ctrl z",
 "03-4-1-5/s4/":"poner texto en la miniatura;cambiar la letra;tipografia;fuente de letra",
 "03-4-1-6/s1":"hacer una miniatura;como hago una miniatura;thumbnail;portada de youtube;portada del video",
 "03-4-1-6/s6/":"borde brillante;brillo alrededor de los conductores;contorno;resplandor en gimp",
 "03-4-2-1/s3/":"descargar davinci;instalar davinci;editar videos;programa para editar video",
 "03-5-1/s1":"que es chat limpio;chat en la tele;mostrar el chat a los conductores",
 "03-5-2/s4":"cambiar el titulo;cambiar el texto de la pantalla;zocalo;graph",
 "03-5-3/s1":"instalar consolaobs;descargar consolaobs;descargar la consola",
 "03-5-3/s3":"conectar la consola con obs;websocket;dice desconectado",
 "03-5-3/s10/No se escuchan":"no se escuchan los efectos;no se escucha la musica;no suenan los efectos;los efectos no salen en el stream;ruta equivocada;carpeta obs",
 "03-5-3/s8":"sincronizar los sonidos;pasar los efectos a la otra pc",
 "03-6/s1":"videos para aprender;tutoriales;videos recomendados"
};

/* ---------- palabras ---------- */
const bNorm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/&/g," y ").replace(/[^a-z0-9]+/g," ").trim();
const bVacias=new Set("a al algo ahi aca alla ante como con cual cuales cuando cuanto cuantos cuanta cuantas de del desde donde el ella ellos en es esa ese eso esos esas esta estan este esto estos estas estoy fue ha hace hacen hacer hago hay hola la las le les lo los me mi mis mostra mostrame mostrar muestra muestre muestres necesito nos no o para pero podes poder podemos por porfa porque pone poner pongo ponele puedo puede pueden que quiero quisiera queremos quien quienes saber se sea ser si sin sobre son su sus te tenes tener tengo tiene tienen tipo tu un una uno unas unos usa usan usar uso usamos utiliza va van vamos ver veo vos y ya yo cosa cosas funciona funcionan funcionar funcione anda andan andar sirve sirven explicame explica decime dice ayuda ayudame favor muy mas estaba esten debo deberia hacia fin nada todo toda cada tan asi ni ir voy cuales significa pasa paso quedo quede".split(" "));
const RAROS={microfono:"mic",microfonos:"mic",auricular:"auricular",auriculares:"auricular",voz:"voc",voces:"voc",luz:"luc",luces:"luc",tv:"tele",televisor:"tele",television:"tele",tele:"tele",dos:"dos",mixer:"mixer",mixers:"mixer",micro:"mic",micros:"mic",mic:"mic",mics:"mic",mike:"mic",cable:"cable",cables:"cable",cam:"camar",cams:"camar",compu:"computador",compus:"computador",ordenador:"computador",laptop:"notebook",laptops:"notebook",netbook:"notebook",fixture:"focusrit",fixtur:"focusrit",fixtures:"focusrit",scarlett:"focusrit",insta:"instagram",ig:"instagram",yt:"youtub",tik:"tiktok",tok:"tiktok",thumbnail:"miniatur",thumbnails:"miniatur",portada:"miniatur",portadas:"miniatur",lag:"trab",laguea:"trab",lagueado:"trab",bpm:"bpm",obs:"obs",negra:"negr",negro:"negr",sonar:"sonar",sonido:"sonid",sonidos:"sonid",suena:"sonid",suenan:"sonid",subo:"sub",sube:"sub",suben:"sub",bajo:"baj",baja:"baj",bajan:"baj",oigo:"oir",oyen:"oir",hablo:"habl",corto:"cort",corta:"cort"};
const bRaiz=w=>{if(RAROS[w])return RAROS[w];if(w.length<5)return w.length===4&&w[3]==="s"&&!/^(tres|obs)$/.test(w)?w.slice(0,3):w;
 let r=w.replace(/(aciones|iciones|uciones|acion|icion|ucion|amientos|imientos|amiento|imiento|adores|adoras|idores|idoras|ador|adora|edor|edora|aciones|andolo|andola|ando|iendo|yendo|arlos|arlas|arlo|arla|arme|arse|erlo|erla|erme|erse|irlo|irla|irme|irse|ados|adas|idos|idas|ado|ada|ido|ida|aron|ieron|aban|aba|amos|emos|imos|ar|er|ir|an|en|as|es|os|a|e|o|s|i)$/,"");
 if(r.length<3)r=w.slice(0,3);return r.replace(/z$/,"c").replace(/qu$/,"c").replace(/gu$/,"g")};
const bPal=s=>bNorm(s).replace(/tasa de bits/g,"bitrate").replace(/placa de (sonido|audio)|interfaz de audio/g,"focusrite").replace(/routing grid/g,"grilla").split(" ").filter(w=>w&&!bVacias.has(w));
/* palabras que se buscan juntas: si escribís una, también valen las otras (con menos peso) */
const JUNTAS=["mixer mezcladora consola mesa","mic microfono voz","escuchar oir sonido audio","transmision stream streaming directo vivo aire emision","agregar sumar anadir crear nuevo","volumen fuerte bajo alto nivel","subir bajar volumen","guardar carpeta quedar ruta ubicacion","grabacion grabar","bitrate kbps calidad","botonera deck redragon boton tecla atajo","trabar lento cortar entrecortado congelar","silenciar mutear mudo callar","chat mensaje comentario","titulo zocalo","saturar distorsion rojo romper","retraso desfase atrasado delay sincronizar","descargar bajar instalar","notebook computadora pc","musica cancion","auriculares oidos","conductor locutor","sonidista operador","publico espectador audiencia gente","camara webcam brio","miniatura portada","borrar eliminar sacar quitar","conectar enchufar cable","perilla boton palanca","kick twitch plataforma multistream","video clip reel","clave contrasena password","remoto distancia casa rustdesk","brillo luz oscuro claro","letra tipografia texto","problema falla error","programa escena","foto imagen","copia respaldo backup","iniciar empezar arrancar comenzar","terminar finalizar cortar detener","eco doble","ruido soplido zumbido","tele proyector pantalla"].map(l=>[...new Set(l.split(" ").map(bRaiz))]);
const PARIENTE={};JUNTAS.forEach(l=>l.forEach(w=>{(PARIENTE[w]=PARIENTE[w]||new Set);l.forEach(v=>v!==w&&PARIENTE[w].add(v))}));
/* letras que se confunden al escribir */
const IGUAL=new Set("cs sc sz zs cz zc bv vb yl ly gj jg ck kc qk kq qc cq mn nm".split(" "));
function bDist(a,b){if(Math.abs(a.length-b.length)>2)return 9;let p=[...Array(b.length+1).keys()],pp;for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++){q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:IGUAL.has(a[i-1]+b[j-1])?.4:1));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])q[j]=Math.min(q[j],pp[j-2]+1)}pp=p;p=q}return p[b.length]}

/* ---------- el índice ---------- */
const FLOJO=/^(qué necesitás|instalaci|instalar$|problemas|qué es y|qué es cada|por qué lo|dónde están|activarlo|la duración|primer arranque|comprobar|la pantalla|conocer|cuándo se usa|ajustes|cómo se usa|cómo funciona por|para qué|preguntas|usarlo|salida$|audio$|vídeo$|emisión|qué tipos|texto$|archivos$|rendimiento$|plugins$|grabación$|transmisión$|el diagrama|el título$|el fondo$|el pincel$|las cuentas|agregar kick|cambiar entre|la ventana|cómo se ve|cómo se eval|la caja|los logos|automatizar otros|fijate|el panel|programa|descargar)/i;
const FLOJOSUB=/^(cómo se|para qué|para que|video$|audio$|principal$|ajustes$|escenas:|bienvenida|licencia|carpeta de|instalando|final$|enlaces|programas$|recursos_|herramientas_|carpeta |arriba|abajo|sombra$|resplandor$|trazo|paso \d|las opciones|limitador|ganancia|dónde |que también|antes de|durante|al terminar|el menú|entradas,|qué hace|valores)/i;
/* títulos que solos no se entienden */
const TITULO={"03-4-1-6/s1":"Cómo hacer una miniatura, paso a paso","03-4-2-1/s3/La página del programa":"Cómo descargar DaVinci Resolve","03-1-5/s3":"Cómo conectarse con RustDesk, paso a paso","03-1-6/s3":"Las carpetas principales del Drive","03-1-1-2/s2":"Emisión: conectar OBS con YouTube","03-3-1/s3":"Qué se publica en Instagram y TikTok","03-4-1-4/s4":"Las capas en GIMP","03-4-1-4/s5":"Deshacer errores en GIMP"};
let BIX=null;
/* cada ficha: h dirección · c clase · t título · d dónde está · x texto · k frases · y[guía, subtítulo] · im foto · g grupo · z peso */
function armaBuscador(e){ /* e: {BUS,GI,DOCS,ROLES,PROGS,REC} */
 const F=[],usa=new Set,cap={};
 for(const d of e.DOCS)for(const c of d.c)cap[c[0]]=[d,c[1]];
 for(const [s,sec,secT,sub,x,pb] of e.BUS.g){const [d,ct]=cap[s]||[];if(!d)continue;const G=e.GI[s];
  let t=sub||secT||G.t;if(sub&&FLOJOSUB.test(sub))t=secT+": "+sub[0].toLowerCase()+sub.slice(1);else if(!sub&&secT&&FLOJO.test(secT))t=(/^OBS/.test(G.t)&&!/^(Qué es|Instala)/.test(ct)?ct:G.t.replace(/: .*$/,"").replace("OBS Studio","OBS"))+": "+secT[0].toLowerCase()+secT.slice(1);
  t=TITULO[s+"/"+sec+(sub?"/"+sub:"")]||t;
  let k="";for(const q in FRASES){const [a,b,...r]=q.split("/"),f=r.join("/");if(a===s&&b===sec&&!usa.has(q)&&(r.length?f?sub.startsWith(f):!sub||!e.BUS.g.some(z=>z[0]===s&&z[1]===sec&&!z[3]):!sub)){k+=(k?";":"")+FRASES[q];usa.add(q)}}
  F.push({h:"#guia/"+s+(sec?"/-/"+sec:""),c:pb||sub&&/^problemas/i.test(secT)?"prob":"guia",t,d:"Guía de "+d.t.replace(/^(Audio|Equipos|Chat|Edición|Redes)/,m=>m.toLowerCase())+" › "+ct,x:x.replace(/¶/g," ¶ "),k,y:[s,sub],im:d.p[0]&&e.PROGS[d.p[0]].ico,sl:s,g:s+sec,z:sec?1:1.04,ex:secT+" "+G.t})}
 for(const q in FRASES)if(!usa.has(q)&&typeof console!=="undefined")console.warn("buscador: no existe",q);
 for(const [h,c,t,d,x,k,im] of TEMAS)F.push({h,c,t,d:c==="eq"?d+" › Equipos":d.includes("›")?d:d+" › Página interactiva",x,k,im:im?"equipos/"+im:h.startsWith("matrix")?"matrix":h.startsWith("consola")?"consolaobs":h.startsWith("obs")?"obs":"equipos/placa-s",g:h,z:c==="eq"?1.12:1.04});
 const EQN=Object.fromEntries(TEMAS.filter(t=>t[1]==="eq").map(t=>[t[0].split("#")[1],t]));
 for(const [eq,n,q,u,s,c,y] of e.BUS.p){const E=EQN[eq],corto=n.replace(/ \(.*\)$/,"");F.push({h:`conexiones.html#${eq}/${bNorm(n).replace(/ /g,"-")}`,c:"parte",t:`${n} · ${E[2]}`,d:CX+" › "+E[2],x:[q,u&&"Cuándo usarlo: "+u,s&&"En la sala: "+s,c&&"Cuidado: "+c].filter(Boolean).join(" ¶ "),ex:y,k:corto+";"+corto+" "+E[2]+";para que sirve "+corto,im:"equipos/"+E[6],g:"p"+eq,z:y?1.03:1})}
 for(const [id,t,k,r] of e.BUS.m)F.push({h:"matrix.html#ver-"+id,c:"rec",t,d:"Matrix › Mostrame cómo",x:r,k,im:"matrix",g:"m"+id,z:1.03});
 for(const [id,t,k,r] of e.BUS.q)F.push({h:"consola.html#ver-"+id,c:"rec",t,d:"ConsolaOBS › Mostrame cómo",x:r,k,im:"consolaobs",g:"q"+id,z:1.03});
 for(const r of e.REC)F.push({h:"obs.html#ver-"+r.id,c:"obs",id:r.id,t:r.t,d:"OBS › Mostrame cómo",x:r.r.replace(/: falta confirmarlo[^.]*\./,".").replace(/ Falta confirmarlo\./,""),k:r.k,im:"obs",g:"o"+r.id,z:1.08});
 for(const [id,t,r,p,l] of e.BUS.o)F.push({h:"obs.html#ver-k-"+id,c:"op",t,d:"OBS › "+l.replace(/ > /g," › "),x:r+(p?" ¶ "+p:""),k:"",ex:l,im:"obs",g:"op"+l,z:.8});
 for(const id in e.PROGS){const p=e.PROGS[id];F.push({h:"#programa/"+id,c:"prog",t:p.n,d:"Programas › "+p.cat,x:p.que.replace(/ ?Guía en preparación\.?/,""),k:p.n+";que es "+p.n+";"+(p.kw||""),im:p.ico,g:"pr"+id,z:.98})}
 for(const id in e.ROLES){const r=e.ROLES[id],m=a=>a.map(x=>x.replace(/\*\*/g,"")).join(" ¶ ");
  F.push({h:"#puesto/"+id,c:"puesto",t:r.n,d:"Puestos",x:r.bio.replace(/\*\*/g,"")+" ¶ "+m(r.hace),k:`${/community/i.test(r.n)?"cm;":""}que hace el ${r.n};${r.n};tareas del ${r.n};ser ${r.n};puesto de ${r.n}`,im:r.ico,g:"r"+id,z:1.08});
  F.push({h:"#formacion/"+id,c:"puesto",t:"Cómo se aprende el puesto de "+r.n.toLowerCase(),d:"Formación › "+r.n,x:r.empieza.filter(p=>!p.startsWith("##")).map(p=>p.replace(/<[^>]+>/g,"")).join(" ¶ "),k:`aprender ${r.n};como ser ${r.n};que tengo que aprender para ${r.n};por donde empiezo ${r.n}`,im:r.ico,g:"f"+id,z:1})}
 F.push({h:"#proyecto",c:"pag",t:"Conocé el proyecto",d:"Inicio",x:"El Streaming Room es un espacio donde podés crear programas, compartir tus ideas, hablar de temas que te interesan y aprender a hacer streaming. Lo creó la profesora Dalia Chavarría, que lo lleva adelante con la profesora Lucía Chavarría. En los comienzos lo apoyaron Alejandro Criado, que era vicedirector, y Daniel Gómez, que era director. Lo sostienen estudiantes de 6° y 7°.",k:"dalia chavarria;lucia chavarria;alejandro criado;daniel gomez;director;vicedirector;profesoras;como empezo;historia;que es el streaming room;quien puede entrar;quienes pueden participar;de que ano hay que ser;quien creo el streaming room;de que se trata el proyecto;quienes lo hacen;proyecto",im:"logo-chico",g:"py",z:1},
  {h:"#equipo",c:"pag",t:"El equipo del estudio",d:"Inicio",x:"Micrófonos, mixers, Focusrite, PC, amplificador, auriculares y notebook: cuántos hay de cada uno y para qué sirve.",k:"equipo del estudio;equipos;con que trabajan;cuantos microfonos hay;cuantos auriculares hay;cuantos mixers hay;que equipos usan;lista de equipos",im:"logo-chico",g:"eq",z:1},
  {h:"#puestos",c:"pag",t:"Los puestos",d:"Puestos",x:"Productor, sonidista, community manager y editor. Cada uno cumple una función y todos van por un mismo objetivo.",k:"puestos;que puestos hay;como me sumo;como me anoto;quiero participar;como entro al streaming;en que me puedo anotar;roles;que puedo hacer en el streaming room;sumarme;unirme;participar",im:"logo-chico",g:"pu",z:1.05},
  {h:"#interactivos",c:"pag",t:"Interactivos",d:"Interactivos",x:"Los programas de la sala para practicar: la guía de conexiones, OBS, Matrix y ConsolaOBS.",k:"interactivos;interactivo;practicar;simuladores;simulador;probar;jugar;programas interactivos",im:"logo-chico",z:1},
  {h:"#biblioteca",c:"pag",t:"Todas las guías",d:"Formación › Biblioteca",x:"Una guía por tema, sin repetir. Al lado de cada una figuran los puestos que la usan.",k:"guias;biblioteca;todo el material;material;manual;documentos;lista de guias",im:"logo-chico",g:"bi",z:1});
 /* pesos de cada palabra */
 const df={},voc={};
 for(const f of F){const w=(s,o)=>{for(const p of bPal(s||"")){const r=bRaiz(p);o[r]=(o[r]||0)+1;if(!voc[r]||p.length<voc[r].length)voc[r]=p}return o};
  f.N=bPal(f.t.split(" · ")[0]).join(" ");f.T=w(f.t,{});f.K=(f.k||"").split(";").concat(f.t.split(" · ")[0]).filter(Boolean).map(s=>w(s,{})).filter(o=>Object.keys(o).length);f.P=new Set((f.k||"").split(";").concat(f.t).map(bNorm));f.E=w((f.ex||"")+" "+f.d,{});f.X=w(f.x,{});
  for(const r of new Set([...Object.keys(f.T),...f.K.flatMap(Object.keys),...Object.keys(f.X)]))df[r]=(df[r]||0)+1}
 const vis=new Map;for(const f of F)for(const s of [f.t,f.k,f.x])for(const p of bPal(s||""))vis.set(p,bRaiz(p));
 return BIX={F,df,vis,N:F.length}}
const bIdf=r=>Math.log(1+BIX.N/((BIX.df[r]||.7)+.5));

/* de lo escrito a palabras buscables. Mientras se escribe, la última palabra vale por todas las que empiezan igual
   ("sonid" es sonido y también sonidista); si nada empieza así, se busca la más parecida, aunque también esté a medio escribir.
   r raíz · pre otras raíces que valen · ex la palabra existe tal cual · med está a medio escribir */
function entiende(q){
 let ps=bPal(q);const fin=/\s$/.test(q),W=[],arr=[],V=[...BIX.vis];
 if(!ps.length&&!fin){const u=bNorm(q).split(" ").pop();if(u.length>1)ps=[u]}   /* "son", "con": cortas y vacías, pero son un comienzo */
 const todo=ps.slice();if(!fin&&ps.length>1&&ps[ps.length-1].length===1&&!BIX.vis.has(ps[ps.length-1]))ps.pop();   /* una letra suelta al final todavía no dice nada */
 ps.forEach((p,i)=>{let r=bRaiz(p),pre=null,med=false;const ult=!fin&&i===ps.length-1,real=BIX.vis.has(p)||!!RAROS[p],hay=!!BIX.df[r];
  if(ult?p.length>1&&(!real||p.length>2):!hay&&p.length>3){
   const m=new Set(V.filter(([v])=>v!==p&&v.startsWith(p)).map(x=>x[1]));
   if(real){m.delete(r);if(m.size)pre=m}
   else if(m.size===1)r=[...m][0];
   else if(m.size){pre=m;med=true}}
  if(!pre&&!BIX.df[r]&&p.length>3&&!PARIENTE[r]){
   const mx=p.length>7?2:1,L=p.length,C=[];
   for(const [v,s] of V){if(v.length<4||v[0]!==p[0]&&L<6)continue;const o=v[0]!==p[0]?.5:0,g=Math.min(.4,(BIX.df[s]||0)/500);
    let d=bDist(p,v)+o-g,ok=d<=mx;if(ult&&L>4&&v.length>L){const z=Math.min(bDist(p,v.slice(0,L)),bDist(p,v.slice(0,L+1)))+o;if(z<=mx){ok=true;d=Math.min(d,z+.35-g)}}
    if(ok)C.push([d,v,s])}
   for(const v in RAROS)if(v.length>4){const d=bDist(p,v);if(d<=mx)C.push([d,v,RAROS[v]])}
   if(C.length){C.sort((a,b)=>a[0]-b[0]);const b=C[0];r=b[2];const o=new Set(C.filter(c=>c[0]<=b[0]+.45&&c[2]!==r).slice(0,6).map(c=>c[2]));if(o.size){pre=o;med=true}
    if(L>4&&b[1]!==p&&!o.size)arr.push([p,b[1]])}}
  if(!W.some(w=>w.r===r&&!pre))W.push({r,p,pre,med,ex:!med&&!!BIX.df[r],sin:!med&&PARIENTE[r]||new Set})});
 return {W,arr,ps:todo}}
const cuanto=(o,w)=>{if(o[w.r])return w.med?.85:1;if(w.pre)for(const r of w.pre)if(o[r])return w.ex?.55:.85;for(const s of w.sin)if(o[s])return .55;return 0};
const bPROB=/\b(no|falla|error|problema|roto|rota|negr[ao]|cort[ao]|trab[ao]|mal|raro|bajo|fuerte|satura\w*|lent[ao]|desapareci\w*|perdi\w*)\b/,bQUE=/\b(que es|que hace|para que|como funciona|que significa|que son|cual es)\b/;
const NOMBRE={puesto:.42,eq:.3,prog:.26,pag:.24};
function busca(q){
 const {W,arr,ps}=entiende(q),n=bNorm(q),nc=ps.join(" ");if(!W.length)return {r:[],W,arr};
 const pb=bPROB.test(n),que=bQUE.test(n),solo=n.replace(/\b(el|la|los|las|un|una|de|del|en)\b/g," ").trim().split(/ +/).length<=ps.length||W[W.length-1].med;
 for(const w of W)w.i=w.pre?Math.max(1.5,Math.min(...[...w.pre].slice(0,60).map(bIdf))):bIdf(w.r);
 const Q=W.reduce((a,w)=>a+w.i,0),R=[];
 for(const f of BIX.F){let s=0,hay=0;
  for(const w of W){const t=cuanto(f.T,w),x=cuanto(f.X,w),e=cuanto(f.E,w);let k=0;for(const o of f.K)k=Math.max(k,cuanto(o,w));
   const tf=f.X[w.r]?Math.min(.14,.04*f.X[w.r]):0,m=Math.max(t,k*.9,x?x*.46+tf:0,e*.5);if(m>.24)hay++;s+=w.i*m}
  if(!hay)continue;s/=Q;
  /* cuánto se parece a una frase entera */
  let fr=0;for(const o of f.K){const ks=Object.keys(o);let c=0,cq=0;for(const w of W){const m=cuanto(o,w);cq+=w.i*m}let tot=0;for(const r of ks)tot+=bIdf(r);for(const r of ks)if(W.some(w=>w.r===r||w.pre&&w.pre.has(r)))c+=bIdf(r);else if(W.some(w=>w.sin.has(r)))c+=.55*bIdf(r);const a=cq/Q,b=tot?c/tot:0;if(a+b)fr=Math.max(fr,2*a*b/(a+b))}
  let p=((.58*s+.42*fr)*f.z+(f.P.has(n)?.14:0))*(hay===W.length?1:.82);
  if(pb)p*=f.c==="prob"?1.1:f.c==="eq"&&/\banda|\bprende/.test(n)?.94:f.c==="puesto"||f.c==="prog"?.85:1;
  if(que)p*=f.c==="eq"||f.c==="parte"?1.08:f.c==="prob"?.9:1;
  /* si lo escrito es el comienzo del nombre de un puesto, un equipo o un programa, eso va primero */
  R.push({f,s:p,o:p+(solo&&!pb&&NOMBRE[f.c]&&(f.N.startsWith(nc)||f.c==="pag"&&f.N.includes(" "+nc))?NOMBRE[f.c]+(f.N===nc?.06:0):0)})}
 R.sort((a,b)=>b.o-a.o);
 /* que no haya diez resultados del mismo lugar */
 const ya={},V=new Set,r=[];for(const x of R){const f=x.f,i=f.t+f.x;if(x.s<.2||V.has(i))continue;const m=f.c==="op"?2:f.c==="parte"?3:2,k=f.c==="guia"||f.c==="prob"?f.g:f.g;if((ya[k]=(ya[k]||0)+1)>m)continue;V.add(i);r.push(x);if(r.length>=40)break}
 const top=r.reduce((m,x)=>Math.max(m,x.s),0);
 return {r:r.filter(x=>x.s>=Math.max(.2,top*.45)),W,arr,top}}

/* el pedacito de texto que contesta: arranca en la oración que más se parece a lo que se preguntó */
function extracto(f,W,L=210){
 const o=f.x.split(/ ¶ |(?<=[.!?]) (?=[A-ZÁÉÍÓÚ¿“"])/).map(s=>s.trim()).filter(Boolean);let b=0,bs=-1;
 if(f.c!=="prob"&&f.x.length>L+60)o.forEach((s,i)=>{const t={};bPal(s).forEach(p=>t[bRaiz(p)]=1);let v=i===0?.9:0;for(const w of W)v+=(w.i||1)*(t[w.r]?1:w.pre&&[...w.pre].some(r=>t[r])?.8:0);v+=Math.min(.3,s.length/400);if(v>bs){bs=v;b=i}});
 let t=b?"… ":"";for(let i=b;i<o.length;i++){const s=o[i];if(t.length>3&&t.length+s.length>L+40){if(t.length<L*.55)t+=" "+corta(s,L-t.length);break}t+=(t.length>2?/[.:!?…»”)]$/.test(t)?" ":". ":"")+s;if(t.length>=L){break}}
 return corta(t,L+60).replace(/:$/,".")}
const corta=(s,n)=>s.length<=n?s:s.slice(0,n).replace(/\s+\S*$/,"")+"…";
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
/* marca en negrita las palabras que coinciden */
function resalta(t,W){const S=new Set;for(const w of W){S.add(w.r);w.pre&&w.pre.forEach(r=>S.add(r))}
 return t.split(/([\p{L}\p{N}]+)/u).map((p,i)=>i%2&&p.length>1&&!bVacias.has(bNorm(p))&&S.has(bRaiz(bNorm(p)))?`<b>${p}</b>`:esc(p)).join("")}
