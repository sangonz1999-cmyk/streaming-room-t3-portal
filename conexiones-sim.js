/* ============ LA SALA: ESTADO, QUÉ LE LLEGA A CADA UNO Y EL SONIDO ============
   Todo sale de la guía 03-2-3 (diagrama), 03-2-1 (Matrix) y 03-2-2 (Sonar). */
const CERO=.76; /* posición del 0 dB en los faders del mixer */
const nuevoEstado=()=>({
 fad:[CERO,CERO,CERO,CERO,CERO],main:CERO,dist:[.5,.5,.5,.5,.5],
 g1:.5,g2:.5,mon:.6,fono:.6,jack:0, /* mon: la perilla grande, lo que sale por atrás · fono: la chica, solo los auriculares enchufados adelante (jack) */
 dm:0,inst:[0,0],air:[0,0],v48:0, /* botones de la Focusrite. dm: 0 apagado, 1 mono, 2 estéreo · inst y air, uno por entrada · 48V solo prende la luz: los mixers no lo usan */
 amp:[.6,.6,.6,.6,.6,0,0,0], /* las tres últimas salidas están libres */
 mc:CERO,mm:CERO,nc:1,charla:0,
 /* las perillas del mixer de los conductores: una por canal (el último es el 6/7) y las generales */
 k:{gain:Array(6).fill(.5),pan:Array(6).fill(.5),hi:Array(6).fill(.5),mid:Array(6).fill(.5),lo:Array(6).fill(.5),aux:Array(6).fill(0),eff:Array(6).fill(0)},
 /* y las del mixer del sonidista: canales 1, 2 y 3/4 (el 3/4 no tiene MID) */
 u:{gain:[.5,.5,.5],pan:[.5,.5,.5],hi:[.5,.5,.5],mid:[.5,.5,.5],lo:[.5,.5,.5],fx:[0,0,0]},pa:.4,le:.6,uf:.6,m2:CERO,m3:CERO,us:[1,0,0],
 sin:{},cu:null, /* sin: las fichas que están desenchufadas · cu: la última que se tocó */
 dl:.4,rp:.4,ph:.6,as:.6,es:.6,f6:CERO,usb:0,ult:null,
 con:{f:[1,1,1],m:[0,0,0],a:[1,1,1],on:1,t:0}, /* Consola OBS: conductores, música y efectos (volumen, silencio, auricular), y la música */
 eng:1, /* motor de Matrix: se reinicia con Restart Audio Engine */
 /* los cruces de Matrix. Filas: voces, micrófono del productor, música, efectos, OBS y Windows · columnas: conductores, OBS (el público), productor y sonidista */
 cx:[[1,1,0,0],[1,0,0,0],[1,1,1,0],[1,1,1,0],[0,0,1,1],[0,0,1,0]]
});
let S=nuevoEstado();
/* 1 si ese cable está enchufado, 0 si lo sacaron */
const puesto=k=>S.sin[k]?0:1;
const fader=v=>v<.02?0:Math.pow(v/CERO,1.6),peri=(v,med)=>v<.03?0:v/med;
/* cerca se escucha fuerte, lejos se pierde */
/* cuánto deja pasar cada fuente de la Consola OBS: arriba 0 dB, abajo -60 */
const gCon=i=>S.con.m[i]||S.con.f[i]<.01?0:Math.pow(10,-3*(1-S.con.f[i]));
const TEMAS=[["De fondo",1],["Tranquilo",.86],["Movido",1.15]]; /* nombre y velocidad */
const boca=d=>d<.5?.25+d*1.5:1+(d-.5)*1.7;
/* GAIN: al medio no cambia nada; de punta a punta, 20 dB menos o 20 dB más */
const gan=v=>Math.pow(10,(v-.5)*2),capta=i=>puesto("v"+i)*boca(S.dist[i])*gan(S.k.gain[i]);
const usb=()=>S.usb?gan(S.k.gain[5])*fader(S.f6)*fader(S.main):0; /* lo que suena por el canal 6/7 */
/* EQ de -15 a +15 dB, como dice el equipo */
const eq=v=>(v-.5)*30;
const mesa=i=>capta(i)*fader(S.fad[i])*fader(S.main); /* lo que sale del mixer */
/* INST está hecho para una guitarra: con un mixer enchufado, entra mucho más fuerte y se rompe */
const INS=3.2,ent=j=>puesto(j?"n2":"mix")*peri([S.g1,S.g2][j],.5)*(S.inst[j]?INS:1);
const voz=i=>mesa(i)*ent(0);
/* el mixer del sonidista, canal por canal: 0 es su micrófono, 1 y 2 la música de prueba */
const suyo=i=>(i?1:puesto("n1"))*S.us[i]*gan(S.u.gain[i])*fader([S.mc,S.m2,S.m3][i]);
const prod=()=>suyo(0)*fader(S.mm)*ent(1); /* el sonidista */
const pasado=()=>puesto("mix")&&(S.g1>.8||fader(S.main)>1.45&&S.g1>.6),roto=()=>!!pasado()||!!puesto("mix")&&!!S.inst[0]&&S.g1>.2;
/* el soplido que suman INST y AIR */
const soplo=()=>[0,1].reduce((a,j)=>a+[S.g1,S.g2][j]*2*(S.inst[j]?1:S.air[j]?.16:0),0);
/* lo que le llega a cada par de oídos. q: "aire", "prod", "son", 0..4 (conductor) o una salida del mixer: "main", "fon", "aux" (con u adelante, las del mixer del sonidista) */
function mezcla(q){
 const z={voz:[0,0,0,0,0],prod:0,usb:0,mus:0,efe:0,cha:0,win:0,sop:0,sis:0,m:[0,0]},V=[0,1,2,3,4].map(voz),ub=usb()*ent(0),mp=[1,2].map(i=>suyo(i)*fader(S.mm)*ent(1));
 /* lo que entra por la columna c; OBS trae adentro todo lo de la suya */
 const col=c=>{if(!S.eng)return;const x=S.cx;const g=c===1?gCon(0):1;if(x[0][c]){z.voz=V.map(v=>v*g);z.prod=prod()*g;z.usb=ub*g;z.m=mp.map(v=>v*g);z.sis=soplo()*g}if(x[1][c])z.cha=S.charla;if(x[2][c]&&(c===1||S.con.a[1]))z.mus=gCon(1);if(x[3][c]&&(c===1||S.con.a[2]))z.efe=gCon(2);if(x[5][c])z.win=1;if(c===1)z.sop=S.nc?0:1;else if(x[4][c])col(1)};
 if(q==="aire"){col(1);return z}
 if(q==="main"||q==="fon"){const k=q==="fon"?peri(S.ph,.6):puesto("mix");z.voz=[0,1,2,3,4].map(i=>mesa(i)*k);z.usb=usb()*k;return z}
 if(q==="umain"||q==="ufon"){const k=fader(S.mm)*(q==="ufon"?peri(S.uf,.6):puesto("n2"));z.prod=suyo(0)*k;z.m=[1,2].map(i=>suyo(i)*k);return z}
 if(q==="uaux"){const a=i=>suyo(i)*S.u.fx[i]*1.3;z.prod=a(0);z.m=[a(1),a(2)];return z}
 /* AUX: mezcla aparte, no depende de las palancas */
 if(q==="aux"){const k=peri(S.as,.6)*1.3;z.voz=[0,1,2,3,4].map(i=>capta(i)*S.k.aux[i]*k);z.usb=S.usb*gan(S.k.gain[5])*S.k.aux[5]*k;return z}
 const c=q==="prod"?2:q==="son"?3:0;if(c&&!puesto(c===2?"az2":"as"))return z;col(c);
 if(c===0){
  const k=q==="fono"?peri(S.fono,.6):puesto("ida")*puesto("o"+q)*peri(S.mon,.6)*peri(S.amp[q],.6);
  /* las voces vuelven por la PC o, con el botón directo, sin pasar por ella */
  if(S.dm){z.voz=V;z.prod=prod();z.usb=ub;z.m=mp;z.sis=soplo()}
  z.voz=z.voz.map(x=>x*k);z.sop*=k;for(const f of ["prod","usb","mus","efe","cha","win","sis"])z[f]*=k;z.m=z.m.map(x=>x*k);
 }
 return z;
}

/* Quién habla en cada momento: se turnan con frases grabadas por personas (audio/niveles.js).
   fijo: habla solo ese · pref: ese habla uno de cada dos turnos. */
const VIVO={v:[0,0,0,0,0],p:0,efe:0,win:0,cha:0,mus:.4,fijo:null,pref:null,quien:0};
const TS=1/30,suenan=[];let turno=null,aparte=null,ULT={d:-1,c:-1};
/* pista: una grabación sonando. k: por dónde va, n: dónde se corta, en treintavos de segundo */
const pista=(q,f)=>{const p={q,f,k:0,n:f[2]};suenan.push(p);return p};
const busca=(i,ok)=>{for(let j=1;j<=FRASES.length;j++){const x=(i+j)%FRASES.length;if(ok(FRASES[x][0]))return x}};
const fuerza=p=>p&&p.k<p.n?p.f[3][p.k]/9:0;
/* se sigue oyendo: el próximo espera a que termine la frase, así no se pisan */
const sigue=p=>!!(AU&&AU.on&&AU.c.state==="running"&&p.s&&p.fin>AU.c.currentTime+tarde(p.q)+.05);
const MUS={q:9,k:0,n:Infinity};suenan.push(MUS);
/* el sonidista no pasa por este mixer: si se escucha una salida suya, no le toca hablar */
const enMixer=()=>OIDO==="main"||OIDO==="fon"||OIDO==="aux";
function late(){
 /* el productor y el sonidista comparten la persona grabada: no hablan a la vez */
 const no=S.charla||enMixer()?5:-1,mal=turno&&(VIVO.fijo!=null&&VIVO.quien!==VIVO.fijo||VIVO.quien===no);
 if(!turno||mal||turno.k>=turno.n+3&&!sigue(turno)){
  if(mal){turno.n=Math.min(turno.n,turno.k);turno.x=1}
  const {fijo,pref}=VIVO,ant=VIVO.quien;ULT.d=busca(ULT.d,q=>q<6&&q!==no&&(fijo!=null&&fijo!==no?q===fijo:pref==null?!turno||q!==ant:(ant===pref?q!==pref:q===pref)));
  turno=pista(FRASES[ULT.d][0],FRASES[ULT.d]);VIVO.quien=turno.q;if(Math.random()<.08)aviso()}
 if(S.charla&&(!aparte||aparte.k>=aparte.n+8)){ULT.c=busca(ULT.c,q=>q===6);aparte=pista(8,FRASES[ULT.c])}
 if(!S.charla&&aparte){aparte.n=Math.min(aparte.n,aparte.k);aparte.x=1;aparte=null}
 const g=fuerza(turno);for(let i=0;i<5;i++)VIVO.v[i]+=((VIVO.quien===i?g:0)-VIVO.v[i])*.65;
 VIVO.p+=((VIVO.quien===5?g:0)-VIVO.p)*.65;
 VIVO.efe*=.93;VIVO.win*=.9;VIVO.cha+=(fuerza(aparte)-VIVO.cha)*.65;VIVO.mus+=((S.con.on?.14+.44*MUSICA.v[Math.floor(MUS.k*TEMAS[S.con.t][1]%(MUSICA.largo/TS))%MUSICA.v.length]/9:0)-VIVO.mus)*.6;
 for(const p of suenan)if(p!==MUS||S.con.on)p.k++;
}
/* w: lo que suena en ese lugar en este momento (el sonido tarda en llegar) */
const nivel=(z,w=VIVO)=>({voz:Math.max(...z.voz.map((x,i)=>x*w.v[i]),z.prod*w.p),mus:Math.max(z.mus,z.usb,...z.m)*w.mus,efe:z.efe*w.efe,cha:z.cha*w.cha,win:z.win*w.win,sop:z.sop*.2});

/* de quién es lo que se oye en un lugar: 0 a 4 conductores, 5 sonidista, 6 productor, -1 música y efectos */
const deQuien=(z,w)=>z.cha*w.cha>.05?6:z.efe*w.efe>.25?-1:w.q>=0&&(w.q<5?z.voz[w.q]:z.prod)>.05?w.q:-1;

/* ---- sonido: voces y música grabadas, que se bajan recién al activarlo; los efectos se hacen acá ---- */
let AU=null,OIDO="aire";
async function prende(){
 if(!AU){
  const c=new (window.AudioContext||window.webkitAudioContext)(),G=(v,to)=>{const g=c.createGain();g.gain.value=v;g.connect(to);return g};
  const lim=c.createDynamicsCompressor();lim.threshold.value=-9;lim.ratio.value=12;const sal=G(0,lim);lim.connect(c.destination);
  const sh=c.createWaveShaper();sh.curve=Float32Array.from({length:257},(_,i)=>{const x=i/128-1;return Math.max(-.45,Math.min(.45,x*7))});
  const vz=G(1,sal),rt=G(0,sal);sh.connect(rt);
  const ru=c.createBuffer(1,c.sampleRate*2,c.sampleRate);{const d=ru.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  AU={c,on:0,sal,sh,vz,rt,ru,vo:[],bus:{}};
  /* el eco del mixer: cada canal manda lo suyo (EFF), DLAY es la demora y REP cuánto vuelve a entrar */
  const eco=G(0,vz),dl=c.createDelay(1.2),fb=G(0,dl);dl.connect(eco);dl.connect(fb);
  /* un canal: GAIN, corte cuando se pasa, LOW, MID, HIGH y PAN. Después va a la mezcla (env) y al eco (eff) */
  /* el efecto del mixer del sonidista: PARAMETER es cuánto dura y LEVEL cuánto se escucha */
  const eco2=G(0,vz),dl2=c.createDelay(1.2),fb2=G(0,dl2);dl2.delayTime.value=.3;dl2.connect(eco2);dl2.connect(fb2);
  const canal=dl=>{const env=G(0,vz),eff=G(0,dl);env.connect(sh);env.connect(eff);const F=(t,f)=>{const b=c.createBiquadFilter();b.type=t;b.frequency.value=f;return b};
   const g=c.createGain(),cl=c.createWaveShaper(),lo=F("lowshelf",220),mid=F("peaking",1300),hi=F("highshelf",3800),pan=c.createStereoPanner?c.createStereoPanner():null;mid.Q.value=.7;cl.curve=new Float32Array([-1,0,1]);
   let u=g;for(const n of [cl,lo,mid,hi,pan,env])if(n){u.connect(n);u=n}return {g,lo,mid,hi,pan,env,eff}};
  AU.can=[dl,dl,dl,dl,dl,dl,dl2,dl2,dl2].map(canal);AU.eco2=eco2;AU.fb2=fb2;AU.pr=[];AU.eco=eco;AU.dl=dl;AU.fb=fb;
  for(const i of [0,1,2,3,4,6])AU.vo.push(AU.can[i].env); /* cinco conductores y el sonidista */
  for(const n of ["mus","efe","win","cha","sop"])AU.bus[n]=G(0,sal);
  const s=c.createBufferSource();s.buffer=ru;s.loop=true;const hp=c.createBiquadFilter();hp.type="highpass";hp.frequency.value=1800;s.connect(hp);hp.connect(AU.bus.sop);s.start();
 }
 AU.c.resume();
 if(!AU.b){const baja=async f=>{const r=await fetch("audio/"+f+".mp3");if(!r.ok)throw Error(f);return AU.c.decodeAudioData(await r.arrayBuffer())};AU.b=await Promise.all([baja("voces"),baja("musica")])}
 AU.on=1;ajusta();
}
function calla(){AU.on=0;ajusta();for(const p of suenan)corta(p)}
function corta(p){if(!p.s)return;const t=AU.c.currentTime;p.g.gain.cancelScheduledValues(t);p.g.gain.setTargetAtTime(0,t,.012);try{p.s.stop(t+.09)}catch(e){}p.s=null}
/* Pone cada grabación en su lugar justo: suena cuando la luz llega al equipo que se mira (tarde), y se
   adelanta lo que demoran los parlantes o auriculares de quien visita la página.
   Una voz que ya empezó no se mueve más: rebobinarla haría repetir las últimas palabras. Si se abre otro
   equipo o la página se traba, esa frase termina como venía y la próxima vuelve a ir justa con la luz. */
function sona(t){
 const va=AU&&AU.on&&AU.b&&AU.c.state==="running",ya=va&&AU.c.currentTime,dem=va?AU.c.outputLatency||AU.c.baseLatency||0:0;
 for(let i=suenan.length;i--;){const p=suenan[i],mus=p===MUS,pos=(p.k-1)*TS+(performance.now()-t)/1000-tarde(p.q)+Math.min(dem,tarde(p.q)+.06);
  if(mus&&(!S.con.on||p.t!==S.con.t)){if(AU)corta(p);p.t=S.con.t;if(!S.con.on)continue}
  if(p.s&&!p.x&&!mus&&ya<p.fin)continue;
  if(p.ok||pos>p.n*TS||p.s&&!mus&&ya>=p.fin){p.ok=1;if(AU)corta(p);if(p!==turno&&p!==aparte&&pos>p.n*TS)suenan.splice(i,1);continue} /* la del turno sigue contando hasta que hable otro */
  if(!va)continue;
  if(p.s){if(mus&&Math.abs(ya-pos-p.t0)>.12)p.k=Math.max(0,p.k+Math.round((ya-p.t0-pos)/TS));continue} /* la música sigue de largo y la luz la alcanza */
  const s=p.s=AU.c.createBufferSource(),g=p.g=AU.c.createGain(),de=Math.max(0,pos),antes=p.q<6&&!de?Math.max(0,...suenan.map(o=>o!==p&&o.q<6&&o.s&&!o.x?o.fin+.04:0)):0,en=Math.max(ya+Math.max(0,-pos),antes);p.t0=en-de;p.fin=p.t0+p.n*TS;
  s.buffer=AU.b[+mus];s.connect(g);g.connect(mus?AU.bus.mus:p.q===8?AU.bus.cha:AU.can[p.q<5?p.q:6].g);g.gain.setValueAtTime(0,en);g.gain.linearRampToValueAtTime(1,en+.012);
  if(mus){const v=TEMAS[S.con.t][1];s.playbackRate.value=v;s.loop=true;s.loopStart=.06;s.loopEnd=.06+MUSICA.largo;s.start(en,.06+(de*v+MUSICA.largo-.06)%MUSICA.largo)}else s.start(en,p.f[1]*TS+de,Math.max(.01,p.f[2]*TS-de))}
}
function nota(f,t,d,tipo,v,a){const o=AU.c.createOscillator(),g=AU.c.createGain();o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(a);o.start(t);o.stop(t+d+.05)}
function ruido(t,d,v,f,a,q=.8){const s=AU.c.createBufferSource(),b=AU.c.createBiquadFilter(),g=AU.c.createGain();s.buffer=AU.ru;b.type="bandpass";b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(b);b.connect(g);g.connect(a);s.start(t,Math.random());s.stop(t+d+.02)}
/* el aviso de Windows de la PC */
function aviso(){VIVO.win=1;if(AU&&AU.on){const t=AU.c.currentTime+.02+tarde(7);nota(880,t,.35,"sine",.2,AU.bus.win);nota(1175,t+.12,.5,"sine",.2,AU.bus.win)}}
function ajusta(){
 if(!AU)return;const z=mezcla(OIDO),t=AU.c.currentTime,p=(g,v)=>g.gain.setTargetAtTime(v,t,.05);
 /* lo que hacen los botones de la Focusrite; las salidas de los mixers van antes y no cambian */
 const foc=!["main","fon","aux","umain","ufon","uaux"].includes(OIDO),IN=j=>foc&&S.inst[j]?INS/.75:1,vuelve=S.eng&&S.cx[0][0];
 /* directo en estéreo: la entrada 1 al oído izquierdo y la 2 al derecho. Si Matrix también las manda, el otro lado no queda mudo */
 const lad=j=>S.dm===2&&(typeof OIDO==="number"||OIDO==="fono")?(j?1:-1)*(vuelve?.4:1):0;
 AU.vo.forEach((v,i)=>p(v,Math.min(1.8,i<5?z.voz[i]/gan(S.k.gain[i])/IN(0):z.prod/gan(S.u.gain[0])/IN(1))));
 /* las perillas del mixer */
 const pa=(a,v,s=.03)=>a.setTargetAtTime(v,t,s),k=S.k;
 AU.can.forEach((c,j)=>{const i=j%6,k=j<6?S.k:S.u,e=+(j>5);pa(c.g.gain,gan(k.gain[i])*(foc&&S.inst[e]?7:1));pa(c.lo.gain,eq(k.lo[i]));pa(c.mid.gain,eq(k.mid[i]));pa(c.hi.gain,eq(k.hi[i])+(foc&&S.air[e]?8:0));if(c.pan)pa(c.pan.pan,OIDO==="aux"||OIDO==="uaux"?0:lim(lim(k.pan[i])*2-1+lad(e),-1,1));pa(c.eff.gain,(k.eff||k.fx)[i])});
 pa(AU.eco2.gain,OIDO==="uaux"?0:S.le*1.5);pa(AU.fb2.gain,S.pa*.85);
 for(const i of [1,2]){const c=AU.can[6+i];pa(c.env.gain,Math.min(1.8,z.m[i-1]/gan(S.u.gain[i])/IN(1))*.5);
  if(S.us[i]&&AU.b&&!AU.pr[i]){const s=AU.pr[i]=AU.c.createBufferSource();s.buffer=AU.b[1];s.loop=true;s.loopStart=.06;s.loopEnd=.06+MUSICA.largo;s.connect(c.g);s.start(t,MUSICA.largo*i/3)}
  if(!S.us[i]&&AU.pr[i]){AU.pr[i].stop(t+.25);AU.pr[i]=null}}
 pa(AU.eco.gain,OIDO==="aux"?0:S.es*1.5);pa(AU.dl.delayTime,.06+S.dl*.54,.08);pa(AU.fb.gain,S.rp*.82);
 pa(AU.can[5].env.gain,Math.min(1.8,z.usb/gan(k.gain[5])/IN(0))*.5);
 if(S.usb&&AU.b&&!AU.us){const s=AU.us=AU.c.createBufferSource();s.buffer=AU.b[1];s.loop=true;s.loopStart=.06;s.loopEnd=.06+MUSICA.largo;s.connect(AU.can[5].g);s.start(t,MUSICA.largo/2)}
 if(!S.usb&&AU.us){AU.us.stop(t+.25);AU.us=null}
const r=pasado();p(AU.vz,r?0:1);p(AU.rt,r?.4:0);
 p(AU.bus.mus,z.mus*.36);p(AU.bus.efe,z.efe*.6);p(AU.bus.win,z.win*.6);p(AU.bus.cha,z.cha);p(AU.bus.sop,z.sop*.02+Math.min(1.5,z.sis)*.05);
 p(AU.sal,AU.on?.95:0);
}
const EFE={
 Aplausos:(t,a)=>{for(let i=0;i<70;i++)ruido(t+Math.random()*1.5,.05,.5*(1-i/110),1300+Math.random()*1300,a)},
 Redoble:(t,a)=>{for(let i=0;i<26;i++)ruido(t+i*.045,.05,.15+i*.018,1900,a);ruido(t+1.25,.7,.9,3800,a,.4);nota(95,t+1.25,.3,"sine",.7,a)},
 Bocina:(t,a)=>{for(const f of [311,370,466])nota(f,t,.9,"sawtooth",.13,a)},
 Campana:(t,a)=>{for(const [f,v] of [[1318,.3],[2637,.14],[3520,.07]])nota(f,t,1.6,"sine",v,a)},
 Risa:(t,a)=>{for(let g=0;g<4;g++){const b=[150,195,250,310][g],r=.15+g*.012;for(let i=0;i<8;i++)ja(b*(1.12-i*.035),t+g*.05+i*r,.42*(1-i/11),a)}},
 Correcto:(t,a)=>{nota(988,t,.18,"triangle",.4,a);nota(1319,t+.13,.6,"triangle",.4,a)},
 Error:(t,a)=>{for(const d of [0,.24]){nota(155,t+d,.2,"sawtooth",.26,a);nota(147,t+d,.2,"square",.16,a)}},
 Trompeta:(t,a)=>{[311,294,277,262].forEach((f,i)=>{const d=i>2?1.1:.3;nota(f,t+i*.32,d,"sawtooth",.2,a);nota(f*2,t+i*.32,d,"triangle",.1,a)})},
 Grillo:(t,a)=>{for(let k=0;k<3;k++)for(let i=0;i<5;i++)nota(4400,t+k*.5+i*.05,.045,"sine",.28,a)},
 Suspenso:(t,a)=>{nota(55,t,1.8,"sine",.9,a);nota(58,t,1.6,"sawtooth",.22,a);ruido(t,.5,.8,180,a,.5);nota(466,t,1.4,"sawtooth",.05,a);nota(494,t,1.4,"sawtooth",.05,a)}
};
/* un "ja": voz de sierra pasada por los dos tonos de la A */
function ja(f,t,v,a){const o=AU.c.createOscillator(),e=AU.c.createGain();o.type="sawtooth";o.frequency.setValueAtTime(f*1.12,t);o.frequency.linearRampToValueAtTime(f*.9,t+.11);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v,t+.02);e.gain.exponentialRampToValueAtTime(.0008,t+.12);for(const [h,q] of [[780,6],[1250,8]]){const b=AU.c.createBiquadFilter();b.type="bandpass";b.frequency.value=h;b.Q.value=q;o.connect(b);b.connect(e)}e.connect(a);ruido(t,.05,v*.25,1500,a);o.start(t);o.stop(t+.14)}
function dispara(n){VIVO.efe=1;if(AU&&AU.on)EFE[n](AU.c.currentTime+.01+tarde(6),AU.bus.efe)}
