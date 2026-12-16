rooms[1] = ["0.170.0", `<!doctype html>
<html lang="de-CH"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Escape Room 02 – Die Kugel-Challenge</title>
<style>
*{box-sizing:border-box}body{margin:0;background:linear-gradient(#dff3ff,#f7fbff);color:#173042;font:16px system-ui,sans-serif;overflow:hidden}#stage{position:fixed;inset:0}canvas{display:block;touch-action:none}#hud{position:fixed;top:18px;left:18px;right:18px;display:flex;justify-content:space-between;align-items:flex-start;pointer-events:none}#hud button{pointer-events:auto}#brand{font-size:12px;letter-spacing:.18em;color:#2d6f9b;font-weight:700}#status{margin-top:7px;font-size:15px;max-width:75vw;text-shadow:0 1px 0 #fff8}button{border:1px solid #7fb1cb;border-radius:7px;color:#173042;background:#f4fbff;padding:10px 18px;font:inherit;font-weight:650;cursor:pointer}button:hover{background:#dff3ff}button:focus-visible,input:focus-visible{outline:3px solid #6cdbec;outline-offset:3px}.overlay{position:fixed;inset:0;display:grid;place-items:center;background:#6b9dc066;backdrop-filter:blur(7px);padding:20px;overflow:auto}.panel{width:min(480px,100%);padding:30px;background:#fffdfc;border:1px solid #9cc7dd;border-radius:14px;box-shadow:0 25px 80px #0003}.eyebrow{color:#2f81b6;letter-spacing:.2em;font-size:11px;font-weight:700}h1{font-size:clamp(25px,5vw,36px);margin:10px 0}p,li{line-height:1.5;color:#345468}ol{padding-left:22px}input{font:28px monospace;letter-spacing:.35em;text-align:center;width:100%;background:#f7fcff;color:#1d5b7a;border:1px solid #8fbcd3;padding:13px;border-radius:7px;margin:10px 0}form button,.panel>button{width:100%;margin-top:10px}#error{color:#ff9a8e;min-height:1.4em;font-size:14px}[hidden]{display:none!important}#alarm{position:fixed;inset:0;pointer-events:none;box-shadow:inset 0 0 100px #ff1c1c;opacity:0;transition:opacity .5s}#alarm.on{opacity:.7}.small{font-size:13px;color:#527284}#loading{position:fixed;inset:0;display:grid;place-items:center;background:#dff3ff;text-align:center;padding:25px;z-index:20;color:#173042}#reset{font-size:13px;padding:8px 12px}#result .panel{border-color:#c7635c}#successHint{position:fixed;bottom:25px;left:50%;transform:translateX(-50%);background:#fff7cfe8;border:1px solid #f0c85d;border-radius:8px;padding:13px 20px;text-align:center;pointer-events:none;max-width:90vw;color:#6a4a00} @media(max-width:600px){#hud{top:10px;left:10px;right:10px}.panel{padding:22px}#status{font-size:13px}}
</style>@@MAP@@</head>
<body><div id="stage"></div><div id="hud"><div><div id="brand">SCHULZIMMER / KNOBELECKE</div><div id="status" aria-live="polite">Zugang gesperrt.</div></div><button id="reset" hidden>Reset</button></div><div id="alarm"></div><div id="loading">3D-Schulzimmer wird geladen …<br>Internetverbindung für Three.js erforderlich.</div>
<div id="gate" class="overlay" hidden><div class="panel"><div class="eyebrow">KLASSENRAUM / 02</div><h1>Zugang erforderlich</h1><p>Gib den sechsstelligen Code aus dem Wasserlabor ein.</p><form id="codeForm"><input id="entry" aria-label="Zugangscode" inputmode="numeric" maxlength="6" autocomplete="off" placeholder="••••••" required><div id="error" role="alert"></div><button>Zugang prüfen</button></form></div></div>
<div id="rules" class="overlay" hidden><div class="panel"><div class="eyebrow">KNOBELAUFTRAG 02</div><h1>Die neunte Kugel</h1><ol><li>Neun verschiedenfarbige Kugeln liegen bereit. Eine ist schwerer.</li><li>Verteile die Kugeln auf der Balkenwaage. Drücke den Hebel, wenn auf beiden Seiten Kugeln liegen.</li><li>Du darfst nur zweimal wiegen. Finde selbst heraus, welche Kugeln du vergleichen musst.</li><li>Lege die gesuchte Kugel auf die digitale Kontrollwaage. Du hast nur einen Kontrollversuch.</li><li>Du hast drei Minuten Zeit.</li></ol><p class="small">Ziehe Kugeln mit Maus oder Finger. Ziehe freie Flächen, um die Kamera zu drehen.</p><button id="go">Los geht’s!</button></div></div>
<div id="result" class="overlay" hidden><div class="panel"><div class="eyebrow">MISSION FEHLGESCHLAGEN</div><h1>Game Over</h1><p id="reason"></p><button id="restart">Neu starten</button></div></div><div id="successHint" hidden>Mission geschafft! Der Zugangscode steht hinter der geöffneten Tür.</div>
<script id="logic">
/* Pure game model. Independent of Three.js and audio. */
// EINGANGSCODE: Code aus dem Wasserlabor (bei anderer Länge auch maxlength und Hinweistext oben anpassen).
const ENTRY_CODE = "320086";
// AUSGANGSCODE: Code, der nach erfolgreicher Lösung hinter der Tür erscheint.
const ACCESS_CODE = "@@NEXT@@";
class Puzzle {
 constructor(random=Math.random){this.random=random;this.reset()}
 reset(){
  // Kandidaten enthalten genau die Kugeln, die mit allen bisherigen
  // Wägeresultaten vereinbar sind. Keine schwere Kugel vorab festlegen.
  this.candidates=Array.from({length:9},(_,i)=>i);
  this.heavy=null;this.layout=Array.from({length:9},(_,i)=>i);
  this.locations=Array(9).fill('tray');this.history=[];
  this.attempts=0;this.phase='ready';this.deadline=0;this.code=null;
  this.finalUsed=false;this.lastResult=null;
 }
 setLayout(order){if(this.phase==='ready')this.layout=order.slice()}
 pick(items){return items[Math.floor(this.random()*items.length)]}
 start(now){if(this.phase!=='ready')return false;this.phase='playing';this.deadline=now+180000;return true}
 remaining(now){return this.phase==='ready'?180000:Math.max(0,this.deadline-now)}
 tick(now){if(this.phase==='playing'&&now>=this.deadline){this.phase='lost';this.lastResult='timeout';return true}return false}
 mass(i){return i===this.heavy?115:100}
 ids(zone){return this.locations.flatMap((v,i)=>v===zone?[i]:[])}
 canFinal(){return this.phase==='playing'&&!this.finalUsed}
 move(i,zone,now){
  this.tick(now);
  if(this.phase!=='playing'||!Number.isInteger(i)||i<0||i>8||!['tray','left','right','final'].includes(zone))return false;
  if(zone==='final'){
   if(!this.canFinal())return false;
   // Erfolg nur, wenn die Wägungen bereits genau einen Kandidaten ergeben.
   // Bei einem Rateversuch wird eine ANDERE noch mögliche Kugel festgelegt.
   // Somit widerspricht auch die Auflösung keinem bisherigen Wägeresultat.
   const success=this.candidates.length===1&&this.heavy===i;
   if(this.heavy===null){
    const alternatives=this.candidates.filter(id=>id!==i);
    this.heavy=this.pick(alternatives); // garantiert nicht leer: mindestens 2 Kandidaten
    this.candidates=[this.heavy];
   }
   this.finalUsed=true;this.locations[i]=zone;
   this.phase=success?'won':'lost';this.lastResult=success?'correct':'wrong';
   if(success)this.code=ACCESS_CODE;
   return true;
  }
  this.locations[i]=zone;return true;
 }
 // Jede Auslösung verbraucht einen Wägeversuch, ohne Methodenhinweis.
 canWeigh(){return this.phase==='playing'&&this.attempts<2}
 weigh(now){
  this.tick(now);if(!this.canWeigh())return null;
  const left=this.ids('left'),right=this.ids('right'),tray=this.ids('tray');
  const before=this.candidates.slice();
  let delta=100*(left.length-right.length);
  if(left.length===right.length){
   if(this.heavy!==null){
    delta=left.includes(this.heavy)?15:right.includes(this.heavy)?-15:0;
   }else{
    // Adversarial-Prinzip: Die drei möglichen Ergebnisse partitionieren
    // die Kandidaten. Immer die grösste verbleibende Gruppe wählen;
    // bei gleich grossen Gruppen zufällig entscheiden.
    // Entlastete Kugeln zählen NICHT mit (Mischwägungen sind erlaubt).
    const groups=[left,right,tray].map(g=>g.filter(id=>before.includes(id)));
    const max=Math.max(...groups.map(g=>g.length));
    const choices=[0,1,2].filter(k=>groups[k].length===max);
    const side=this.pick(choices);
    this.candidates=groups[side].slice();
    delta=side===0?15:side===1?-15:0;
    // Bei 4:4 als erster Wägung sind die Gruppen 4/4/1:
    // Gleichgewicht ist damit automatisch ausgeschlossen.
    if(this.candidates.length===1)this.heavy=this.candidates[0];
   }
  }else if(this.heavy!==null){
   delta+=left.includes(this.heavy)?15:right.includes(this.heavy)?-15:0;
  }
  // Ungleich viele Kugeln: Anzahl entscheidet (100 g > 15 g Zusatzmasse).
  // Keine Information, deshalb Kandidaten unverändert lassen.
  const sign=Math.sign(delta);
  this.history.push({left:left.slice(),right:right.slice(),tray:tray.slice(),sign,before,candidates:this.candidates.slice()});
  this.attempts++;
  return {delta,sign,attempts:this.attempts};
 }
}
</script>
<script type="module">
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
const $=id=>document.getElementById(id), game=new Puzzle(), V=(x,y,z)=>new THREE.Vector3(x,y,z), clamp=THREE.MathUtils.clamp;
const scene=new THREE.Scene();scene.background=new THREE.Color(0xdff3ff);scene.fog=new THREE.Fog(0xdff3ff,25,52);
let renderer;try{renderer=new THREE.WebGLRenderer({antialias:true});}catch(e){$('loading').textContent='WebGL ist nicht verfügbar. Bitte aktiviere die Hardwarebeschleunigung im Browser.';throw e}
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.35;$('stage').append(renderer.domElement);
const camera=new THREE.PerspectiveCamera(43,innerWidth/innerHeight,.1,65);camera.position.set(10,9.6,15.8);const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,2.5,-.8);controls.enableDamping=true;controls.enablePan=false;controls.minDistance=8;controls.maxDistance=24;controls.minPolarAngle=.35;controls.maxPolarAngle=1.26;controls.minAzimuthAngle=-.72;controls.maxAzimuthAngle=.85;controls.update();
const mat=(c,metalness=0,roughness=.55)=>new THREE.MeshStandardMaterial({color:c,metalness,roughness});const steel=mat(0xc7d3db,.58,.34),dark=mat(0x5c7685,.28,.55),rubber=mat(0x3f5967,.10,.82),brass=mat(0xf0c35e,.45,.38),wall=mat(0xf5f0df,.05,.94),floor=mat(0xd2b48c,.18,.75),tableMat=mat(0xe0edf5,.18,.46);
function mesh(geo,m,parent=scene,x=0,y=0,z=0){const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
const box=(w,h,d,m,p=scene,x=0,y=0,z=0)=>mesh(new THREE.BoxGeometry(w,h,d),m,p,x,y,z);
const cyl=(r,h,m,p=scene,x=0,y=0,z=0,r2=r)=>mesh(new THREE.CylinderGeometry(r,r2,h,48),m,p,x,y,z);
const sphere=(r,m,p=scene,x=0,y=0,z=0)=>mesh(new THREE.SphereGeometry(r,32,24),m,p,x,y,z);
const ring=(r,t,m,p,x,y,z)=>{const o=mesh(new THREE.TorusGeometry(r,t,12,64),m,p,x,y,z);o.rotation.x=Math.PI/2;return o};
function rod(a,b,r,m,p=scene){const d=b.clone().sub(a);const o=cyl(r,d.length(),m,p);o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o}
function display(w,h,p,x,y,z,{bg='#071218',color='#a9f4ff',font='bold 94px monospace'}={}){const canvas=document.createElement('canvas');canvas.width=768;canvas.height=256;const ctx=canvas.getContext('2d');const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;const m=new THREE.MeshBasicMaterial({map:tex});const panel=mesh(new THREE.PlaneGeometry(w,h),m,p,x,y,z);panel.castShadow=false;panel.receiveShadow=false;return {panel,set(text,sub='',fg=color){ctx.fillStyle=bg;ctx.fillRect(0,0,768,256);ctx.strokeStyle='#39525b';ctx.lineWidth=5;ctx.strokeRect(7,7,754,242);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=fg;ctx.font=font;ctx.fillText(text,384,sub?104:128,720);if(sub){ctx.font='bold 34px system-ui';ctx.fillStyle='#b6cbd0';ctx.fillText(sub,384,202,710)}tex.needsUpdate=true}}}
function sign(text,w,h,x,y,z){const d=display(w,h,scene,x,y,z,{bg:'#22333e',color:'#b7d0d7',font:'bold 62px system-ui'});d.set(text);return d.panel}
// Architecture: rear wall split around vault entrance, side walls and technical fittings.
box(22,.24,20,floor,scene,0,-.13,0);for(let x=-10;x<=10;x+=2)box(.018,.007,20,dark,scene,x,.005,0);for(let z=-9;z<=9;z+=2)box(22,.007,.018,dark,scene,0,.006,z);
box(8.6,8,.35,wall,scene,-6.7,4,-8);box(8.6,8,.35,wall,scene,6.7,4,-8);box(4.8,2.1,.35,wall,scene,0,6.95,-8);box(.35,8,16,wall,scene,-11,4,-.2);box(.35,8,16,wall,scene,11,4,-.2);
for(let x of [-10,-7,-4,4,7,10]){box(.12,7.8,.14,dark,scene,x,4,-7.76);box(.44,.22,.3,steel,scene,x,1,-7.7)}
const corridor=mat(0xcbe8ff,.08,.78);box(4.5,.2,5,floor,scene,0,-.08,-10.65);box(.25,5.8,5,corridor,scene,-2.3,2.9,-10.65);box(.25,5.8,5,corridor,scene,2.3,2.9,-10.65);box(4.8,5.8,.25,corridor,scene,0,2.9,-13);box(4.5,.2,5,corridor,scene,0,5.8,-10.65);
const doorPivot=new THREE.Group();doorPivot.position.set(-2.2,0,-7.7);scene.add(doorPivot);box(4.4,5.8,.32,dark,doorPivot,2.2,2.9,0);box(4.1,5.48,.11,steel,doorPivot,2.2,2.9,.2);box(3.85,5.23,.08,dark,doorPivot,2.2,2.9,.28);for(let x of [.4,4])for(let y of [.5,5.3])sphere(.12,brass,doorPivot,x,y,.39);const wheel=ring(.58,.085,steel,doorPivot,2.9,2.8,.45);wheel.rotation.x=0;for(let k=0;k<4;k++){const a=k*Math.PI/2;rod(V(2.9,2.8,.45),V(2.9+.55*Math.cos(a),2.8+.55*Math.sin(a),.45),.055,steel,doorPivot)}box(.22,5.9,.4,steel,scene,-2.35,2.95,-7.65);box(.22,5.9,.4,steel,scene,2.35,2.95,-7.65);box(4.9,.25,.4,steel,scene,0,5.9,-7.65);
const timer=display(3.8,1.1,scene,0,6.9,-7.72,{color:'#ff403c',font:'bold 150px monospace'});timer.set('03:00');const codeBoard=display(3.9,1.55,scene,0,3.55,-12.7,{color:'#c5ffb9',font:'bold 118px monospace'});codeBoard.set('------','ZUGANGSCODE / 03');codeBoard.panel.visible=false;
const light=new THREE.HemisphereLight(0xf5fbff,0xd1c1a0,2.7);scene.add(light);const key=new THREE.DirectionalLight(0xffffff,3.7);key.position.set(-5,10,6);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:.5,far:30});key.shadow.bias=-.0005;scene.add(key);const rim=new THREE.PointLight(0xffe08a,24,18,2);rim.position.set(7,5,-4);scene.add(rim);const alarmLight=new THREE.PointLight(0xff1717,0,22);alarmLight.position.set(0,6,-3);scene.add(alarmLight);const passage=new THREE.PointLight(0xb8ffcf,0,10);passage.position.set(0,4,-10.7);scene.add(passage);
const glow=new THREE.MeshBasicMaterial({color:0x8dd6ff});for(let x of [-7,7]){box(3.8,.11,.32,dark,scene,x,7.75,-3);box(3.5,.08,.2,glow,scene,x,7.67,-3)}
// Classroom decoration: windows, blackboard and posters.
const skyPane=mat(0xbfe7ff,.02,.12), frameMat=mat(0xf9fbff,.08,.32), boardFrame=mat(0xb77c3d,.28,.58), chalkboard=mat(0x2f7b50,.05,.88), posterA=mat(0xf7c95a,.05,.8), posterB=mat(0x93d6ff,.05,.8), posterC=mat(0xffa6a6,.05,.8);
for(let y of [4.7]){for(let x of [-8.1,8.1]){box(.08,2.6,3.6,frameMat,scene,x,y,-1.6);box(.05,2.2,3.2,skyPane,scene,x,y,-1.6);box(.06,2.2,.09,frameMat,scene,x,y,-1.6);box(.06,.09,3.2,frameMat,scene,x,y,-1.6)}}
box(4.8,2.1,.10,boardFrame,scene,-6.4,4.25,-7.64);box(4.3,1.7,.06,chalkboard,scene,-6.4,4.25,-7.58);
const boardTitle=display(4.1,1.55,scene,-6.4,4.25,-7.53,{bg:'#2f7b50',color:'#f4fff5',font:'bold 56px system-ui'});boardTitle.set('Mathe-Ecke','Welche Kugel ist schwerer?','#f4fff5');
box(1.2,1.6,.08,posterA,scene,6.9,4.8,-7.63); box(1.2,1.6,.08,posterB,scene,8.4,4.8,-7.63); box(1.2,1.6,.08,posterC,scene,5.4,4.8,-7.63);
const p1=display(1.05,1.45,scene,6.9,4.8,-7.58,{bg:'#f7c95a',color:'#6a4a00',font:'bold 44px system-ui'}); p1.set('DENK','nach!','#6a4a00');
const p2=display(1.05,1.45,scene,8.4,4.8,-7.58,{bg:'#93d6ff',color:'#154a70',font:'bold 44px system-ui'}); p2.set('2x','wiegen','#154a70');
const p3=display(1.05,1.45,scene,5.4,4.8,-7.58,{bg:'#ffa6a6',color:'#7a1d1d',font:'bold 44px system-ui'}); p3.set('1x','prüfen','#7a1d1d');
// Table and nine-seat tray. All game objects use the same sphere material and geometry.
const top=1.9;box(15,.28,6.8,tableMat,scene,0,top-.14,0);box(15,.14,6.85,dark,scene,0,top-.35,0);for(let x of [-6.5,6.5])for(let z of [-2.7,2.7]){box(.42,1.55,.42,dark,scene,x,.78,z);box(.65,.12,.65,steel,scene,x,.06,z)}
const radius=.255;const tray=new THREE.Group();tray.position.set(-4.9,top,0);scene.add(tray);box(3.75,.18,4.6,rubber,tray,0,.09,0);box(3.65,.06,4.5,dark,tray,0,.21,0);const traySlots=[];for(let row=0;row<3;row++)for(let col=0;col<3;col++){let x=(col-1)*1.05,z=(row-1)*1.28;traySlots.push(V(x,.24+radius,z));cyl(.36,.035,steel,tray,x,.25,z);ring(.29,.035,rubber,tray,x,.27,z)}
// Real beam pivot and hanging pans, with upright compensation for beam rotation.
const balance=new THREE.Group();balance.position.set(.25,top,-.48);scene.add(balance);box(5.15,.22,3.7,dark,balance,0,.11,0);box(4.95,.07,3.52,steel,balance,0,.245,0);cyl(.48,.22,steel,balance,0,.39,0);cyl(.18,2.25,steel,balance,0,1.48,0);box(.8,.24,.55,dark,balance,0,2.62,0);
const beam=new THREE.Group();beam.position.set(0,2.7,0);balance.add(beam);box(5.2,.20,.24,steel,beam);const pivotPin=cyl(.26,.48,brass,balance,0,2.7,0);pivotPin.rotation.x=Math.PI/2;
const pans={};for(const [zone,signum] of [['left',-1],['right',1]]){const hanger=new THREE.Group();hanger.position.set(signum*2.12,0,0);beam.add(hanger);const pan=new THREE.Group();pan.position.set(0,-1.65,0);hanger.add(pan);cyl(1.34,.12,steel,pan,0,.06,0);ring(1.31,.055,brass,pan,0,.13,0);for(let a=0;a<3;a++){const t=a*2*Math.PI/3;rod(V(0,1.65,0),V(1.23*Math.cos(t),.15,1.23*Math.sin(t)),.025,steel,pan)}const slots=[V(0,.12+radius,0)];for(let k=0;k<8;k++){const t=k*Math.PI/4;slots.push(V(.91*Math.cos(t),.12+radius,.91*Math.sin(t)))}pans[zone]={hanger,pan,slots};}
const leverBase=box(1.5,.20,.80,rubber,balance,0,.31,1.39);const lever=new THREE.Group();lever.position.set(0,.43,1.39);balance.add(lever);rod(V(0,0,0),V(0,.65,0),.07,steel,lever);const knob=sphere(.23,mat(0xd4963b,.35,.4),lever,0,.65,0);const leverHit=box(1.5,1.1,1.0,new THREE.MeshBasicMaterial({visible:false}),balance,0,.88,1.39);const weighDisplay=display(2.8,.66,balance,0,.62,1.92,{font:'bold 65px monospace'});weighDisplay.set('2 / 2','WÄGEVERSUCHE');const leds=[];for(let x of [-.87,.87]){const m=new THREE.MeshBasicMaterial({color:0x67ffd0});leds.push(m);sphere(.09,m,balance,x,.37,1.76)}
// Separate final scale, fixed weighing surface.
const final=new THREE.Group();final.position.set(5.65,top,0);scene.add(final);box(2.65,.34,3.0,dark,final,0,.17,0);box(2.5,.12,2.83,steel,final,0,.4,0);const finalPlate=new THREE.Group();finalPlate.position.y=.52;final.add(finalPlate);cyl(.91,.13,steel,finalPlate,0,.065,-.22);ring(.79,.035,brass,finalPlate,0,.135,-.22);const finalDisplay=display(2.25,.75,final,0,.53,1.53,{font:'bold 94px monospace'});finalDisplay.set('--- g','1 KONTROLLVERSUCH');
sign('KUGELABLAGE',3.5,.42,-4.9,2.02,3.47);sign('BALKENWAAGE',4.5,.42,.25,2.02,3.47);sign('KONTROLLWAAGE',3.4,.42,5.65,2.02,3.47);
const ballColors=[0xff5f57,0xffbd2f,0x28c840,0x4aa8ff,0xa86fff,0xff7ad9,0x00d2c7,0xff8a3d,0x8ed15b];const balls=Array.from({length:9},(_,i)=>{const o=sphere(radius,mat(ballColors[i],.55,.22));o.userData.id=i;return o});
// Visual slots are independent of mass; each occupied location gets a unique seat.
const seat=Array(9).fill(0);const zoneSlots={tray:traySlots,left:pans.left.slots,right:pans.right.slots,final:[V(0,.13+radius,-.22)]};const zoneParents={tray,left:pans.left.pan,right:pans.right.pan,final:finalPlate};
function worldSeat(i){const zone=game.locations[i];return zoneParents[zone].localToWorld(zoneSlots[zone][seat[i]].clone())}
function assignSeat(i,z,point){const occupied=new Set(game.ids(z).filter(j=>j!==i).map(j=>seat[j]));let best=-1,bestDist=Infinity;for(let k=0;k<zoneSlots[z].length;k++){if(occupied.has(k))continue;const d=point?zoneParents[z].localToWorld(zoneSlots[z][k].clone()).distanceToSquared(point):k;if(d<bestDist){best=k;bestDist=d}}seat[i]=Math.max(0,best)}
// Audio synthesizer, no assets.
let audio=null;function wake(){try{if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume().catch(()=>{})}catch{}}
function tone(f,d=.1,vol=.055,type='sine',end=f,delay=0){if(!audio)return;const t=audio.currentTime+delay,o=audio.createOscillator(),g=audio.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,end),t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(audio.destination);o.start(t);o.stop(t+d+.02)}
function noise(d=.15,vol=.09,f=800,delay=0){if(!audio)return;const len=Math.ceil(audio.sampleRate*d),b=audio.createBuffer(1,len,audio.sampleRate),a=b.getChannelData(0);for(let i=0;i<len;i++)a[i]=Math.random()*2-1;const s=audio.createBufferSource(),filter=audio.createBiquadFilter(),g=audio.createGain(),t=audio.currentTime+delay;s.buffer=b;filter.type='lowpass';filter.frequency.value=f;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(filter).connect(g).connect(audio.destination);s.start(t)}
function clack(){noise(.12,.10,1600);tone(190,.15,.07,'triangle',70);tone(1250,.06,.025,'sine',700)}function mechanical(){noise(.38,.10,700);tone(85,.33,.055,'sawtooth',48);tone(480,.08,.035,'square',240,.28)}function failSound(){for(let k=0;k<4;k++)tone(520,.23,.065,'sawtooth',220,k*.29);noise(.5,.04,300,.8)}function unlock(){mechanical();tone(110,.55,.08,'triangle',55,.22);[392,523,659].forEach((f,i)=>tone(f,.35,.055,'triangle',f,.5+i*.13))}
// Input / rendering controller.
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2(),plane=new THREE.Plane(V(0,1,0),-3.4);let drag=null,busy=false,authenticated=true,beamTarget=0,weighEnd=0,doorTarget=0,terminalAt=0,terminalHandled=false,landing=new Map(),lastTick=-1,nextBeep=0,prevTime=performance.now(),cameraFlight=false;
function status(t){$('status').textContent=t}function setRay(e){const r=renderer.domElement.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(ndc,camera)}
function flatHit(e){setRay(e);const p=V(0,0,0);return ray.ray.intersectPlane(plane,p)?p:null}
function zoneCenter(z){return zoneParents[z].localToWorld(V(0,0,z==='final'?-.22:0))}
const zones=['left','right','tray','final'];function zoneAt(e){setRay(e);let best=null,dist=Infinity;for(let z of zones){let c=zoneCenter(z),p=V(0,0,0);if(!ray.ray.intersectPlane(new THREE.Plane(V(0,1,0),-c.y),p))continue;let dx=p.x-c.x,dz=p.z-c.z;let ok=z==='tray'?Math.abs(dx)<1.92&&Math.abs(dz)<2.38:Math.hypot(dx,dz)<(z==='final'?1.12:1.42);if(ok){let d=p.distanceTo(ray.ray.origin);if(d<dist){dist=d;best={z,p}}}}return best}
function highlightZone(z){for(const k of ['left','right'])pans[k].pan.children[1].material=k===z?glow:brass;finalPlate.children[1].material=z==='final'&&game.canFinal()?glow:brass}
function syncWeigh(){weighDisplay.set(\`\${2-game.attempts} / 2\`,game.attempts===2?'GESPERRT':'WÄGEVERSUCHE');leds.forEach((m,i)=>m.color.setHex(i<2-game.attempts?0x67ffd0:0x374349))}
function settle(i){landing.set(i,{from:balls[i].position.clone(),start:performance.now()})}
function releaseDrag(cancel=false,e=null){if(!drag)return;const {i,id}=drag;drag=null;try{renderer.domElement.releasePointerCapture(id)}catch{}controls.enabled=game.phase==='playing';highlightZone(null);renderer.domElement.style.cursor='';if(!cancel&&e){const hit=zoneAt(e);if(hit){if(game.move(i,hit.z,performance.now())){assignSeat(i,hit.z,hit.p);if(hit.z==='final'){controls.enabled=false;finish();}else status(game.attempts===2?'Wähle die gesuchte Kugel für die Kontrollwaage.':'Verteile die Kugeln oder betätige den Wiege-Hebel.')}if(game.phase==='lost')finish();}}settle(i)}
function weigh(){if(busy||drag||game.phase!=='playing')return;if(game.attempts===2){status('Beide Wägeversuche verbraucht. Wähle die schwerere Kugel.');tone(180,.12,.04,'triangle');return}const r=game.weigh(performance.now());if(!r){finish();return}busy=true;controls.enabled=true;beamTarget=r.sign===0?0:r.sign*clamp(Math.abs(r.delta)/100*.12+.10,.13,.33);weighEnd=performance.now()+2500;lever.rotation.x=-.48;mechanical();syncWeigh();status(r.sign===0?'Gleichgewicht.':r.sign>0?'Die linke Waagschale ist schwerer.':'Die rechte Waagschale ist schwerer.');}
// capture phase prevents OrbitControls receiving the initial pointer event on a ball or lever.
renderer.domElement.addEventListener('pointerdown',e=>{if(game.phase!=='playing'||drag||e.button>0)return;wake();setRay(e);const hits=ray.intersectObjects(balls,false);if(hits.length&&!busy){e.preventDefault();e.stopImmediatePropagation();let i=hits[0].object.userData.id;landing.delete(i);const p=flatHit(e);drag={i,id:e.pointerId,offset:p?balls[i].position.clone().sub(p):V(0,0,0)};drag.offset.y=0;controls.enabled=false;renderer.domElement.setPointerCapture(e.pointerId);balls[i].position.y=3.4;renderer.domElement.style.cursor='grabbing';return}if(ray.intersectObjects([knob,leverHit],false).length){e.preventDefault();e.stopImmediatePropagation();weigh()}},true);
renderer.domElement.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;e.preventDefault();e.stopImmediatePropagation();const p=flatHit(e);if(p){p.add(drag.offset);balls[drag.i].position.set(clamp(p.x,-7.3,7.3),3.6,clamp(p.z,-3.1,3.1))}highlightZone(zoneAt(e)?.z)},true);
renderer.domElement.addEventListener('pointerup',e=>{if(drag&&drag.id===e.pointerId){e.preventDefault();e.stopImmediatePropagation();releaseDrag(false,e)}},true);renderer.domElement.addEventListener('pointercancel',e=>{if(drag&&drag.id===e.pointerId)releaseDrag(true)},true);
function finish(){if(terminalHandled||!['won','lost'].includes(game.phase))return;terminalHandled=true;terminalAt=performance.now();releaseDrag(true);controls.enabled=false;busy=false;beamTarget=0;const won=game.phase==='won';if(game.finalUsed){const i=game.ids('final')[0];finalDisplay.set(\`\${game.mass(i)} g\`,won?'KORREKT':'FALSCH',won?'#79ffab':'#ff544d')}if(won){codeBoard.set(game.code,'ZUGANGSCODE / 03');codeBoard.panel.visible=true;doorTarget=-Math.PI*.55;passage.intensity=22;unlock();status('Zugang freigegeben.');cameraFlight=true;$('successHint').hidden=false;parent.roomWon(window)}else{failSound();$('alarm').classList.add('on');status('Game Over');$('reason').textContent=game.lastResult==='timeout'?'Die Zeit ist abgelaufen.':'Die gewählte Kugel ist nicht die schwerere. Du hattest nur einen Kontrollversuch.';}}

function reset(){releaseDrag(true);game.reset();busy=false;beamTarget=0;beam.rotation.z=0;lever.rotation.x=0;weighEnd=0;doorTarget=0;doorPivot.rotation.y=0;terminalHandled=false;terminalAt=0;landing.clear();cameraFlight=false;passage.intensity=0;alarmLight.intensity=0;key.intensity=3.2;light.intensity=2.2;codeBoard.panel.visible=false;finalPlate.position.y=.52;finalDisplay.set('--- g','1 KONTROLLVERSUCH');timer.set('03:00');lastTick=-1;nextBeep=0;const order=Array.from({length:9},(_,i)=>i);for(let i=8;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}game.setLayout(order);for(let i=0;i<9;i++)seat[i]=order[i];scene.updateMatrixWorld(true);balls.forEach((b,i)=>b.position.copy(worldSeat(i)));syncWeigh();camera.position.set(10,9.6,15.8);controls.target.set(0,2.5,-.8);controls.enabled=false;controls.update();$('alarm').classList.remove('on');$('result').hidden=true;$('successHint').hidden=true;$('gate').hidden=authenticated;$('rules').hidden=!authenticated;$('reset').hidden=true;status(authenticated?'Mission bereit.':'Zugang gesperrt.')}
$('entry').addEventListener('input',()=>{wake();$('entry').value=$('entry').value.replace(/\\D/g,'').slice(0,ENTRY_CODE.length);tone(620,.08,.045,'square')});$('codeForm').addEventListener('submit',e=>{e.preventDefault();wake();if($('entry').value===ENTRY_CODE){authenticated=true;$('gate').hidden=true;$('rules').hidden=false;tone(850,.16,.055,'triangle',1100);status('Zugang bestätigt.')}else{$('error').textContent='Code falsch. Versuche es erneut.';tone(160,.25,.07,'square',90);$('entry').select()}});$('go').onclick=()=>{wake();if(game.start(performance.now())){$('rules').hidden=true;$('reset').hidden=false;controls.enabled=true;status('Ziehe die Kugeln auf die Waagschalen.');nextBeep=performance.now()+1000}};$('reset').onclick=reset;$('restart').onclick=reset;
function animate(now){requestAnimationFrame(animate);const dt=Math.min(.05,(now-prevTime)/1000);prevTime=now;if(game.phase==='playing'){if(game.tick(now))finish();else{const sec=Math.ceil(game.remaining(now)/1000);if(sec!==lastTick){lastTick=sec;timer.set(\`\${String(Math.floor(sec/60)).padStart(2,'0')}:\${String(sec%60).padStart(2,'0')}\`)}if(now>=nextBeep){tone(sec<=15?1050:520,.045,sec<=15?.055:.025,'triangle');nextBeep=now+(sec<=15?330:1000)}}}if(game.phase==='lost'&&!terminalHandled)finish();if(game.lastResult==='timeout'&&lastTick!==0){timer.set('00:00');lastTick=0;}if(busy&&now>=weighEnd){beamTarget=0;lever.rotation.x=0;busy=false;status(game.attempts===2?'Zwei Wägungen abgeschlossen. Wähle deine Kugel.':'Waage arretiert. Du hast noch einen Wägeversuch.')}beam.rotation.z=THREE.MathUtils.damp(beam.rotation.z,beamTarget,5,dt);for(const z of ['left','right'])pans[z].hanger.rotation.z=-beam.rotation.z;finalPlate.position.y=THREE.MathUtils.damp(finalPlate.position.y,game.finalUsed?.43:.52,8,dt);doorPivot.rotation.y=THREE.MathUtils.damp(doorPivot.rotation.y,doorTarget,2.1,dt);scene.updateMatrixWorld(true);for(let i=0;i<9;i++){if(drag?.i===i)continue;const target=worldSeat(i),a=landing.get(i);if(a){const t=clamp((now-a.start)/400,0,1),k=t*t;balls[i].position.lerpVectors(a.from,target,k);if(t===1){landing.delete(i);clack()}}else balls[i].position.copy(target)}if(game.phase==='lost'){alarmLight.intensity=30+20*Math.sin((now-terminalAt)*.009);key.intensity=.7;light.intensity=.7;if(now-terminalAt>1200)$('result').hidden=false}if(cameraFlight){camera.position.lerp(V(0,4.3,1.8),1-Math.exp(-dt*1.4));controls.target.lerp(V(0,3.5,-10),1-Math.exp(-dt*1.4));}controls.update();renderer.render(scene,camera)}
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});reset();$('loading').hidden=true;requestAnimationFrame(animate);
</script><script>window.addEventListener('error',e=>{const l=document.getElementById('loading');if(!l.hidden)l.textContent='Das 3D-Spiel konnte nicht geladen werden. Bitte Internetverbindung und WebGL prüfen.'});</script></body></html>
`];
