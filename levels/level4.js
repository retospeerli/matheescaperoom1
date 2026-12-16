rooms[3] = ["0.160.1", `<!DOCTYPE html>
<html lang="de-CH">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#24343e">
<title>Die verrückten Sanduhren – 9 Einheiten</title>
<style>
  :root{color-scheme:dark;--gold:#a9d9e6;--ink:#f4f7f8;--panel:#20313d;--muted:#c5d3db}
  *{box-sizing:border-box}html,body{width:100%;height:100%;margin:0;overflow:hidden;background:#233744;font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:var(--ink)}
  #scene{position:fixed;inset:0;touch-action:none;outline:none}#scene canvas{display:block;width:100%;height:100%;outline:none}
  #vignette{position:fixed;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 46%,transparent 68%,#24323a28 100%)}
  .overlay{position:fixed;inset:0;z-index:10;display:grid;place-items:center;padding:22px;background:#162831b5;backdrop-filter:blur(5px);overflow:auto}
  [hidden]{display:none!important}.panel{width:min(100%,490px);padding:clamp(24px,5vw,42px);background:linear-gradient(155deg,#2c4350,#182a35);border:1px solid #668a9a;border-radius:13px;box-shadow:0 20px 90px #000b,inset 0 0 0 5px #20333d;position:relative;text-align:center}
  .kicker{font-size:.72rem;font-weight:800;text-transform:uppercase;letter-spacing:.24em;color:var(--gold);margin:0 0 14px}h1,h2{font-family:Georgia,serif;font-weight:500;font-size:clamp(28px,5vw,40px);line-height:1.1;margin:0 0 17px}p{line-height:1.6;margin:12px 0;color:var(--muted)}strong{color:var(--ink)}
  input,button{font:inherit}input{width:100%;max-width:300px;text-align:center;font-size:clamp(25px,6vw,35px);font-variant-numeric:tabular-nums;letter-spacing:.32em;padding:14px 8px 14px 18px;background:#15262f;border:1px solid #688f9e;border-radius:6px;color:#e4f6fa;outline:none;margin:12px 0}input:focus{border-color:#ecc17d;box-shadow:0 0 0 3px #d5a55c30}input::placeholder{color:#65584a}button{cursor:pointer;border:1px solid #7fadb8;border-radius:6px;background:linear-gradient(#c6e8ee,#81b7c6);color:#18343d;font-weight:800;padding:12px 22px;min-height:46px}button:hover{filter:brightness(1.12)}button:focus-visible{outline:3px solid #fff;outline-offset:3px}button:disabled{opacity:.45;cursor:not-allowed}.panel button{width:100%;margin-top:14px}.error{min-height:24px;color:#ff8a7b;margin:3px 0;font-size:.9rem}.rules{text-align:left;border-top:1px solid #ffffff18;border-bottom:1px solid #ffffff18;padding:10px 0;margin:18px 0}.rules p{margin:8px 0}.keys{font-size:.85rem;color:#b4a38e}.keys kbd{padding:2px 5px;border:1px solid #85705a;border-radius:3px;color:#f4ead9}#reset{position:fixed;top:max(12px,env(safe-area-inset-top));right:max(12px,env(safe-area-inset-right));z-index:5;background:#171411c9;color:#e1d4c0;border:1px solid #92795980;font-size:13px;font-weight:600;min-height:34px;padding:7px 12px}#failure .panel{border-color:#a44539}#failure .kicker{color:#ff7767}#loadingNote{font-size:.8rem}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}@media(max-height:500px){.overlay{align-items:start}.panel{padding:20px}.rules{margin:8px 0}h1,h2{font-size:26px}}
</style>
@@MAP@@
</head>
<body>
<div id="scene" aria-label="Dreidimensionales Schulzimmer. Sanduhren mit 1 und 2 drehen, Messung mit dem roten Buzzer oder der Leertaste stoppen."></div><div id="vignette"></div>
<button id="reset" hidden title="Neuen Durchgang beginnen">↻ Reset</button>
<div id="gate" class="overlay"><section class="panel" aria-labelledby="gateTitle"><p class="kicker">Escape Room · Das Zeiträtsel</p><h1 id="gateTitle">Die verrückten Sanduhren</h1><p>Gib den sechsstelligen Zugangscode aus dem vorherigen Raum ein.</p><form id="codeForm" autocomplete="off"><label class="sr-only" for="code">Zugangscode</label><input id="code" type="text" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" placeholder="••••••" spellcheck="false" required><div id="codeError" class="error" role="alert"></div><button id="unlock" type="submit" disabled>Raum betreten</button></form><p id="loadingNote" role="status">Das Schulzimmer wird aufgebaut …</p></section></div>
<div id="instructions" class="overlay" hidden><section class="panel" aria-labelledby="rulesTitle"><p class="kicker">Deine Aufgabe</p><h2 id="rulesTitle">Miss genau 9 Einheiten.</h2><div class="rules"><p>Die eine Sanduhr läuft <strong>4 Einheiten</strong>, die andere <strong>7 Einheiten</strong>. Klicke sie an, um sie umzudrehen.</p><p>Deine Messung beginnt automatisch, sobald du die erste Sanduhr umdrehst. Starte beide Sanduhren möglichst gleichzeitig. Drehe sie in der richtigen Reihenfolge und drücke den <strong>roten Buzzer</strong>, sobald genau 9 Einheiten vergangen sind. Nur die richtige Zeit allein reicht nicht.</p><p>Du hast <strong>einen Messversuch</strong> und insgesamt <strong>3 Minuten</strong> Zeit. Überlege dir zuerst eine Lösung!</p></div><p class="keys"><kbd>1</kbd> / <kbd>2</kbd> Sanduhren drehen · <kbd>Leertaste</kbd> Stopp<br>Maus ziehen: umsehen · Mausrad: zoomen</p><button id="start">Los geht’s!</button></section></div>
<div id="failure" class="overlay" hidden><section class="panel" aria-labelledby="failTitle"><p class="kicker">Game Over</p><h2 id="failTitle">Die Tür bleibt verschlossen.</h2><p id="failReason" role="alert"></p><button id="restart">Neustart</button></section></div>
<div id="announce" class="sr-only" aria-live="polite"></div>
<script>
/* ============================================================
   KONFIGURATION – diese Werte kannst du direkt ändern.
   GitHub Pages ist öffentlich: Codes sind im Quelltext sichtbar.
   ============================================================ */
const UNIT_MS = 3140; // Interne Länge einer Einheit in Millisekunden (nicht im Spiel anzeigen).
const CONFIG = Object.freeze({
  ACCESS_CODE: '792557', // <<< Zugangscode aus dem vorherigen Raum
  NEXT_CODE: "@@NEXT@@",   // <<< Zugangscode für das nächste Level
  ROOM_MS: 180000,       // 3 Minuten
  TARGET_MS: 9 * UNIT_MS,
  TOLERANCE_MS: 2000,   // +/- 2000 ms (inklusive)
  START_PAIR_MS: 2000,   // Beide Uhren manuell starten, Reihenfolge beliebig
  STEP_TOLERANCE_MS: 2000, // Reaktionsfenster an den realen Sanduhrsignalen
  FLIP_MS: 150,
  CLOCK_MS: [4 * UNIT_MS, 7 * UNIT_MS]
});
/* Pure Zeitlogik: unabhängig von FPS, WebGL, Audio und DOM.
   Sandmenge wird als verbleibende Laufzeit in Millisekunden gespeichert.
   Beim Umdrehen wechseln oberer und unterer Sand ihre Rollen. */
class SandClock {
  constructor(duration){this.duration=duration;this.reset(0);}
  reset(now){this.upper=0;this.last=now;this.angle=0;this.flipAt=-Infinity;this.finishedAt=-Infinity;this.oldUpper=0;}
  advance(now){const dt=Math.max(0,now-this.last);let completed=false;if(this.upper>0&&dt>=this.upper){this.finishedAt=this.last+this.upper;this.upper=0;completed=true;}else this.upper=Math.max(0,this.upper-dt);this.last=Math.max(this.last,now);return completed;}
  flip(now){this.advance(now);if(now-this.flipAt<CONFIG.FLIP_MS)return false;this.oldUpper=this.upper;this.upper=this.duration-this.upper;this.angle+=Math.PI;this.flipAt=now;this.finishedAt=-Infinity;return true;}
}
class RoomGame {
  constructor(){this.clocks=CONFIG.CLOCK_MS.map(d=>new SandClock(d));this.reset(0);}
  reset(now){this.state='ready';this.started=null;this.deadline=null;this.measureStart=null;this.result=null;this.reason=null;this.sequence=[];this.sequenceValid=true;this.finalEnd=null;this.clocks.forEach(c=>c.reset(now));}
  start(now){if(this.state!=='ready')return false;this.state='active';this.started=now;this.deadline=now+CONFIG.ROOM_MS;this.clocks.forEach(c=>c.reset(now));return true;}
  advance(now){const done=[];if(this.state!=='active')return done;const effective=Math.min(now,this.deadline);this.clocks.forEach((c,i)=>{if(c.advance(effective))done.push(i);});if(now>=this.deadline){this.state='lost';this.reason='timeout';if(this.measureStart!==null)this.result=this.deadline-this.measureStart;}return done;}
  // Erwartete Drehfolge: beide starten (beliebige Reihenfolge), 4, 7, 7.
  // Die Prüfungen beziehen sich auf die realen Füllstände und Ablaufzeitpunkte.
  // Jede zusätzliche oder falsche Drehung macht diesen Durchgang ungültig.
  nearEnd(i,now){const c=this.clocks[i];const end=c.upper>0?c.last+c.upper:c.finishedAt;return Number.isFinite(end)&&Math.abs(now-end)<=CONFIG.STEP_TOLERANCE_MS;}
  flip(i,now){
    if(this.state!=='active'||now>=this.deadline||!this.clocks[i])return false;
    this.advance(now);
    const clock=this.clocks[i];
    if(now-clock.flipAt<CONFIG.FLIP_MS)return false;
    const step=this.sequence.length;
    let valid=false;
    if(step===0)valid=true;
    else if(step===1)valid=i!==this.sequence[0].i&&now-this.measureStart<=CONFIG.START_PAIR_MS;
    else if(step===2)valid=i===0&&this.nearEnd(0,now);
    else if(step===3)valid=i===1&&this.nearEnd(1,now);
    else if(step===4)valid=i===1&&this.nearEnd(0,now)&&clock.upper>0;
    if(!clock.flip(now))return false;
    if(this.measureStart===null)this.measureStart=now;
    this.sequence.push({i,now});
    this.sequenceValid=this.sequenceValid&&valid;
    if(step===4&&this.sequenceValid)this.finalEnd=now+clock.upper;
    return true;
  }
  stop(now){
    if(this.state!=='active'||this.measureStart===null)return 'ignored';
    this.advance(now);
    if(this.state!=='active')return this.state;
    this.result=now-this.measureStart;
    const timeOK=Math.abs(this.result-CONFIG.TARGET_MS)<=CONFIG.TOLERANCE_MS;
    const sequenceOK=this.sequenceValid&&this.sequence.length===5&&this.finalEnd!==null;
    const endOK=sequenceOK&&Math.abs(now-this.finalEnd)<=CONFIG.TOLERANCE_MS;
    const win=timeOK&&sequenceOK&&endOK;
    this.state=win?'won':'lost';
    // Keine Zahlen oder Hinweise zur Drehfolge ausgeben. Bei ungültiger Folge
    // gilt die Aufgabe noch nicht als gelöst (zu früh), ausser die Zeit ist vorbei.
    this.reason=win?'success':this.result>CONFIG.TARGET_MS+CONFIG.TOLERANCE_MS||
      (timeOK&&sequenceOK&&now>this.finalEnd+CONFIG.TOLERANCE_MS)?'late':'early';
    return this.state;
  }
  remaining(now){return this.deadline===null?CONFIG.ROOM_MS:Math.max(0,this.deadline-now);}
}
</script>
<script type="module">
const $=id=>document.getElementById(id);
let THREE,OrbitControls;
try { THREE=await import('three'); ({OrbitControls}=await import('three/addons/controls/OrbitControls.js')); init(); }
catch(err){console.error(err);$('loadingNote').textContent='Die 3D-Szene konnte nicht geladen werden. Prüfe die Internetverbindung, WebGL und lade die Seite neu.';}
function init(){
const game=new RoomGame(), scene=new THREE.Scene();
scene.background=new THREE.Color(0xd6e2e5);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.8));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
$('scene').appendChild(renderer.domElement);
const camera=new THREE.PerspectiveCamera(42,innerWidth/innerHeight,.1,60);const homePos=new THREE.Vector3(.15,5.0,13.2),homeTarget=new THREE.Vector3(0,3.15,-.55);
const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.dampingFactor=.08;controls.enablePan=false;controls.minDistance=6.0;controls.maxDistance=18;controls.minPolarAngle=.48;controls.maxPolarAngle=1.52;controls.minAzimuthAngle=-1.05;controls.maxAzimuthAngle=1.05;controls.target.copy(homeTarget);camera.position.copy(homePos);controls.update();
function fitCamera(){const a=innerWidth/innerHeight;camera.aspect=a;camera.fov=a<1.2?Math.min(83,42+40*(1.2-a)):42;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);}
addEventListener('resize',fitCamera);fitCamera();
const hemi=new THREE.HemisphereLight(0xf4f9ff,0xb3a28d,2.0);scene.add(hemi);
const key=new THREE.SpotLight(0xfff4e4,82,25,Math.PI/4,.6,1.6);key.position.set(-3,8,5);key.target.position.set(0,1.7,0);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.bias=-.00025;scene.add(key,key.target);
const fill=new THREE.DirectionalLight(0xd9ecff,1.55);fill.position.set(5,5,7);scene.add(fill);
const back=new THREE.PointLight(0xffefd6,19,15,1.65);back.position.set(0,5.8,-3);scene.add(back);
const alarm=new THREE.PointLight(0xff1405,0,16,1.4);alarm.position.set(0,5.8,-1.5);scene.add(alarm);
const gold=new THREE.MeshStandardMaterial({color:0xa97737,metalness:.75,roughness:.29});
const brightGold=new THREE.MeshStandardMaterial({color:0xe4b865,metalness:.65,roughness:.25});
const iron=new THREE.MeshStandardMaterial({color:0x292a2a,metalness:.75,roughness:.42});
const black=new THREE.MeshStandardMaterial({color:0x171716,roughness:.56,metalness:.28});
const sandMat=new THREE.MeshStandardMaterial({color:0xe7b65f,roughness:.91,side:THREE.DoubleSide});
const glassMat=new THREE.MeshPhysicalMaterial({color:0xc5e8e9,metalness:.06,roughness:.13,transparent:true,opacity:.24,depthWrite:false,side:THREE.FrontSide,clearcoat:1,clearcoatRoughness:.12});
const glassEdge=new THREE.MeshBasicMaterial({color:0xc8e6e6,transparent:true,opacity:.28,depthWrite:false});
let seed=10319;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
function texture(w,h,draw,repeatX=1,repeatY=1){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');draw(x,w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(repeatX,repeatY);t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t;}
const woodTex=texture(1024,512,(c,w,h)=>{c.fillStyle='#493021';c.fillRect(0,0,w,h);for(let i=0;i<1800;i++){const y=rand()*h;const x=rand()*w;c.strokeStyle=\`rgba(\${rand()<.5?'18,9,5':'174,115,62'},\${.025+rand()*.20})\`;c.lineWidth=.4+rand()*2.2;c.beginPath();c.moveTo(x-220,y);c.bezierCurveTo(x-90,y+rand()*12-6,x+100,y+rand()*14-7,x+430,y+rand()*10-5);c.stroke();}for(let y=0;y<h;y+=128){c.fillStyle='#24170f';c.fillRect(0,y,w,3);c.fillStyle='#98633b44';c.fillRect(0,y+4,w,2);}},1,1);
const wood=new THREE.MeshStandardMaterial({map:woodTex,color:0xb89b7e,roughness:.67});const darkWood=new THREE.MeshStandardMaterial({map:woodTex,color:0x866141,roughness:.57});
// Helle Schulzimmermaterialien: Linoleum, gestrichene Wände, Birkenholz.
const plaster=new THREE.MeshStandardMaterial({color:0xe7e5da,roughness:.91});
const wainscot=new THREE.MeshStandardMaterial({color:0xb8cbd0,roughness:.82});
const trim=new THREE.MeshStandardMaterial({color:0xf4f1e8,roughness:.56});
const birchTex=texture(512,512,(c,w,h)=>{c.fillStyle='#d5b98b';c.fillRect(0,0,w,h);for(let i=0;i<1250;i++){const y=rand()*h;c.strokeStyle=rand()<.5?'#96744719':'#fff6d826';c.lineWidth=.4+rand();c.beginPath();c.moveTo(0,y);c.bezierCurveTo(w*.3,y+rand()*7,w*.7,y-rand()*7,w,y);c.stroke();}});
const birch=new THREE.MeshStandardMaterial({map:birchTex,roughness:.68});
const schoolMetal=new THREE.MeshStandardMaterial({color:0x72888c,metalness:.38,roughness:.52});
const floorTex=texture(512,512,(c,w,h)=>{c.fillStyle='#aebcb6';c.fillRect(0,0,w,h);for(let i=0;i<8500;i++){c.fillStyle=rand()<.5?'#5f776318':'#f2f2dd26';c.fillRect(rand()*w,rand()*h,1+rand()*2,1+rand()*2);}},8,8);
const floorMat=new THREE.MeshStandardMaterial({map:floorTex,roughness:.87});
function box(w,h,d,mat,x=0,y=0,z=0,parent=scene){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function cyl(rt,rb,h,mat,x=0,y=0,z=0,parent=scene,n=48){const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,n),mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function sphere(r,mat,x,y,z,parent=scene){const m=new THREE.Mesh(new THREE.SphereGeometry(r,20,12),mat);m.position.set(x,y,z);m.castShadow=true;parent.add(m);return m;}
function ring(r,t,mat,x,y,z,parent=scene,flat=true){const m=new THREE.Mesh(new THREE.TorusGeometry(r,t,8,48),mat);m.position.set(x,y,z);if(flat)m.rotation.x=Math.PI/2;parent.add(m);return m;}
function group(x,y,z,parent=scene){const g=new THREE.Group();g.position.set(x,y,z);parent.add(g);return g;}
function plate(w,h,parent,x,y,z,draw,{backMat=black,depth=.10}={}){box(w+.12,h+.12,depth,backMat,x,y,z,parent);const c=document.createElement('canvas');c.width=1024;c.height=Math.max(128,Math.round(1024*h/w));const ctx=c.getContext('2d');const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;tex.minFilter=THREE.LinearFilter;const mesh=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,toneMapped:false}));mesh.position.set(x,y,z+depth/2+.008);parent.add(mesh);const api={mesh,update(fn){fn(ctx,c.width,c.height);tex.needsUpdate=true;}};if(draw)api.update(draw);return api;}
function textPlate(title,sub=null,fg='#ebc783',bg='#282017'){return (c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.strokeStyle='#987444';c.lineWidth=5;c.strokeRect(9,9,w-18,h-18);c.textAlign='center';c.textBaseline='middle';c.fillStyle=fg;c.font=\`bold \${Math.round(h*(sub ? .36 : .57))}px Georgia\`;c.fillText(title,w/2,h*(sub ? .38 : .52),w*.9);if(sub){c.fillStyle='#d1bd9b';c.font=\`\${Math.round(h*.22)}px sans-serif\`;c.fillText(sub,w/2,h*.72,w*.9);}};}
// Schulzimmer: glatte Wände, Sockelleisten, flache Decke und Lichtleisten.
box(14,.25,18,floorMat,0,-.13,1.5);box(14,7.5,.45,plaster,0,3.75,-5.6);box(.45,7.5,13,plaster,-6.8,3.75,.65);box(.45,7.5,13,plaster,6.8,3.75,.65);
box(13.5,1.12,.06,wainscot,0,.56,-5.34);for(const x of [-6.55,6.55]){box(.06,1.12,12.8,wainscot,x,.56,.65);box(.10,.16,12.8,trim,x,.08,.65);}
box(13.5,.16,.10,trim,0,.08,-5.28);box(13.5,.07,.12,trim,0,1.15,-5.28);
box(13.6,.19,12.8,plaster,0,7.46,.65);
const lightWhite=new THREE.MeshBasicMaterial({color:0xf9fcff,toneMapped:false});
for(const x of [-3.3,3.3])for(const z of [-2,3.0]){box(2.5,.15,.40,trim,x,7.24,z);box(2.36,.045,.31,lightWhite,x,7.145,z);}
// Schulzimmertür mit Drehpunkt links und beleuchteter Code-Nische.
const doorZ=-5.13, doorW=2.9, doorH=4.55;
box(3.18,4.68,.16,black,0,2.34,doorZ-.12);box(.25,4.72,.55,schoolMetal,-1.60,2.36,doorZ);box(.25,4.72,.55,schoolMetal,1.60,2.36,doorZ);box(3.44,.24,.58,schoolMetal,0,4.72,doorZ);
const passage=group(0,0,doorZ-.02);box(2.96,4.6,.05,new THREE.MeshBasicMaterial({color:0x130c06}),0,2.3,0,passage);const codeBoard=plate(2.48,1.10,passage,0,3.24,.14,null,{backMat:gold,depth:.10});codeBoard.update((c,w,h)=>{c.fillStyle='#15170f';c.fillRect(0,0,w,h);c.strokeStyle='#e1bd69';c.lineWidth=8;c.strokeRect(10,10,w-20,h-20);c.textAlign='center';c.fillStyle='#f5deb0';c.font=\`bold \${h*.17}px sans-serif\`;c.fillText('ZUGANGSCODE',w/2,h*.25);c.fillStyle='#fff0ae';c.font=\`bold \${h*.43}px monospace\`;c.fillText(CONFIG.NEXT_CODE,w/2,h*.72,w*.94);});passage.visible=false;
const doorPivot=group(-doorW/2,0,doorZ+.17);
const doorBlue=new THREE.MeshStandardMaterial({color:0x6a9ca6,roughness:.55});
box(doorW,doorH,.24,doorBlue,doorW/2,doorH/2,0,doorPivot);
box(doorW-.22,.12,.035,schoolMetal,doorW/2,.17,.14,doorPivot);
box(.78,1.02,.08,schoolMetal,doorW/2,3.52,.14,doorPivot);box(.65,.89,.045,new THREE.MeshStandardMaterial({color:0x94b7bc,metalness:.12,roughness:.19}),doorW/2,3.52,.19,doorPivot);
const lock=box(.27,.48,.08,schoolMetal,doorW-.35,2.23,.18,doorPivot);cyl(.055,.055,.23,schoolMetal,doorW-.35,2.33,.30,doorPivot).rotation.x=Math.PI/2;box(.38,.075,.09,schoolMetal,doorW-.53,2.33,.40,doorPivot);
plate(1.65,.31,doorPivot,doorW/2,4.18,.16,textPlate('SCHULZIMMER',null,'#203b45','#f0f1e8'),{backMat:trim,depth:.035});
const countdown=plate(2.85,.87,scene,0,5.78,-5.12,null,{backMat:iron,depth:.22});
function timerDraw(value,win=false){countdown.update((c,w,h)=>{c.fillStyle='#0a0908';c.fillRect(0,0,w,h);c.strokeStyle='#594237';c.lineWidth=8;c.strokeRect(8,8,w-16,h-16);c.textAlign='center';c.textBaseline='middle';c.fillStyle='#9d8272';c.font=\`bold \${h*.13}px sans-serif\`;const numeric=/^\\d{2}:\\d{2}$/.test(value);c.fillText(numeric?'VERBLEIBENDE ZEIT':'DIE VERRÜCKTEN SANDUHREN',w/2,h*.16);c.font=\`bold \${h*(numeric?.70:.36)}px \${numeric?'monospace':'sans-serif'}\`;c.fillStyle=win?'#8ef4a2':'#ff5548';c.shadowColor=c.fillStyle;c.shadowBlur=18;c.fillText(value,w/2,h*.60,w*.91);c.shadowBlur=0;});}
timerDraw('03:00');
// Wandtafel, Schulmaterial, Fenster und Pulte – keine Uhrmacher-Dekorationen.
const chalk=new THREE.MeshStandardMaterial({color:0x284c42,roughness:.96});
const board=group(-4.14,3.45,-5.04);box(4.43,2.45,.17,schoolMetal,0,0,0,board);box(4.24,2.26,.055,chalk,0,0,.11,board);box(4.44,.09,.25,schoolMetal,0,-1.18,.17,board);
const boardTex=texture(1024,550,(c,w,h)=>{c.fillStyle='#284c42';c.fillRect(0,0,w,h);for(let i=0;i<1000;i++){c.fillStyle='#d3e2d008';c.fillRect(rand()*w,rand()*h,2+rand()*38,1+rand()*3);}c.fillStyle='#ecf1dc';c.textAlign='center';c.font='bold 65px sans-serif';c.fillText('Die verrückten',w/2,105);c.fillText('Sanduhren',w/2,190);c.strokeStyle='#ecf1dc';c.lineWidth=4;c.beginPath();c.moveTo(150,225);c.lineTo(874,225);c.stroke();c.font='48px sans-serif';c.fillText('4 Einheiten  ·  7 Einheiten',w/2,324);c.font='bold 63px sans-serif';c.fillText('Ziel: 9 Einheiten',w/2,440);});
const boardFace=new THREE.Mesh(new THREE.PlaneGeometry(4.19,2.21),new THREE.MeshBasicMaterial({map:boardTex,toneMapped:false}));boardFace.position.z=.143;board.add(boardFace);
for(let i=0;i<3;i++)box(.19,.045,.045,trim,-1.5+i*.24,-1.10,.25,board);
// Pinnwand mit Schulaushängen auf der rechten Seite.
const cork=new THREE.MeshStandardMaterial({color:0xb99463,roughness:.98});const notice=group(4.2,3.83,-5.05);box(4.1,2.30,.15,birch,0,0,0,notice);box(3.91,2.10,.055,cork,0,0,.10,notice);
function poster(parent,x,y,w,h,heading,kind){const tex=texture(400,Math.round(400*h/w),(c,W,H)=>{c.fillStyle='#f8f5e8';c.fillRect(0,0,W,H);c.fillStyle='#375b69';c.fillRect(0,0,W,65);c.fillStyle='#fff';c.font='bold 29px sans-serif';c.textAlign='center';c.fillText(heading,W/2,43,W*.93);if(kind===0){c.strokeStyle='#7098a6';c.lineWidth=2;for(let i=0;i<5;i++){c.beginPath();c.moveTo(35,110+i*45);c.lineTo(W-35,110+i*45);c.stroke();}c.fillStyle='#375b69';c.font='bold 28px sans-serif';['Mo  Di  Mi  Do  Fr','Mathematik','Deutsch','NMG','Sport'].forEach((t,i)=>c.fillText(t,W/2,103+i*45,W*.9));}else if(kind===1){c.strokeStyle='#477e82';c.lineWidth=8;c.strokeRect(65,125,105,105);c.beginPath();c.moveTo(220,235);c.lineTo(280,120);c.lineTo(340,235);c.closePath();c.stroke();c.beginPath();c.arc(200,330,55,0,Math.PI*2);c.stroke();}else{c.fillStyle='#456d79';c.font='bold 38px sans-serif';['Forschen','Entdecken','Ausprobieren'].forEach((t,i)=>c.fillText(t,W/2,150+i*82,W*.9));}});const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,toneMapped:false}));m.position.set(x,y,.15);parent.add(m);sphere(.035,schoolMetal,x,y+h/2-.075,.18,parent);}
poster(notice,-1.23,0,1.02,1.65,'STUNDENPLAN',0);poster(notice,0,0,1.02,1.65,'GEOMETRIE',1);poster(notice,1.23,0,1.02,1.65,'NMG',2);
// Fenster mit Rahmen und gemalter Tageslicht-Aussicht, vollständig lokal erzeugt.
const outside=texture(512,512,(c,w,h)=>{const sky=c.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#91c8e9');sky.addColorStop(.72,'#e1eff5');sky.addColorStop(1,'#a4c8a1');c.fillStyle=sky;c.fillRect(0,0,w,h);c.fillStyle='#f1f7f7';for(let i=0;i<7;i++){c.beginPath();c.ellipse(rand()*w,55+rand()*140,35+rand()*55,12+rand()*12,0,0,Math.PI*2);c.fill();}c.fillStyle='#7a9ba5';c.beginPath();c.moveTo(0,h*.75);for(let i=0;i<=8;i++)c.lineTo(i*w/8,h*(.48+rand()*.22));c.lineTo(w,h);c.lineTo(0,h);c.fill();c.fillStyle='#8bb17b';c.fillRect(0,h*.77,w,h*.23);});
for(const z of [-2.65,1.0,4.65]){const win=group(-6.52,4.1,z);win.rotation.y=Math.PI/2;box(3.14,3.28,.15,trim,0,0,0,win);const sky=new THREE.Mesh(new THREE.PlaneGeometry(2.93,3.07),new THREE.MeshBasicMaterial({map:outside,toneMapped:false}));sky.position.z=.085;win.add(sky);box(.105,3.10,.12,trim,0,0,.15,win);box(2.95,.10,.12,trim,0,.36,.15,win);box(3.30,.13,.34,trim,0,-1.66,.10,win);}
// Schrank, Bücher und typische Schulstühle/Pulte am Rand des Experimentiertisches.
const shelf=group(4.7,0,-4.72);box(3.15,2.22,.72,birch,0,1.11,0,shelf);box(3.0,1.97,.04,schoolMetal,0,1.13,.37,shelf);for(const y of [.22,.96,1.72,2.12])box(3.10,.09,.78,birch,0,y,.08,shelf);for(const x of [-1.50,0,1.50])box(.10,2.10,.77,birch,x,1.12,.08,shelf);const bookMats=[0x557b91,0xa96153,0xd1a34c,0x6a987e,0x586b9b].map(color=>new THREE.MeshStandardMaterial({color,roughness:.8}));for(let row=0;row<2;row++)for(let i=0;i<15;i++){const x=-1.39+i*.19;if(Math.abs(x)<.08)continue;const h=.32+rand()*.23;box(.14,h,.36,bookMats[i%5],x,(row?.99:.26)+h/2,.40,shelf);}
function studentDesk(x,z){const g=group(x,0,z);box(1.65,.10,1.0,birch,0,1.09,0,g);for(const X of [-.66,.66])for(const Z of [-.36,.36])box(.075,1.05,.075,schoolMetal,X,.525,Z,g);const chair=group(0,0,.94,g);box(.72,.09,.70,birch,0,.60,0,chair);box(.72,.43,.09,birch,0,.98,.31,chair);for(const X of [-.28,.28])for(const Z of [-.26,.26])box(.055,.57,.055,schoolMetal,X,.285,Z,chair);for(const X of [-.28,.28])box(.055,.44,.055,schoolMetal,X,.79,.31,chair);}
for(const x of [-5.36,5.36])for(const z of [-2.55,2.35,4.9])studentDesk(x,z);
// Grosser Experimentiertisch im Schulzimmer.
const tableY=1.58;box(8.05,.28,3.65,birch,0,tableY-.14,.25);box(8.15,.085,3.75,birch,0,tableY-.04,.25);for(const x of [-3.45,3.45])for(const z of [-1.10,1.62]){box(.37,1.42,.37,darkWood,x,.71,z);box(.49,.16,.49,wood,x,.13,z);box(.48,.16,.48,wood,x,1.30,z);}for(const z of [-1.28,1.76])box(7.35,.27,.18,darkWood,0,1.24,z);for(const x of [-3.62,3.62])box(.18,.27,2.9,darkWood,x,1.24,.25);box(7.1,.15,.20,darkWood,0,.38,0);
const hits=[];function hitBox(w,h,d,x,y,z,action){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false,colorWrite:false}));m.position.set(x,y,z);m.userData.action=action;scene.add(m);hits.push(m);return m;}
// Sanduhren: parametrisches Glasprofil, volumenbasierter Sand und Partikel.
// Das Profil beschreibt den Abstand zur Mittelachse von der Engstelle nach aussen.
const profile=[[0,.065],[.09,.08],[.20,.15],[.36,.31],[.53,.47],[.72,.58],[.91,.61],[1.06,.56],[1.16,.44],[1.22,.28],[1.24,.19]];
function radiusAt(y){y=Math.abs(y);for(let i=1;i<profile.length;i++){const [a,r]=profile[i-1],[b,s]=profile[i];if(y<=b)return r+(s-r)*(y-a)/(b-a);}return profile.at(-1)[1];}
const YMIN=.065,YMAX=1.225,N=128, sides=48;
function sandRadius(y){return Math.max(.025,radiusAt(y)-.039);}
function makeVolumeTable(lo,hi){const ys=[lo],vs=[0];let total=0;for(let i=1;i<=N;i++){const a=lo+(hi-lo)*(i-1)/N,b=lo+(hi-lo)*i/N;total+=Math.PI*(sandRadius(a)**2+sandRadius(b)**2)/2*(b-a);ys.push(b);vs.push(total);}return {ys,vs,total};}
const upperTable=makeVolumeTable(YMIN,YMAX),lowerTable=makeVolumeTable(-YMAX,-YMIN);
function fillY(table,f){const want=table.total*THREE.MathUtils.clamp(f,0,1);let i=1;while(i<N&&table.vs[i]<want)i++;const q=(want-table.vs[i-1])/(table.vs[i]-table.vs[i-1]);return THREE.MathUtils.lerp(table.ys[i-1],table.ys[i],q);}
function makeSand(parent,lo,table){const rings=24,count=(rings+1)*(sides+1)+2;const positions=new Float32Array(count*3),indices=[];const topCenter=count-2,bottomCenter=count-1;
for(let j=0;j<rings;j++)for(let i=0;i<sides;i++){const a=j*(sides+1)+i,b=a+sides+1;indices.push(a,b,a+1,a+1,b,b+1);}for(let i=0;i<sides;i++){const a=rings*(sides+1)+i;indices.push(a,topCenter,a+1,i+1,bottomCenter,i);}
const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(positions,3).setUsage(THREE.DynamicDrawUsage));geo.setIndex(indices);const mesh=new THREE.Mesh(geo,sandMat);mesh.frustumCulled=false;mesh.renderOrder=1;parent.add(mesh);let last=-1;
return {set(f){f=THREE.MathUtils.clamp(f,0,1);mesh.visible=f>.00005;if(!mesh.visible||Math.abs(last-f)<.00035)return;last=f;const hi=fillY(table,f);for(let j=0;j<=rings;j++){const y=lo+(hi-lo)*j/rings,r=sandRadius(y);for(let i=0;i<=sides;i++){const a=i*Math.PI*2/sides,k=(j*(sides+1)+i)*3;positions[k]=r*Math.cos(a);positions[k+1]=y;positions[k+2]=r*Math.sin(a);}}positions[topCenter*3+1]=hi;positions[bottomCenter*3+1]=lo;geo.attributes.position.needsUpdate=true;geo.computeVertexNormals();},mesh};}
const glassPoints=[new THREE.Vector2(0,-1.24),...profile.slice().reverse().map(([y,r])=>new THREE.Vector2(r,-y)),...profile.slice(1).map(([y,r])=>new THREE.Vector2(r,y)),new THREE.Vector2(0,1.24)];
const glassGeo=new THREE.LatheGeometry(glassPoints,64);
const views=[];
function makeClock(index,x,z){const root=group(x,tableY,z);const baseY=.13;const pedestal=cyl(.84,.91,.20,darkWood,0,baseY,0,root);ring(.80,.035,gold,0,.23,0,root);cyl(.75,.81,.075,iron,0,.27,0,root);
const signalMat=new THREE.MeshStandardMaterial({color:0x3f3522,emissive:0xffc05e,emissiveIntensity:.12,metalness:.25,roughness:.33});const signal=ring(.80,.026,signalMat,0,.265,0,root);const halo=new THREE.PointLight(0xffb74d,0,2.0,1.6);halo.position.set(0,.35,.25);root.add(halo);
const pivot=group(0,1.68,0,root);const rot=group(0,0,0,pivot); // rot carries frame and glass; sand carrier remains world-upright
for(const y of [-1.29,1.29]){cyl(.73,.73,.13,darkWood,0,y,0,rot);cyl(.76,.76,.045,gold,0,y+(y>0?.07:-.07),0,rot);cyl(.62,.62,.055,brightGold,0,y+(y>0?-.075:.075),0,rot);ring(.71,.026,brightGold,0,y,0,rot);}
// Four slender posts; front centre remains unobstructed.
for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2;const px=.675*Math.cos(a),pz=.675*Math.sin(a);cyl(.038,.038,2.52,gold,px,0,pz,rot,20);for(const y of [-1.12,1.12]){cyl(.067,.067,.16,brightGold,px,y,pz,rot,24);sphere(.057,gold,px,y+(y>0?-.115:.115),pz,rot);}}
const glass=new THREE.Mesh(glassGeo,glassMat);glass.renderOrder=4;rot.add(glass);for(const y of [-1.165,1.165]){ring(radiusAt(y),.011,glassEdge,0,y,0,rot);}
// Narrow specular highlights make the transparent outline legible even on a dark wall.
for(const a of [-.45,2.40]){const points=[];for(let j=0;j<=60;j++){const y=-1.20+j*2.40/60,r=radiusAt(y)+.002;points.push(new THREE.Vector3(r*Math.cos(a),y,r*Math.sin(a)));}const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints(points),new THREE.LineBasicMaterial({color:0xd8f2f1,transparent:true,opacity:.35,depthWrite:false}));line.renderOrder=5;rot.add(line);}
const carrier=group(0,0,0,pivot);const upper=makeSand(carrier,YMIN,upperTable),lower=makeSand(carrier,-YMAX,lowerTable);
const streamMat=new THREE.MeshBasicMaterial({color:0xeab96b,transparent:true,opacity:.75,depthWrite:false});const stream=cyl(.017,.012,1,streamMat,0,0,0,carrier,12);stream.castShadow=false;stream.receiveShadow=false;stream.renderOrder=2;
const pCount=34, pa=new Float32Array(pCount*3),phases=Array.from({length:pCount},()=>rand());const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pa,3).setUsage(THREE.DynamicDrawUsage));const particles=new THREE.Points(pg,new THREE.PointsMaterial({color:0xffd48a,size:.027,transparent:true,opacity:.86,depthWrite:false,sizeAttenuation:true}));particles.frustumCulled=false;particles.renderOrder=3;carrier.add(particles);
const label=plate(1.50,.38,root,0,.24,.85,textPlate(\`\${index===0?4:7} EINHEITEN\`),{backMat:gold,depth:.065});
hitBox(1.83,3.15,1.8,x,tableY+1.50,z,()=>actionFlip(index));
views.push({rot,carrier,upper,lower,stream,particles,pa,phases,signalMat,halo,pivot,index});}
makeClock(0,-2.49,.20);makeClock(1,-.49,.20);
function renderClock(view,now){const c=game.clocks[view.index];const t=THREE.MathUtils.clamp((now-c.flipAt)/CONFIG.FLIP_MS,0,1);const turning=t<1;const ease=t*t*(3-2*t);view.rot.rotation.z=turning?c.angle-Math.PI+Math.PI*ease:c.angle;
// During the 150 ms rotation the sand follows the old bulb orientation; the physical flow has already begun at the click.
view.carrier.rotation.z=turning?Math.PI*ease:0;const f=turning?c.oldUpper/c.duration:c.upper/c.duration;view.upper.set(f);view.lower.set(1-f);
const running=game.state==='active'&&c.upper>0&&!turning;const land=fillY(lowerTable,1-f);const len=Math.max(.055,-land-.02);view.stream.visible=running;view.particles.visible=running;if(running){view.stream.scale.y=len;view.stream.position.y=-len/2;for(let i=0;i<view.phases.length;i++){const q=(view.phases[i]+now/430)%1;const k=i*3;view.pa[k]=Math.sin(i*7.13+q*3.5)*.017*(.3+q);view.pa[k+1]=-q*len;view.pa[k+2]=Math.cos(i*4.17+q*6)*.016;}view.particles.geometry.attributes.position.needsUpdate=true;}
const elapsed=now-c.finishedAt;const pulse=elapsed>=0&&elapsed<850?Math.pow(1-elapsed/850,1.5):0;view.signalMat.emissiveIntensity=.11+pulse*3.1;view.halo.intensity=pulse*2.4;}
// Grosser roter 3D-Stopp-Buzzer. Kein Startknopf, keine Messanzeige.
const buzzerRoot=group(2.15,tableY,.40);
const buzzerBaseMat=new THREE.MeshStandardMaterial({color:0x30343b,roughness:.62,metalness:.12});
const buzzerRed=new THREE.MeshStandardMaterial({color:0xe71323,roughness:.29,metalness:.08,emissive:0xb60009,emissiveIntensity:.12});
box(2.30,.22,1.93,buzzerBaseMat,0,.11,0,buzzerRoot);
cyl(.85,.92,.19,iron,0,.315,0,buzzerRoot);
ring(.81,.047,gold,0,.42,0,buzzerRoot);
const buzzerCap=group(0,.43,0,buzzerRoot);
cyl(.79,.79,.23,buzzerRed,0,.12,0,buzzerCap);
const dome=sphere(.79,buzzerRed,0,.23,0,buzzerCap);dome.scale.set(1,.31,1);
plate(1.55,.31,buzzerRoot,0,.13,1.00,textPlate('STOPP',null,'#ffffff','#961520'),{backMat:iron,depth:.035});
hitBox(2.40,1.05,2.10,2.15,tableY+.54,.40,()=>actionStop());
let buzzerTarget=.43;
// Web Audio: synthetische Sounds, kein externer Download.
let audio=null,master=null,noiseGain=null;function ensureAudio(){try{if(!audio){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;audio=new AC();master=audio.createGain();master.gain.value=.36;master.connect(audio.destination);const buf=audio.createBuffer(1,audio.sampleRate*2,audio.sampleRate),data=buf.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;const source=audio.createBufferSource();source.buffer=buf;source.loop=true;const filter=audio.createBiquadFilter();filter.type='bandpass';filter.frequency.value=3200;filter.Q.value=.62;noiseGain=audio.createGain();noiseGain.gain.value=0;source.connect(filter).connect(noiseGain).connect(master);source.start();}if(audio.state==='suspended')audio.resume().catch(()=>{});}catch(e){console.warn('Audio unavailable',e);}}
function tone(freq,dur=.1,vol=.15,type='sine',delay=0,endFreq=freq){if(!audio||!master)return;const t=audio.currentTime+delay,o=audio.createOscillator(),g=audio.createGain();o.type=type;o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,endFreq),t+dur);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,vol),t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(master);o.start(t);o.stop(t+dur+.02);}
function sound(name){switch(name){case 'key':tone(710,.05,.10,'sine');break;case 'unlock':tone(410,.13,.15,'triangle');tone(690,.22,.12,'sine',.10);break;case 'flip':tone(150,.07,.20,'triangle',0,65);tone(480,.045,.08,'square',.025,190);break;case 'lever':tone(105,.13,.28,'triangle',0,45);tone(350,.06,.12,'square',.035,95);break;case 'ping0':tone(1460,.15,.23,'sine');tone(2210,.10,.07,'sine');break;case 'ping1':tone(1020,.20,.23,'sine');tone(1530,.12,.08,'sine');break;case 'tick':tone(950,.025,.040,'triangle',0,380);break;case 'fast':tone(1300,.035,.075,'triangle',0,470);break;case 'alarm':for(let i=0;i<5;i++){tone(220,.24,.18,'sawtooth',i*.28,140);tone(330,.13,.09,'triangle',i*.28);}break;case 'open':tone(95,.35,.35,'triangle',0,42);tone(170,.20,.20,'sawtooth',.14,55);tone(390,.33,.15,'triangle',.38,490);tone(587,.48,.17,'sine',.50);tone(784,.70,.14,'sine',.66);break;}}
function sandSound(running){if(noiseGain&&audio)noiseGain.gain.setTargetAtTime(running ? .052 : 0,audio.currentTime,.045);}
// Zustandssteuerung und Eingaben. Jeder Messversuch ist einmalig pro Durchgang.
let winCameraStart=homePos.clone(),winTargetStart=homeTarget.clone();
let gatePassed=true,lastSecond=180,lastTick=-1,doorOpenAt=null,failAt=null,displayedState='ready',lastSoundRunning=false;
const announce=s=>{$('announce').textContent=s;};
function resetRoom(){const now=performance.now();game.reset(now);doorOpenAt=null;failAt=null;doorPivot.rotation.y=0;passage.visible=false;alarm.intensity=0;buzzerTarget=.43;buzzerCap.position.y=buzzerTarget;buzzerRed.emissiveIntensity=.12;lastSecond=180;lastTick=-1;displayedState='ready';timerDraw('03:00');sandSound(false);lastSoundRunning=false;controls.enabled=true;camera.position.copy(homePos);controls.target.copy(homeTarget);controls.update();views.forEach(v=>renderClock(v,now));$('failure').hidden=true;$('instructions').hidden=!gatePassed;$('gate').hidden=gatePassed;$('reset').hidden=true;if(gatePassed)$('start').focus();}
function begin(){ensureAudio();const now=performance.now();if(!game.start(now))return;$('instructions').hidden=true;$('reset').hidden=false;document.activeElement?.blur();lastTick=0;announce('Das Spiel hat begonnen. Drei Minuten verbleiben.');}
function process(now){const before=game.state;const done=game.advance(now);for(const i of done){if(now-game.clocks[i].finishedAt<850){sound('ping'+i);announce(\`Die \${i===0?4:7}er-Sanduhr ist abgelaufen.\`);}}if(before==='active'&&game.state==='lost')finish(now);}
function actionFlip(i){if(game.state!=='active')return;ensureAudio();const now=performance.now();process(now);const first=game.measureStart===null;if(game.flip(i,now)){sound('flip');if(first){timerDraw('MESSUNG LÄUFT');buzzerRed.emissiveIntensity=.25;announce('Messung läuft. Drücke den roten Buzzer zum Stoppen.');}}}
function actionStop(){if(game.state!=='active')return;ensureAudio();const now=performance.now();process(now);const result=game.stop(now);if(result==='ignored')return;buzzerTarget=.32;sound('lever');finish(now);}
function finish(now){if(displayedState===game.state)return;displayedState=game.state;sandSound(false);lastSoundRunning=false;if(game.state==='won'){parent.roomWon(window);timerDraw('RICHTIG!',true);buzzerRed.emissiveIntensity=.08;sound('open');doorOpenAt=now;passage.visible=true;winCameraStart.copy(camera.position);winTargetStart.copy(controls.target);controls.enabled=false;announce(\`Richtig! Der Zugangscode lautet \${CONFIG.NEXT_CODE}.\`);}else if(game.state==='lost'){buzzerRed.emissiveIntensity=.6;sound('alarm');failAt=now;const late=game.reason==='timeout'||game.reason==='late';timerDraw(late?'ZU SPÄT':'ZU FRÜH');$('failReason').textContent=late?'Du hast zu spät gestoppt.':'Du hast zu früh gestoppt.';announce($('failReason').textContent);}}
$('code').addEventListener('input',e=>{e.target.value=e.target.value.replace(/\\D/g,'').slice(0,6);$('codeError').textContent='';ensureAudio();sound('key');});
$('codeForm').addEventListener('submit',e=>{e.preventDefault();ensureAudio();if($('code').value!==CONFIG.ACCESS_CODE){$('codeError').textContent='Falscher Zugangscode. Versuche es erneut.';sound('lever');$('code').select();return;}gatePassed=true;sound('unlock');resetRoom();});
$('start').addEventListener('click',begin);$('restart').addEventListener('click',()=>{ensureAudio();resetRoom();});$('reset').addEventListener('click',()=>{ensureAudio();resetRoom();});
addEventListener('keydown',e=>{if(game.state!=='active'||e.repeat||e.ctrlKey||e.altKey||e.metaKey||/INPUT|BUTTON|TEXTAREA/.test(e.target?.tagName||''))return;if(e.code==='Digit1'||e.code==='Numpad1'){e.preventDefault();actionFlip(0);}else if(e.code==='Digit2'||e.code==='Numpad2'){e.preventDefault();actionFlip(1);}else if(e.code==='Space'){e.preventDefault();actionStop();}});
const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();let press=null;
function pick(e){const rect=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-rect.left)/rect.width*2-1,-(e.clientY-rect.top)/rect.height*2+1);raycaster.setFromCamera(pointer,camera);return raycaster.intersectObjects(hits,false)[0]?.object||null;}
renderer.domElement.addEventListener('pointerdown',e=>{if(e.button!==0||!e.isPrimary)return;press={x:e.clientX,y:e.clientY,id:e.pointerId};});
renderer.domElement.addEventListener('pointerup',e=>{if(!press||press.id!==e.pointerId)return;const isClick=Math.hypot(e.clientX-press.x,e.clientY-press.y)<7;press=null;if(isClick&&game.state==='active')pick(e)?.userData.action();});
renderer.domElement.addEventListener('pointercancel',()=>press=null);renderer.domElement.addEventListener('pointermove',e=>{renderer.domElement.style.cursor=game.state==='active'&&pick(e)?'pointer':press?'grabbing':'grab';});
// Animation: visual interpolation only; all timing derives from performance.now().
function frame(){const now=performance.now();process(now);if(game.state==='active'){const remain=game.remaining(now),sec=Math.ceil(remain/1000);if(game.measureStart===null&&sec!==lastSecond){lastSecond=sec;timerDraw(\`\${String(Math.floor(sec/60)).padStart(2,'0')}:\${String(sec%60).padStart(2,'0')}\`);}const elapsed=now-game.started;const tick=remain<=15000?330+Math.floor((elapsed-165000)/500):Math.floor(elapsed/1000);if(game.measureStart===null&&tick!==lastTick){lastTick=tick;sound(remain<=15000?'fast':'tick');}}
views.forEach(v=>renderClock(v,now));const running=game.state==='active'&&game.clocks.some(c=>c.upper>0);if(running!==lastSoundRunning){sandSound(running);lastSoundRunning=running;}
buzzerCap.position.y=THREE.MathUtils.lerp(buzzerCap.position.y,buzzerTarget,.35);
if(doorOpenAt!==null){const t=THREE.MathUtils.clamp((now-doorOpenAt)/1300,0,1),ease=t*t*(3-2*t);doorPivot.rotation.y=-Math.PI*.57*ease;const k=THREE.MathUtils.clamp((now-doorOpenAt-350)/1900,0,1),q=k*k*(3-2*k);camera.position.lerpVectors(winCameraStart,new THREE.Vector3(2.4,4.1,-.95),q);controls.target.lerpVectors(winTargetStart,new THREE.Vector3(0,3.24,doorZ),q);camera.lookAt(controls.target);}
else controls.update();
if(failAt!==null){const d=now-failAt;alarm.intensity=7+10*(.5+.5*Math.sin(d*.018));if(d>650&&$('failure').hidden){$('failure').hidden=false;$('reset').hidden=true;$('restart').focus();}}
renderer.render(scene,camera);requestAnimationFrame(frame);}
resetRoom();$('unlock').disabled=false;$('loadingNote').hidden=true;$('code').focus();requestAnimationFrame(frame);
}
</script>
</body>
</html>
`];
