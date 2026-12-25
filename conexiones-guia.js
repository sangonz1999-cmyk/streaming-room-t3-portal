/* ============ LO MÁS IMPORTANTE DE CADA EQUIPO, DE A UN PASO ============
   b: nombre de la parte en conexiones-botones.js · k: cuáles de sus repeticiones (si falta, todas)
   z: sobre cuál va el número · n: título corto · t: una o dos frases. Lo demás aparece en "Saber más". */
const GUI={
placa:[
 {b:"Entrada combo",k:[0],n:"Entrada 1: los conductores",t:"Acá llega el mixer con las cinco voces ya juntas."},
 {b:"Entrada combo",k:[1],n:"Entrada 2: el sonidista",t:"Acá llega la salida de su mixer."},
 {b:"GAIN (ganancia)",n:"La fuerza de entrada",t:"Girala mientras hablan, hasta que el aro quede en verde. En rojo, la voz se rompe."},
 {b:"MONITOR (perilla grande)",n:"El volumen de todos los conductores",t:"Sube o baja los cinco auriculares juntos. En cero, quedan todos mudos."},
 {b:"Volumen de auriculares (perilla chica)",n:"El volumen de acá adelante",t:"Maneja solo los auriculares que se enchufan abajo de esa perilla. A los conductores no les cambia nada."},
 {b:"DIRECT MONITOR",n:"El botón para encontrar la falla",t:"Si los conductores no se escuchan, prendelo. Si ahora se escuchan, los equipos andan y el problema está en la PC."},
 {b:"INST",n:"INST va apagado",t:"Es para guitarras. Con un mixer enchufado, el sonido entra demasiado fuerte."},
 {b:"Luz de USB",n:"La luz del USB",t:"En verde, la PC la reconoce. Si está apagada, revisá el cable antes que nada."}],
mixer:[
 {b:"MIC (XLR)",n:"Un micrófono por canal",t:"Los cinco cables de micrófono entran acá, uno por conductor."},
 {b:"Palanca de volumen",k:[0,1,2,3,4],n:"El volumen de cada conductor",t:"Es lo que más vas a mover: subís al que habla bajo y bajás al que tapa a los demás."},
 {b:"MAIN (palanca general)",n:"El volumen de todos juntos",t:"Si está abajo, no sale ningún conductor aunque los canales estén bien."},
 {b:"GAIN (perilla roja)",k:[0,1,2,3,4],n:"La fuerza de cada micrófono",t:"Se ajusta primero, antes de las palancas. Si se prende la luz PEAK, está muy alta."},
 {b:"PAN (perilla blanca)",k:[0,1,2,3,4],z:1,n:"Izquierda o derecha",t:"Va al medio. Si un conductor se escucha de un solo lado, mirá esta."},
 {b:"Medidor de luces",n:"Mirá las luces",t:"Verde está bien. Rojo es demasiado fuerte."},
 {b:"MAIN OUT, L y R",n:"Por acá sale todo",t:"De acá sale el cable que va a la entrada 1 de la Focusrite."}],
mc4u:[
 {b:"MIC/LINE (combo)",k:[0],n:"Su micrófono",t:"El micrófono del sonidista entra por el canal 1."},
 {b:"Palanca de volumen",k:[0],n:"Su volumen",t:"Es la palanca del canal 1. Moverla no cambia a los conductores."},
 {b:"MAIN (palanca roja)",n:"El volumen general",t:"Si está abajo, el sonidista no sale aunque su canal esté bien."},
 {b:"POWER",n:"Encendido",t:"Si el sonidista no suena, fijate primero que esté prendido."},
 {b:"AUX/FX (perilla naranja)",k:[0],n:"El eco",t:"Para hablar va en cero. Si su voz suena con eco, es esta."},
 {b:"Medidor de luces",n:"Mirá las luces",t:"Si acá se mueven y no se lo escucha, el problema está más adelante."},
 {b:"MAIN OUT, L y R",n:"Por acá sale",t:"De acá sale el cable que va a la entrada 2 de la Focusrite."}],
amp0:[
 {b:"INPUT",n:"Lo que entra",t:"Es el cable de audio que sale de atrás de la Focusrite."},
 {b:"LEVEL 1 a 8",k:[0,1,2,3,4],z:2,n:"Un volumen por persona",t:"Si un conductor pide más volumen, se lo subís solo a esa persona."},
 {b:"Salidas de auriculares",k:[0,1,2,3,4],n:"Los cinco auriculares",t:"Todas las salidas tienen el mismo sonido, una para cada conductor."},
 {b:"ON",n:"La luz de encendido",t:"Si está apagada, revisá el cable de corriente."},
 {b:"Salidas de auriculares",k:[5,6,7],n:"Las que quedan libres",t:"Si una de las otras falla, enchufá esos auriculares acá y usá la perilla con el mismo número."}],
pc:[
 {p:[[260,190,130,130]],im:"img/matrix.png",n:"Matrix reparte",t:"Recibe todos los sonidos y decide quién escucha cada uno."},
 {p:[[260,350,130,130]],im:"img/sonar.png",n:"Sonar limpia la voz",t:"Le saca el ruido de fondo antes de que salga al aire."},
 {p:[[260,510,130,130]],im:"img/obs.png",n:"OBS lo manda al vivo",t:"Junta la voz ya limpia con la imagen."},
 {n:"Si de golpe no se escucha nada",t:"Probá Restart Audio Engine en Matrix. Resuelve casi todos sus problemas."}],
mic:n=>[
 {n:"Un micrófono por conductor",t:`Este es el del conductor ${n}. Va con cable de micrófono (XLR) al canal ${n} del mixer.`},
 {n:"La distancia importa",t:"De muy lejos la voz se pierde. Muy pegado, suena más fuerte que los demás."},
 {n:"¿No se escucha?",t:`Mirá la palanca ${n} del mixer. Si está abajo, su voz no pasa.`}],
auri:n=>[
 {n:"Para escucharse entre todos",t:"Le llegan las cinco voces de la mesa, el sonidista, el productor, la música y los efectos."},
 {n:"Su volumen",t:`Es la perilla LEVEL ${n} del amplificador. No cambia a nadie más.`},
 {n:"¿No escucha nada?",t:"Si es uno solo, mirá su perilla. Si son los cinco, mirá la perilla grande de la Focusrite."}],
mprod:[
 {n:"El micrófono del sonidista",t:"Entra a su propio mixer, separado del de los conductores."},
 {n:"Sale al aire y lo escuchan todos",t:"La salida de su mixer va hasta la entrada 2 de la Focusrite. De ahí llega al vivo y a todos los auriculares."}],
mcha:[
 {n:"Para hablar sin salir al aire",t:"El productor les habla a los conductores y el público no se entera."},
 {n:"Entra derecho a la PC",t:"Se enchufa directo atrás de la PC, sin pasar por el mixer ni por la Focusrite. OBS no lo toma."}],
aprod:[
 {n:"El productor escucha todo",t:"Los cinco micrófonos, el del sonidista, lo que suena en la PC y lo que sale de la notebook."},
 {n:"Tiene su propia salida",t:"Van enchufados directo a la salida de audio de la PC. No pasan por el amplificador."}],
lap:[
 {n:"De acá salen los efectos",t:"El sonidista los dispara y viajan por Wi-Fi a la PC del stream."},
 {n:"Los escuchan todos",t:"Desde la PC les llegan a los conductores, al productor y al público. Antes de poner algo, fijate que no quede otro sonido abierto."},
 {n:"Y escucha lo que sale al aire",t:"OBS vuelve por Wi-Fi hasta esta notebook."}],
ason:[
 {n:"Escucha lo mismo que el público",t:"Si acá suena mal, al aire también."},
 {n:"Le llega por Wi-Fi",t:"El sonido sale de la PC, viaja hasta la notebook, y los auriculares van enchufados ahí. No pasan por la Focusrite."}]};
/* el orden para conocer la sala entera */
const SIGUE=["placa","mixer","m0","a0","amp0","pc","mc4u","lap","mcha","aprod"];
