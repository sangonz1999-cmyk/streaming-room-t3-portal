/* ============ LA SALA: ESTADO, QUÉ LE LLEGA A CADA UNO Y EL SONIDO ============
   Todo sale de la guía 03-2-3 (diagrama), 03-2-1 (Matrix) y 03-2-2 (Sonar). */
const CERO=.76; /* posición del 0 dB en los faders del mixer */
const nuevoEstado=()=>({
 fad:[CERO,CERO,CERO,CERO,CERO],main:CERO,dist:[.5,.5,.5,.5,.5],
 g1:.5,g2:.5,mon:.6,dm:0,
 amp:[[.6,.6,.6,.6],[.6,.6,.5,.5]],
 mc:CERO,mm:CERO,nc:1,charla:0,
 eng:1, /* motor de Matrix: se reinicia con Restart Audio Engine */
 /* filas: Matrix 1, 2 y 3 · columnas: locutores, productor, sonidista */
 gr:[[1,1,0],[0,1,1],[0,1,0]]
});
let S=nuevoEstado();
const fader=v=>v<.02?0:Math.pow(v/CERO,1.6),peri=(v,med)=>v<.03?0:v/med;
/* cerca se escucha fuerte, lejos se pierde */
const boca=d=>d<.5?.25+d*1.5:1+(d-.5)*1.7;
const voz=i=>boca(S.dist[i])*fader(S.fad[i])*fader(S.main)*peri(S.g1,.5);
const prod=()=>fader(S.mc)*fader(S.mm)*peri(S.g2,.5);
const roto=()=>S.g1>.8||fader(S.main)>1.45&&S.g1>.6;
/* lo que le llega a cada par de oídos. q: "aire", "prod", "son" o 0..4 (locutor) */
function mezcla(q){
 const z={voz:[0,0,0,0,0],prod:0,mus:0,efe:0,cha:0,win:0,sop:0},V=[0,1,2,3,4].map(voz);
 const obs=()=>{if(!S.eng)return;z.voz=V;z.prod=prod();z.mus=1;z.efe=1;z.sop=S.nc?0:1};
 if(q==="aire"){obs();return z}
 const c=q==="prod"?1:q==="son"?2:0;
 if(S.eng&&S.gr[0][c]){z.mus=1;z.efe=1}
 if(S.gr[1][c])obs();
 if(S.eng&&S.gr[2][c])z.win=1;
 if(c===0){
  const a=q<3?0:1,n=q<3?S.amp[0][q]:S.amp[1][q-3]*peri(S.amp[0][3],.6),k=peri(S.mon,.6)*peri(n,.6);
  /* las voces vuelven por la PC o, con el botón directo, sin pasar por ella */
  const v=S.eng||S.dm?1:0;z.voz=V.map(x=>x*v);z.prod=prod()*v;z.cha=S.eng?S.charla:0;
  z.voz=z.voz.map(x=>x*k);for(const f of ["prod","mus","efe","cha","win"])z[f]*=k;
 }
 return z;
}

/* quién habla en cada momento: se turnan, como en un programa */
const VIVO={v:[0,0,0,0,0],p:0,efe:0,win:0,quien:0,gol:0,hasta:0,sil:0,t0:0};
function late(t){
 if(t>VIVO.hasta){let n;do n=Math.floor(Math.random()*6);while(n===VIVO.quien);VIVO.quien=n;VIVO.hasta=t+1500+Math.random()*2200;if(Math.random()<.08)VIVO.win=1}
 if(t>VIVO.sil){VIVO.sil=t+90+Math.random()*130;VIVO.gol=Math.random()<.16?.05:.5+Math.random()*.5;silaba(VIVO.quien,VIVO.gol)}
 for(let i=0;i<5;i++)VIVO.v[i]+=((VIVO.quien===i?VIVO.gol:0)-VIVO.v[i])*.45;
 VIVO.p+=((VIVO.quien===5?VIVO.gol:0)-VIVO.p)*.45;
 VIVO.efe*=.93;VIVO.win*=.9;
}
const nivel=z=>({voz:Math.max(...z.voz.map((x,i)=>x*VIVO.v[i]),z.prod*VIVO.p),mus:z.mus*(.42+.13*Math.sin(performance.now()/260)),efe:z.efe*VIVO.efe,cha:z.cha*(.55+.4*Math.random()),win:z.win*VIVO.win,sop:z.sop*.2});

/* ---- sonido: voces de mentira, música y efectos hechos acá mismo ---- */
let AU=null,OIDO="aire";
function prende(){
 if(AU){AU.c.resume();AU.on=1;ajusta();return}
 const c=new (window.AudioContext||window.webkitAudioContext)(),G=(v,to)=>{const g=c.createGain();g.gain.value=v;g.connect(to);return g};
 const lim=c.createDynamicsCompressor();lim.threshold.value=-10;lim.ratio.value=12;const sal=G(.55,lim);lim.connect(c.destination);
 const sh=c.createWaveShaper(),lin=c.createWaveShaper();sh.curve=Float32Array.from({length:257},(_,i)=>{const x=i/128-1;return Math.max(-.45,Math.min(.45,x*7))});
 const vz=G(1,sal),rt=G(0,sal);sh.connect(rt);
 const ru=c.createBuffer(1,c.sampleRate*2,c.sampleRate);{const d=ru.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 AU={c,on:1,sal,sh,vz,rt,ru,G,vo:[],bus:{}};
 for(let i=0;i<6;i++){ /* seis voces: cinco locutores y el productor */
  const o=c.createOscillator();o.type="sawtooth";const f=[118,205,142,228,165,98][i];o.frequency.value=f;
  const env=G(0,vz);env.connect(sh);const bs=[700,1200,2600].map((h,k)=>{const b=c.createBiquadFilter();b.type="bandpass";b.frequency.value=h;b.Q.value=[7,9,8][k];const g=G([1,.7,.25][k]*2.2,env);o.connect(b);b.connect(g);return b});
  const nv=G(0,c.destination);nv.disconnect();o.start();AU.vo.push({o,f,env,bs,niv:0})}
 for(const n of ["mus","efe","win","cha","sop"])AU.bus[n]=G(0,sal);
 const s=c.createBufferSource();s.buffer=ru;s.loop=true;const hp=c.createBiquadFilter();hp.type="highpass";hp.frequency.value=1800;s.connect(hp);hp.connect(AU.bus.sop);s.start();
 let paso=0;setInterval(()=>{if(!AU.on)return;const t=c.currentTime+.05,ac=[[220,277,330],[185,220,277],[147,185,220],[165,208,247]][Math.floor(paso/8)%4],h=ac[paso%3]*(paso%8>4?2:1);nota(h,t,.32,"triangle",.16,AU.bus.mus);if(paso%8===0)nota(ac[0]/2,t,1.7,"sine",.3,AU.bus.mus);paso++},230);
 ajusta();
}
function nota(f,t,d,tipo,v,a){const o=AU.c.createOscillator(),g=AU.c.createGain();o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(a);o.start(t);o.stop(t+d+.05)}
function ruido(t,d,v,f,a,q=.8){const s=AU.c.createBufferSource(),b=AU.c.createBiquadFilter(),g=AU.c.createGain();s.buffer=AU.ru;b.type="bandpass";b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(b);b.connect(g);g.connect(a);s.start(t,Math.random());s.stop(t+d+.02)}
function silaba(i,g){
 if(!AU||!AU.on)return;const t=AU.c.currentTime,v=AU.vo[i];
 const [a,b,e]=[[730,1090,2440],[530,1840,2480],[390,1990,2550],[570,840,2410],[440,1020,2240]][Math.floor(Math.random()*5)];
 [a,b,e].forEach((x,k)=>v.bs[k].frequency.setTargetAtTime(x*(i%2?1.12:1),t,.025));v.o.frequency.setTargetAtTime(v.f*(.92+Math.random()*.2),t,.04);
 v.env.gain.cancelScheduledValues(t);v.env.gain.setTargetAtTime(v.niv*g*.95,t,.018);v.env.gain.setTargetAtTime(0,t+.13,.05);
 if(S.charla){const c=[165,196,220][Math.floor(Math.random()*3)];nota(c,t,.13,"sawtooth",.07,AU.bus.cha)}
 if(VIVO.win>.95){nota(880,t,.35,"sine",.2,AU.bus.win);nota(1175,t+.12,.5,"sine",.2,AU.bus.win)}
}
function ajusta(){
 if(!AU)return;const z=mezcla(OIDO),t=AU.c.currentTime,p=(g,v)=>g.gain.setTargetAtTime(v,t,.05);
 AU.vo.forEach((v,i)=>v.niv=Math.min(1.8,i<5?z.voz[i]:z.prod));const r=roto();p(AU.vz,r?0:1);p(AU.rt,r?.7:0);
 p(AU.bus.mus,z.mus*.5);p(AU.bus.efe,z.efe);p(AU.bus.win,z.win);p(AU.bus.cha,z.cha);p(AU.bus.sop,z.sop*.03);
 p(AU.sal,AU.on?.55:0);
}
const EFE={
 Aplausos:(t,a)=>{for(let i=0;i<70;i++)ruido(t+Math.random()*1.5,.05,.5*(1-i/110),1300+Math.random()*1300,a)},
 Redoble:(t,a)=>{for(let i=0;i<26;i++)ruido(t+i*.045,.05,.15+i*.018,1900,a);ruido(t+1.25,.7,.9,3800,a,.4);nota(95,t+1.25,.3,"sine",.7,a)},
 Bocina:(t,a)=>{for(const f of [311,370,466])nota(f,t,.9,"sawtooth",.13,a)},
 Campana:(t,a)=>{for(const [f,v] of [[1318,.3],[2637,.14],[3520,.07]])nota(f,t,1.6,"sine",v,a)}
};
function dispara(n){VIVO.efe=1;if(AU&&AU.on)EFE[n](AU.c.currentTime+.01,AU.bus.efe)}
