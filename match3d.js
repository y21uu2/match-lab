/* Match Lab 3D viewer. Reconstructs a match in 3D from REAL data (lineups, formation, event times/coordinates, score).
   Player movement between events is a plausible reconstruction, NOT tracking data. three.js from CDN, light mode for weak phones. */
(function(){
const THREE_URL='https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
const num=v=>parseFloat(v)||0;
let THREE=null,R=null;
window.open3D=async function(){
 const s=window._pvSummary;if(!s)return;
 const ov=document.createElement('div');ov.id='m3d';
 ov.style.cssText='position:fixed;inset:0;z-index:100;background:#05080f;color:#fff;font-family:system-ui,Tahoma,sans-serif;direction:rtl;overflow:hidden';
 ov.innerHTML='<div id="m3d-msg" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:16px">جاري تحميل الملعب 3D...</div>';
 document.body.appendChild(ov);document.body.style.overflow='hidden';
 try{ if(!THREE)THREE=await import(THREE_URL); if(window._HR===undefined){try{window._HR=await import('./humanoid.js?v=3')}catch(e){window._HR=null}} }catch(e){ov.innerHTML='<div style="padding:30px">مقدرتش أحمل مكتبة الـ3D (محتاج إنترنت). <button onclick="document.getElementById(\'m3d\').remove();document.body.style.overflow=\'\'">إغلاق</button></div>';return}
 try{ start(ov,s) }catch(e){console.error(e);ov.innerHTML='<div style="padding:30px">حصل خطأ في تشغيل الـ3D: '+e.message+' <button onclick="document.getElementById(\'m3d\').remove();document.body.style.overflow=\'\'">إغلاق</button></div>'}
};
function hash(n){const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function start(ov,s){
 const T=THREE;
 const comp=s.header.competitions[0],cs=comp.competitors,H=cs.find(x=>x.homeAway=='home'),A=cs.find(x=>x.homeAway=='away');
 const rs=s.rosters||[];
 const state=comp.status.type.state;
 const teams=[H,A].map((c,i)=>{const r=rs.find(x=>x.team.id==c.team.id)||rs[i]||{roster:[]};let col='#'+(c.team.color||(i?'3366cc':'cc3333'));let alt='#'+(c.team.alternateColor||'ffffff');return {c,r,id:c.team.id,name:c.team.displayName,col,alt,L:window.pvLayout?window.pvLayout(r):[]}});
 // away kit must differ from home
 const lum=h=>{const v=parseInt(h.slice(1),16);return ((v>>16)&255)*.3+((v>>8)&255)*.59+(v&255)*.11};
 const dist=(a,b)=>{const x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16);return Math.hypot(((x>>16)&255)-((y>>16)&255),((x>>8)&255)-((y>>8)&255),(x&255)-(y&255))};
 if(dist(teams[0].col,teams[1].col)<110)teams[1].col=dist(teams[1].alt,teams[0].col)>110?teams[1].alt:'#f5f5f5';
 // plays
 const raw=(s.commentary||[]).filter(c=>c.play).map(c=>c.play);const seen=new Set(),plays=[];
 raw.forEach(p=>{if(!seen.has(p.id)){seen.add(p.id);plays.push(p)}});
 (s.keyEvents||[]).forEach(k=>{if(!seen.has(k.id)){seen.add(k.id);plays.push(k)}});
 const sideOf=id=>teams.findIndex(t=>t.id==id);
 plays.forEach(p=>{p._t=p.type?.type||'';p.t=(p.clock?.value||0)/60;p._team=p.team?.id||(p.team?.displayName==teams[0].name?teams[0].id:p.team?.displayName==teams[1].name?teams[1].id:null);p._sd=sideOf(p._team)});
 plays.sort((a,b)=>a.t-b.t||(a.sequence||0)-(b.sequence||0));
 let maxT=Math.max(90,...plays.map(p=>p.t));
 const W=105,Hh=68;
 const toP=(p,kx,ky)=>{const X=p[kx],Y=p[ky];if(X==null||Y==null||p._sd<0)return null;return p._sd==0?{x:X*1.05,y:Y*0.68}:{x:W-X*1.05,y:Hh-Y*0.68}};
 const isGoal=p=>/^goal|penalty---scored/.test(p._t)||p.scoringPlay;
 // ball waypoints
 let wp=[{t:0,x:52.5,y:34,poss:0}];
 plays.forEach(p=>{const t=p._t;const a=toP(p,'fieldPositionX','fieldPositionY');
  if(/^shot|^goal|penalty---scored|own-goal/.test(t)&&a){const b=toP(p,'fieldPosition2X','fieldPosition2Y')||{x:p._sd==0?W-1:1,y:34};
   wp.push({t:p.t-0.1,x:a.x,y:a.y,poss:p._sd,pl:p},{t:p.t,x:a.x,y:a.y,poss:p._sd,pl:p},{t:p.t+0.06,x:isGoal(p)?(p._sd==0?W+1.2:-1.2):b.x,y:isGoal(p)?(b.y>20&&b.y<48?b.y:34):b.y,poss:p._sd,shot:true});
   if(isGoal(p))wp.push({t:p.t+0.9,x:52.5,y:34,poss:1-p._sd})}
  else if(/foul|handball|offside|corner/.test(t)&&a){wp.push({t:p.t,x:a.x,y:a.y,poss:/foul|handball/.test(t)?1-p._sd:p._sd,pl:p})}
 });
 wp.push({t:maxT+1,x:52.5,y:34,poss:0});
 wp.sort((a,b)=>a.t-b.t);
 // gap fill is done by recon.js (v25) once players exist; fallback below keeps the old random roaming
 const oldFill=()=>{ const wp2=[];for(let i=0;i<wp.length;i++){wp2.push(wp[i]);const n=wp[i+1];if(!n)break;const dt=n.t-wp[i].t;if(dt>0.45){const k=Math.floor(dt/0.35);for(let j=1;j<k;j++){const f=j/k;wp2.push({t:wp[i].t+dt*f,x:wp[i].x+(n.x-wp[i].x)*f+(hash(i*13+j)-.5)*26,y:Math.max(3,Math.min(65,wp[i].y+(n.y-wp[i].y)*f+(hash(i*7+j*3)-.5)*30)),poss:f<.5?wp[i].poss:n.poss})}}}
 ;return wp2};
 const wpAnch=wp.slice();
 wp=window.reconBuild?wpAnch:oldFill();wp.forEach(w=>{w.x=Math.max(-2,Math.min(W+2,w.x))});
 function ballAt(t){let lo=0,hi=wp.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(wp[m].t<=t)lo=m;else hi=m}const a=wp[lo],b=wp[hi];const f=b.t>a.t?Math.max(0,Math.min(1,(t-a.t)/(b.t-a.t))):1;const e=b.shot?1-Math.pow(1-f,1.6):f;const len=Math.hypot(b.x-a.x,b.y-a.y);
  return {kind:b.kind,rec:f>.2?(b.rec||null):(a.rec||null),from:a.rec||null,gen:!!b.gen,rcv:b.rcv,x:a.x+(b.x-a.x)*e,y:a.y+(b.y-a.y)*e,z:0.35+(b.shot?Math.sin(Math.PI*f)*Math.min(2.2,len*.1):b.lob?Math.sin(Math.PI*f)*Math.min(9,len*.28):Math.sin(Math.PI*f)*Math.min(3.5,len*.12)),poss:f<.5?a.poss:b.poss}}
 // players
 const info={};
 const nm=p=>(p.athlete.displayName||'').trim();
 const subs=plays.filter(p=>p._t=='substitution');
 const P=[];const byName={};
 teams.forEach((t,ti)=>{t.L.forEach((o,k)=>{const pl=o.p;const obj={name:nm(pl),ti,base:o,jersey:pl.jersey||'',pos:pl.position?.abbreviation||'',slot:k,from:0,to:1e9,x:o.x,y:o.y,gk:(pl.position?.abbreviation=='G')};P.push(obj);byName[obj.name]=obj});
  const slotOf={};t.L.forEach((o,k)=>slotOf[nm(o.p)]=o);});
 subs.forEach(p=>{const a=nm(p.participants?.[0]||{athlete:{}}),b=nm(p.participants?.[1]||{athlete:{}});const out=byName[b];if(!out)return;out.to=p.t;const pl=teams[p._sd]?.r.roster.find(x=>nm(x)==a);if(!pl)return;const obj={name:a,ti:out.ti,base:out.base,jersey:pl.jersey||'',pos:pl.position?.abbreviation||'',from:p.t,to:1e9,x:out.base.x,y:out.base.y,gk:false};P.push(obj);byName[a]=obj});
 // v25 AI reconstruction: full-match pass script anchored on the real events
 if(window.reconBuild){wpAnch.forEach(w=>{if(w.pl){const a0=w.pl.participants?.[0]?.athlete?.displayName;const o=a0&&byName[a0.trim()];if(o)w.rec=o}});
  const bt=s.boxscore?.teams||[];const pc=teams.map(t=>{const st=(bt.find(x=>x.team.id==t.id)?.statistics||[]).find(z=>z.name=='possessionPct');return st?num(st.displayValue):50});
  try{wp=window.reconBuild({anchors:wpAnch,P,teams,W,Hh,maxT,seed:parseInt(String(s.header?.id||comp.id||'7').replace(/\D/g,'').slice(-8))||7,share:pc});wp.forEach(w=>{w.x=Math.max(-2,Math.min(W+2,w.x))})}catch(e){console.error('recon',e);wp=oldFill();wp.forEach(w=>{w.x=Math.max(-2,Math.min(W+2,w.x))})}}
 // player event index (for forced targets)
 const evs=plays.filter(p=>/^shot|^goal|penalty---scored|foul|offside|handball/.test(p._t)&&p.participants?.length&&toP(p,'fieldPositionX','fieldPositionY'));
 const varEvs=evs.filter(e=>/offside|handball/.test(e._t));
 let wallEv=null;
 const sc=(tt)=>{const r=[0,0];plays.forEach(p=>{if(p.t>tt||!isGoal(p)||p._sd<0)return;const sd=/own/.test(p._t)?1-p._sd:p._sd;r[sd]++});return r};
 // ===== three.js scene =====
 const low=(navigator.hardwareConcurrency||4)<=4||(navigator.deviceMemory||4)<=3;
 let Q=low?0:2,Q0=Q;const QN=['خفيفة','متوسطة','عالية']; // PerfGuard 3-tier ladder
 const msg=ov.querySelector('#m3d-msg');if(msg)msg.remove();
 const canvas=document.createElement('canvas');canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;touch-action:none';ov.appendChild(canvas);
 const renderer=new T.WebGLRenderer({canvas,antialias:!low,powerPreference:'low-power'});
 let pr=Math.min(window.devicePixelRatio||1,low?1:1.5);renderer.setPixelRatio(pr);
 const scene=new T.Scene();scene.background=new T.Color(0x0a1020);scene.fog=new T.Fog(0x0a1020,120,260);
 const camera=new T.PerspectiveCamera(50,1,0.5,500);
 scene.add(new T.HemisphereLight(0xffffff,0x335533,1.05));const dl=new T.DirectionalLight(0xffffff,0.9);dl.position.set(-30,60,40);scene.add(dl);
 // pitch texture
 const cv=document.createElement('canvas');cv.width=1050;cv.height=680;const g=cv.getContext('2d');
 for(let i=0;i<14;i++){g.fillStyle=i%2?'#1a8a3f':'#1d9444';g.fillRect(i*75,0,75,680)}
 g.strokeStyle='#fff';g.lineWidth=4;g.strokeRect(5,5,1040,670);g.beginPath();g.moveTo(525,5);g.lineTo(525,675);g.stroke();g.beginPath();g.arc(525,340,91.5,0,7);g.stroke();
 g.strokeRect(5,138,165,403);g.strokeRect(5,248,55,183);g.strokeRect(880,138,165,403);g.strokeRect(990,248,55,183);
 g.fillStyle='#fff';[[110,340],[940,340],[525,340]].forEach(([x,y])=>{g.beginPath();g.arc(x,y,4,0,7);g.fill()});
 // v33: penalty "D" arcs, corner arcs, finer mowing checks, worn goalmouth patches
 g.lineWidth=4;g.strokeStyle='#fff';{const a=Math.acos((170-110)/91.5);g.beginPath();g.arc(110,340,91.5,-a,a);g.stroke();g.beginPath();g.arc(940,340,91.5,Math.PI-a,Math.PI+a);g.stroke();[[5,5,0,1.5708],[1045,5,1.5708,3.1416],[5,675,-1.5708,0],[1045,675,3.1416,4.7124]].forEach(([cx,cy,a0,a1])=>{g.beginPath();g.arc(cx,cy,10,a0,a1);g.stroke()})}
 for(let i=0;i<14;i++)for(let j=0;j<9;j++){if((i+j)%2){g.fillStyle='rgba(255,255,255,.035)';g.fillRect(i*75,j*75.5,75,75.5)}}
 [[40,340],[1010,340]].forEach(([x,y])=>{const rg=g.createRadialGradient(x,y,2,x,y,55);rg.addColorStop(0,'rgba(120,95,50,.35)');rg.addColorStop(1,'rgba(120,95,50,0)');g.fillStyle=rg;g.fillRect(x-60,y-60,120,120)});
 const pt=new T.CanvasTexture(cv);pt.anisotropy=2;
 const pitch=new T.Mesh(new T.PlaneGeometry(W,Hh),new T.MeshLambertMaterial({map:pt}));pitch.rotation.x=-Math.PI/2;scene.add(pitch);
 const surround=new T.Mesh(new T.PlaneGeometry(260,200),new T.MeshLambertMaterial({color:0x14602e}));surround.rotation.x=-Math.PI/2;surround.position.y=-0.05;scene.add(surround);
 // goals
 const nets=[];
 const white=new T.MeshLambertMaterial({color:0xffffff});
 [-1,1].forEach(sd=>{const gx=sd*W/2;const gr=new T.Group();
  [-3.66,3.66].forEach(z=>{const post=new T.Mesh(new T.CylinderGeometry(.12,.12,2.44,6),white);post.position.set(gx,1.22,z);gr.add(post)});
  const bar=new T.Mesh(new T.CylinderGeometry(.12,.12,7.32,6),white);bar.rotation.x=Math.PI/2;bar.position.set(gx,2.44,0);gr.add(bar);
  const net=new T.Mesh(new T.BoxGeometry(2.2,2.44,7.32),new T.MeshBasicMaterial({color:0xffffff,wireframe:true,transparent:true,opacity:.25}));net.position.set(gx+sd*1.1,1.22,0);gr.add(net);nets.push({net,sd,gx});scene.add(gr)});
 // stands
 const stand=new T.MeshLambertMaterial({color:0x4a5568}),stand2=new T.MeshLambertMaterial({color:0x2d3748});
 const crowdN=Q?1500:0;const crowdGeo=new T.BoxGeometry(.7,.9,.5);const crowdMat=new T.MeshBasicMaterial({color:0xffffff});
 const crowd=crowdN?new T.InstancedMesh(crowdGeo,crowdMat,crowdN):null;let ci=0;const cpx=[],cpy=[],cpz=[];const cc=new T.Color(),dm=new T.Object3D();
 const cols=[teams[0].col,teams[1].col,'#e2e8f0','#94a3b8','#f1c40f','#ffffff'];
 // v32: crowd painted into the stand faces, so the stadium reads as full even in low quality (no instanced crowd)
 const crowdCv=document.createElement('canvas');crowdCv.width=256;crowdCv.height=64;const cg2=crowdCv.getContext('2d');
 cg2.fillStyle='#141c26';cg2.fillRect(0,0,256,64);
 for(let cr=0;cr<4;cr++){const cy=8+cr*16;for(let cx2=3;cx2<256;cx2+=12){if(hash(cr*97+cx2*3.7)<.14)continue;cg2.fillStyle=cols[Math.floor(hash(cx2*5.3+cr*11.1)*cols.length)];cg2.beginPath();cg2.arc(cx2+(hash(cx2*1.7+cr)*4-2),cy+(hash(cx2*2.9+cr*3)*3-1.5),2.4,0,6.283);cg2.fill()}}
 const crowdBase=new T.CanvasTexture(crowdCv);crowdBase.wrapS=T.RepeatWrapping;crowdBase.wrapT=T.RepeatWrapping;
 function standMat(len,hgt){const tx=crowdBase.clone();tx.needsUpdate=true;tx.wrapS=T.RepeatWrapping;tx.wrapT=T.RepeatWrapping;tx.repeat.set(Math.max(1,len/10),Math.max(1,hgt/2.7));return new T.MeshLambertMaterial({color:0xffffff,map:tx})}
 function tierBox(cx,cz,w,d,i,ax){const h=1.2+i*1.5;const m=new T.Mesh(new T.BoxGeometry(ax?w:d,h,ax?d:w),standMat(ax?w:d,h));m.position.set(cx,h/2,cz);scene.add(m);
  if(crowd){const n=Math.floor((ax?w:d)/1.3);for(let k=0;k<n&&ci<crowdN;k+=1){if(hash(ci*3.1)<.18)continue;const u=-(ax?w:d)/2+k*1.3+.6;dm.position.set(ax?cx+u:cx,h+.5,ax?cz:cz+u);cpx.push(ax?cx+u:cx);cpy.push(h+.5);cpz.push(ax?cz:cz+u);dm.updateMatrix();crowd.setMatrixAt(ci,dm.matrix);cc.set(cols[Math.floor(hash(ci*9.7)*cols.length)]);crowd.setColorAt(ci,cc);ci++}}}
 for(let i=0;i<6;i++){tierBox(0,-(40+i*2.6),130,2.6,i,true);tierBox(0,40+i*2.6,130,2.6,i,true);tierBox(-(60+i*2.6),0,82,2.6,i,false);tierBox(60+i*2.6,0,82,2.6,i,false)}
 if(crowd){crowd.count=ci;crowd.instanceMatrix.needsUpdate=true;if(crowd.instanceColor)crowd.instanceColor.needsUpdate=true;scene.add(crowd)}
 [[-62,-46],[62,-46],[-62,46],[62,46]].forEach(([x,z])=>{const tw=new T.Mesh(new T.CylinderGeometry(.6,.9,34,6),new T.MeshLambertMaterial({color:0x555555}));tw.position.set(x,17,z);scene.add(tw);const lamp=new T.Mesh(new T.BoxGeometry(5,2.5,1),new T.MeshBasicMaterial({color:0xfff6c8}));lamp.position.set(x,35,z);lamp.lookAt(0,0,0);scene.add(lamp)});
 // players
 // officials: referee + 2 linesmen (simple figures, simulated positions)
 const offs=[];const mkOff=(col)=>{const g2=new T.Group();const bd=new T.Mesh(new T.CylinderGeometry(.38,.34,1.1,8),new T.MeshLambertMaterial({color:col}));bd.position.y=1.15;g2.add(bd);const lg=new T.Mesh(new T.CylinderGeometry(.2,.2,.8,6),new T.MeshLambertMaterial({color:0x111111}));lg.position.y=.4;g2.add(lg);const hd=new T.Mesh(new T.SphereGeometry(.26,8,6),new T.MeshLambertMaterial({color:0xe0b08a}));hd.position.y=1.95;g2.add(hd);g2.scale.setScalar(1.3);scene.add(g2);return g2};
 offs.push({m:mkOff(0xf2d21b),k:'ref'},{m:mkOff(0xff7a00),k:'l1'},{m:mkOff(0xff7a00),k:'l2'});
 // v27 VAR layer: offside lines (defender line red, attacker line cyan), handball ring, linesman flag
 const varMat=(c,o)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,side:T.DoubleSide});
 const mkLine=(c,w,o)=>{const m=new T.Mesh(new T.PlaneGeometry(w,Hh+2),varMat(c,o));m.rotation.x=-Math.PI/2;m.position.y=.08;m.visible=false;scene.add(m);return m};
 const varBand=mkLine(0xff2d2d,2.4,.16),varDef=mkLine(0xff2d2d,.35,.95),varAtt=mkLine(0x22d3ee,.3,.95);
 const varRing=new T.Mesh(new T.RingGeometry(1.1,1.5,24),varMat(0xfacc15,.95));varRing.rotation.x=-Math.PI/2;varRing.position.y=.09;varRing.visible=false;scene.add(varRing);
 const flagG=new T.Group();{const st=new T.Mesh(new T.CylinderGeometry(.04,.04,1.3,4),new T.MeshBasicMaterial({color:0xffffff}));st.position.y=0;flagG.add(st);const fl=new T.Mesh(new T.PlaneGeometry(.9,.6),new T.MeshBasicMaterial({color:0xfacc15,side:T.DoubleSide}));fl.position.set(.45,.4,0);flagG.add(fl)}flagG.position.set(.9,3.3,0);flagG.visible=false;offs[1].m.add(flagG);
 const flagG2=flagG.clone();offs[2].m.add(flagG2);
 const refArm=new T.Group();{const am=new T.Mesh(new T.CylinderGeometry(.09,.09,.9,5),new T.MeshLambertMaterial({color:0xf2d21b}));am.position.y=.45;refArm.add(am);const cd=new T.Mesh(new T.PlaneGeometry(.4,.55),new T.MeshBasicMaterial({color:0xfacc15,side:T.DoubleSide}));cd.position.set(0,1.15,0);refArm.add(cd);refArm.userData.card=cd}refArm.position.set(.55,1.7,0);refArm.rotation.z=-.25;refArm.visible=false;offs[0].m.add(refArm);
 const refEvs=plays.filter(p=>/foul|yellow|red-card/.test(p._t)&&p.participants?.length);
 // StadiumDetail: sky dome, corner flags, LED ad boards
 const skyc=document.createElement('canvas');skyc.width=512;skyc.height=256;const sg=skyc.getContext('2d');
 const sgr=sg.createLinearGradient(0,0,0,256);sgr.addColorStop(0,'#020617');sgr.addColorStop(.55,'#101a3a');sgr.addColorStop(1,'#27467a');sg.fillStyle=sgr;sg.fillRect(0,0,512,256);
 sg.fillStyle='#fff';for(let si=0;si<70;si++){sg.globalAlpha=.25+hash(si*7.3)*.7;sg.fillRect(hash(si*3.7)*512,hash(si*5.1)*150,1.4,1.4)}sg.globalAlpha=1;
 scene.add(new T.Mesh(new T.SphereGeometry(320,16,12),new T.MeshBasicMaterial({map:new T.CanvasTexture(skyc),side:T.BackSide,fog:false})));
 const flags=[];
 [[-W/2,-Hh/2],[W/2,-Hh/2],[-W/2,Hh/2],[W/2,Hh/2]].forEach(([fx,fz],fi)=>{
  const pole=new T.Mesh(new T.CylinderGeometry(.04,.04,1.8,5),new T.MeshLambertMaterial({color:0xffe08a}));pole.position.set(fx,.9,fz);scene.add(pole);
  const fl=new T.Mesh(new T.PlaneGeometry(.7,.45),new T.MeshBasicMaterial({color:fi%2?0xffc531:0xff5d3a,side:T.DoubleSide}));fl.position.set(fx+.35,1.55,fz);scene.add(fl);flags.push(fl)});
 const adcv=document.createElement('canvas');adcv.width=1024;adcv.height=64;const ag2=adcv.getContext('2d');
 ag2.fillStyle='#0b2a5b';ag2.fillRect(0,0,1024,64);ag2.font='bold 42px system-ui';ag2.textBaseline='middle';ag2.textAlign='center';
 ['MATCH LAB','ماتش لاب','KORA','MATCH LAB'].forEach((a,ai)=>{ag2.fillStyle=ai%2?'#ffd45a':'#ffffff';ag2.font='bold 34px system-ui';ag2.fillText(a,128+ai*256,33)});
 ag2.fillStyle='#0b2a5b';for(let di=1;di<4;di++){ag2.fillRect(di*256-2,6,4,52)}
 const adT=new T.CanvasTexture(adcv);adT.wrapS=T.RepeatWrapping;adT.repeat.set(3,1);
 const adMat=new T.MeshBasicMaterial({map:adT});
 [[0,-Hh/2-1.4,W],[0,Hh/2+1.4,W]].forEach(([bx,bz,bl])=>{const bm=new T.Mesh(new T.BoxGeometry(bl,1,.3),adMat);bm.position.set(bx,.5,bz);scene.add(bm)});
 [[-W/2-1.4,0,Hh],[W/2+1.4,0,Hh]].forEach(([bx,bz,bl])=>{const bm=new T.Mesh(new T.BoxGeometry(.3,1,bl),adMat);bm.position.set(bx,.5,bz);scene.add(bm)});
 const skin=new T.MeshLambertMaterial({color:0xe0b08a}),legM=new T.MeshLambertMaterial({color:0x222222});
 const bodyGeo=new T.CylinderGeometry(.36,.34,1.0,8),headGeo=new T.SphereGeometry(.24,8,6),legGeo=new T.CylinderGeometry(.11,.11,.9,5),shadowGeo=new T.CircleGeometry(.7,10),shadowM=new T.MeshBasicMaterial({color:0,transparent:true,opacity:.28});
 const kitM=teams.map((t,i)=>new T.MeshLambertMaterial({color:t.col})),gkM=new T.MeshLambertMaterial({color:0xf5a623});
 function label(p){const mk=(txt,w,h,fs,col)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.textAlign='center';x.textBaseline='middle';x.lineWidth=fs/6;x.strokeStyle='#000';x.fillStyle=col;x.font='bold '+fs+'px system-ui';x.strokeText(txt,w/2,h/2);x.fillText(txt,w/2,h/2);const sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),transparent:true,depthTest:false}));sp.renderOrder=5;return sp};
  const g=new T.Group();const n=mk(String(p.jersey||''),128,64,48,'#fff');n.scale.set(2.6,1.3,1);n.position.y=3.15;g.add(n);const sn=(p.name.split(' ').slice(-1)[0]||'').slice(0,11);const nm=mk(sn,256,56,34,'#e8eefc');nm.scale.set(5.2,1.14,1);nm.position.y=2.45;g.add(nm);g.userData.nm=nm;g.userData.n=n;return g}
 const HR=window._HR;const hex=c=>parseInt(c.replace('#',''),16);
 P.forEach((p,pi)=>{const g=new T.Group();let b;
  if(HR&&HR.createHumanoid){const tm=teams[p.ti];const hm=HR.createHumanoid({kitColor:hex(tm.col),shortsColor:hex(tm.alt&&dist(tm.alt,tm.col)>90?tm.alt:'#111111'),number:parseInt(p.jersey)||0,skinToneIndex:pi%5,isGoalie:p.gk,name:p.name});hm.group.scale.setScalar(1.5);g.add(hm.group);p.hm=hm;b=new T.Mesh(new T.CylinderGeometry(.6,.6,2.4,6),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));b.position.y=1.2;g.add(b)}
  else{b=new T.Mesh(bodyGeo,p.gk?gkM:kitM[p.ti]);b.position.y=1.4;g.add(b);const h=new T.Mesh(headGeo,skin);h.position.y=2.2;g.add(h);[-.18,.18].forEach(x=>{const l=new T.Mesh(legGeo,legM);l.position.set(x,.45,0);g.add(l)})}const sh=new T.Mesh(shadowGeo,shadowM);sh.rotation.x=-Math.PI/2;sh.position.y=.03;g.add(sh);const sp=label(p);g.add(sp);p.mesh=g;p.sp=sp;p.body=b;p.px=p.x;p.py=p.y;p.vis=false;g.visible=false;scene.add(g)});
 const ball=new T.Mesh(new T.SphereGeometry(.4,10,8),new T.MeshLambertMaterial({color:0xffffff,emissive:0x333333}));scene.add(ball);const bsh=new T.Mesh(shadowGeo,shadowM);bsh.rotation.x=-Math.PI/2;bsh.position.y=.04;bsh.scale.set(.6,.6,.6);scene.add(bsh);
 // ===== state / HUD =====
 const S={t:0,playing:true,speed:2,cam:'broadcast',az:Math.PI/2,el:.5,rad:70,sel:null,lastT:0,tgt:new T.Vector3(),camPos:new T.Vector3(0,30,60),banner:'',bannerUntil:0};
 const SPEEDS=[0.25,0.5,1,2,4];S.speedIdx=2;const BASE=0.5;
 const ui=document.createElement('div');ui.style.cssText='position:absolute;inset:0;pointer-events:none';
 ui.innerHTML=`<div id="hud-top" style="position:absolute;top:8px;left:8px;right:8px;display:flex;justify-content:space-between;align-items:center;gap:6px;pointer-events:none"><div style="background:#000a;border-radius:12px;padding:6px 12px;font-weight:800;display:flex;gap:10px;align-items:center;font-size:15px"><span id="hn"></span><span id="hs" style="background:#fff2;padding:2px 10px;border-radius:8px"></span><span id="an"></span><span id="hm" style="color:#35d07f;min-width:42px;text-align:center"></span></div><button id="hx" style="pointer-events:auto;background:#000a;color:#fff;border:1px solid #fff4;border-radius:10px;padding:8px 12px;font-size:15px">✕</button></div>
 <div id="hban" style="position:absolute;top:70px;left:0;right:0;text-align:center;font-size:26px;font-weight:900;text-shadow:0 2px 8px #000;opacity:0;transition:opacity .3s"></div>
 <div style="position:absolute;bottom:0;left:0;right:0;padding:8px;background:linear-gradient(transparent,#000c);pointer-events:auto">
 <div id="hpass" style="font-size:11px;color:#7dd3fc;min-height:1.3em;margin-bottom:2px"></div>
 <div id="hcom" style="font-size:12px;max-height:3.4em;overflow:hidden;margin-bottom:5px;color:#e8eefc"></div>
 <div style="display:flex;gap:6px;align-items:center;margin-bottom:6px"><button id="hp" class="b3">⏸</button><input id="hsl" type="range" min="0" max="${Math.ceil(maxT)}" step="0.05" value="0" style="flex:1"><button id="hsp" class="b3">1x</button></div>
 <div id="hgoals" style="display:flex;gap:6px;flex-wrap:nowrap;overflow-x:auto;margin-bottom:6px"></div><div style="display:flex;gap:6px;flex-wrap:nowrap;overflow-x:auto"><button class="b3 cm on" data-c="broadcast">📺 تلفزيون</button><button class="b3 cm" data-c="top">⬆️ فوق</button><button class="b3 cm" data-c="goal">🥅 ورا الجول</button><button class="b3 cm" data-c="ref">🟨 الحكم</button><button class="b3 cm" data-c="gk">🧤 الحارس</button><button class="b3 cm" data-c="free">🖐 حر</button><select id="hsel" class="b3"><option value="">🎯 تابع لاعب</option></select><button class="b3" id="hq">جودة: ${QN[Q]}</button><button class="b3" id="hfb">📊 أداء</button></div>
 <div style="font-size:10px;color:#9fb0d0;margin-top:5px">إعادة بناء 3D من أحداث الماتش الحقيقية (التشكيلة، النتيجة، أوقات وأماكن التسديدات والأهداف). التمريرات والحركة بين الأحداث الحقيقية إعادة بناء بالذكاء الاصطناعي (مولّدة بقواعد تكتيكية، متسقة مع الأحداث الحقيقية)، مش تتبع حقيقي.</div></div>
 <style>#m3d div{scrollbar-width:none}#m3d div::-webkit-scrollbar{display:none}.b3{white-space:nowrap;flex:0 0 auto;background:#1b2a47;color:#fff;border:1px solid #fff3;border-radius:10px;padding:8px 10px;font-size:13px}.b3.on{background:#35d07f;color:#04210f;font-weight:700}</style>`;
 ov.appendChild(ui);
 const $=q=>ui.querySelector(q);
 $('#hn').textContent=teams[0].name;$('#an').textContent=teams[1].name;
 $('#hx').onclick=()=>{cancelAnimationFrame(raf);window.removeEventListener('resize',rs_);renderer.dispose();ov.remove();document.body.style.overflow=''};
 $('#hp').onclick=()=>{S.playing=!S.playing;if(S.playing&&S.t>=maxT)S.t=0;$('#hp').textContent=S.playing?'⏸':'▶'};
 $('#hsl').oninput=e=>{S.t=+e.target.value;snap=true};
 $('#hsp').onclick=()=>{S.speedIdx=(S.speedIdx+1)%SPEEDS.length;$('#hsp').textContent=SPEEDS[S.speedIdx]+'x'};
 ui.querySelectorAll('.cm').forEach(b=>b.onclick=()=>{S.cam=b.dataset.c;S.sel=null;$('#hsel').value='';ui.querySelectorAll('.cm').forEach(x=>x.classList.toggle('on',x===b));preset()});
 const goals=plays.filter(p=>isGoal(p)&&p._sd>=0);
 goals.forEach(g0=>{const bt=document.createElement('button');bt.className='b3';bt.textContent='🔁 هدف '+Math.ceil(g0.t)+"' "+((g0.participants?.[0]?.athlete.displayName||'').split(' ').slice(-1)[0]);bt.onclick=()=>{S.replay={end:g0.t+0.7,speedIdx:S.speedIdx,cam:S.cam};S.t=Math.max(0,g0.t-0.5);snap=true;S.speedIdx=0;$('#hsp').textContent=SPEEDS[0]+'x';S.playing=true;$('#hp').textContent='⏸';S.cam='broadcast';S.az=Math.PI/2+.5;S.el=.3;S.rad=42;S.sel=null;sel.value='';ui.querySelectorAll('.cm').forEach(x=>x.classList.remove('on'));showBanner('🔁 '+narrGoal((g0.participants?.[0]?.athlete.displayName||'').split(' ').slice(-1)[0]||'اللاعب',Math.ceil(g0.t)),3000)};$('#hgoals').appendChild(bt)});
 const sel=$('#hsel');P.forEach((p,i)=>{const o=document.createElement('option');o.value=i;o.textContent=(p.jersey?p.jersey+' ':'')+p.name+' ('+teams[p.ti].name+')';sel.appendChild(o)});
 sel.onchange=()=>{S.sel=sel.value===''?null:+sel.value;if(S.sel!=null){S.cam='follow';ui.querySelectorAll('.cm').forEach(x=>x.classList.remove('on'));S.az=Math.PI/2;S.el=.35;S.rad=16}};
 let fpsOn=false,fpsEl=null,lastFps=0;$('#hfb').onclick=()=>{fpsOn=!fpsOn;if(fpsOn&&!fpsEl){fpsEl=document.createElement('div');fpsEl.style.cssText='position:absolute;top:60px;left:8px;z-index:5;background:rgba(0,0,0,.75);color:#7CFC9A;font:11px/1.4 monospace;padding:5px 8px;border-radius:8px;direction:ltr;pointer-events:none;white-space:pre';ov.appendChild(fpsEl)}if(fpsEl){fpsEl.style.display=fpsOn?'block':'none';if(fpsOn&&!lastFps)fpsEl.textContent='قياس... استنى ٣ ثواني\ncores '+(navigator.hardwareConcurrency||'?')+' mem '+(navigator.deviceMemory||'?')+'GB'}};
 $('#hq').onclick=()=>{Q=(Q+1)%3;applyQ();$('#hq').textContent='جودة: '+QN[Q]};
 function applyQ(){pr=Q==2?Math.min(window.devicePixelRatio||1,1.5):Q==1?Math.min(window.devicePixelRatio||1,1):0.7;renderer.setPixelRatio(pr);rs_();if(crowd)crowd.visible=Q>0}
 function preset(){if(S.cam=='broadcast'){S.az=Math.PI/2;S.el=.5;S.rad=70}else if(S.cam=='top'){S.az=camera.aspect>1.2?0:Math.PI/2;S.el=1.5;S.rad=camera.aspect>1.2?92:95}else if(S.cam=='goal'){S.az=0;S.el=.32;S.rad=48}else if(S.cam=='ref'){S.az=Math.PI/2;S.el=.3;S.rad=10}else if(S.cam=='gk'){S.az=Math.PI/2;S.el=.3;S.rad=14}else{S.rad=45}}
 // drag orbit
 let drag=null,pinch=null;
 canvas.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,moved:0}});
 canvas.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.moved+=Math.abs(dx)+Math.abs(dy);drag.x=e.clientX;drag.y=e.clientY;S.az-=dx*.006;S.el=Math.max(.12,Math.min(1.5,S.el+dy*.005))});
 canvas.addEventListener('pointerup',e=>{if(drag&&drag.moved<6)pick(e);drag=null});
 canvas.addEventListener('wheel',e=>{S.rad=Math.max(8,Math.min(130,S.rad*(1+e.deltaY*.001)));e.preventDefault()},{passive:false});
 let pd=0;canvas.addEventListener('touchmove',e=>{if(e.touches.length==2){const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);if(pd)S.rad=Math.max(8,Math.min(130,S.rad*pd/d));pd=d}},{passive:true});canvas.addEventListener('touchend',()=>pd=0);
 const ray=new T.Raycaster(),mv=new T.Vector2();
 function pick(e){const r=canvas.getBoundingClientRect();mv.set(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(mv,camera);const vs=P.filter(p=>p.vis);const hit=ray.intersectObjects(vs.map(p=>p.body),false)[0];let best=null;if(hit)best=vs.find(p=>p.body===hit.object);if(!best){let bd=.08;vs.forEach(p=>{const v=p.mesh.position.clone();v.y=2;v.project(camera);const d=Math.hypot(v.x-mv.x,v.y-mv.y);if(d<bd){bd=d;best=p}})}if(best){S.sel=P.indexOf(best);sel.value=S.sel;S.cam='follow';ui.querySelectorAll('.cm').forEach(x=>x.classList.remove('on'));S.az=Math.PI/2;S.el=.35;S.rad=16}}
 function rs_(){const w=ov.clientWidth,h=ov.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;const bt=ui.querySelector('div[style*="bottom:0"]');const bh=bt?bt.offsetHeight:150,th=56;const d=Math.max(0,Math.min(h*.3,(bh-th)/2));camera.setViewOffset(w,h,0,d,w,h);camera.updateProjectionMatrix()}
 window.addEventListener('resize',rs_);rs_();
 // ===== simulation per frame =====
 let snap=true,raf,last=performance.now(),fpsAcc=0,fpsN=0,fpsT=0,goodW=0,waveStart=0,waveUntil=0,waveActive=false,shakeUntil=0;
 const bpos={x:52.5,y:34};
 function showBanner(txt,ms){S.banner=txt;S.bannerUntil=performance.now()+ms;const el=$('#hban');el.textContent=txt;el.style.opacity=1}
 const NARG=[(s,m)=>'🔥 هدددددف! عااالمي من '+s+' في الدقيقة '+m+'! يا سلام يا فنان!',(s,m)=>'⚽ جووووول! صاروخية من '+s+' في الدقيقة '+m+'! يرباااه!',(s,m)=>'🎯 يا سيدي يا سيدي! هدف ولا أروع من '+s+' في الدقيقة '+m+'! عظمة على عظمة!'];
 const NARC=['🎉 احتفال هستيري بالهدف وسط فرحة عارمة للجماهير!','🎉 جري نحو الراية واحتفال جماعي رائع!','🎉 فرحة لا توصف بالهدف!'];
 let narI=0;const narrGoal=(s,m)=>NARG[(narI++)%NARG.length](s,m);const narrCel=()=>NARC[Math.floor(Math.random()*NARC.length)];
 function evBanner(p){const n=p.participants?.[0]?.athlete.displayName||'';const tn=p._sd>=0?teams[p._sd].name:'';const m=Math.ceil(p.t)+"'";
  if(isGoal(p)){showBanner('⚽ هدف! '+n+' ('+tn+') '+m,3500);waveStart=performance.now();waveUntil=waveStart+4500;waveActive=true;shakeUntil=performance.now()+1300}else if(p._t=='offside')showBanner('🚩 أوفسايد: '+n+' ('+tn+') '+m,3000);else if(p._t=='handball')showBanner('✋ لمسة يد: '+n+' ('+tn+') '+m,3000);else if(/yellow/.test(p._t))showBanner('🟨 كارت أصفر: '+n+' '+m,2500);else if(/red/.test(p._t))showBanner('🟥 كارت أحمر: '+n+' '+m,3000);else if(p._t=='substitution')showBanner('🔁 تبديل ('+tn+') '+m,2000);else if(/halftime/.test(p._t))showBanner('نهاية الشوط الأول',2500);else if(/end-regular/.test(p._t))showBanner('صافرة النهاية',3000)}
 const key=plays.filter(p=>isGoal(p)||/yellow|red-card|substitution|halftime|end-regular|offside|handball/.test(p._t));
 const comm=(s.commentary||[]).filter(c=>c.text&&!(c.time?.value==0&&!c.time?.displayValue&&/^(Match ends|Second Half ends|Full time)/.test(c.text))).map(c=>({t:((c.time?.value||0)/60),text:c.text})).sort((a,b)=>a.t-b.t);
 function frame(now){raf=requestAnimationFrame(frame);let dt=(now-last)/1000;last=now;if(dt>.2)dt=.2;if(dt<0)dt=0;
  // fps -> quality
  fpsAcc+=dt;fpsN++;if(fpsAcc>2.5){const fps=fpsN/fpsAcc;lastFps=fps;if(fpsOn&&fpsEl){const ri=renderer.info.render;fpsEl.textContent='FPS '+fps.toFixed(1)+'  tier '+['LOW','MED','HIGH'][Q]+'\nDPR '+(window.devicePixelRatio||1)+' pr '+pr.toFixed(2)+'\ncores '+(navigator.hardwareConcurrency||'?')+' mem '+(navigator.deviceMemory||'?')+'GB\ncalls '+ri.calls+' tris '+ri.triangles+'\nview '+innerWidth+'x'+innerHeight+'  v19+fps'}if(fps<28&&Q>0){Q--;goodW=0;applyQ();$('#hq').textContent='جودة: '+QN[Q]}else if(fps>50&&Q<Q0){if(++goodW>=3){Q++;goodW=0;applyQ();$('#hq').textContent='جودة: '+QN[Q]}}else goodW=0;fpsAcc=0;fpsN=0}
  if(S.replay&&S.t>S.replay.end){S.speedIdx=S.replay.speedIdx;$('#hsp').textContent=SPEEDS[S.speedIdx]+'x';S.cam=S.replay.cam||'broadcast';S.replay=null;showBanner(narrCel(),2500);preset()}
  let slow=1;for(const e of varEvs){if(S.t>e.t-.12&&S.t<e.t+.55){slow=.3;break}}
  const prev=S.t;if(S.playing){S.t+=dt*BASE*SPEEDS[S.speedIdx]*slow*(S.t<maxT?1:0);if(S.t>=maxT){S.t=maxT;S.playing=false;$('#hp').textContent='▶'}
   key.forEach(p=>{if(p.t>prev&&p.t<=S.t)evBanner(p)})}
  adT.offset.x=(adT.offset.x+dt*.02)%1;let rtx=null,rtz=null,rEv=refEvs.find(e=>/yellow|red-card/.test(e._t)&&S.t>e.t-.02&&S.t<e.t+.45)||refEvs.find(e=>S.t>e.t-.02&&S.t<e.t+.45);if(rEv){let rp=null;if(/foul/.test(rEv._t)){const a1=toP(rEv,'fieldPositionX','fieldPositionY');if(a1)rp={x:a1.x-52.5,y:a1.y-34}}else{const pp=byName[(rEv.participants[0].athlete.displayName||'').trim()];if(pp&&pp.mesh)rp={x:pp.mesh.position.x,y:pp.mesh.position.z}}
   if(rp){rtx=rp.x+2.4;rtz=rp.y+2.4}else rEv=null}
  refArm.visible=!!rEv;if(rEv){const cardy=/yellow/.test(rEv._t),cardr=/red/.test(rEv._t);refArm.userData.card.visible=cardy||cardr;refArm.userData.card.material.color.set(cardr?0xdc2626:0xfacc15);refArm.rotation.z=(cardy||cardr)?0:-1.2}
  const vo=varEvs.find(e=>S.t>e.t-.05&&S.t<e.t+1.0&&e._t=='offside'&&toP(e,'fieldPositionX','fieldPositionY'));let vLX=null,vLi=0;if(vo){const a0=toP(vo,'fieldPositionX','fieldPositionY');vLX=a0.x-(vo._sd==0?1:-1)*.9-52.5;vLi=Math.abs(offs[1].m.position.x-vLX)<Math.abs(offs[2].m.position.x-vLX)?1:2}
  {const bx=ball.position.x,bz=ball.position.z;offs.forEach((o,oi)=>{let tx2,tz2;if(o.k=='ref'){tx2=rtx!=null?rtx:bx*.8-3;tz2=rtz!=null?rtz:bz*.7+6}else{tx2=Math.max(-52,Math.min(52,bx*.9+(oi==1?-4:4)));tz2=oi==1?-35.2:35.2;if(vo&&oi==vLi)tx2=vLX}const m=o.m;m.position.x+=(tx2-m.position.x)*Math.min(1,dt*1.6);m.position.z+=(tz2-m.position.z)*Math.min(1,dt*1.6);m.rotation.y=Math.atan2(bx-m.position.x,bz-m.position.z)})}const t_now=S.t;nets.forEach(n=>{let k=0;plays.forEach(p=>{if(!isGoal(p))return;const d=t_now-p.t;if(d>0&&d<.12)k=Math.max(k,Math.sin(Math.PI*d/.12))});n.net.scale.x=1+.5*k;n.net.position.x=n.gx+n.sd*(1.1+.55*k)});flags.forEach((f,fi)=>{f.rotation.y=Math.sin(now*.004+fi*1.3)*.3});
  if(crowd&&waveActive){if(now<waveUntil){for(let wi=0;wi<ci;wi++){const j=Math.max(0,Math.sin((now-waveStart)*.007-(cpx[wi]+cpz[wi])*.06));dm.position.set(cpx[wi],cpy[wi]+j*.7,cpz[wi]);dm.updateMatrix();crowd.setMatrixAt(wi,dm.matrix)}crowd.instanceMatrix.needsUpdate=true}else{for(let wi=0;wi<ci;wi++){dm.position.set(cpx[wi],cpy[wi],cpz[wi]);dm.updateMatrix();crowd.setMatrixAt(wi,dm.matrix)}crowd.instanceMatrix.needsUpdate=true;waveActive=false}}
  if(S.t<0)S.t=0;const t=S.t;$('#hsl').value=t;
  const score=sc(t);$('#hs').textContent=score[0]+' - '+score[1];$('#hm').textContent=(t>=maxT?'FT':Math.ceil(t)+"'");
  if(S.bannerUntil&&performance.now()>S.bannerUntil){$('#hban').style.opacity=0;S.bannerUntil=0}
  let ct='';for(let i=comm.length-1;i>=0;i--){if(comm[i].t<=t){ct=comm[i].text;break}}$('#hcom').textContent=(window.arComm?window.arComm(ct):ct);
  // ball
  const b=ballAt(t);{const ph=$('#hpass');if(ph){const vhd=varEvs.find(e=>/handball/.test(e._t)&&S.t>e.t-.05&&S.t<e.t+.9);const tx3=wallEv&&!vo?'🧱 ضربة حرة حقيقية من بيانات الماتش، وموضع الحيطة إعادة بناء':vo?'📐 خط VAR: الأوفسايد حقيقي من بيانات الماتش، وموضع خط الدفاع تقريبي (إعادة بناء)':vhd?'✋ لمسة يد حقيقية من بيانات الماتش، حركة الجسم إعادة بناء':b.gen&&b.from&&b.rcv&&b.from.name!=b.rcv?'🤖 '+({cross:'عرضية',long:'كرة طويلة',through:'تمريرة بينية',wing:'لعب على الجناح',throw:'رمية تماس','one-two':'ثنائية (وان-تو)',back:'رجوع للحارس',intercept:'قطع الكرة'}[b.kind]||'تمريرة')+' (إعادة بناء): '+b.from.name+' ← '+b.rcv:'';if(ph._v!==tx3){ph._v=tx3;ph.textContent=tx3}}}bpos.x=b.x;bpos.y=b.y;ball.position.set(b.x-52.5,b.z,b.y-34);bsh.position.set(b.x-52.5,.04,b.y-34);
  const jump=snap||Math.abs(t-S.lastT)>1.5;S.lastT=t;
  // team shift
  P.forEach(p=>{const on=t>=p.from&&t<p.to;p.vis=on;p.mesh.visible=on});
  const poss=b.poss;
  const live=P.filter(p=>p.vis);
  teams.forEach((tm,ti)=>{const dir=ti==0?1:-1;const mine=live.filter(p=>p.ti==ti&&!p.gk);
   const ranked=mine.map(p=>{const ox=p.gk?p.base.x:p.base.x*1.45,bx=ti==0?ox:W-ox,by=ti==0?p.base.y:Hh-p.base.y;return {p,bx,by,d:Math.hypot(bx-b.x,by-b.y)}}).sort((a,c)=>a.d-c.d);
   const att=poss==ti;const side=b.y<34?1:-1; // side: which way is the open space
   ranked.forEach((r,ri)=>{const p=r.p;
    // base shape: team block moves with the ball; compact when defending, stretched when attacking
    let tx=r.bx+dir*(att?9:-6)+dir*Math.sin(t*.28+ti*2.1)*2.6+(b.x-52.5)*(att?0.34:0.42)*(p.base.x>30?1.1:.85),ty=r.by+(b.y-34)*(att?.2:.4);
    const mix=(gx,gy,k)=>{tx+=(gx-tx)*k;ty+=(gy-ty)*k};
    if(att){ // possession: carrier, two passing options (triangle), one forward runner
     if(b.rec===p)mix(b.x,b.y,.92);
     else if(ri==0)mix(b.x,b.y,.85);
     else if(ri==1)mix(b.x-dir*5,b.y+side*9,.8);
     else if(ri==2)mix(b.x-dir*3,b.y-side*11,.7);
     else if(ri==3)mix(b.x+dir*15,34-side*12,.55);
     else if(ri==4)mix(b.x+dir*10,b.y+side*16,.4)}
    else{ // out of possession: first presser, second presser, cover behind them
     if(ri==0)mix(b.x,b.y,.8);
     else if(ri==1)mix(b.x-dir*3,b.y+side*4,.5);
     else if(ri==2)mix(b.x-dir*8,b.y,.45)}
    tx=Math.max(2,Math.min(W-2,tx));ty=Math.max(2,Math.min(Hh-2,ty));p.tx=tx;p.ty=ty});
   live.filter(p=>p.ti==ti&&p.gk).forEach(p=>{const gx=ti==0?3:W-3;p.tx=gx+(b.x-gx)*(Math.abs(b.x-gx)<30?.08:0)*dir*0;p.ty=34+(b.y-34)*.18;p.tx=gx+dir*Math.min(10,Math.max(0,(ti==0?b.x:W-b.x)<25?(25-(ti==0?b.x:W-b.x))*.25:0))});
  });
  // forced targets from real events near t
  evs.forEach(e=>{const dtm=t-e.t;if(dtm<-0.4||dtm>0.3)return;const a=toP(e,'fieldPositionX','fieldPositionY');if(!a)return;const act=byName[(e.participants[0].athlete.displayName||'').trim()];if(act&&act.vis){act.tx=a.x;act.ty=a.y}
   const o2=e.participants[1]&&byName[(e.participants[1].athlete.displayName||'').trim()];if(o2&&o2.vis){if(/foul/.test(e._t)){o2.tx=a.x+1.2;o2.ty=a.y+.8}else{o2.tx=a.x-(e._sd==0?1:-1)*8;o2.ty=a.y+(hash(e.t)-.5)*10}}
   if(/^shot|^goal|penalty---scored/.test(e._t)){const gk=live.find(p=>p.gk&&p.ti!=e._sd);if(gk){const b2=toP(e,'fieldPosition2X','fieldPosition2Y');if(b2){gk.ty=Math.max(30,Math.min(38,b2.y));gk.tx=e._sd==0?W-2:2}}}});
  // v27 body actions + VAR visuals from REAL events (positions of non-event players stay reconstructed)
  live.forEach(p=>{p.act=null});
  evs.forEach(e=>{const d=t-e.t;if(d<-.15||d>.7)return;const a=byName[(e.participants[0].athlete.displayName||'').trim()];const o2=e.participants[1]&&byName[(e.participants[1].athlete.displayName||'').trim()];
   if(a&&a.vis){if(/foul/.test(e._t)&&d>-.1&&d<.2)a.act='slide';else if(/handball/.test(e._t)&&d>-.1&&d<.6)a.act='handball';else if(/offside/.test(e._t)&&d>0&&d<.7)a.act='protest';else if(/header/.test(e._t)&&d>-.12&&d<.1)a.act='jump';else if(/^shot|^goal|penalty---scored/.test(e._t)&&d>-.1&&d<.1)a.act='strike'}
   if(o2&&o2.vis&&/foul/.test(e._t)&&d>0&&d<.5)o2.act='fall';
   if(/^shot-on-target|^goal|penalty---scored/.test(e._t)&&d>-.03&&d<.18){const gk2=live.find(q=>q.gk&&q.ti!=e._sd);if(gk2)gk2.act='dive'}});
  wallEv=null;evs.forEach(e=>{if(!/foul/.test(e._t)||t<e.t-.05||t>e.t+.5)return;const a=toP(e,'fieldPositionX','fieldPositionY');if(!a)return;const nearOwn=e._sd==0?a.x<30:a.x>W-30;if(nearOwn&&Math.abs(a.y-34)<24){wallEv=e;const gx=e._sd==0?0:W;const ang=Math.atan2(34-a.y,gx-a.x);const wx=a.x+Math.cos(ang)*9.15,wy=a.y+Math.sin(ang)*9.15;const px=-Math.sin(ang),py=Math.cos(ang);window._wd={ball:[+a.x.toFixed(1),+a.y.toFixed(1)],wall:[+wx.toFixed(1),+wy.toFixed(1)],gx,sd:e._sd,t:e.t};
    live.filter(q=>q.ti==e._sd&&!q.gk&&q!==byName[(e.participants[0].athlete.displayName||'').trim()]).map(q=>({q,d:Math.hypot(q.px-wx,q.py-wy)})).sort((u,v)=>u.d-v.d).slice(0,4).forEach((o4,i)=>{o4.q.tx=wx+px*(i-1.5)*.95;o4.q.ty=wy+py*(i-1.5)*.95;o4.q.act='protest'});
    const taker=e.participants[1]&&byName[(e.participants[1].athlete.displayName||'').trim()];if(taker&&taker.vis&&t>e.t+.1){taker.tx=a.x;taker.ty=a.y}}});
  varDef.visible=varAtt.visible=varBand.visible=varRing.visible=false;flagG.visible=flagG2.visible=false;
  if(vo){const a0=toP(vo,'fieldPositionX','fieldPositionY');const dir=vo._sd==0?1:-1;
   varDef.visible=varAtt.visible=varBand.visible=true;varDef.position.x=vLX;varBand.position.x=vLX;varAtt.position.x=a0.x-52.5;
   (vLi==1?flagG:flagG2).visible=true;
   // the deepest 3 defenders hold the line (reconstructed positions; the offside itself is the real event)
   live.filter(q=>q.ti!=vo._sd&&!q.gk).map(q=>({q,dd:q.base.x})).sort((u,v)=>u.dd-v.dd).slice(0,3).forEach((o3,i)=>{o3.q.tx=vLX+52.5;o3.q.ty=34+(i-1)*10});
   const act=byName[(vo.participants[0].athlete.displayName||'').trim()];if(act)act.tx=a0.x}
  {const vh=varEvs.find(e=>/handball/.test(e._t)&&t>e.t-.05&&t<e.t+.9);if(vh){const hp=byName[(vh.participants[0].athlete.displayName||'').trim()];if(hp&&hp.vis){varRing.visible=true;varRing.position.x=hp.mesh.position.x;varRing.position.z=hp.mesh.position.z}}}
  // goal celebration
  plays.forEach(p=>{if(!isGoal(p)||p._sd<0)return;const d=t-p.t;if(d>0.1&&d<0.8){const sc2=byName[(p.participants?.[0]?.athlete.displayName||'').trim()];const a=toP(p,'fieldPositionX','fieldPositionY');if(!a)return;const sx=a.x+(p._sd==0?6:-6),sy=a.y;if(sc2){sc2.cel=p.t+0.8}if(sc2&&sc2.vis){sc2.tx=sx;sc2.ty=sy>34?Math.min(sy,60):Math.max(sy,8)}live.filter(q=>q.ti==p._sd&&q!==sc2&&!q.gk).forEach((q,i)=>{if(i<6){q.tx=sx-(p._sd==0?1:-1)*(3+i);q.ty=sy+(i-3)*2}})}});
  // move
  live.forEach(p=>{if(jump||p.px==null){p.px=p.tx;p.py=p.ty}else{const k=1-Math.exp(-dt*(S.speedIdx>=3?6:3.2));const nx=p.px+(p.tx-p.px)*k,ny=p.py+(p.ty-p.py)*k;const sp=Math.hypot(nx-p.px,ny-p.py);const mx=11*dt*Math.max(1,SPEEDS[S.speedIdx]);const f=sp>mx?mx/sp:1;const mxp=p.px+(nx-p.px)*f,myp=p.py+(ny-p.py)*f;p.vx=mxp-p.px;p.vy=myp-p.py;p.px=mxp;p.py=myp}
   p.mesh.position.set(p.px-52.5,0,p.py-34);const v=Math.hypot(p.vx||0,p.vy||0)/Math.max(dt,.001);if(p.hm){const cel=p.cel&&t<p.cel;p.hm.setGait(p.act&&!cel?p.act:cel?'celebrate':v>6?'sprint':v>3?'jog':v>.8?'walk':'idle',Math.max(.6,v/4));p.hm.update(dt*Math.max(1,SPEEDS[S.speedIdx]>1?1.5:1))}else p.body.position.y=1.4+Math.abs(Math.sin(now*.012+P.indexOf(p)))*Math.min(.12,v*.012);
   if(v>.8)p.mesh.rotation.y=Math.atan2(p.vx,p.vy);else{p.mesh.rotation.y=Math.atan2(b.x-p.px,b.y-p.py)}
   {let dv=0;if(p.gk)evs.forEach(e=>{if(/^shot-on-target|^goal|penalty---scored/.test(e._t)&&e._sd!=p.ti){const d=t-e.t;if(d>-.03&&d<.18){const b2=toP(e,'fieldPosition2X','fieldPosition2Y');const sg=b2?Math.sign((b2.y>20&&b2.y<48?b2.y:34)-p.py)*Math.sign(Math.sin(p.mesh.rotation.y))||1:(hash(e.t)>.5?1:-1);const f=Math.max(0,Math.min(1,(d+.03)/.1));dv=Math.sin(Math.PI*Math.min(1,(d+.03)/.21))*sg;}}});p.mesh.rotation.z=dv*1.25;p.mesh.position.y=Math.abs(dv)*.7}
   {const dd=camera.position.distanceTo(p.mesh.position);const k=Math.max(.5,Math.min(1.6,dd/62));p.sp.scale.setScalar(k);p.sp.userData.nm.visible=dd<42;p.sp.position.y=0}});
  snap=false;
  // label de-overlap: stack colliding number labels upward (screen-space greedy, near first)
  {const vs2=live.filter(p=>p.mesh&&p.sp).map(p=>{const v=new T.Vector3(p.mesh.position.x,3.2,p.mesh.position.z).project(camera);return{p,x:v.x,y:v.y,d:camera.position.distanceTo(p.mesh.position)}}).sort((a,b)=>a.d-b.d);const placed=[];vs2.forEach(o=>{let k=0;for(let it=0;it<4;it++){const hit=placed.some(q=>Math.abs(q.x-o.x)<.055&&Math.abs(q.y+q.k*.06-(o.y+k*.06))<.05);if(!hit)break;k++}o.p.sp.position.y=k*.95;placed.push({x:o.x,y:o.y,k})})}
  // camera
  let tg;if(S.dbg=='ball'){tg=ball.position}else if(S.dbg=='ref'){tg=offs[0].m.position}else if(S.dbg=='gk'){const g9=P.filter(q=>q.gk&&(S.dbgT==null||q.ti==S.dbgT));tg=(g9[0]||P[0]).mesh.position}else if(S.cam=='ref'){tg=offs[0].m.position}else if(S.cam=='gk'){const g9=P.filter(q=>q.gk);let bg=g9[0]||P[0];g9.forEach(q=>{if(q.mesh.position.distanceTo(ball.position)<bg.mesh.position.distanceTo(ball.position))bg=q});tg=bg.mesh.position}else if(S.cam=='follow'&&S.sel!=null&&P[S.sel].vis){tg=P[S.sel].mesh.position}else{tg=ball.position}
  const want=S.cam=='top'?new T.Vector3(0,0,0):new T.Vector3(tg.x,1,tg.z);if(jump||S.dbg||S.camInit!==S.cam){S.tgt.copy(want);S.camPos.set(1e6,0,0);S.camInit=S.cam}else S.tgt.lerp(want,S.cam=='broadcast'?0.08:0.14);
  const asp=camera.aspect,pull=asp<1.4?Math.pow(1.4/asp,.55):1;{const zt=(vo||varEvs.some(e=>/handball/.test(e._t)&&t>e.t-.05&&t<e.t+.9))?.55:1;S.zk=(S.zk==null?1:S.zk)+(zt-(S.zk==null?1:S.zk))*Math.min(1,dt*3)}const R=S.rad*pull*(S.zk==null?1:S.zk);
  let cx=S.tgt.x+R*Math.cos(S.el)*Math.sin(S.az),cz=S.tgt.z+R*Math.cos(S.el)*Math.cos(S.az),cy=S.tgt.y+R*Math.sin(S.el);
  
  if(S.camPos.x>1e5)S.camPos.set(cx,cy,cz);else S.camPos.lerp(new T.Vector3(cx,cy,cz),.14);camera.position.copy(S.camPos);if(now<shakeUntil){const sd=(shakeUntil-now)/1300,sh=sd*sd*.9;camera.position.x+=Math.sin(now*.061)*sh;camera.position.y+=Math.cos(now*.053)*sh*.6}camera.lookAt(S.tgt);
  renderer.render(scene,camera)}
 const S3=S;if(window._m3dResume!=null){S.t=window._m3dResume=='live'?maxT:window._m3dResume;window._m3dResume=null}window._m3d={P,S,offs,refArm,plays,maxT,wp,teams,wave:()=>{waveStart=performance.now();waveUntil=waveStart+4500;waveActive=true}};snap=true;raf=requestAnimationFrame(frame);preset();
 // live refresh for in-progress matches
 if(state=='in'){const iv=setInterval(async()=>{if(!document.getElementById('m3d')){clearInterval(iv);return}
  try{const id=(location.hash.match(/m(\d+)/)||[])[1];const lg=window.__lg();if(!id||!lg)return;
   const u=`https://site.api.espn.com/apis/site/v2/sports/soccer/${lg}/summary?event=${id}`;let d=null;for(const x of [u,u.replace('site.api','site.web.api')]){try{const r=await fetch(x);if(r.ok){d=await r.json();break}}catch(e){}}
   if(!d)return;const n1=(d.commentary||[]).length,n0=(s.commentary||[]).length;
   if(n1>n0){const atEnd=S3.t>=maxT-0.5||true;const keep={cam:S3.cam};window._pvSummary=d;window._m3dResume=atEnd?'live':S3.t;clearInterval(iv);cancelAnimationFrame(raf);window.removeEventListener('resize',rs_);renderer.dispose();ov.remove();window.open3D()}
  }catch(e){}},30000)}
}
})();

/* cards 210-213 tables and renderers (moved from data.js, 2026-12-15) */
window.AD={"Lecce":[11,13,17],"Genoa":[14,15,22],"Atalanta":[11,19,24],"Parma":[12,9,21],"Nottingham Forest":[14,13,18],"Brighton & Hove Albion":[14,26,10],"Arsenal":[13,20,11],"Manchester City":[14,27,17],"Lazio":[12,29,11],"Osasuna":[11,13,21],"Elche":[13,14,22],"Internazionale":[13,35,18],"Racing Santander":[15,24,35],"Deportivo":[13,17,21],"Athletic Club":[14,25,14],"Real Madrid":[16,39,14],"Hull City":[14,19,14],"AFC Bournemouth":[14,20,17],"Fulham":[13,13,15],"Udinese":[11,9,21],"Fiorentina":[12,18,24],"Rayo Vallecano":[12,14,21],"Levante":[13,16,24],"Como":[13,21,11],"Juventus":[14,23,15],"Alavés":[14,21,20],"Brentford":[14,26,13],"Newcastle United":[12,16,12],"Everton":[14,16,19],"Tottenham Hotspur":[13,13,12],"Ipswich Town":[14,18,28],"Getafe":[11,6,20],"Atlético Madrid":[16,35,20],"Real Sociedad":[14,23,32],"Málaga":[13,11,30],"Bologna":[12,18,13],"AS Roma":[11,30,12],"Espanyol":[15,16,16],"Barcelona":[14,55,16],"Villarreal":[13,20,17],"Celta Vigo":[12,11,15],"Valencia":[15,13,21],"Real Betis":[13,24,21],"Manchester United":[14,18,30],"Aston Villa":[13,21,22],"Sassuolo":[14,17,33],"Liverpool":[14,21,15],"Sevilla":[13,23,20],"Sunderland":[14,10,21],"Coventry City":[12,11,23],"Venezia":[13,9,23],"Frosinone":[13,27,23],"Monza":[13,18,29],"Crystal Palace":[14,18,35],"AC Milan":[14,30,14],"Chelsea":[13,24,22],"Torino":[11,13,19],"Napoli":[14,19,15],"Cagliari":[12,10,17],"Leeds United":[13,15,11],"Troyes":[13,12,24],"Lyon":[12,19,11],"Toulouse":[12,19,18],"Paris Saint-Germain":[12,27,12],"Strasbourg":[13,21,26],"Lorient":[12,12,9],"Stade Rennais":[13,28,28],"Brest":[12,21,16],"Paris FC":[13,21,11],"Le Mans":[13,17,22],"AS Monaco":[13,19,14],"Angers":[13,12,30],"Marseille":[13,27,17],"Nice":[13,21,17],"Lille":[12,15,11],"AJ Auxerre":[13,15,28],"Lens":[13,23,19],"Le Havre AC":[13,12,28],"SV Elversberg":[12,22,26],"VfB Stuttgart":[12,19,22],"Schalke 04":[12,6,20],"Borussia Dortmund":[12,19,9],"1. FC Union Berlin":[12,10,30],"Hamburg SV":[12,12,25],"FC Augsburg":[12,29,21],"FC Cologne":[12,16,17],"Eintracht Frankfurt":[12,20,23],"Werder Bremen":[12,25,20],"SC Freiburg":[12,24,13],"TSG Hoffenheim":[12,17,23],"Bayer Leverkusen":[12,29,19],"Borussia Mönchengladbach":[12,16,32],"RB Leipzig":[12,35,19],"Mainz":[12,24,24],"Bayern Munich":[12,31,10],"SC Paderborn 07":[12,16,17]};
window.mkAD=function(card,hn,an,s,gh,ga){
 const D=window.AD||{};
 const rows=Object.keys(D).map(k=>({t:k,m:D[k][0],gf:D[k][1],ga:D[k][2]})).filter(o=>o.m>=8);
 if(rows.length<20)return;
 rows.forEach(o=>{o.f=o.gf/o.m;o.a=o.ga/o.m;});
 const gm=rows.reduce((a,o)=>a+o.m,0);
 const gpm=rows.reduce((a,o)=>a+o.gf,0)/gm, capm=rows.reduce((a,o)=>a+o.ga,0)/gm;
 const both=rows.filter(o=>o.f>=gpm&&o.a<=capm);
 const atk=rows.filter(o=>o.f>=gpm&&o.a>capm);
 const dfn=rows.filter(o=>o.f<gpm&&o.a<=capm);
 const weak=rows.filter(o=>o.f<gpm&&o.a>capm);
 const fmt=x=>x.toFixed(2);
 const tbl=(label,list)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">بيسجل</th><th style="white-space:nowrap">بيستقبل</th></tr>`+
  list.map(o=>`<tr${(o.t===hn||o.t===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o.t}</bdi></td><td dir="ltr" style="white-space:nowrap">${fmt(o.f)}</td><td dir="ltr" style="white-space:nowrap">${fmt(o.a)}</td></tr>`).join('')+`</table>`;
 const best=both.slice().sort((x,y)=>(y.f-y.a)-(x.f-x.a)||y.f-x.f).slice(0,5);
 const leaky=atk.slice().sort((x,y)=>y.f-x.f).slice(0,5);
 const topF=rows.slice().sort((x,y)=>y.f-x.f)[0];
 const lowA=rows.slice().sort((x,y)=>x.a-y.a)[0];
 const one=k=>{const o=rows.find(r=>r.t===k);if(!o)return '';const g=o.f>=gpm&&o.a<=capm?'قوي في الاتنين':o.f>=gpm?'هجوم عالي ودفاع مفتوح':o.a<=capm?'دفاع محترم وهجوم قليل':'ضعيف في الاتنين';return `بيسجل <b dir="ltr">${fmt(o.f)}</b> وبيستقبل <b dir="ltr">${fmt(o.a)}</b> في الماتش (${g})`;};
 const mline=(!one(hn)&&!one(an))?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">في السامبل: <b>${hn}</b> ${one(hn)||'مش في الجدول'}؛ و<b>${an}</b> ${one(an)||'مش في الجدول'}.</div>`;
 card('⚖️ الهجوم والدفاع: مين بيسجل ومين بيستقبل',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${rows.length}</b> فريق في السامبل، متوسط اللي بيسجلوه <b dir="ltr">${fmt(gpm)}</b> هدف والمتوسط اللي بيدخل مرماهم <b dir="ltr">${fmt(capm)}</b> لكل ماتش. على الخطين دول: <b dir="ltr">${both.length}</b> فريق قوي في الاتنين، <b dir="ltr">${atk.length}</b> هجومهم أقوى من دفاعهم، <b dir="ltr">${dfn.length}</b> دفاعهم أقوى من هجومهم، و<b dir="ltr">${weak.length}</b> الاتنين ضعيفين. أعلى تسجيل <bdi>${topF.t}</bdi> بـ <b dir="ltr">${fmt(topF.f)}</b> هدف في الماتش، وأقل استقبال <bdi>${lowA.t}</bdi> بـ <b dir="ltr">${fmt(lowA.a)}</b>.</div>`+
  tbl('أقوى 5 في الاتنين (أكبر فرق بين اللي بيسجلوه واللي بيدخل):',best)+
  tbl('أخطر 5: هجوم عالي ودفاع مفتوح:',leaky)+
  mline+
  `<div class="mut" style="font-size:11px;line-height:1.7">الأرقام من أهداف الماتشات الرسمية في السامبل لكل ماتش-فريق، مش تقديرات. الفرق اللي لعبت 8 ماتشات على الأقل بس داخلة، والسامبل مش الموسم كامل.</div>`);
};
window.LATE={"Real Madrid":[16,37,31,6],"Ipswich Town":[14,12,6,6],"Deportivo":[13,16,11,3],"Hamburg SV":[12,16,11,3],"Werder Bremen":[12,19,14,6],"Internazionale":[13,30,26,5],"AS Roma":[11,24,20,7],"Leeds United":[13,20,16,3],"Le Mans":[13,15,11,3],"Liverpool":[14,25,22,3],"Chelsea":[13,19,16,5],"Bayer Leverkusen":[12,25,22,4],"Hull City":[14,21,19,2],"Como":[13,26,24,2],"Brentford":[14,22,20,5],"Real Sociedad":[14,18,16,2],"Stade Rennais":[13,20,18,7],"Paris FC":[13,24,22,3],"SV Elversberg":[12,16,14,3],"Mainz":[12,16,14,7],"Nottingham Forest":[14,14,13,1],"Levante":[13,10,9,4],"Alavés":[14,19,18,7],"Everton":[14,18,17,2],"Tottenham Hotspur":[13,17,16,4],"Atlético Madrid":[16,34,33,6],"Bologna":[12,22,21,2],"Villarreal":[13,18,17,4],"Sevilla":[13,21,20,3],"Lyon":[12,23,22,2],"Paris Saint-Germain":[12,29,28,3],"Brest":[12,18,17,3],"Borussia Dortmund":[12,27,26,3],"RB Leipzig":[12,22,21,6],"Lecce":[11,13,13,1],"Parma":[12,8,8,1],"Manchester City":[14,27,27,1],"Lazio":[12,30,30,3],"Osasuna":[11,12,12,2],"Racing Santander":[15,20,20,1],"Udinese":[11,9,9,0],"Juventus":[14,24,24,4],"Getafe":[11,11,11,1],"Celta Vigo":[12,11,11,2],"Manchester United":[14,11,11,5],"Sassuolo":[14,9,9,3],"Coventry City":[12,12,12,1],"Venezia":[13,10,10,1],"Monza":[13,10,10,2],"Torino":[11,9,9,2],"Cagliari":[12,13,13,0],"Troyes":[13,11,11,2],"Strasbourg":[13,13,13,4],"Lorient":[12,19,19,1],"AS Monaco":[13,23,23,2],"Marseille":[13,24,24,4],"AJ Auxerre":[13,12,12,0],"Schalke 04":[12,7,7,1],"FC Cologne":[12,13,13,2],"SC Paderborn 07":[12,13,13,2],"Brighton & Hove Albion":[14,24,25,3],"Rayo Vallecano":[12,16,17,0],"Newcastle United":[12,19,20,1],"Málaga":[13,4,5,1],"Barcelona":[14,39,40,3],"Real Betis":[13,24,25,4],"Angers":[13,8,9,0],"Nice":[13,20,21,1],"Lille":[12,19,20,2],"Lens":[13,17,18,1],"VfB Stuttgart":[12,14,15,1],"1. FC Union Berlin":[12,7,8,2],"Eintracht Frankfurt":[12,19,20,1],"Genoa":[14,17,19,1],"Atalanta":[11,12,14,1],"Arsenal":[13,28,30,1],"Athletic Club":[14,23,25,3],"Valencia":[15,16,18,0],"Aston Villa":[13,19,21,1],"Sunderland":[14,12,14,0],"Frosinone":[13,21,23,1],"AC Milan":[14,33,35,1],"Toulouse":[12,17,19,1],"Le Havre AC":[13,5,7,4],"SC Freiburg":[12,24,26,1],"TSG Hoffenheim":[12,13,15,2],"Bayern Munich":[12,26,28,2],"Elche":[13,10,13,0],"Fiorentina":[12,11,14,2],"Napoli":[14,19,22,2],"Borussia Mönchengladbach":[12,5,9,1],"AFC Bournemouth":[14,22,27,1],"Fulham":[13,13,18,0],"Espanyol":[15,17,22,1],"FC Augsburg":[12,18,23,5],"Crystal Palace":[14,8,14,3]};
window.LATEX=[1878,237,200,76,1706,1704];
window.mkLATE=function(card,hn,an,s,gh,ga){
 const D=window.LATE||{}, X=window.LATEX||[];
 const rows=Object.keys(D).map(k=>({t:k,m:D[k][0],p:D[k][1],q:D[k][2],lg:D[k][3]})).filter(o=>o.m>=8);
 if(rows.length<20||X.length!==6)return;
 rows.forEach(o=>{o.d=o.q-o.p;});
 const down=rows.slice().sort((a,b)=>a.d-b.d||b.p-a.p).slice(0,5);
 const up=rows.slice().sort((a,b)=>b.d-a.d||a.p-b.p).slice(0,5);
 const tbl=(label,list)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">دلوقتي</th><th style="white-space:nowrap">بدون 86+</th></tr>`+
  list.map(o=>`<tr${(o.t===hn||o.t===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o.t}</bdi></td><td dir="ltr" style="white-space:nowrap">${o.p}</td><td dir="ltr" style="white-space:nowrap">${o.q}</td></tr>`).join('')+`</table>`;
 const one=k=>{const o=rows.find(r=>r.t===k);if(!o)return '';const d=o.d;return `${o.p} نقطة بقت <b dir="ltr">${o.q}</b> (${d===0?'مفيش فرق':(d>0?'+'+d:d)}) وسجل <b dir="ltr">${o.lg}</b> هدف بعد الدقيقة 85`;};
 const mline=(!one(hn)&&!one(an))?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">في السامبل: <b>${hn}</b> ${one(hn)||'مش في الجدول'}؛ و<b>${an}</b> ${one(an)||'مش في الجدول'}.</div>`;
 card('🕐 لو الأهداف المتأخرة اتشالت: مين بيكسب ومين بيخسر',
  `<div style="font-size:14px;line-height:1.95">من <b dir="ltr">${X[0]}</b> هدف في السامبل، <b dir="ltr">${X[1]}</b> اتسجلوا بعد الدقيقة 85 (<b>${(X[1]/X[0]*100).toFixed(1)}%</b>) في <b dir="ltr">${X[2]}</b> ماتش من <b dir="ltr">617</b>. لو شيلناهم وأعدنا حساب الجدول، <b dir="ltr">${X[3]}</b> ماتش نتيجته كانت هتتغير، وإجمالي نقاط الفرق بينزل من <b dir="ltr">${X[4]}</b> لـ <b dir="ltr">${X[5]}</b> (التعادل بيدي نقطة لكل فريق مش 3).</div>`+
  tbl('أكتر 5 بيخسروا نقاط من الأهداف المتأخرة:',down)+
  tbl('أكتر 5 بيكسبوا نقاط من الأهداف المتأخرة:',up)+
  mline+
  `<div class="mut" style="font-size:11px;line-height:1.7">دي حسابات افتراضية (لو) على أهداف رسمية بتوقيتاتها، مش نتايج حقيقية. الدقيقة 86 وماليها داخلة والوقت بدل الضايع محسوب. الفرق اللي لعبت 8 ماتشات على الأقل بس داخلة، والسامبل مش الموسم كامل.</div>`);
};
window.COL={"Lecce":[11,1],"Genoa":[14,4],"Atalanta":[11,2],"Parma":[12,4],"Nottingham Forest":[14,1],"Brighton & Hove Albion":[14,3],"Arsenal":[13,0],"Manchester City":[14,0],"Lazio":[12,2],"Osasuna":[11,2],"Elche":[13,5],"Internazionale":[13,4],"Racing Santander":[15,7],"Deportivo":[13,2],"Athletic Club":[14,2],"Real Madrid":[16,1],"Hull City":[14,2],"AFC Bournemouth":[14,2],"Fulham":[13,1],"Udinese":[11,2],"Fiorentina":[12,5],"Rayo Vallecano":[12,2],"Levante":[13,0],"Como":[13,1],"Juventus":[14,1],"Alavés":[14,1],"Brentford":[14,1],"Newcastle United":[12,0],"Everton":[14,1],"Tottenham Hotspur":[13,1],"Ipswich Town":[14,4],"Getafe":[11,2],"Atlético Madrid":[16,2],"Real Sociedad":[14,6],"Málaga":[13,6],"Bologna":[12,0],"AS Roma":[11,0],"Espanyol":[15,1],"Barcelona":[14,2],"Villarreal":[13,2],"Celta Vigo":[12,1],"Valencia":[15,3],"Real Betis":[13,4],"Manchester United":[14,4],"Aston Villa":[13,3],"Sassuolo":[14,5],"Liverpool":[14,2],"Sevilla":[13,3],"Sunderland":[14,0],"Coventry City":[12,4],"Venezia":[13,4],"Frosinone":[13,5],"Monza":[13,4],"Crystal Palace":[14,5],"AC Milan":[14,1],"Chelsea":[13,3],"Torino":[11,3],"Napoli":[14,2],"Cagliari":[12,2],"Leeds United":[13,1],"Troyes":[13,3],"Lyon":[12,0],"Toulouse":[12,3],"Paris Saint-Germain":[12,0],"Strasbourg":[13,5],"Lorient":[12,1],"Stade Rennais":[13,1],"Brest":[12,2],"Paris FC":[13,0],"Le Mans":[13,3],"AS Monaco":[13,1],"Angers":[13,5],"Marseille":[13,2],"Nice":[13,2],"Lille":[12,1],"AJ Auxerre":[13,5],"Lens":[13,1],"Le Havre AC":[13,3],"SV Elversberg":[12,3],"VfB Stuttgart":[12,2],"Schalke 04":[12,1],"Borussia Dortmund":[12,2],"1. FC Union Berlin":[12,4],"Hamburg SV":[12,4],"FC Augsburg":[12,3],"FC Cologne":[12,1],"Eintracht Frankfurt":[12,2],"Werder Bremen":[12,2],"SC Freiburg":[12,0],"TSG Hoffenheim":[12,2],"Bayer Leverkusen":[12,5],"Borussia Mönchengladbach":[12,3],"RB Leipzig":[12,2],"Mainz":[12,1],"Bayern Munich":[12,0],"SC Paderborn 07":[12,3]};
window.COLX=[222,178,26,18];
window.mkCOL=function(card,hn,an,s,gh,ga){
 const D=window.COL||{}, X=window.COLX||[];
 const rows=Object.keys(D).map(k=>({t:k,m:D[k][0],b:D[k][1]})).filter(o=>o.m>=8);
 if(rows.length<20||X.length!==4)return;
 rows.forEach(o=>{o.pc=o.b/o.m*100;});
 const most=rows.slice().sort((a,b)=>b.b-a.b||a.m-b.m).slice(0,5);
 const none=rows.filter(o=>o.b===0).slice(0,5);
 const tbl=(label,list)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">مرات</th><th style="white-space:nowrap">نسبة</th></tr>`+
  list.map(o=>`<tr${(o.t===hn||o.t===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o.t}</bdi></td><td dir="ltr" style="white-space:nowrap">${o.b}/${o.m}</td><td dir="ltr" style="white-space:nowrap">${Math.round(o.pc)}%</td></tr>`).join('')+`</table>`;
 const one=k=>{const o=rows.find(r=>r.t===k);if(!o)return '';return `اكل <b dir="ltr">${o.b}</b> في <b dir="ltr">${o.m}</b> ماتش (<b>${Math.round(o.pc)}%</b>)`;};
 const mline=(!one(hn)&&!one(an))?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">في السامبل: <b>${hn}</b> ${one(hn)||'مش في الجدول'}؛ و<b>${an}</b> ${one(an)||'مش في الجدول'}.</div>`;
 card('💥 الانهيار: مين بياكل هدفين ورا بعض في 10 دقايق',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${X[0]}</b> من <b dir="ltr">1234</b> ماتش-فريق (<b>${(X[0]/1234*100).toFixed(0)}%</b>) الفريق دخل عليه هدفين في 10 دقايق أو أقل. من الـ<b dir="ltr">${X[0]}</b> دول، <b dir="ltr">${X[1]}</b> خسروا الماتش (<b>${Math.round(X[1]/X[0]*100)}%</b>)، و<b dir="ltr">${X[2]}</b> تعادلوا، و<b dir="ltr">${X[3]}</b> كسبوا رغم الانهيار.</div>`+
  tbl('أكتر 5 بيدخل عليهم هدفين ورا بعض:',most)+
  tbl('فرق ماعمرها ما اكلت هدفين في 10 دقايق ('+rows.filter(o=>o.b===0).length+' فريق، منهم):',none)+
  mline+
  `<div class="mut" style="font-size:11px;line-height:1.7">الانهيار هنا يعني هدفين داخلين في 10 دقايق أو أقل من بعض، بالدقايق الرسمية للأهداف. الفرق اللي لعبت 8 ماتشات على الأقل بس داخلة، والسامبل مش الموسم كامل.</div>`);
};
window.PBOOK={"Pablo Ramon":["Racing Santander",4,0],"Jorge Salinas":["Racing Santander",5,0],"Kialonda Gaspar":["Lecce",4,1],"Vitaliy Mykolenko":["Everton",4,0],"Iñigo Vicente":["Racing Santander",4,0],"Warmed Omari":["Hamburg SV",4,0],"Andrey Santos":["Manchester United",3,0],"Jacopo Fazzini":["Cagliari",3,0],"Jesper Karlström":["Udinese",3,0],"Alessandro Marcandalli":["Genoa",3,0],"Felix Uduokhai":["1. FC Union Berlin",3,1],"Maxima Goffi":["Lille",3,0],"Harold Voyer":["Le Mans",3,0],"Atakan Karazor":["VfB Stuttgart",3,0],"Paul Okon-Engstler":["FC Cologne",3,0],"Enrique Salas":["Sevilla",3,1],"Cristian Cásseres Jr.":["Toulouse",3,0],"Gabriel Suazo":["Sevilla",3,0],"Renato Veiga":["Villarreal",4,0],"Carlos Dotor":["Málaga",3,0],"Matìas Soulè":["AS Roma",3,0],"Wesley Fofana":["Chelsea",3,0],"Amadou Haidara":["Lens",3,0],"Ethan Ampadu":["Leeds United",4,0],"Pape Gueye":["Villarreal",3,1],"Ibrahima Konaté":["Real Madrid",5,0],"Yeremay Hernández":["Deportivo",3,0],"Ronald Araujo":["Liverpool",4,0],"Branco van den Boomen":["Angers",3,0],"Lucien Agoumé":["Sevilla",4,0],"Sofiane Diop":["Nice",3,0],"Fabian Schär":["Newcastle United",3,0],"Gonzalo Villar":["Elche",3,0],"Jobe Bellingham":["Borussia Dortmund",3,0],"Mariano Díaz":["Alavés",3,0],"Marcos Llorente":["Atlético Madrid",3,0],"Micky van de Ven":["Tottenham Hotspur",4,0],"Ezequiel Fernández":["Bayer Leverkusen",3,0],"Mamadou Sarr":["Real Sociedad",3,0],"Jahmai Simpson-Pusey":["FC Cologne",3,0],"Carlos Puga":["Málaga",4,0],"Danilo Veiga":["Lecce",5,0],"Brennan Johnson":["Everton",3,0],"Oliver McBurnie":["Hull City",4,0],"Juan Foyth":["Villarreal",3,0],"Bradley Locko":["Brest",3,0],"Omar El Hilali":["Espanyol",2,2],"Junior Firpo":["Real Betis",3,0],"Nobel Mendy":["Hull City",4,0],"Héctor Bellerín":["Real Betis",3,0],"Virgil van Dijk":["Liverpool",3,0],"Gnangoro Bouare Samake":["Rayo Vallecano",3,0],"Ahmed Touba":["Le Havre AC",3,0],"Marcus Tavernier":["AFC Bournemouth",4,0],"Jon Moncayola":["Osasuna",4,0],"Olivier Deman":["Werder Bremen",4,0],"Hamari Traoré":["Paris FC",4,0],"Alexandre Alemão":["Rayo Vallecano",3,0],"Yuri Berchiche":["Athletic Club",3,1],"Lamine Yamal":["Barcelona",4,0],"Fatawu Issahaku":["Ipswich Town",4,1],"Josh King":["Fulham",3,0],"Pathé Ciss":["Rayo Vallecano",4,0],"Fermín López":["Barcelona",4,1],"Ángel Pérez":["Alavés",3,1],"Alex Scott":["AFC Bournemouth",3,0],"Linton Maina":["FC Cologne",3,0],"Calvin Bassey":["Fulham",4,0],"Hennes Behrens":["FC Augsburg",3,0],"Konrad Laimer":["Bayern Munich",3,0],"Juan Iglesias":["Sevilla",3,0],"Matt Crooks":["Hull City",7,0],"Iñigo Ruiz de Galarreta":["Athletic Club",5,0],"Jean-Victor Makengo":["Lorient",3,0],"Murillo":["Nottingham Forest",4,0],"Alexandre Lauray":["Le Mans",4,0],"Philipp Sander":["Borussia Mönchengladbach",3,0],"Unai López":["Rayo Vallecano",5,0],"Emiliano Buendía":["Aston Villa",3,0],"Bruno Fernandes":["Manchester United",3,0],"Maxime López":["Paris FC",3,0],"Kamory Doumbia":["Brest",4,0],"Morten Hjulmand":["Atlético Madrid",3,0],"Jan Paul van Hecke":["Tottenham Hotspur",3,0],"Yéremy Pino":["Crystal Palace",6,0],"Nicolò Barella":["Internazionale",3,0],"Jefferson Lerma":["Crystal Palace",3,0],"Nicolás Capaldo":["Hamburg SV",3,0],"Morgan Rogers":["Chelsea",3,0],"Neil El Aynaoui":["RB Leipzig",3,0],"Alexis Mac Allister":["Liverpool",5,0],"Antonio Raimondo":["Frosinone",3,0],"Antoine Mille":["Troyes",3,0],"Carlos Augusto":["Internazionale",4,0],"Adrien Truffert":["AFC Bournemouth",4,0],"Abel Bretones":["Osasuna",3,0],"Pape Diop":["Strasbourg",3,0],"Matías Moreno":["Venezia",3,0],"Janik Haberer":["1. FC Union Berlin",4,0],"Marc Pubill":["Atlético Madrid",5,0],"Tommaso Pobega":["Bologna",4,0],"Jayden Bogle":["Leeds United",5,0],"Maurits Kjaergaard":["Lille",3,0],"Éderson":["Atalanta",3,0],"Alejandro Catena":["Osasuna",3,1],"Jon Aramburu":["Real Sociedad",4,0],"Mohamed Amoura":["Nice",3,0],"Koni De Winter":["AC Milan",3,0],"Ola Aina":["Nottingham Forest",3,0],"Rafa Marín":["Napoli",3,0],"Amar Dedic":["Newcastle United",3,1],"Isaac Romero":["Sevilla",4,0],"Jeff Chabot":["VfB Stuttgart",3,0],"Enrico Del Prato":["Parma",4,0],"Anthony Oyono":["Frosinone",3,0],"Tom Krauss":["FC Cologne",3,0],"Bradley Barcola":["Liverpool",5,1],"Julio Enciso":["Ipswich Town",4,0],"Pascal Gross":["Brighton & Hove Albion",4,0],"Marten de Roon":["AS Roma",3,0],"António Silva":["AFC Bournemouth",4,0],"Noa Boissé":["Le Mans",4,0],"Kevin Diks":["Borussia Mönchengladbach",4,0],"Zé Pedro":["Cagliari",3,0],"Elliot Anderson":["Manchester City",3,0],"Rayan Bamba":["Le Mans",4,0],"Dani Raba":["Valencia",3,0],"Dermane Karim":["Troyes",3,0],"Maxim De Cuyper":["Brighton & Hove Albion",4,0],"Yoane Wissa":["Newcastle United",4,0],"Zento Uno":["Borussia Mönchengladbach",3,0],"Vanderson":["AS Monaco",5,0],"Leonardo Colombo":["Monza",3,0],"Liam Delap":["Nottingham Forest",5,0],"Mariano Troilo":["Parma",3,0],"Elias Baum":["FC Augsburg",3,1],"Jhon Lucumí":["Juventus",3,0],"João Gomes":["Aston Villa",4,1],"Lorenzo Amatucci":["Deportivo",3,1],"Gvidas Gineitis":["Torino",3,0],"Luca Koleosho":["Paris FC",4,0],"Víctor Muñoz":["Liverpool",3,0],"Adrien Thomasson":["Stade Rennais",4,1],"Enrique Perez":["Venezia",4,0],"Aïssa Mandi":["Levante",3,0],"Ibrahim Maza":["Bayer Leverkusen",3,0],"Waldemar Anton":["Borussia Dortmund",3,0],"Raphael Onyedika":["Eintracht Frankfurt",4,0],"Radu Dragusin":["Fiorentina",3,0],"Eddy Kouadio":["Monza",4,0],"Hasan Kurucay":["Schalke 04",3,0],"Felix Keidel":["SV Elversberg",3,0],"Igor Zubeldia":["Real Sociedad",5,0],"Sergio Camello":["Rayo Vallecano",3,0],"Guido Rodríguez":["Valencia",5,0],"Javi Rueda":["Celta Vigo",4,0],"Dani Requena":["Levante",3,0],"Felix Nmecha":["Borussia Dortmund",4,0],"Ludovic Ajorque":["Brest",5,0],"Dan Burn":["Newcastle United",3,0],"Olivier Boscagli":["Brighton & Hove Albion",5,0],"Shafiq Nandja":["Hamburg SV",3,0],"Zeno Van Den Bosch":["1. FC Union Berlin",5,0],"Igor Matanovic":["SC Freiburg",3,0],"Lisandro Martínez":["Manchester United",3,1],"Pierre Lees-Melou":["Paris FC",3,0],"Alessandro Deiola":["Cagliari",4,0],"Anthony Rouault":["Stade Rennais",3,0],"Noah Cadiou":["Lorient",3,0],"Pablo Maffeo":["Valencia",4,0],"Yangel Herrera":["Real Sociedad",3,0],"Elye Wahi":["Nice",4,0],"Cole Palmer":["Chelsea",4,1],"Shea Charles":["Fulham",3,0],"Iker Luque":["Racing Santander",3,0],"Javier Guerra":["Valencia",3,0],"Florian Thauvin":["Lens",5,0],"Jude Bellingham":["Real Madrid",3,1],"Tyler Adams":["AFC Bournemouth",4,0],"Trai Hume":["Sunderland",3,0],"Adam Wharton":["Crystal Palace",3,0],"Abde Rebbach":["Alavés",4,0],"Federico Bernardeschi":["Bologna",3,0],"Nilson Angulo":["Sunderland",3,0],"Adam Smith":["AFC Bournemouth",4,0],"Dayot Upamecano":["Bayern Munich",3,0],"Mattia Zaccagni":["Lazio",3,0],"Harry Maguire":["Manchester United",5,0],"Ilario Monterisi":["Frosinone",4,0],"Beñat Gerenabarrena":["Athletic Club",6,0],"José María Giménez":["Atlético Madrid",3,0],"Matty Cash":["Aston Villa",6,0],"Nemanja Gudelj":["Getafe",3,0],"Ransford-Yeboah Königsdörffer":["Mainz",3,0],"Shuto Machino":["Borussia Mönchengladbach",4,0],"Joel Schingtienne":["Venezia",3,0],"Przemyslaw Frankowski":["Stade Rennais",3,0],"Kristoffer Ajer":["Brentford",3,0],"Clemens Riedel":["Espanyol",5,0],"Nico González":["Newcastle United",3,0],"Yoel Lago":["Celta Vigo",4,0],"Lamine Camara":["AS Monaco",3,0],"Juan Jesus":["Venezia",3,0],"Federico Redondo":["Elche",4,1],"Leo Østigard":["Genoa",4,0],"Alvaro Mantilla":["Racing Santander",3,0],"Wouter Burger":["TSG Hoffenheim",4,0],"Stefan Posch":["Mainz",3,1],"Johnny Cardoso":["Atlético Madrid",3,0],"Facundo Medina":["Bayer Leverkusen",4,0],"Chema Andrés":["VfB Stuttgart",5,0],"Aurélien Tchouaméni":["Real Madrid",3,1],"Santiago Mouriño":["Villarreal",3,0],"Cala":["Espanyol",3,0],"Strahinja Pavlovic":["AC Milan",3,0],"Juan Rodríguez":["Cagliari",3,0],"Jon Guridi":["Sevilla",3,0],"Chupete":["Málaga",3,0],"Niko Sigur":["Toulouse",5,0],"Johan Mojica":["Getafe",3,0],"Lorenzo Lucchesi":["Monza",3,1],"Adrián de la Fuente":["Levante",3,0],"Vitaly Janelt":["Brentford",5,1],"Elliot Stroud":["Hull City",3,0],"Andrés Castrín":["Sevilla",3,0],"João Cancelo":["Barcelona",3,0],"Maximilian Mittelstädt":["VfB Stuttgart",3,0],"Conor Gallagher":["Tottenham Hotspur",3,0],"Phillipp Mwene":["Mainz",5,0],"Romain Perraud":["Lille",3,0],"Aleksandr Golovin":["AS Monaco",3,0],"Issa Diop":["Ipswich Town",3,0],"Urko Gonzalez":["Espanyol",3,0],"Rayan Mandengue":["AJ Auxerre",3,0],"Philipp Lienhart":["SC Freiburg",3,0],"Tajon Buchanan":["Villarreal",3,0],"Costinha":["Brighton & Hove Albion",3,1],"Kévin Danois":["AJ Auxerre",3,0],"Álex Baena":["Atlético Madrid",4,0],"Gabriele Bracaglia":["Frosinone",5,0],"Youssouf Ndayishimiye":["Nice",4,0],"Roger Hinojo":["Espanyol",5,0],"Jon Martín":["Real Sociedad",3,0],"James Garner":["Everton",4,0],"Harrison Armstrong":["Everton",3,0],"Mohamed Abdelmoneim":["Nice",3,0],"Mateus Fernandes":["Tottenham Hotspur",3,0],"Kylian Mbappé":["Real Madrid",3,0],"Michel Diaz":["Troyes",5,0],"Leonardo Balerdi":["AS Roma",3,0],"Anan Khalaili":["Crystal Palace",4,0],"Edu Expósito":["Espanyol",4,0],"Ousmane Camara":["Angers",3,0],"Mario Martín":["Getafe",4,1],"Názinho":["AS Monaco",3,0],"Lasse Günther":["SV Elversberg",3,0],"Leon Avdullahu":["TSG Hoffenheim",3,0],"Giacomo Quagliata":["Deportivo",3,0],"Andrea Carboni":["Monza",3,0],"Luca Ranieri":["Fiorentina",3,0],"Pepelu":["Valencia",4,0],"Pablo Ibáñez":["Alavés",3,0],"Santi Comesaña":["Villarreal",4,0],"Antonio Blanco":["Alavés",3,0],"Brooke Norton-Cuffy":["Hull City",3,0],"Simon Sohm":["Venezia",4,0],"Javier Morcillo":["Elche",3,0],"Jacob Ramsey":["Newcastle United",4,1],"Sasa Lukic":["Ipswich Town",4,0],"Ramón Terrats":["Getafe",4,0],"Aleix García":["Bayer Leverkusen",3,0],"Noni Madueke":["Arsenal",3,0],"Lassine Sinayoko":["Paris FC",3,0],"Eduardo Camavinga":["Real Madrid",3,0],"Igor Thiago":["Brentford",4,1],"Ryan Christie":["AFC Bournemouth",3,0],"Milos Kerkez":["Liverpool",3,0],"Yassir Zabiri":["Racing Santander",4,0],"Lucas Gourna-Douath":["Hull City",4,0],"James McAtee":["Nottingham Forest",4,0],"Johan Vásquez":["Genoa",3,1],"Gessime Yassine":["Strasbourg",4,0],"Pedro Neto":["Chelsea",4,0]};
window.mkBOOK=function(card,hn,an,s,gh,ga){
 const D=window.PBOOK||{};
 const rows=Object.keys(D).map(k=>({n:k,t:D[k][0],y:D[k][1],r:D[k][2]})).filter(o=>o.y>=3||o.r>=2);
 if(rows.length<50)return;
 const yl=rows.slice().sort((a,b)=>b.y-a.y||b.r-a.r||a.n.localeCompare(b.n)).slice(0,5);
 const rl=rows.slice().filter(o=>o.r>=1).sort((a,b)=>b.r-a.r||b.y-a.y).slice(0,4);
 const tbl=(label,h2,list,val)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>اللاعب</th><th>الفريق</th><th style="white-space:nowrap">${h2}</th></tr>`+
  list.map(o=>`<tr><td style="overflow-wrap:anywhere"><bdi>${o.n}</bdi></td><td style="overflow-wrap:anywhere"><bdi>${o.t}</bdi></td><td dir="ltr" style="white-space:nowrap">${val(o)}</td></tr>`).join('')+`</table>`;
 const topOf=k=>{const list=rows.filter(o=>o.t===k).sort((a,b)=>b.y-a.y||b.r-a.r);return list[0];};
 const a=topOf(hn), b=topOf(an);
 const line=(!a&&!b)?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">${a?`أكتر واحد في <b>${hn}</b>: <bdi>${a.n}</bdi> بـ <b dir="ltr">${a.y}</b> كارت أصفر${a.r?` و<b dir="ltr">${a.r}</b> أحمر`:''}`:`<b>${hn}</b> مش في الجدول`}؛ ${b?`و<b>${an}</b>: <bdi>${b.n}</bdi> بـ <b dir="ltr">${b.y}</b> كارت أصفر${b.r?` و<b dir="ltr">${b.r}</b> أحمر`:''}`:`و<b>${an}</b> مش في الجدول`}.</div>`;
 card('🟨 الأعصاب: أكتر اللاعبين كروت في السامبل',
  `<div style="font-size:14px;line-height:1.95">في السامبل <b dir="ltr">2343</b> كارت أصفر و<b dir="ltr">105</b> كارت أحمر على <b dir="ltr">1270</b> لاعب مختلف. <b dir="ltr">${rows.length}</b> لاعب منهم خدوا <b dir="ltr">3</b> كروت صفرا على الأقل أو طردين، ودول اللي في الجدول تحت.</div>`+
  tbl('أكتر 5 كروت صفرا:', 'أصفر', yl, o=>o.y)+
  tbl('أكتر 4 بطرد:', 'أحمر', rl, o=>o.r+(o.y?` (${o.y} أصفر)`:'') )+
  line+
  `<div class="mut" style="font-size:11px;line-height:1.7">الأرقام من أحداث الماتشات الرسمية (الكروت المسجلة لكل لاعب). اللاعب اللي عنده كارت أو اتنين بس مش في الجدول. السامبل 617 ماتش مش الموسم كامل.</div>`);
};
window.AFT={"VfB Stuttgart":[12,19,7],"Venezia":[13,9,3],"Strasbourg":[13,21,7],"Atalanta":[11,19,6],"1. FC Union Berlin":[12,10,3],"Málaga":[13,11,3],"Manchester City":[14,27,7],"Levante":[13,16,4],"Borussia Mönchengladbach":[12,16,4],"SC Paderborn 07":[12,16,4],"Sassuolo":[14,17,4],"Le Mans":[13,17,4],"Udinese":[11,9,2],"Real Sociedad":[14,23,5],"Lens":[13,23,5],"Stade Rennais":[13,28,6],"Napoli":[14,19,4],"Borussia Dortmund":[12,19,4],"Athletic Club":[14,25,5],"Cagliari":[12,10,2],"AJ Auxerre":[13,15,3],"Everton":[14,16,3],"Coventry City":[12,11,2],"Sevilla":[13,23,4],"Bologna":[12,18,3],"Real Betis":[13,24,4],"Manchester United":[14,18,3],"Monza":[13,18,3],"Crystal Palace":[14,18,3],"Angers":[13,12,2],"Le Havre AC":[13,12,2],"Werder Bremen":[12,25,4],"Hull City":[14,19,3],"Toulouse":[12,19,3],"Osasuna":[11,13,2],"AFC Bournemouth":[14,20,3],"Villarreal":[13,20,3],"Frosinone":[13,27,4],"Aston Villa":[13,21,3],"Liverpool":[14,21,3],"SV Elversberg":[12,22,3],"Genoa":[14,15,2],"Lille":[12,15,2],"Newcastle United":[12,16,2],"Espanyol":[15,16,2],"Chelsea":[13,24,3],"SC Freiburg":[12,24,3],"TSG Hoffenheim":[12,17,2],"Atlético Madrid":[16,35,4],"AS Monaco":[13,19,2],"FC Augsburg":[12,29,3],"Sunderland":[14,10,1],"AC Milan":[14,30,3],"Eintracht Frankfurt":[12,20,2],"Como":[13,21,2],"Alavés":[14,21,2],"Nice":[13,21,2],"Barcelona":[14,55,5],"Juventus":[14,23,2],"Racing Santander":[15,24,2],"Lorient":[12,12,1],"Hamburg SV":[12,12,1],"Mainz":[12,24,2],"Lecce":[11,13,1],"Nottingham Forest":[14,13,1],"Brentford":[14,26,2],"Valencia":[15,13,1],"Torino":[11,13,1],"Paris Saint-Germain":[12,27,2],"Elche":[13,14,1],"AS Roma":[11,30,2],"Leeds United":[13,15,1],"FC Cologne":[12,16,1],"Deportivo":[13,17,1],"Internazionale":[13,35,2],"Fiorentina":[12,18,1],"Ipswich Town":[14,18,1],"Lyon":[12,19,1],"Arsenal":[13,20,1],"Brest":[12,21,1],"Paris FC":[13,21,1],"Marseille":[13,27,1],"Lazio":[12,29,1],"Bayer Leverkusen":[12,29,1],"Bayern Munich":[12,31,1],"Real Madrid":[16,39,1],"Parma":[12,9,0],"Brighton & Hove Albion":[14,26,0],"Fulham":[13,13,0],"Rayo Vallecano":[12,14,0],"Tottenham Hotspur":[13,13,0],"Getafe":[11,6,0],"Celta Vigo":[12,11,0],"Troyes":[13,12,0],"Schalke 04":[12,6,0],"RB Leipzig":[12,35,0]};
window.AFTX=[229,96];
window.mkAFT=function(card,hn,an,s,gh,ga){
 const D=window.AFT||{}, X=window.AFTX||[];
 const rows=Object.keys(D).map(k=>({t:k,m:D[k][0],g:D[k][1],h:D[k][2]})).filter(o=>o.m>=8&&o.g>=5);
 if(rows.length<20||X.length!==2)return;
 rows.forEach(o=>{o.pc=o.h/o.g*100;});
 const worst=rows.slice().sort((a,b)=>b.pc-a.pc||b.h-a.h).slice(0,5);
 const clean=rows.filter(o=>o.h===0).sort((a,b)=>b.g-a.g);
 const zero=clean.slice(0,5);
 const cnt=n=>n===1?'مرة واحدة':n===2?'مرتين':(n>=3&&n<=10?`${n} مرات`:`${n} مرة`);
 const tbl=(label,list)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">رد/أهداف</th><th style="white-space:nowrap">نسبة</th></tr>`+
  list.map(o=>`<tr${(o.t===hn||o.t===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o.t}</bdi></td><td dir="ltr" style="white-space:nowrap">${o.h}/${o.g}</td><td dir="ltr" style="white-space:nowrap">${Math.round(o.pc)}%</td></tr>`).join('')+`</table>`;
 const one=k=>{const o=rows.find(r=>r.t===k);if(!o)return '';return `سجل <b dir="ltr">${o.g}</b> هدف واترد عليه في 10 دقايق <b>${cnt(o.h)}</b> (<b>${Math.round(o.pc)}%</b>)`;};
 const mline=(!one(hn)&&!one(an))?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">في السامبل: <b>${hn}</b> ${one(hn)||'مش في الجدول'}؛ و<b>${an}</b> ${one(an)||'مش في الجدول'}.</div>`;
 card('🎯 بعد ما بيسجل: مين بياخد رد في 10 دقايق',
  `<div style="font-size:14px;line-height:1.95">من <b dir="ltr">1878</b> هدف في السامبل، <b dir="ltr">${X[0]}</b> هدف (<b>${(X[0]/1878*100).toFixed(1)}%</b>) اترد عليه بهدف تاني في <b dir="ltr">10</b> دقايق أو أقل. في الـ<b dir="ltr">${X[1]}</b> فريق اللي في الجدول، فيه فرق بتسجل وبعديها بتنام وفرق بتقفل على طول.</div>`+
  tbl('أكتر 5 بياخدوا رد سريع بعد التسجيل:',worst)+
  tbl('فرق ماعمرها ما اترد عليها في 10 دقايق ('+clean.length+' فريق، منهم):',zero)+
  mline+
  `<div class="mut" style="font-size:11px;line-height:1.7">الرد هنا يعني هدف للخصم في 10 دقايق أو أقل بعد هدف الفريق، بالدقايق الرسمية. الفرق اللي لعبت 8 ماتشات وسجلت 5 أهداف على الأقل بس داخلة، والسامبل 617 ماتش مش الموسم كامل.</div>`);
};
window.BIG={"Barcelona":[14,8,8,11],"Real Madrid":[16,5,5,9],"Atlético Madrid":[16,5,4,9],"RB Leipzig":[12,5,5,7],"Internazionale":[13,4,3,11],"AS Roma":[11,4,3,9],"Brighton & Hove Albion":[14,3,3,7],"Manchester City":[14,3,3,6],"Athletic Club":[14,3,3,5],"Como":[13,3,3,6],"Frosinone":[13,3,2,7],"Toulouse":[12,3,3,6],"SV Elversberg":[12,3,3,5],"FC Augsburg":[12,3,2,7],"Bayern Munich":[12,3,3,5],"Atalanta":[11,2,0,5],"Racing Santander":[15,2,2,7],"Juventus":[14,2,2,6],"Alavés":[14,2,2,3],"Real Betis":[13,2,2,3],"Manchester United":[14,2,2,4],"Aston Villa":[13,2,1,5],"AC Milan":[14,2,2,9],"Chelsea":[13,2,2,7],"Paris Saint-Germain":[12,2,2,8],"Strasbourg":[13,2,2,4],"Paris FC":[13,2,2,5],"Marseille":[13,2,2,6],"Lens":[13,2,2,5],"FC Cologne":[12,2,2,2],"Werder Bremen":[12,2,2,8],"Bayer Leverkusen":[12,2,2,6],"Mainz":[12,2,2,5],"Lecce":[11,1,1,3],"Lazio":[12,1,1,8],"Fiorentina":[12,1,1,3],"Levante":[13,1,1,3],"Brentford":[14,1,1,4],"Everton":[14,1,1,3],"Getafe":[11,1,1,1],"Real Sociedad":[14,1,1,6],"Bologna":[12,1,1,4],"Villarreal":[13,1,1,6],"Celta Vigo":[12,1,1,2],"Valencia":[15,1,1,2],"Sassuolo":[14,1,1,3],"Sevilla":[13,1,1,4],"Crystal Palace":[14,1,0,4],"Napoli":[14,1,1,5],"Leeds United":[13,1,1,2],"Stade Rennais":[13,1,1,8],"Brest":[12,1,1,2],"Le Mans":[13,1,1,4],"Nice":[13,1,1,4],"Le Havre AC":[13,1,0,2],"VfB Stuttgart":[12,1,1,3],"Borussia Dortmund":[12,1,1,5],"SC Freiburg":[12,1,1,5],"TSG Hoffenheim":[12,1,1,3],"SC Paderborn 07":[12,1,1,3],"Genoa":[14,0,0,4],"Parma":[12,0,0,1],"Nottingham Forest":[14,0,0,3],"Arsenal":[13,0,0,3],"Osasuna":[11,0,0,2],"Elche":[13,0,0,4],"Deportivo":[13,0,0,4],"Hull City":[14,0,0,6],"AFC Bournemouth":[14,0,0,2],"Fulham":[13,0,0,1],"Udinese":[11,0,0,2],"Rayo Vallecano":[12,0,0,3],"Newcastle United":[12,0,0,4],"Tottenham Hotspur":[13,0,0,2],"Ipswich Town":[14,0,0,2],"Málaga":[13,0,0,2],"Espanyol":[15,0,0,2],"Liverpool":[14,0,0,7],"Sunderland":[14,0,0,1],"Coventry City":[12,0,0,2],"Venezia":[13,0,0,3],"Monza":[13,0,0,3],"Torino":[11,0,0,2],"Cagliari":[12,0,0,0],"Troyes":[13,0,0,2],"Lyon":[12,0,0,4],"Lorient":[12,0,0,2],"AS Monaco":[13,0,0,3],"Angers":[13,0,0,1],"Lille":[12,0,0,1],"AJ Auxerre":[13,0,0,3],"Schalke 04":[12,0,0,1],"1. FC Union Berlin":[12,0,0,1],"Hamburg SV":[12,0,0,2],"Eintracht Frankfurt":[12,0,0,5],"Borussia Mönchengladbach":[12,0,0,4]};
window.BIGX=[121,404];
window.mkBIG=function(card,hn,an,s,gh,ga){
 const D=window.BIG||{}, X=window.BIGX||[];
 const rows=Object.keys(D).map(k=>({t:k,m:D[k][0],b:D[k][1],w:D[k][2],b2:D[k][3]})).filter(o=>o.m>=8);
 if(rows.length<20||X.length!==2)return;
 rows.forEach(o=>{o.pc=o.b/o.m*100;});
 const most=rows.slice().sort((a,b)=>b.b-a.b||a.m-b.m).slice(0,5);
 const none=rows.filter(o=>o.b===0);
 const zero=none.slice(0,5);
 const cnt=n=>n===1?'مرة واحدة':n===2?'مرتين':(n>=3&&n<=10?`${n} مرات`:`${n} مرة`);
 const tbl=(label,list)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">مرات</th><th style="white-space:nowrap">نسبة</th></tr>`+
  list.map(o=>`<tr${(o.t===hn||o.t===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o.t}</bdi></td><td dir="ltr" style="white-space:nowrap">${o.b}/${o.m}</td><td dir="ltr" style="white-space:nowrap">${Math.round(o.pc)}%</td></tr>`).join('')+`</table>`;
 const one=k=>{const o=rows.find(r=>r.t===k);if(!o)return '';if(o.b===0)return `ما سجلش 3 في شوط واحد في ${o.m} ماتش`;return `سجل 3 أو أكتر في شوط واحد <b>${cnt(o.b)}</b> من ${o.m} ماتش (<b>${Math.round(o.pc)}%</b>) وكسب <b dir="ltr">${o.w}</b> منهم`;};
 const mline=(!one(hn)&&!one(an))?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">في السامبل: <b>${hn}</b> ${one(hn)||'مش في الجدول'}؛ و<b>${an}</b> ${one(an)||'مش في الجدول'}.</div>`;
 card('💥 نص شوط بيكفي: مين بيسجل 3 في شوط واحد',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${X[0]}</b> من <b dir="ltr">1234</b> ماتش-فريق (<b>${(X[0]/1234*100).toFixed(0)}%</b>) الفريق سجل 3 أهداف أو أكتر في شوط واحد. الأسهل بكتير إنه يسجل هدفين في شوط: ده حصل في <b dir="ltr">${X[1]}</b> حالة (33%).</div>`+
  tbl('أكتر 5 بيسجلوا 3 في شوط واحد:',most)+
  tbl('فرق ماعملتهاش خالص ('+none.length+' فريق، منهم):',zero)+
  mline+
  `<div class="mut" style="font-size:11px;line-height:1.7">الشوط الأول لحد الدقيقة 45 والشوط التاني بعدها، والوقت بدل الضايع محسوب. الأرقام من أهداف الماتشات الرسمية. الفرق اللي لعبت 8 ماتشات على الأقل بس داخلة، والسامبل 617 ماتش مش الموسم كامل.</div>`);
};
window.ELO={"Barcelona":2090,"Lazio":1856,"Internazionale":1843,"Paris Saint-Germain":1842,"Real Madrid":1828,"Bayern Munich":1820,"AC Milan":1794,"AS Roma":1768,"Atlético Madrid":1757,"Arsenal":1747,"Borussia Dortmund":1742,"SC Freiburg":1687,"Manchester City":1674,"Brighton & Hove Albion":1672,"Bologna":1668,"AS Monaco":1667,"Brentford":1653,"Paris FC":1647,"Como":1646,"Lyon":1639,"RB Leipzig":1626,"Bayer Leverkusen":1624,"Real Betis":1611,"Liverpool":1605,"FC Augsburg":1599,"Sevilla":1595,"Werder Bremen":1593,"Marseille":1591,"Newcastle United":1575,"Lille":1573,"Hull City":1569,"Lorient":1565,"Juventus":1565,"Leeds United":1564,"Athletic Club":1560,"Toulouse":1553,"AFC Bournemouth":1553,"Napoli":1553,"Stade Rennais":1553,"Frosinone":1551,"Brest":1549,"Nice":1547,"Chelsea":1533,"Eintracht Frankfurt":1527,"Alavés":1523,"Aston Villa":1522,"Villarreal":1510,"Deportivo":1484,"SV Elversberg":1477,"Lens":1476,"VfB Stuttgart":1473,"Tottenham Hotspur":1469,"Le Mans":1467,"Everton":1466,"Mainz":1465,"Genoa":1445,"Cagliari":1441,"Real Sociedad":1438,"Espanyol":1433,"SC Paderborn 07":1432,"Lecce":1428,"Nottingham Forest":1421,"Valencia":1411,"Elche":1408,"FC Cologne":1407,"Strasbourg":1402,"Fulham":1400,"Atalanta":1397,"TSG Hoffenheim":1389,"Hamburg SV":1386,"Racing Santander":1385,"Rayo Vallecano":1381,"Celta Vigo":1378,"Levante":1361,"Manchester United":1357,"Torino":1356,"Getafe":1351,"Osasuna":1350,"Sunderland":1347,"Parma":1321,"Coventry City":1315,"Schalke 04":1307,"Fiorentina":1302,"AJ Auxerre":1299,"Monza":1298,"Ipswich Town":1297,"Troyes":1284,"Udinese":1273,"Crystal Palace":1262,"1. FC Union Berlin":1261,"Sassuolo":1255,"Angers":1251,"Venezia":1241,"Borussia Mönchengladbach":1187,"Málaga":1145,"Le Havre AC":1094};
window.mkELO=function(card,hn,an,s,gh,ga){
 const D=window.ELO||{};
 const rows=Object.keys(D).map(k=>({t:k,r:D[k]})).filter(o=>o.r>0);
 if(rows.length<20)return;
 const top=rows.slice().sort((a,b)=>b.r-a.r).slice(0,5);
 const bot=rows.slice().sort((a,b)=>a.r-b.r).slice(0,5);
 const tbl=(label,list)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">تقييم</th></tr>`+
  list.map(o=>`<tr${(o.t===hn||o.t===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o.t}</bdi></td><td dir="ltr" style="white-space:nowrap">${o.r}</td></tr>`).join('')+`</table>`;
 const rh=D[hn], ra=D[an];
 let line='';
 if(rh>0&&ra>0){
  const diff=rh+60-ra;
  const we=1/(1+Math.pow(10,-diff/400));
  const home=hn, away=an;
  line=`<div style="font-size:13px;line-height:1.95;margin-top:8px">في الماتش ده: <b>${home}</b> <b dir="ltr">${rh}</b> و<b>${away}</b> <b dir="ltr">${ra}</b>، الفرق <b dir="ltr">${Math.abs(rh-ra)}</b> نقطة. الحساب بيدي <b>${home}</b> حصة متوقعة <b>${Math.round(we*100)}%</b> من النقاط (فوز كامل = 100%، تعادل = 50%).</div>`;
 }
 card('📈 ترتيب القوة: مين أقوى فعلاً في السامبل',
  `<div style="font-size:14px;line-height:1.95">ده تقييم محسوب بنظام Elo على <b dir="ltr">617</b> ماتش: كل فريق بدأ من <b dir="ltr">1500</b>، وكل ماتش بيحرك التقييم حسب النتيجة وقوة الخصم وفارق الأهداف، وميزة الأرض <b dir="ltr">60</b> نقطة. <b>ده تقدير من نتايج السامبل، مش تصنيف رسمي.</b></div>`+
  tbl('أقوى 5 في الحساب:',top)+
  tbl('أضعف 5 في الحساب:',bot)+
  line+
  `<div class="mut" style="font-size:11px;line-height:1.7">التقييم بيتأثر بعدد الماتشات وقوة الخصوم في السامبل، والسامبل 617 ماتش مش الموسم كامل، فالأرقام دي للمقارنة داخل السامبل بس.</div>`);
};
window.CARDS2={"Sevilla":[13,3.15,1.62],"Newcastle United":[12,3.0,1.58],"Getafe":[11,3.0,1.0],"Espanyol":[15,3.0,1.13],"Hull City":[14,2.86,1.5],"Villarreal":[13,2.77,1.38],"Borussia Mönchengladbach":[12,2.67,0.42],"Osasuna":[11,2.64,1.09],"Rayo Vallecano":[12,2.58,1.33],"Le Mans":[13,2.54,1.15],"Brighton & Hove Albion":[14,2.5,1.71],"1. FC Union Berlin":[12,2.5,0.58],"Elche":[13,2.46,0.77],"Athletic Club":[14,2.43,1.64],"AFC Bournemouth":[14,2.43,1.57],"Racing Santander":[15,2.4,1.33],"Valencia":[15,2.4,1.07],"Paris FC":[13,2.38,1.85],"Alavés":[14,2.36,1.36],"Liverpool":[14,2.36,1.79],"AJ Auxerre":[13,2.31,0.92],"FC Cologne":[12,2.25,1.08],"Mainz":[12,2.25,1.33],"Aston Villa":[13,2.23,1.46],"Venezia":[13,2.23,0.77],"Stade Rennais":[13,2.23,1.54],"Nice":[13,2.23,1.54],"Nottingham Forest":[14,2.21,1.0],"Real Madrid":[16,2.19,2.31],"Atlético Madrid":[16,2.19,2.12],"Málaga":[13,2.15,0.31],"Real Betis":[13,2.15,1.85],"Manchester United":[14,2.14,0.79],"Sunderland":[14,2.14,0.86],"Toulouse":[12,2.08,1.42],"Lille":[12,2.08,1.58],"Bayer Leverkusen":[12,2.08,2.08],"Fulham":[13,2.08,1.0],"Frosinone":[13,2.08,1.62],"Chelsea":[13,2.08,1.46],"Real Sociedad":[14,2.07,1.29],"Crystal Palace":[14,2.07,0.57],"Brentford":[14,2.0,1.57],"Bologna":[12,2.0,1.83],"Borussia Dortmund":[12,2.0,2.25],"Eintracht Frankfurt":[12,2.0,1.58],"SC Freiburg":[12,2.0,2.0],"Everton":[14,1.93,1.29],"Ipswich Town":[14,1.93,0.86],"Deportivo":[13,1.92,1.23],"Tottenham Hotspur":[13,1.92,1.31],"Lens":[13,1.92,1.31],"Fiorentina":[12,1.92,0.92],"Lecce":[11,1.91,1.18],"AS Roma":[11,1.91,2.18],"Barcelona":[14,1.86,2.79],"Leeds United":[13,1.85,1.54],"Celta Vigo":[12,1.83,0.92],"Hamburg SV":[12,1.83,1.33],"Werder Bremen":[12,1.83,1.58],"Genoa":[14,1.79,1.21],"Arsenal":[13,1.77,2.15],"Monza":[13,1.77,0.77],"Strasbourg":[13,1.77,1.0],"AS Monaco":[13,1.77,1.77],"Le Havre AC":[13,1.77,0.38],"Parma":[12,1.75,0.67],"Cagliari":[12,1.75,1.08],"TSG Hoffenheim":[12,1.67,1.08],"AC Milan":[14,1.64,2.36],"Troyes":[13,1.62,0.85],"Angers":[13,1.62,0.62],"SV Elversberg":[12,1.58,1.33],"VfB Stuttgart":[12,1.58,1.17],"FC Augsburg":[12,1.58,1.5],"Levante":[13,1.54,0.77],"Marseille":[13,1.54,1.85],"Sassuolo":[14,1.5,0.64],"Lyon":[12,1.5,1.92],"Schalke 04":[12,1.5,0.58],"Atalanta":[11,1.45,1.09],"Udinese":[11,1.45,0.82],"Manchester City":[14,1.43,1.93],"Brest":[12,1.42,1.5],"Internazionale":[13,1.38,2.31],"Torino":[11,1.27,0.82],"Lazio":[12,1.25,2.5],"Lorient":[12,1.25,1.58],"Juventus":[14,1.21,1.71],"SC Paderborn 07":[12,1.17,1.08],"RB Leipzig":[12,1.08,1.83],"Bayern Munich":[12,1.08,2.17],"Napoli":[14,1.07,1.36],"Como":[13,1.0,2.0],"Coventry City":[12,1.0,1.0],"Paris Saint-Germain":[12,0.92,2.42]};
window.CARDSX={"more":[146,108,221],"eq":142};
window.mkCARDZ=function(card,hn,an,s,gh,ga){
 const D=window.CARDS2||{}, X=window.CARDSX||null;
 const rows=Object.keys(D).map(k=>({t:k,m:D[k][0],c:D[k][1],p:D[k][2]})).filter(o=>o.m>=8);
 if(rows.length<20||!X)return;
 const tot=X.more[0]+X.more[1]+X.more[2];
 const most=rows.slice().sort((a,b)=>b.c-a.c||a.p-b.p).slice(0,5);
 const few=rows.slice().sort((a,b)=>a.c-b.c||b.p-a.p).slice(0,5);
 const tbl=(label,list)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">كارت/ماتش</th><th style="white-space:nowrap">نقاط/ماتش</th></tr>`+
  list.map(o=>`<tr${(o.t===hn||o.t===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o.t}</bdi></td><td dir="ltr" style="white-space:nowrap">${o.c.toFixed(2)}</td><td dir="ltr" style="white-space:nowrap">${o.p.toFixed(2)}</td></tr>`).join('')+`</table>`;
 const one=k=>{const o=rows.find(r=>r.t===k);if(!o)return '';return `بياخد <b dir="ltr">${o.c.toFixed(2)}</b> كارت في الماتش وبيجيب <b dir="ltr">${o.p.toFixed(2)}</b> نقطة`;};
 const mline=(!one(hn)&&!one(an))?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">في السامبل: <b>${hn}</b> ${one(hn)||'مش في الجدول'}؛ و<b>${an}</b> ${one(an)||'مش في الجدول'}.</div>`;
 card('🟨 الكروت بتكسب؟ مين بياخد أكتر وبيعمل إيه',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${tot}</b> ماتش من <b dir="ltr">617</b> الفريقين ماكانوش متساويين في الكروت، و<b dir="ltr">${X.eq}</b> ماتش كانوا متساويين. الفريق اللي خد كروت أكتر من الخصم: كسب <b dir="ltr">${X.more[0]}</b> (<b>${Math.round(X.more[0]/tot*100)}%</b>)، تعادل <b dir="ltr">${X.more[1]}</b> (<b>${Math.round(X.more[1]/tot*100)}%</b>)، وخسر <b dir="ltr">${X.more[2]}</b> (<b>${Math.round(X.more[2]/tot*100)}%</b>).</div>`+
  tbl('أكتر 5 بيلعبوا بخشونة (كروت لكل ماتش):',most)+
  tbl('أنضف 5 (أقل كروت لكل ماتش):',few)+
  mline+
  `<div class="mut" style="font-size:11px;line-height:1.7">الكروت = أصفر + أحمر من جدول ESPN الرسمي لكل ماتش. ده ارتباط في السامبل، مش سبب ونتيجة: الفريق اللي بيخسر غالبًا بيلعب أعنف في الآخر. الفرق اللي لعبت 8 ماتشات على الأقل بس داخلة، والسامبل مش الموسم كامل.</div>`);
};
window.SOSTR={"Cagliari":[12,1582],"Parma":[12,1575],"Atalanta":[11,1556],"1. FC Union Berlin":[12,1556],"Venezia":[13,1552],"Le Mans":[13,1550],"Atlético Madrid":[16,1549],"Elche":[13,1543],"Sunderland":[14,1541],"Sevilla":[13,1539],"Brentford":[14,1536],"Getafe":[11,1536],"Genoa":[14,1534],"Stade Rennais":[13,1533],"Schalke 04":[12,1532],"Nottingham Forest":[14,1531],"Sassuolo":[14,1531],"Arsenal":[13,1528],"Villarreal":[13,1527],"Torino":[11,1527],"Barcelona":[14,1526],"Valencia":[15,1526],"Borussia Mönchengladbach":[12,1525],"Brighton & Hove Albion":[14,1524],"Deportivo":[13,1524],"Real Sociedad":[14,1521],"Alavés":[14,1520],"Celta Vigo":[12,1518],"SC Paderborn 07":[12,1517],"Napoli":[14,1516],"SV Elversberg":[12,1516],"Le Havre AC":[13,1515],"FC Augsburg":[12,1515],"Manchester United":[14,1514],"Chelsea":[13,1514],"Monza":[13,1513],"Strasbourg":[13,1513],"Nice":[13,1512],"Troyes":[13,1511],"Toulouse":[12,1511],"AFC Bournemouth":[14,1510],"Real Betis":[13,1510],"Levante":[13,1506],"Crystal Palace":[14,1506],"Málaga":[13,1505],"Eintracht Frankfurt":[12,1505],"Real Madrid":[16,1504],"Angers":[13,1499],"Udinese":[11,1497],"Newcastle United":[12,1497],"Liverpool":[14,1497],"AJ Auxerre":[13,1497],"TSG Hoffenheim":[12,1497],"Lecce":[11,1495],"Internazionale":[13,1494],"Hamburg SV":[12,1494],"RB Leipzig":[12,1494],"Werder Bremen":[12,1493],"AS Monaco":[13,1492],"VfB Stuttgart":[12,1491],"Everton":[14,1490],"Brest":[12,1489],"Bayern Munich":[12,1488],"Paris Saint-Germain":[12,1487],"SC Freiburg":[12,1487],"Mainz":[12,1487],"Leeds United":[13,1485],"Hull City":[14,1484],"Paris FC":[13,1484],"Lorient":[12,1482],"Coventry City":[12,1481],"Manchester City":[14,1480],"Rayo Vallecano":[12,1480],"Bayer Leverkusen":[12,1479],"Aston Villa":[13,1474],"Frosinone":[13,1474],"AC Milan":[14,1474],"Racing Santander":[15,1473],"Tottenham Hotspur":[13,1473],"Espanyol":[15,1472],"Lille":[12,1472],"FC Cologne":[12,1470],"Marseille":[13,1468],"AS Roma":[11,1467],"Ipswich Town":[14,1466],"Juventus":[14,1464],"Bologna":[12,1464],"Lens":[13,1464],"Osasuna":[11,1463],"Fulham":[13,1462],"Lyon":[12,1458],"Fiorentina":[12,1456],"Borussia Dortmund":[12,1456],"Athletic Club":[14,1454],"Como":[13,1453],"Lazio":[12,1424]};
window.mkSOS=function(card,hn,an,s,gh,ga){
 const D=window.SOSTR||{}, E=window.ELO||{};
 const rows=Object.keys(D).map(k=>({t:k,m:D[k][0],o:D[k][1],r:E[k]||0})).filter(o=>o.m>=8);
 if(rows.length<20)return;
 const hard=rows.slice().sort((a,b)=>b.o-a.o).slice(0,5);
 const easy=rows.slice().sort((a,b)=>a.o-b.o).slice(0,5);
 const tbl=(label,list)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>الفريق</th><th style="white-space:nowrap">متوسط الخصوم</th><th style="white-space:nowrap">تقييمه</th></tr>`+
  list.map(o=>`<tr${(o.t===hn||o.t===an)?' style="background:#0f2a1d"':''}><td style="overflow-wrap:anywhere"><bdi>${o.t}</bdi></td><td dir="ltr" style="white-space:nowrap">${o.o}</td><td dir="ltr" style="white-space:nowrap">${o.r||'-'}</td></tr>`).join('')+`</table>`;
 const one=k=>{const o=rows.find(r=>r.t===k);if(!o)return '';return `متوسط خصومه <b dir="ltr">${o.o}</b> في ${o.m} ماتش وتقييمه <b dir="ltr">${o.r||'-'}</b>`;};
 const mline=(!one(hn)&&!one(an))?'':`<div style="font-size:13px;line-height:1.95;margin-top:8px">في السامبل: <b>${hn}</b> ${one(hn)||'مش في الجدول'}؛ و<b>${an}</b> ${one(an)||'مش في الجدول'}.</div>`;
 card('🧭 مين لعب جدول أصعب: متوسط قوة الخصوم',
  `<div style="font-size:14px;line-height:1.95">لكل فريق حسبت متوسط تقييم خصومه في السامبل (نفس تقييم Elo اللي في كارت ترتيب القوة). أصعب جدول <bdi>${hard[0].t}</bdi> بمتوسط <b dir="ltr">${hard[0].o}</b>، وأسهل جدول <bdi>${easy[0].t}</bdi> بمتوسط <b dir="ltr">${easy[0].o}</b>، يعني فرق <b dir="ltr">${hard[0].o-easy[0].o}</b> نقطة في متوسط قوة اللي قابلوه.</div>`+
  tbl('أصعب 5 جداول:',hard)+
  tbl('أسهل 5 جداول:',easy)+
  mline+
  `<div class="mut" style="font-size:11px;line-height:1.7">متوسط الخصوم محسوب من تقييم Elo التقديري للفرق في السامبل، فهو تقدير مش تصنيف رسمي. عدد الماتشات بيأثر (الفرق لعبت من 11 لـ16 ماتش)، والسامبل مش الموسم كامل.</div>`);
};
window.LGX={"ألمانيا":[108,3.43,3.63,10.42,31.21],"إسبانيا":[135,3.11,4.7,9.88,27.38],"إيطاليا":[117,3.1,3.16,10.0,28.86],"فرنسا":[107,2.99,3.64,9.43,27.02],"إنجلترا":[135,2.7,4.2,9.73,27.66]};
window.mkLGX=function(card,hn,an,s,gh,ga){
 const D=window.LGX||null;
 if(!D)return;
 const rows=Object.keys(D).map(k=>({k:k,m:D[k][0],g:D[k][1],c:D[k][2],co:D[k][3],sh:D[k][4]})).filter(o=>o.m>=50);
 if(rows.length<5)return;
 const byG=rows.slice().sort((a,b)=>b.g-a.g);
 const byC=rows.slice().sort((a,b)=>b.c-a.c);
 const byCo=rows.slice().sort((a,b)=>b.co-a.co);
 const t1=`<div style="font-size:13px;margin-top:10px">أهداف وكروت في الماتش:</div>`+
  `<table><tr><th>الدوري</th><th style="white-space:nowrap">أهداف</th><th style="white-space:nowrap">كروت</th></tr>`+
  byG.map(o=>`<tr><td>${o.k}</td><td dir="ltr" style="white-space:nowrap">${o.g.toFixed(2)}</td><td dir="ltr" style="white-space:nowrap">${o.c.toFixed(2)}</td></tr>`).join('')+`</table>`;
 const t2=`<div style="font-size:13px;margin-top:10px">ركنيات وتسديدات في الماتش:</div>`+
  `<table><tr><th>الدوري</th><th style="white-space:nowrap">ركنيات</th><th style="white-space:nowrap">تسديدات</th></tr>`+
  byCo.map(o=>`<tr><td>${o.k}</td><td dir="ltr" style="white-space:nowrap">${o.co.toFixed(2)}</td><td dir="ltr" style="white-space:nowrap">${o.sh.toFixed(2)}</td></tr>`).join('')+`</table>`;
 const tot=rows.reduce((a,o)=>a+o.m,0);
 card('🌍 الدوريات الخمسة: مين بيلعب هجومي ومين بيلعب خشن',
  `<div style="font-size:14px;line-height:1.95">قارنت <b dir="ltr">${tot}</b> ماتش من الدوريات الخمسة في السامبل على الخشونة وحجم اللعب: أكتر كروت <b>${byC[0].k}</b> بـ <b dir="ltr">${byC[0].c.toFixed(2)}</b> كارت في الماتش وأقلها <b>${byC[byC.length-1].k}</b> بـ <b dir="ltr">${byC[byC.length-1].c.toFixed(2)}</b>. أكتر ركنيات <b>${byCo[0].k}</b> بـ <b dir="ltr">${byCo[0].co.toFixed(2)}</b> وأقلها <b>${byCo[byCo.length-1].k}</b> بـ <b dir="ltr">${byCo[byCo.length-1].co.toFixed(2)}</b>.</div>`+
  t1+t2+
  `<div class="mut" style="font-size:11px;line-height:1.7">الأرقام من جدول ESPN الرسمي لكل ماتش، والكروت = أصفر + أحمر. <b>15</b> ماتش في السامبل مش متصنفين تحت الخمس دوريات فمش داخلين الحساب، وعدد الماتشات مختلف من دوري لدوري (من 107 لـ135)، والسامبل مش الموسم كامل.</div>`);
};
window.CG={"r":0.028,"n":617,"avgC":9.84,"avgG":3.04,"b":[["أقل من 8",168,3.16],["من 8 لـ10",197,2.73],["من 11 لـ13",154,3.21],["14 أو أكتر",98,3.2]]};
window.mkCG=function(card,hn,an,s,gh,ga){
 const D=window.CG||null;
 if(!D||!D.b||D.b.length<4)return;
 const b=D.b;
 const tbl=`<table><tr><th>الركنيات</th><th style="white-space:nowrap">ماتشات</th><th style="white-space:nowrap">أهداف</th></tr>`+
  b.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr" style="white-space:nowrap">${o[1]}</td><td dir="ltr" style="white-space:nowrap">${o[2].toFixed(2)}</td></tr>`).join('')+`</table>`;
 const hi=b[b.length-1], lo=b[0];
 card('⛳ الركنيات مش بتيجي بأهداف',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${D.n}</b> ماتش، متوسط الركنيات <b dir="ltr">${D.avgC}</b> ومتوسط الأهداف <b dir="ltr">${D.avgG}</b>. الارتباط بين عدد الركنيات وعدد الأهداف في نفس الماتش <b dir="ltr">${D.r}</b>، وده يعني عمليًا <b>مفيش علاقة</b>: الماتش اللي فيه ركنيات أكتر مش بالضرورة فيه أهداف أكتر.</div>`+
  tbl+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الماتشات اللي فيها <b>${hi[0]}</b> ركنية جابت <b dir="ltr">${hi[2].toFixed(2)}</b> هدف في الماتش، واللي فيها <b>${lo[0]}</b> ركنية جابت <b dir="ltr">${lo[2].toFixed(2)}</b>. الفرق صغير ومش ماشي في اتجاه واحد.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الركنيات = مجموع الفريقين في الماتش من جدول ESPN الرسمي، والأهداف من أحداث الماتش. ده ارتباط على مستوى الماتش، مش سبب ونتيجة. السامبل 617 ماتش مش الموسم كامل.</div>`);
};
window.REST={"<=4":[107,1.36,1.69,1.66],"5-6":[229,1.42,1.46,1.45],"7-9":[570,1.37,1.52,1.52],"10+":[232,1.38,1.53,1.53]};
window.RESTL=["<=4","5-6","7-9","10+"];
window.mkREST=function(card,hn,an,s,gh,ga){
 const D=window.REST||{}, L=window.RESTL||[];
 if(!L.length)return;
 const rows=L.map(k=>({k:k,v:D[k]})).filter(o=>o.v&&o.v[0]>0);
 if(rows.length<4)return;
 const lab={'<=4':'4 أيام أو أقل','5-6':'من 5 لـ6','7-9':'من 7 لـ9','10+':'10 أيام أو أكتر'};
 const t1=`<table><tr><th>الراحة</th><th style="white-space:nowrap">ماتشات</th><th style="white-space:nowrap">نقاط</th></tr>`+
  rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${lab[o.k]||o.k}</td><td dir="ltr" style="white-space:nowrap">${o.v[0]}</td><td dir="ltr" style="white-space:nowrap">${o.v[1].toFixed(2)}</td></tr>`).join('')+`</table>`;
 const t2=`<div style="font-size:13px;margin-top:10px">الأهداف في الماتش:</div>`+
  `<table><tr><th>الراحة</th><th style="white-space:nowrap">بيسجل</th><th style="white-space:nowrap">بيستقبل</th></tr>`+
  rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${lab[o.k]||o.k}</td><td dir="ltr" style="white-space:nowrap">${o.v[2].toFixed(2)}</td><td dir="ltr" style="white-space:nowrap">${(o.v[3]||0).toFixed(2)}</td></tr>`).join('')+`</table>`;
 const short=rows[0], long=rows[rows.length-1];
 const tot=rows.reduce((a,o)=>a+o.v[0],0);
 card('😴 الراحة بين الماتشات: بتفرق في النتيجة؟',
  `<div style="font-size:14px;line-height:1.95">حسبت <b dir="ltr">${tot}</b> حالة ماتش-فريق عندها ماتش سابق في السامبل، وقسمتهم حسب أيام الراحة. النقاط لكل ماتش شبه ثابتة: <b dir="ltr">${short.v[1].toFixed(2)}</b> بعد <b>${lab[short.k]}</b> مقابل <b dir="ltr">${long.v[1].toFixed(2)}</b> بعد <b>${lab[long.k]}</b>. يعني الراحة في السامبل مش بتفرق في النقاط.</div>`+
  t1+t2+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الفرق الوحيد اللي بيبان في الأهداف: بعد <b>${lab[short.k]}</b> الفريق بيسجل <b dir="ltr">${short.v[2].toFixed(2)}</b> وبيستقبل <b dir="ltr">${(short.v[3]||0).toFixed(2)}</b>، مقابل <b dir="ltr">${long.v[2].toFixed(2)}</b> و<b dir="ltr">${(long.v[3]||0).toFixed(2)}</b> بعد راحة أطول.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الراحة محسوبة من تواريخ الماتشات في السامبل، ولو فيه ماتش للفريق مش موجود في السامبل الفجوة بتظهر أكبر من الحقيقة. ده ارتباط في السامبل مش سبب ونتيجة، والسامبل 617 ماتش مش الموسم كامل.</div>`);
};
window.HALFP={"Milutin Osmajic":[5,0],"Erling Haaland":[6,6],"Kai Havertz":[4,0],"Nikola Krstovic":[4,3],"Marcus Thuram":[5,3],"Marcus Tavernier":[5,0],"Rodrigo Muniz":[3,0],"Pascal Gross":[3,0],"Álex Baena":[3,4],"Luka Sucic":[3,0],"Tommaso Pobega":[3,0],"Ante Budimir":[4,5],"Evanilson":[3,3],"Mateo Pellegrino":[3,3],"Nicolas Jackson":[4,0],"Bruno Fernandes":[3,0],"Donyell Malen":[3,4],"Lucas Boyé":[3,4],"Keane Lewis-Potter":[4,0],"Alphadjo Cissè":[3,3],"Christian Pulisic":[4,0],"Pio Esposito":[3,4],"Kylian Mbappé":[7,7],"Jude Bellingham":[4,0],"Alejandro Grimaldo":[3,4],"Harvey Barnes":[3,3],"Yassir Zabiri":[7,5],"Raphinha":[7,11],"Fermín López":[3,4],"Álex Berenguer":[3,3],"Gustav Isaksen":[4,0],"Lamine Yamal":[4,6],"Gustavo Varela":[5,5],"Adrien Rabiot":[3,3],"Emersonn":[3,0],"Antonio Raimondo":[5,0],"Hakan Çalhanoglu":[3,0],"Esteban Lepaul":[5,6],"Matthis Abline":[3,0],"Cameron Archer":[3,4],"Elye Wahi":[5,4],"Amine Gouiri":[5,4],"Boulaye Dia":[3,3],"Florian Thauvin":[3,0],"Lassine Sinayoko":[5,4],"Sebastian Szymanski":[3,0],"Ernest Nuamah":[3,0],"Adil Bourabaa":[3,0],"Alexander Isak":[3,4],"Morgan Rogers":[3,0],"Fer Niño":[3,0],"Roberto Fernández":[5,3],"Phillip Tietz":[3,5],"Michael Olise":[3,4],"Stefano Marino":[3,0],"Igor Matanovic":[3,3],"Maximilian Eggestein":[3,0],"Antonio Nusa":[3,0],"Michael Gregoritsch":[3,4],"Jonathan Burkardt":[4,0],"Christopher Nkunku":[4,0],"Patrik Schick":[3,10],"Anthony Caci":[3,0],"Younes Ebnoutalib":[3,4],"Simone Lontani":[0,3],"Mattia Zaccagni":[0,3],"Pierre-Emerick Aubameyang":[0,3],"Oliver McBurnie":[0,4],"Tasos Douvikas":[0,6],"Rayan Cherki":[0,4],"Thierno Barry":[0,5],"Abde Ezzalzouli":[0,3],"Jonathan David":[0,4],"Rodrigo Mora":[0,3],"Isaac Romero":[0,3],"Martin Ødegaard":[0,3],"Kiernan Dewsbury-Hall":[0,3],"Tomas Bobcek":[0,3],"Georges Mikautadze":[0,5],"Morgan Gibbs-White":[0,3],"Emmanuel Emegha":[0,3],"Scott McTominay":[0,3],"Jørgen Strand Larsen":[0,3],"Rodrigo Riquelme":[0,3],"Igor Thiago":[0,3],"Dominic Calvert-Lewin":[0,4],"Mikel Oyarzabal":[0,3],"Gonçalo Guedes":[0,3],"Adrián Niño":[0,6],"Carlos Espí":[0,3],"Ché Adams":[0,3],"Pablo García":[0,3],"Víctor Muñoz":[0,3],"Tijjani Noslin":[0,4],"Vasilije Adzic":[0,3],"Lautaro Martínez":[0,4],"Kevin De Bruyne":[0,3],"Daniel Maldini":[0,3],"Diego Moreira":[0,3],"Mamadou Koné":[0,3],"Ludovic Ajorque":[0,3],"Ayase Ueda":[0,3],"Thomas Jørgensen":[0,4],"Louis Mafouta":[0,5],"Igor Paixão":[0,3],"Amine El Ouazzani":[0,3],"Abdallah Sima":[0,5],"Ferran Torres":[0,4],"Jonathan Clauss":[0,3],"Gessime Yassine":[0,4],"Josh Maja":[0,3],"Casper Tengstedt":[0,5],"Bryan Mbeumo":[0,3],"João Pedro":[0,4],"Giuliano Simeone":[0,3],"Sergio Camello":[0,3],"Roger Brugué":[0,3],"Maurice Krattenmacher":[0,5],"Niclas Füllkrug":[0,9],"Said El Mala":[0,4],"Christoph Baumgartner":[0,3],"Felix Nmecha":[0,5],"Rômulo":[0,6],"Yuito Suzuki":[0,4],"Ermedin Demirovic":[0,3],"Luis Díaz":[0,3],"Harry Kane":[0,3],"Josha Vagnoman":[0,3]};
window.HALFPX=[767, 1111];
window.mkHALF=function(card,hn,an,s,gh,ga){
 const D=window.HALFP||{}, X=window.HALFPX||[];
 const rows=Object.keys(D).map(k=>({n:k,a:D[k][0],b:D[k][1]}));
 if(rows.length<20||X.length!==2)return;
 const f=rows.slice().sort((x,y)=>y.a-x.a||x.n.localeCompare(y.n)).slice(0,5);
 const s2=rows.slice().sort((x,y)=>y.b-x.b||x.n.localeCompare(y.n)).slice(0,5);
 const tbl=(label,list,key)=>`<div style="font-size:13px;margin-top:10px">${label}</div>`+
  `<table><tr><th>اللاعب</th><th style="white-space:nowrap">أهداف</th></tr>`+
  list.map(o=>`<tr><td style="overflow-wrap:anywhere"><bdi>${o.n}</bdi></td><td dir="ltr" style="white-space:nowrap">${o[key]}</td></tr>`).join('')+`</table>`;
 const tot=X[0]+X[1];
 card('🌗 هدافين الشوطين: مين بيسجل قبل الاستراحة ومين بعدها',
  `<div style="font-size:14px;line-height:1.95">من <b dir="ltr">${tot}</b> هدف في السامبل، <b dir="ltr">${X[0]}</b> في الشوط الأول (<b>${Math.round(X[0]/tot*100)}%</b>) و<b dir="ltr">${X[1]}</b> في التاني (<b>${Math.round(X[1]/tot*100)}%</b>). الأهداف بتزيد بعد الاستراحة، وفيه لاعبين بيسجلوا في شوط أكتر من التاني بفارق واضح.</div>`+
  tbl('أكتر 5 في الشوط الأول:',f,'a')+
  tbl('أكتر 5 في الشوط التاني:',s2,'b')+
  `<div class="mut" style="font-size:11px;line-height:1.7">الأهداف من أحداث ESPN الرسمية، والدقيقة 45 وما قبلها شوط أول والباقي شوط تاني (الوقت بدل الضايع محسوب). اللاعبين اللي عندهم 3 أهداف على الأقل في شوط واحد بس داخلة، والأسماء زي ما ESPN كتبتها. السامبل 617 ماتش مش الموسم كامل.</div>`);
};
window.CT={"b":[["1-15",140],["16-30",223],["31-45",359],["46-60",445],["61-75",425],["76-90",536],["90+",320]],"t":2448};
window.mkCTIME=function(card,hn,an,s,gh,ga){
 const D=window.CT||null;
 if(!D||!D.b||D.b.length<7)return;
 const t=D.t;
 const row=(o)=>`<tr><td dir="ltr" style="white-space:nowrap">${o[0]}</td><td dir="ltr" style="white-space:nowrap">${o[1]}</td><td dir="ltr" style="white-space:nowrap">${(o[1]/t*100).toFixed(1)}%</td></tr>`;
 const h1=D.b[0][1]+D.b[1][1]+D.b[2][1], h2=D.b[3][1]+D.b[4][1]+D.b[5][1]+D.b[6][1];
 const top=D.b.slice().sort((a,b)=>b[1]-a[1])[0];
 card('🟨 إمتى بتطلع الكروت: الكروت بتزيد في الآخر',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${t}</b> كارت (أصفر وأحمر) على 617 ماتش. الشوط الأول <b dir="ltr">${h1}</b> كارت (<b>${Math.round(h1/t*100)}%</b>) والشوط التاني <b dir="ltr">${h2}</b> (<b>${Math.round(h2/t*100)}%</b>). أعلى شريحة <b dir="ltr">${top[0]}</b> بـ <b dir="ltr">${top[1]}</b> كارت.</div>`+
  `<div style="font-size:13px;margin-top:10px">توزيع الكروت على دقايق الماتش:</div>`+
  `<table><tr><th>الدقايق</th><th style="white-space:nowrap">كروت</th><th style="white-space:nowrap">نسبة</th></tr>`+
  D.b.map(row).join('')+`</table>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الكروت من أحداث ESPN الرسمية (أصفر + أحمر) بتوقيتاتها، والدقيقة 45 وما قبلها شوط أول. شريحة 90+ فيها الوقت بدل الضايع. السامبل 617 ماتش مش الموسم كامل.</div>`);
};
window.H12={"r":0.125,"n":617,"h1":1.24,"h2":1.8,"b":[[0,184,1.66],[1,204,1.71],[2,149,1.88],[3,80,2.21]]};
window.mkH12=function(card,hn,an,s,gh,ga){
 const D=window.H12||null;
 if(!D||!D.b||D.b.length<4)return;
 const lab={0:'صفر',1:'هدف',2:'هدفين',3:'3 أو أكتر'};
 const t=`<table><tr><th>أهداف الشوط الأول</th><th style="white-space:nowrap">ماتشات</th><th style="white-space:nowrap">متوسط التاني</th></tr>`+
  D.b.map(o=>`<tr><td style="overflow-wrap:anywhere">${lab[o[0]]||o[0]}</td><td dir="ltr" style="white-space:nowrap">${o[1]}</td><td dir="ltr" style="white-space:nowrap">${o[2].toFixed(2)}</td></tr>`).join('')+`</table>`;
 const lo=D.b[0], hi=D.b[D.b.length-1];
 card('🌊 الشوط الأول المفتوح بيولّد شوط تاني مفتوح',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${D.n}</b> ماتش، متوسط أهداف الشوط الأول <b dir="ltr">${D.h1}</b> ومتوسط الشوط التاني <b dir="ltr">${D.h2}</b>. الارتباط بين الاتنين <b dir="ltr">${D.r}</b>، يعني علاقة <b>ضعيفة</b> بس ماشية في اتجاه واحد: الماتش اللي شوطه الأول فيه أهداف بيبقى شوطه التاني أهدافه أكتر.</div>`+
  t+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الماتشات اللي خلص شوطها الأول من غير أهداف جابت <b dir="ltr">${lo[2].toFixed(2)}</b> هدف في المتوسط في الشوط التاني، واللي كان فيها <b>${lab[hi[0]]||hi[0]}</b> في الأول جابت <b dir="ltr">${hi[2].toFixed(2)}</b>. الفرق موجود بس مش كبير.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الأهداف من أحداث ESPN الرسمية، والدقيقة 45 وما قبلها شوط أول والباقي شوط تاني (الوقت بدل الضايع محسوب). ده ارتباط في السامبل مش سبب ونتيجة. السامبل 617 ماتش مش الموسم كامل.</div>`);
};
window.YEL=[["الليجا",135,4.44,24.9,49.0],["البريميرليج",135,4.01,23.6,39.0],["الدوري الفرنسي",114,3.53,24.9,25.0],["البوندسليجا",108,3.5,21.8,20.0],["الكالتشيو",125,3.11,21.8,23.0]];
window.mkYEL=function(card,hn,an,s,gh,ga){
 const D=window.YEL||null;
 if(!D||D.length<5)return;
 const t=`<table><tr><th>الدوري</th><th style="white-space:nowrap">كروت/ماتش</th><th style="white-space:nowrap">أخطاء/ماتش</th></tr>`+
  D.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr" style="white-space:nowrap">${o[2].toFixed(2)}</td><td dir="ltr" style="white-space:nowrap">${o[3].toFixed(1)}</td></tr>`).join('')+`</table>`;
 const hi=D[0], lo=D[D.length-1], fr=D[2];
 const max5=D.slice().sort((a,b)=>b[4]-a[4])[0], min5=D.slice().sort((a,b)=>a[4]-b[4])[0];
 card('🟨 الكروت مش على قد العنف',
  `<div style="font-size:14px;line-height:1.95"><b>${hi[0]}</b> بيطلع أكتر كروت صفراء: <b dir="ltr">${hi[2].toFixed(2)}</b> في الماتش، و<b>${lo[0]}</b> أقل واحد بـ<b dir="ltr">${lo[2].toFixed(2)}</b>. الفرق بينهم كارت وربع تقريبًا في كل ماتش.</div>`+
  t+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">والغريب إن العنف مش هو السبب: ${hi[0]} بيعمل <b dir="ltr">${hi[3].toFixed(1)}</b> خطأ في الماتش و${fr[0]} <b dir="ltr">${fr[3].toFixed(1)}</b>، يعني نفس العدد تقريبًا، بس الكروت <b dir="ltr">${hi[2].toFixed(2)}</b> ضد <b dir="ltr">${fr[2].toFixed(2)}</b>. الفرق في طريقة التحكيم مش في خشونة اللعب.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">وفي <b dir="ltr">${max5[4].toFixed(0)}%</b> من ماتشات ${max5[0]} وصل الماتش لـ٥ كروت أو أكتر، مقابل <b dir="ltr">${min5[4].toFixed(0)}%</b> في ${min5[0]}.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الكروت والأخطاء من boxscore ESPN الرسمي. السامبل <b dir="ltr">617</b> ماتش في ٥ دوريات (${D.map(o=>o[1]).join(' + ')} ماتش لكل دوري)، مش الموسم كامل، والأرقام دي وصف للسامبل مش قاعدة ثابتة.</div>`);
};
window.SOT={"b":[["1-2",245,46,27,27],["3-5",215,61,21,17],["6+",101,84,11,5]],"all":["ALL",561,59,22,19],"eq":56,"n":617};
window.mkVST=function(card,hn,an,s,gh,ga){
 const D=window.SOT||null;
 if(!D||!D.b||D.b.length<3)return;
 const t=`<table><tr><th>فرق التسديد على المرمى</th><th style="white-space:nowrap">كسب٪</th><th style="white-space:nowrap">خسر٪</th></tr>`+
  D.b.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]} تسديدة</td><td dir="ltr" style="white-space:nowrap">${o[2]}</td><td dir="ltr" style="white-space:nowrap">${o[4]}</td></tr>`).join('')+
  `<tr><td>الكل</td><td dir="ltr" style="white-space:nowrap">${D.all[2]}</td><td dir="ltr" style="white-space:nowrap">${D.all[4]}</td></tr></table>`;
 const a=D.all, small=D.b[0], big=D.b[2];
 card('🎯 التسديد على المرمى مش بيضمن الفوز',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${a[1]}</b> ماتش من <b dir="ltr">${D.n}</b> كان فيه فريق سدد على المرمى أكتر من التاني. الفريق اللي سدد أكتر كسب <b dir="ltr">${a[2]}%</b> بس، واتعادل <b dir="ltr">${a[3]}%</b> وخسر <b dir="ltr">${a[4]}%</b>.</div>`+
  t+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">لما الفرق يكون تسديدة أو اتنين بس، الماتش بيبقى شبه متساوي: كسب <b dir="ltr">${small[2]}%</b> وخسر <b dir="ltr">${small[4]}%</b> من <b dir="ltr">${small[1]}</b> ماتش. الفارق بيبان لما يكبر: مع <b>6 تسديدات أو أكتر</b> على المرمى، الكسب بيطلع <b dir="ltr">${big[2]}%</b> والخسارة <b dir="ltr">${big[4]}%</b> بس.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">يعني التسديد على المرمى مؤشر على السيطرة، لكن مش ضمان. وفي <b dir="ltr">${D.eq}</b> ماتش الفريقين سددوا على المرمى بنفس العدد، دول مستبعدين من الجدول.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">التسديد على المرمى من boxscore ESPN، والنتيجة من نتيجة الماتش الرسمية. السامبل <b dir="ltr">617</b> ماتش في ٥ دوريات، مش الموسم كامل. ده وصف للسامبل مش قاعدة ولا سبب ونتيجة.</div>`);
};
window.YCR={"win":1.72,"draw":2.05,"loss":1.92,"n":617,"more":{"loser_more":209,"equal":111,"winner_more":152},"cw":472,"cd":290,"cl":472};
window.mkYCR=function(card,hn,an,s,gh,ga){
 const D=window.YCR||null;
 if(!D||!D.more)return;
 const M=D.more, dec=M.loser_more+M.winner_more+M.equal;
 const pct=v=>Math.round(100*v/dec);
 const t=`<table><tr><th>حالة الفريق</th><th style="white-space:nowrap">ماتشات</th><th style="white-space:nowrap">كروت/ماتش</th></tr>`+
  [['كسب',D.win,D.cw],['تعادل',D.draw,D.cd],['خسر',D.loss,D.cl]].map(o=>`<tr><td>${o[0]}</td><td dir="ltr" style="white-space:nowrap">${o[2]}</td><td dir="ltr" style="white-space:nowrap">${o[1].toFixed(2)}</td></tr>`).join('')+`</table>`;
 card('🟨 الكروت بتيجي من الشد مش من الخسارة',
  `<div style="font-size:14px;line-height:1.95">الفريق اللي بيكسب بياخد <b dir="ltr">${D.win.toFixed(2)}</b> كارت في الماتش في المتوسط، واللي بيخسر <b dir="ltr">${D.loss.toFixed(2)}</b>، لكن أعلى رقم بيجي في <b>التعادل</b>: <b dir="ltr">${D.draw.toFixed(2)}</b>.</div>`+
  t+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">وفي <b dir="ltr">${dec}</b> ماتش محسوم، الفريق اللي خسر أخد كروت أكتر من اللي كسب في <b dir="ltr">${pct(M.loser_more)}%</b> من الماتشات، واللي كسب أخد أكتر في <b dir="ltr">${pct(M.winner_more)}%</b>، والباقي <b dir="ltr">${pct(M.equal)}%</b> بالتساوي.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الخلاصة: مفيش فريق بياخد كروت لأنه بيكسب أو بيخسر، الفريقين قريبين من بعض. الرقم الأعلى في التعادل يقول إن الكروت بتطلع لما الماتش يفضل مفتوح ومحدش قادر يحسمه، مش لما حد بيتأخر في النتيجة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الكروت من boxscore ESPN والنتيجة من نتيجة الماتش الرسمية. السامبل <b dir="ltr">${D.n}</b> ماتش (${D.win?'':''}<b dir="ltr">1234</b> فريق-ماتش)، مش الموسم كامل. ده وصف للسامبل مش قاعدة.</div>`);
};
window.FG={"b":[["1-15",204,69,16,15],["16-30",143,64,20,17],["31-45",92,64,24,12],["46-75",105,72,19,9],["76+",34,88,12,0]],"all":["الكل",578,69,18,13],"n":617,"skip":39};
window.mkFG=function(card,hn,an,s,gh,ga){
 const D=window.FG||null;
 if(!D||!D.b||D.b.length<5)return;
 const t=`<table><tr><th>دقيقة الهدف الأول</th><th style="white-space:nowrap">ماتشات</th><th style="white-space:nowrap">كسب٪</th></tr>`+
  D.b.map(o=>`<tr><td dir="ltr" style="white-space:nowrap">${o[0]}</td><td dir="ltr" style="white-space:nowrap">${o[1]}</td><td dir="ltr" style="white-space:nowrap">${o[2]}</td></tr>`).join('')+
  `<tr><td>${D.all[0]}</td><td dir="ltr" style="white-space:nowrap">${D.all[1]}</td><td dir="ltr" style="white-space:nowrap">${D.all[2]}</td></tr></table>`;
 const a=D.all, late=D.b[4], early=D.b[0];
 card('⚡ اللي بيسجل الأول بيكسب 69%',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${a[1]}</b> ماتش من <b dir="ltr">${D.n}</b> فيه هدف أول معروف، الفريق اللي سجل الأول كسب <b dir="ltr">${a[2]}%</b>، واتعادل <b dir="ltr">${a[3]}%</b>، وخسر <b dir="ltr">${a[4]}%</b>.</div>`+
  t+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">المفاجئ إن التوقيت مش هو اللي بيفرق: اللي سجل في أول ربع ساعة كسب <b dir="ltr">${early[2]}%</b> من <b dir="ltr">${early[1]}</b> ماتش، واللي سجل بين الدقيقة 46 و75 كسب <b dir="ltr">${D.b[3][2]}%</b>. يعني الهدف المبكر مش بيأمّن أكتر، لأن الخصم عنده وقت يرد.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الحالة الواضحة هي الهدف الأول المتأخر: بعد الدقيقة 76 الفريق كسب <b dir="ltr">${late[2]}%</b> وخسر <b dir="ltr">0%</b>، بس دي <b dir="ltr">${late[1]}</b> ماتش بس، عينة صغيرة ومتاخدش كقاعدة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">ترتيب الأهداف من أحداث ESPN الرسمية (keyEvents، بدون ركلات الترجيح)، والنتيجة من نتيجة الماتش الرسمية. <b dir="ltr">${D.skip}</b> ماتش مستبعد (مفيش هدف أو فريق الهدف مش متطابق). السامبل <b dir="ltr">${D.n}</b> ماتش مش الموسم كامل، وده وصف للسامبل مش قاعدة.</div>`);
};
window.H2M={"b":[["متعادلين",211,1.96,60],["متقدم بهدف",243,1.77,52],["متقدم بهدفين+",124,1.81,56]],"n":578,"avg":1.85};
window.mkVHT=function(card,hn,an,s,gh,ga){
 const D=window.H2M||null;
 if(!D||!D.b||D.b.length<3)return;
 const t=`<table><tr><th>الحالة في نص الشوط</th><th style="white-space:nowrap">ماتشات</th><th style="white-space:nowrap">أهداف التاني</th></tr>`+
  D.b.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr" style="white-space:nowrap">${o[1]}</td><td dir="ltr" style="white-space:nowrap">${o[2].toFixed(2)}</td></tr>`).join('')+`</table>`;
 const lvl=D.b[0], one=D.b[1], two=D.b[2];
 card('⏱️ نص الشوط الأول بيفرق في التاني؟',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${D.n}</b> ماتش، الشوط التاني جاب <b dir="ltr">${D.avg}</b> هدف في المتوسط. لما الفريقين خلصوا الشوط الأول <b>متعادلين</b>، التاني جاب <b dir="ltr">${lvl[2].toFixed(2)}</b> هدف، و<b dir="ltr">${lvl[3]}%</b> من الماتشات شافت هدفين أو أكتر.</div>`+
  t+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">لما كان فيه فريق متقدم بهدف، الرقم نزل لـ<b dir="ltr">${one[2].toFixed(2)}</b> و<b dir="ltr">${one[3]}%</b> بس. ولما الفرق كان هدفين أو أكتر رجع <b dir="ltr">${two[2].toFixed(2)}</b>. الفرق بين أعلى وأقل حالة <b dir="ltr">${(lvl[2]-one[2]).toFixed(2)}</b> هدف بس، يعني نص الشوط الأول بيشرح جزء صغير من اللي بيحصل في التاني.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الأهداف من أحداث ESPN الرسمية، والدقيقة 45 وما قبلها شوط أول والباقي شوط تاني (الوقت بدل الضايع محسوب). السامبل <b dir="ltr">${D.n}</b> ماتش من <b dir="ltr">617</b>، مش الموسم كامل، وده وصف للسامبل مش قاعدة.</div>`);
};
window.SCORE={"n": 617, "top": [["2-1", 98, 15.9], ["1-0", 86, 13.9], ["2-0", 75, 12.2], ["1-1", 59, 9.6], ["3-1", 44, 7.1], ["0-0", 39, 6.3]], "m0": 145, "m1": 230, "m2": 128};
window.mkSCORE=function(card,hn,an,s,gh,ga){
 const D=window.SCORE||null;
 if(!D||!D.top||D.top.length<5)return;
 const t=`<table><tr><th>النتيجة</th><th style="white-space:nowrap">ماتشات</th><th style="white-space:nowrap">٪</th></tr>`+
  D.top.map(o=>`<tr><td dir="ltr" style="white-space:nowrap">${o[0]}</td><td dir="ltr" style="white-space:nowrap">${o[1]}</td><td dir="ltr" style="white-space:nowrap">${o[2]}</td></tr>`).join('')+`</table>`;
 const dr=Math.round(100*D.m0/D.n), one=Math.round(100*D.m1/D.n);
 card('📊 توزيع النتايج: 2-1 هي الأكثر',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${D.n}</b> ماتش، أكتر نتيجة اتكررت هي <b dir="ltr">${D.top[0][0]}</b> في <b dir="ltr">${D.top[0][1]}</b> ماتش (<b dir="ltr">${D.top[0][2]}%</b>)، وبعدها <b dir="ltr">${D.top[1][0]}</b> و<b dir="ltr">${D.top[2][0]}</b>. يعني النتايج الضيقة هي الغالبة، مش الماتشات الكبيرة.</div>`+
  t+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">التعادل في <b dir="ltr">${D.m0}</b> ماتش (<b dir="ltr">${dr}%</b>)، والماتشات اللي فرقها هدف واحد <b dir="ltr">${D.m1}</b> (<b dir="ltr">${one}%</b>)، وفرق هدفين <b dir="ltr">${D.m2}</b>. النتيجة اللي فيها 4 أهداف أو أكتر للفريق الواحد نادرة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">النتايج من نتيجة الماتش الرسمية عند ESPN. السامبل <b dir="ltr">617</b> ماتش في ٥ دوريات، مش الموسم كامل ولا كل الكورة، فالتوزيع ده بيوصف السامبل بس.</div>`);
};
window.XCR={"b": [["أقل من 6", 123, 3.33], ["6-9", 277, 2.9], ["10-13", 166, 3.13], ["14 أو أكتر", 51, 2.86]], "n": 617, "ac": 8.5, "cr": 34.6, "gpc": 0.358, "r": -0.139};
window.mkXCR=function(card,hn,an,s,gh,ga){
 const D=window.XCR||null;
 if(!D||!D.b||D.b.length<4)return;
 const t=`<table><tr><th>عرضيات دقيقة</th><th style="white-space:nowrap">ماتشات</th><th style="white-space:nowrap">أهداف/ماتش</th></tr>`+
  D.b.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr" style="white-space:nowrap">${o[1]}</td><td dir="ltr" style="white-space:nowrap">${o[2].toFixed(2)}</td></tr>`).join('')+`</table>`;
 const lo=D.b[0], hi=D.b[3];
 card('🧲 العرضيات مش بتجيب أهداف',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${D.n}</b> ماتش، متوسط العرضيات <b dir="ltr">${D.cr}</b> في الماتش، منها <b dir="ltr">${D.ac}</b> دقيقة. يعني تقريبًا كل <b dir="ltr">3</b> عرضيات دقيقة في السامبل فيهم هدف.</div>`+
  t+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">المفاجئ إن الاتجاه معكوس شوية: الماتشات اللي فيها <b>أقل من 6</b> عرضيات دقيقة جابت <b dir="ltr">${lo[2].toFixed(2)}</b> هدف في المتوسط، واللي فيها <b>14 أو أكتر</b> جابت <b dir="ltr">${hi[2].toFixed(2)}</b> بس. الارتباط بين عدد العرضيات وإجمالي الأهداف <b dir="ltr">${D.r}</b>، سلبي وضعيف.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الفكرة إن العرضية وسيلة نقل مش مصدر أهداف لوحدها: الفريق اللي بيعرض كتير غالبًا بيلعب على الأطراف لأنه مش قادر يخترق من النص، وده مش بيزود أهدافه.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">العرضيات (كلها والدقيقة) من boxscore ESPN، والأهداف من نتيجة الماتش الرسمية. السامبل <b dir="ltr">${D.n}</b> ماتش في ٥ دوريات، مش الموسم كامل. ده ارتباط في السامبل مش سبب ونتيجة، ومفيش هنا بيانات عن نوع العرضية أو مكانها.</div>`);
};
window.E10={"b":[["فيه",138,4.2,61],["مفيش",479,2.71,29]],"n":617};
window.mkE10=function(card,hn,an,s,gh,ga){
 const D=window.E10||null;
 if(!D||!D.b||D.b.length<2)return;
 const y=D.b[0], no=D.b[1];
 const t=`<table><tr><th>هدف في أول 10 دقايق</th><th style="white-space:nowrap">ماتشات</th><th style="white-space:nowrap">أهداف/ماتش</th></tr>`+
  D.b.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr" style="white-space:nowrap">${o[1]}</td><td dir="ltr" style="white-space:nowrap">${o[2].toFixed(2)}</td></tr>`).join('')+`</table>`;
 card('⚡ هدف بدري = ماتش مفتوح',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${y[1]}</b> ماتش من <b dir="ltr">${D.n}</b> (حوالي <b dir="ltr">${Math.round(100*y[1]/D.n)}%</b>) اتسجل فيهم هدف في أول 10 دقايق. الماتشات دي جابت <b dir="ltr">${y[2].toFixed(2)}</b> هدف في المتوسط، واللي من غير هدف بدري جابت <b dir="ltr">${no[2].toFixed(2)}</b>.</div>`+
  t+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">والفرق مش بسيط: <b dir="ltr">${y[3]}%</b> من الماتشات اللي فيها هدف بدري وصلت 4 أهداف أو أكتر، مقابل <b dir="ltr">${no[3]}%</b> في اللي من غير هدف بدري. الفرق <b dir="ltr">${(y[2]-no[2]).toFixed(2)}</b> هدف، وجزء منه هو الهدف المبكر نفسه، فخد الرقم على إنه مؤشر مش سبب.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">اللي يهمك كمتابع: لو الماتش جاب هدف في أول 10 دقايق، احتمال إنه يفضل مفتوح ويجيب أهداف أكتر بيزيد بشكل واضح في السامبل ده.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الأهداف من أحداث ESPN الرسمية، والدقيقة من ساعة الماتش. السامبل <b dir="ltr">${D.n}</b> ماتش في ٥ دوريات، مش الموسم كامل. ده ارتباط في السامبل مش سبب ونتيجة.</div>`);
};
window.REDC={"n": 103, "w": 21, "d": 14, "l": 68, "gc": 2.13, "nn": 1131, "nw": 451, "nd": 276, "nl": 404, "ngc": 1.47};
window.mkREDC=function(card,hn,an,s,gh,ga){
 const D=window.REDC||null;
 if(!D||!D.n)return;
 const pct=(a,b)=>Math.round(100*a/b);
 const t=`<table><tr><th>الفريق</th><th style="white-space:nowrap">كسب٪</th><th style="white-space:nowrap">خسر٪</th></tr>`+
  `<tr><td>خد كارت أحمر</td><td dir="ltr" style="white-space:nowrap">${pct(D.w,D.n)}</td><td dir="ltr" style="white-space:nowrap">${pct(D.l,D.n)}</td></tr>`+
  `<tr><td>من غير كارت أحمر</td><td dir="ltr" style="white-space:nowrap">${pct(D.nw,D.nn)}</td><td dir="ltr" style="white-space:nowrap">${pct(D.nl,D.nn)}</td></tr></table>`;
 card('🟥 الكارت الأحمر: خسارة في تلتين الحالات',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${D.n}</b> فريق-ماتش الفريق أخد فيهم كارت أحمر. الفريق ده كسب <b dir="ltr">${pct(D.w,D.n)}%</b> بس، واتعادل <b dir="ltr">${pct(D.d,D.n)}%</b>، وخسر <b dir="ltr">${pct(D.l,D.n)}%</b>. واستقبل <b dir="ltr">${D.gc.toFixed(2)}</b> هدف في الماتش في المتوسط.</div>`+
  t+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">للمقارنة، الفريق اللي ماخدش أحمر في <b dir="ltr">${D.nn}</b> فريق-ماتش كسب <b dir="ltr">${pct(D.nw,D.nn)}%</b> وخسر <b dir="ltr">${pct(D.nl,D.nn)}%</b>، واستقبل <b dir="ltr">${D.ngc.toFixed(2)}</b> هدف. يعني الأحمر بيقلل فرص الكسب للنص تقريبًا، وبيزود الأهداف اللي بتتجاب في مرماك بـ<b dir="ltr">${(D.gc-D.ngc).toFixed(2)}</b> هدف.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">تحفظ مهم: ده ارتباط مش تجربة. الفريق اللي متأخر أو تحت ضغط بياخد كروت أكتر أصلاً، فجزء من الفرق مش سببه الكارت الأحمر نفسه.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الكروت من boxscore ESPN والنتيجة من نتيجة الماتش الرسمية. السامبل <b dir="ltr">617</b> ماتش (1234 فريق-ماتش)، والكروت الحمراء <b dir="ltr">105</b> في السامبل كله. مش الموسم كامل.</div>`);
};
window.SAVN={"n":549,"w":33,"d":23,"l":44,"sw":3.1,"sl":3.52,"eq":68,"sd":3.01};
window.mkSAVN=function(card,hn,an,s,gh,ga){
 const D=window.SAVN||null;
 if(!D||!D.n)return;
 const t=`<table><tr><th>حالة الفريق</th><th style="white-space:nowrap">إنقاذ/ماتش</th></tr>`+
  [['كسب',D.sw],['تعادل',D.sd],['خسر',D.sl]].map(o=>`<tr><td>${o[0]}</td><td dir="ltr" style="white-space:nowrap">${o[1].toFixed(2)}</td></tr>`).join('')+`</table>`;
 card('🧤 الإنقاذ مش بيكسب',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${D.n}</b> ماتش الفريقين مابيساووش في عدد الإنقاذات. الفريق اللي حارسه أنقذ أكتر كسب <b dir="ltr">${D.w}%</b> بس، واتعادل <b dir="ltr">${D.d}%</b>، وخسر <b dir="ltr">${D.l}%</b>.</div>`+
  t+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الفريق الخاسر أنقذ <b dir="ltr">${D.sl.toFixed(2)}</b> في الماتش في المتوسط، والكاسب <b dir="ltr">${D.sw.toFixed(2)}</b> بس. السبب بسيط: الإنقاذ بيزيد لما الخصم بيسدد على مرماك أكتر، فهو مؤشر على الضغط اللي عليك مش على قوة حارسك.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">يعني لو شفت حارس بيعمل إنقاذات كتير في ماتش، الأرجح إن فريقه كان تحت ضغط وبيستقبل تسديدات، مش إنه هو اللي بيصنع الفوز.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الإنقاذات من boxscore ESPN والنتيجة من نتيجة الماتش الرسمية. <b dir="ltr">${D.eq}</b> ماتش الفريقين أنقذوا نفس العدد واستُبعدوا. السامبل <b dir="ltr">617</b> ماتش مش الموسم كامل، وده ارتباط في السامبل مش سبب ونتيجة.</div>`);
};
window.HTF={"n": 617, "same": 360, "diff": 257, "cb": 32, "ll": 32};
window.mkHTF=function(card,hn,an,s,gh,ga){
 const D=window.HTF||null;
 if(!D||!D.n)return;
 const pct=v=>Math.round(100*v/D.n);
 const t=`<table><tr><th>الحالة</th><th style="white-space:nowrap">ماتشات</th><th style="white-space:nowrap">٪</th></tr>`+
  [['خلصت زي نص الشوط',D.same],['اتغيرت بعد نص الشوط',D.diff],['كان متأخر وكسب',D.cb],['كان متقدم وخسر',D.ll]]
   .map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr" style="white-space:nowrap">${o[1]}</td><td dir="ltr" style="white-space:nowrap">${pct(o[1])}</td></tr>`).join('')+`</table>`;
 card('🔄 42% من الماتشات بتتغير بعد نص الشوط',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${D.n}</b> ماتش، <b dir="ltr">${D.same}</b> (<b dir="ltr">${pct(D.same)}%</b>) خلصوا على نفس اللي كانوا عليه في نص الشوط: نفس الفريق متقدم أو نفس التعادل. و<b dir="ltr">${D.diff}</b> (<b dir="ltr">${pct(D.diff)}%</b>) النتيجة فيهم اتقلبت بعد الاستراحة.</div>`+
  t+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">التقلب الحقيقي نادر: <b dir="ltr">${D.cb}</b> ماتش بس (<b dir="ltr">${pct(D.cb)}%</b>) الفريق اللي كان متأخر في نص الشوط كسبهم، و<b dir="ltr">${D.ll}</b> ماتش الفريق اللي كان متقدم خسرهم. يعني اللي بيحصل غالبًا هو تعادل بيقلب لكسب أو خسارة، مش قلب كامل للماتش.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">اللي يهمك: نتيجة نص الشوط مش حكم نهائي، لكن في أكتر من نص الماتشات هي اللي بتفضل. لو بتتابع ماتش متقدم فيه فريق بهدف، الأرجح إنه يخلص كده.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">"نتيجة نص الشوط" هنا معناها مين كان متقدم (أو تعادل) عند الدقيقة 45، مش النتيجة بالظبط. الأهداف من أحداث ESPN الرسمية. السامبل <b dir="ltr">${D.n}</b> ماتش مش الموسم كامل.</div>`);
};
window.PEN2={"n": 617, "mp": 143, "t": 180, "g": 0, "conv": 0, "w": 87, "d": 33, "l": 40, "tot": 160};
window.mkPEN2=function(card,hn,an,s,gh,ga){
 const D=window.PEN2||null;
 if(!D||!D.tot)return;
 const pct=v=>Math.round(100*v/D.tot);
 const t=`<table><tr><th>الفريق اللي أخد البنالتي</th><th style="white-space:nowrap">ماتشات</th><th style="white-space:nowrap">٪</th></tr>`+
  [['كسب',D.w],['تعادل',D.d],['خسر',D.l]].map(o=>`<tr><td>${o[0]}</td><td dir="ltr" style="white-space:nowrap">${o[1]}</td><td dir="ltr" style="white-space:nowrap">${pct(o[1])}</td></tr>`).join('')+`</table>`;
 card('⚽ البنالتي مش ضمان للفوز',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.mp}</b> ماتش من <b dir="ltr">${D.n}</b> (<b dir="ltr">${Math.round(100*D.mp/D.n)}%</b>) كان فيهم بنالتي واحد على الأقل، وإجمالي البنالتي في السامبل <b dir="ltr">${D.t}</b>. في <b dir="ltr">${D.tot}</b> فريق-ماتش الفريق أخد بنالتي على الأقل.</div>`+
  t+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الفريق اللي أخد البنالتي كسب <b dir="ltr">${pct(D.w)}%</b> من حالاته وخسر <b dir="ltr">${pct(D.l)}%</b>. يعني البنالتي بيدي دفعة واضحة لكنه مش بيحسم الماتش لوحده: ربع الحالات تقريبًا الفريق خسرها رغم البنالتي.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">خد بالك من حد البيانات: ESPN عندها عدد البنالتي اللي اتاخد بس، مش عدد اللي دخل، فالكارت ده بيتكلم عن الماتش اللي فيه بنالتي مش عن نسبة تحويله.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">عدد البنالتي والنتيجة من boxscore ESPN ونتيجة الماتش الرسمية. السامبل <b dir="ltr">${D.n}</b> ماتش في ٥ دوريات، مش الموسم كامل. ده وصف للسامبل مش قاعدة.</div>`);
};
window.M90={"n":1878,"m90":145,"m45":62,"m44":16,"top":[[90,145],[45,62],[65,31],[48,28]],"m89":26,"e15":243};
window.mkM90=function(card,hn,an,s,gh,ga){
 const D=window.M90||null;
 if(!D||!D.n)return;
 const pct=v=>(100*v/D.n).toFixed(1);
 const t=`<table><tr><th>الدقيقة</th><th style="white-space:nowrap">أهداف</th><th style="white-space:nowrap">٪</th></tr>`+
  [['90 (الوقت بدل الضايع)',D.m90],['45',D.m45],['89',D.m89],['أول 15 دقيقة كلها',D.e15]].map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr" style="white-space:nowrap">${o[1]}</td><td dir="ltr" style="white-space:nowrap">${pct(o[1])}</td></tr>`).join('')+`</table>`;
 card('⏱️ الدقيقة 90 لوحدها فيها 145 هدف',
  `<div style="font-size:14px;line-height:1.95">من <b dir="ltr">${D.n}</b> هدف في السامبل، <b dir="ltr">${D.m90}</b> اتسجلوا في الدقيقة <b dir="ltr">90</b> لوحدها، يعني <b dir="ltr">${pct(D.m90)}%</b> من كل الأهداف. الدقيقة دي فيها أكتر من نص أهداف أول ربع ساعة كامل (<b dir="ltr">${D.e15}</b>).</div>`+
  t+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">السبب مش إن اللاعيبة بتسجل أكتر في الثانية 90: ESPN بتسجل أي هدف في الوقت بدل الضايع على الدقيقة 90، فالدقيقة دي في الحقيقة بتجمع 4 لـ6 دقايق لعب. نفس الحكاية في الدقيقة 45 (<b dir="ltr">${D.m45}</b> هدف).</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">اللي يهمك: الوقت بدل الضايع بيستاهل المتابعة، خصوصًا لو الماتش متعادل أو الفرق هدف. جزء كبير من الأهداف بييجي في الدقايق اللي الناس بتقوم فيها.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الدقايق من أحداث ESPN الرسمية (clock.value بتقف عند 90، فالوقت بدل الضايع داخل في خانة 90). السامبل <b dir="ltr">617</b> ماتش و<b dir="ltr">${D.n}</b> هدف، مش الموسم كامل.</div>`);
};
window.SUBG={"m": 617, "g": 1878, "sg": 307, "p": 16.3, "mw": 228, "mp": 37, "sub": 9.3};
window.mkSUBG=function(card,hn,an,s,gh,ga){
 const D=window.SUBG||null;
 if(!D||!D.g)return;
 const t=`<table><tr><th>الحالة</th><th style="white-space:nowrap">العدد</th><th style="white-space:nowrap">٪</th></tr>`+
  [['أهداف سجلها بدلاء',D.sg,D.p],['أهداف سجلها أساسيين',D.g-D.sg,100-D.p],['ماتشات دخل فيها بديل وسجل',D.mw,D.mp]]
   .map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr" style="white-space:nowrap">${o[1]}</td><td dir="ltr" style="white-space:nowrap">${o[2].toFixed(1)}</td></tr>`).join('')+`</table>`;
 card('🔁 البدلاء بيسجلوا سدس الأهداف',
  `<div style="font-size:14px;line-height:1.95">من <b dir="ltr">${D.g}</b> هدف في السامبل، <b dir="ltr">${D.sg}</b> سجلها لاعب دخل بديل (<b dir="ltr">${D.p}%</b>). وفي <b dir="ltr">${D.mw}</b> ماتش من <b dir="ltr">${D.m}</b> (<b dir="ltr">${D.mp}%</b>) دخل بديل وسجل.</div>`+
  t+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">كل ماتش فيه <b dir="ltr">${D.sub}</b> تبديل في المتوسط، وده بيخلي البدلاء طرف حقيقي في النتيجة مش مجرد تغيير شكلي. أكتر من تلت الماتشات شافت هدف من لاعب دخل بديل.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">اللي يهمك: لما ماتش يفضل متعادل، التبديلات بتبقى أهم من التشكيلة الأساسية. لو فريقك بيدخل بلاعيبة هجومية من الدكة، ده بيفرق في تلت الماتشات تقريبًا.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">التبديلات والأهداف من أحداث ESPN الرسمية. الهدف بيتحسب لبديل لو اللاعب دخل قبل الهدف في نفس الماتش. السامبل <b dir="ltr">${D.m}</b> ماتش مش الموسم كامل.</div>`);
};
window.CARDSUB={"y": 2343, "ys": 396, "yp": 16.9, "r": 105, "rs": 20, "rp": 19.0};
window.mkCSUB=function(card,hn,an,s,gh,ga){
 const D=window.CARDSUB||null;
 if(!D||!D.y)return;
 const t=`<table><tr><th>الكارت</th><th style="white-space:nowrap">للبدلاء</th><th style="white-space:nowrap">٪</th></tr>`+
  [['أصفر',D.ys,D.yp],['أحمر أو أصفر تاني',D.rs,D.rp]].map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr" style="white-space:nowrap">${o[1]}</td><td dir="ltr" style="white-space:nowrap">${o[2].toFixed(1)}</td></tr>`).join('')+`</table>`;
 card('🟨 البدلاء بياخدوا 17% من الكروت',
  `<div style="font-size:14px;line-height:1.95">من <b dir="ltr">${D.y}</b> كارت أصفر في السامبل، <b dir="ltr">${D.ys}</b> (<b dir="ltr">${D.yp}%</b>) على لاعبين دخلوا بدلاء. وفي الكروت الحمراء (والصفراء التانية) <b dir="ltr">${D.rs}</b> من <b dir="ltr">${D.r}</b> (<b dir="ltr">${D.rp}%</b>).</div>`+
  t+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">يعني البدلاء طرف في الكروت زي ما هما طرف في الأهداف (16.3% من الأهداف). اللاعب اللي بيدخل في آخر 20 دقيقة بيلعب بأعصاب مختلفة وبيبقى في وسط المعركة، فبياخد كارت زي ما بيسجل.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">خد بالك من حد البيانات: مفيش عندنا دقايق لعب لكل لاعب، فمينفعش نقول إن البديل بياخد كروت أكتر في الدقيقة من الأساسي. الأرقام دي أعداد ونسب من الإجمالي بس.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الكروت والتبديلات من أحداث ESPN الرسمية. الكارت بيتحسب لبديل لو اللاعب دخل قبل الكارت في نفس الماتش. السامبل <b dir="ltr">617</b> ماتش مش الموسم كامل.</div>`);
};

/* ===== v289: cards computed from a fresh ESPN sample (274 matches, 1 Nov - 14 Dec 2026, 5 leagues) ===== */
window.CARD274A={n:274,fs:4.7,fs5:66.1,avg:13.0,s10:49.3,w:136,l:72,d:66,dec:208,wp:65.4};
window.mkFOT274=function(card,hn,an,s,gh,ga){
 const D=window.CARD274A;if(!D)return;
 card('⏱️ أول تسديدة على المرمى: اللي بيوصل الأول بيكسب 65%',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${D.n}</b> ماتش، أول تسديدة في الماتش بتيجي بعد <b dir="ltr">${D.fs}</b> دقيقة في المتوسط، و<b dir="ltr">${D.fs5}%</b> من الماتشات فيها تسديدة في أول 5 دقايق. أول تسديدة <b>على المرمى</b> بتيجي بعد <b dir="ltr">${D.avg}</b> دقيقة، و<b dir="ltr">${D.s10}%</b> بس من الماتشات بتشوف تسديدة على المرمى في أول 10 دقايق.</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق اللي وصل الأول على المرمى</th><th>كسب</th><th>تعادل</th><th>خسر</th></tr><tr><td>النتيجة</td><td dir="ltr">${D.w}</td><td dir="ltr">${D.d}</td><td dir="ltr">${D.l}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">يعني <b dir="ltr">${D.wp}%</b> من الماتشات اللي اتحسمت (<b dir="ltr">${D.dec}</b> ماتش) راحت للفريق اللي سدد على المرمى الأول. الفريق اللي بيوصل الأول غالبًا بيلعب من غير ما يجري ورا النتيجة، فبيبقى قراراته أهدى.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">محسوب من أحداث ESPN الرسمية لسامبل جديد: <b dir="ltr">274</b> ماتش في الدوريات الخمسة من 1 نوفمبر لـ14 ديسمبر 2026 (مش نفس سامبل الـ617، فالأرقام مش مقارنة مباشرة). الترتيب مش معناه إن الهدف الأول على المرمى بيكسب لوحده — الفريق الأقوى غالبًا هو اللي بيوصل الأول.</div>`);
};
window.CARD274B={n:274,hf:8.1,af:11.7,hs:21.8,as:26.4,hfirst:164,afirst:110,hp:59.9};
window.mkHST274=function(card,hn,an,s,gh,ga){
 const D=window.CARD274B;if(!D)return;
 card('🏠 صاحب الأرض بيبدأ أسرع: أول تسديدة بعد 8 دقايق',
  `<table><tr><th></th><th>صاحب الأرض</th><th>الضيف</th></tr><tr><td>أول تسديدة (متوسط الدقيقة)</td><td dir="ltr">${D.hf}</td><td dir="ltr">${D.af}</td></tr><tr><td>أول تسديدة على المرمى</td><td dir="ltr">${D.hs}</td><td dir="ltr">${D.as}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">صاحب الأرض بيسدد الأول في <b dir="ltr">${D.hfirst}</b> ماتش من <b dir="ltr">${D.n}</b> (<b dir="ltr">${D.hp}%</b>). أول تسديدة لصاحب الأرض بتيجي قبل الضيف بـ<b dir="ltr">3.6</b> دقيقة في المتوسط، وأول تسديدة على المرمى قبله بـ<b dir="ltr">4.6</b> دقيقة.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الفارق مش كبير في الدقايق، لكنه ثابت في اتجاهه: الضغط الأول على أرضك بيخلي الخصم يبدأ متأخر خطوة. اللي يهمك كمدرب ضيف: أول 10 دقايق من غير تسديدة بيسيب الأرض تكسب الوقت.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: <b dir="ltr">274</b> ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026، من أحداث ESPN الرسمية.</div>`);
};
window.CARD274C={n:145,w:103,d:31,l:11,pct:71.0,dp:21.4,lp:7.6};
window.mkBH274=function(card,hn,an,s,gh,ga){
 const D=window.CARD274C;if(!D)return;
 card('🥅 اللي بيسجل في الشوطين بيكسب 71%',
  `<div style="font-size:14px;line-height:1.95">في السامبل، <b dir="ltr">${D.n}</b> حالة فريق سجل هدف في الشوط الأول وهدف في التاني في نفس الماتش. منهم <b dir="ltr">${D.w}</b> كسبوا، <b dir="ltr">${D.d}</b> تعادلوا، و<b dir="ltr">${D.l}</b> بس خسروا — يعني <b dir="ltr">${D.pct}%</b> فوز.</div>`+
  `<table style="margin-top:8px"><tr><th>الحالة</th><th>عدد</th><th>٪</th></tr><tr><td>كسب</td><td dir="ltr">${D.w}</td><td dir="ltr">${D.pct}</td></tr><tr><td>تعادل</td><td dir="ltr">${D.d}</td><td dir="ltr">${D.dp}</td></tr><tr><td>خسر</td><td dir="ltr">${D.l}</td><td dir="ltr">${D.lp}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">التسجيل في الشوطين معناه إن الفريق قدر يفرض أسلوبه مرتين، قبل الاستراحة وبعد تعديلات الخصم. الخسارة بعد كده بتحصل في 7.6% بس من الحالات.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: <b dir="ltr">274</b> ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026، من أحداث ESPN الرسمية. الأهداف العكسية مش محسوبة للفريق اللي استفاد.</div>`);
};
window.CARD274D=[["Kylian Mbappé","Real Madrid",31,14,4],["Yassir Zabiri","Racing Santander",27,13,5],["Mateo Pellegrino","Fiorentina",25,11,4],["Nikola Krstovic","Atalanta",24,13,4],["Farès Ghedjemis","Frosinone",24,11,3],["Ludovic Ajorque","Brest",23,12,3],["Donyell Malen","AS Roma",22,9,6],["Lukas Petkov","SV Elversberg",22,9,1]];
window.mkSHT274=function(card,hn,an,s,gh,ga){
 const D=window.CARD274D||[];if(!D.length)return;
 const rows=D.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td class="mut" style="overflow-wrap:anywhere">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td><td dir="ltr">${o[4]}</td><td dir="ltr">${(100*o[4]/o[2]).toFixed(1)}</td></tr>`).join('');
 card('🎯 أكتر اللاعبين تسديدًا: مش الأهداف',
  `<div style="font-size:13px;line-height:1.9">الترتيب بعدد التسديدات (مش الأهداف) في السامبل الجديد. العمود الأخير: كام تسديدة بقت هدف.</div>`+
  `<table style="margin-top:8px"><tr><th>اللاعب</th><th>الفريق</th><th>تسديد</th><th>على المرمى</th><th>أهداف</th><th>تحويل٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">اللي بيسدد كتير مش بالضرورة اللي بيسجل: <b>Mbappé</b> أكتر واحد بياخد تسديد (31) وتحويله 12.9%، و<b>Malen</b> بـ22 تسديدة بس حوّل 27.3%. و<b>Petkov</b> 22 تسديدة بهدف واحد (4.5%) — ده فريق بيوصله الكورة في مكان غلط.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: <b dir="ltr">274</b> ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026. التسديدات من أحداث ESPN الرسمية (كل التسديدات: على المرمى، برا، ومتصدية)، والأهداف العكسية مش محسوبة.</div>`);
};
window.CARD274E={b:[1026,1167,1253,1528,1243,1722],tot:7939,g:[109,116,116,140,130,182],gt:793};
window.mkSHTB274=function(card,hn,an,s,gh,ga){
 const D=window.CARD274E;if(!D||!D.tot)return;
 const LB=['0-15','15-30','30-45','45-60','60-75','75-90+'];
 const rows=LB.map((l,i)=>`<tr><td dir="ltr">${l}</td><td dir="ltr">${D.b[i]}</td><td dir="ltr">${(100*D.b[i]/D.tot).toFixed(1)}</td><td dir="ltr">${D.g[i]}</td><td dir="ltr">${(100*D.g[i]/D.gt).toFixed(1)}</td></tr>`).join('');
 const last=D.b[5]/D.tot*100, last3=D.b[3]+D.b[4]+D.b[5];
 card('📐 التسديد بيزيد في الآخر: 37% بعد الدقيقة 75',
  `<div style="font-size:13px;line-height:1.9">توزيع <b dir="ltr">${D.tot}</b> تسديدة على أرباع الساعة، ومعاها نسبة الأهداف.</div>`+
  `<table style="margin-top:8px"><tr><th>الدقايق</th><th>تسديد</th><th>٪</th><th>أهداف</th><th>٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">آخر ربع ساعة لوحده فيه <b dir="ltr">${last.toFixed(1)}%</b> من كل التسديدات و<b dir="ltr">${(100*D.g[5]/D.gt).toFixed(1)}%</b> من كل الأهداف، والدقايق من 45 لـ90 فيها <b dir="ltr">${(100*last3/D.tot).toFixed(1)}%</b> من التسديدات. الشوط الأول كله (0-45) فيه <b dir="ltr">${(100*(D.b[0]+D.b[1]+D.b[2])/D.tot).toFixed(1)}%</b> بس.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">القراءة: الفريق اللي ورا بيرمي كل حاجة في الآخر، والفريق اللي قدام بينزل للدفاع، فالأرقام بتتراكم. عشان كده تقييم شوط أول هادي لازم يتقال معاه إن الشوط التاني بيحصل فيه أكتر من نص الشغل.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: <b dir="ltr">274</b> ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026. الدقايق من ساعة ESPN الرسمية، والدقايق بدل الضائع داخلة في آخر ربع.</div>`);
};
window.CARD274F={n:274,o1:493,o2:505,pct:50.6,per:3.64,top:[["Celta Vigo",4.6,5],["Málaga",4.0,5],["Valencia",3.67,6],["Sassuolo",3.33,6],["Real Madrid",3.29,7],["Leeds United",3.17,6]]};
window.mkOFF274=function(card,hn,an,s,gh,ga){
 const D=window.CARD274F;if(!D)return;
 const rows=D.top.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🚩 التسلل مش بيزيد في التاني: 50.6% بس',
  `<div style="font-size:14px;line-height:1.95">عكس الكروت والأهداف، التسلل متوزع بالتساوي: <b dir="ltr">${D.o1}</b> في الشوط الأول مقابل <b dir="ltr">${D.o2}</b> في التاني (<b dir="ltr">${D.pct}%</b>). متوسط <b dir="ltr">${D.per}</b> تسلل لكل ماتش.</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>تسلل/ماتش</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">يعني التسلل مش بيتأثر بالوقت ولا بالتعب زي الكروت (69% منها في التاني): هو أسلوب لعب. الفرق اللي بتلعب بخط دفاع عالي ومهاجمين بيجروا بدري بتاخد تسلل أكتر في أي وقت. <b>Celta Vigo</b> و<b>Málaga</b> في القمة بـ4.6 و4.0 تسلل في الماتش.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: <b dir="ltr">274</b> ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026، من أحداث ESPN الرسمية. الفرق اللي لعبت ماتشات قليلة في السامبل (5-7) أرقامها أقل ثباتًا.</div>`);
};

/* ===== v290: five more cards from the same fresh ESPN sample (274 matches, 1 Nov - 14 Dec 2026) ===== */
window.MLNEXT=['mkFOT274','mkHST274','mkBH274','mkSHT274','mkSHTB274','mkOFF274','mkSUB274','mkCRN274','mkH2S274','mkCARDHA274','mkSHT2H274','mkSNAP291','mkSOT291','mkGOALS291','mkHALFD291','mkHALF2G291','mkSUBT292','mkREDT292','mkTOPCLUB292','mkPEN292','mkOG292','mkZONE293','mkLONG293','mkFOULP293','mkFOULW293','mkFOULT293','mkPOSS294','mkLOWP294','mkPOSW294','mkPASS294','mkSAV294','mkTIME295','mkFORM295','mkLGG295','mkLGH295','mkLGP295','mkSHB296','mkCAB296','mkCOB296','mkPOB296','mkOFB296','mkEARLY297','mkLATE297','mkCARD1H297','mkLRSH297','mkSETP297','mkGDIST298','mkSOTD298','mkSCOREALL298','mkCONCALL298','mkTWOALL298','mkLRSHP299','mkGK299','mkMATCHSC299','mkEFF299','mkSTOPG300','mkSTOPC300','mkCORNG300','mkCORNT300','mkF10300','mkUCLG301','mkUCLH301','mkUCLBIG301','mkUCLTOP301','mkUCLH2301','mkUELG302','mkUELH302','mkUELBIG302','mkUELTOP302','mkUELD302','mkCLG303','mkCLH303','mkCLD303','mkCLBIG303','mkCLTOP303'];
window.CARD290A={n:96,tm:4.6,five:70.1,top:[["Rayo Vallecano",5.33,6],["Athletic Club",5.14,7],["AFC Bournemouth",5.0,6],["Manchester United",5.0,6],["Elche",5.0,6],["Real Sociedad",5.0,7]],low:[["Sunderland",2.67,6],["Manchester City",3.5,6],["Getafe",3.67,6],["Marseille",3.67,6],["Brest",3.67,6]]};
window.mkSUB274=function(card,hn,an,s,gh,ga){
 const D=window.CARD290A;if(!D)return;
 const rows=D.top.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 const lows=D.low.map(o=>`${o[0]} (${o[1]})`).join('، ');
 card('🔁 الدكة: 70% من الفرق بتستخدم الخمسة',
  `<div style="font-size:14px;line-height:1.95">متوسط التبديلات لكل فريق في الماتش <b dir="ltr">${D.tm}</b>، و<b dir="ltr">${D.five}%</b> من مشاركات الفرق (من <b dir="ltr">${D.n}</b> فريق في السامبل) الفريق استخدم 5 تبديلات أو أكتر.</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>تبديل/ماتش</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">في القاع: ${lows}. الفرق اللي بتستنى في التبديل (زي سندرلاند 2.67) بتخلص الماتش بنفس التشكيلة تقريبًا، واللي بيبدل بدري (رايو 5.33) بيحاول يغير شكل الماتش.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: <b dir="ltr">274</b> ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026، من أحداث ESPN الرسمية. الفرق اللي لعبت 5-7 ماتشات بس أرقامها أقل ثباتًا.</div>`);
};
window.CARD290B={c1:1321,c2:1474,pct:52.7,per:10.2};
window.mkCRN274=function(card,hn,an,s,gh,ga){
 const D=window.CARD290B;if(!D)return;
 card('⛳ الركنيات بتزيد في التاني: 52.7%',
  `<table><tr><th></th><th>ركنيات</th><th>٪</th></tr><tr><td>الشوط الأول</td><td dir="ltr">${D.c1}</td><td dir="ltr">${(100*D.c1/(D.c1+D.c2)).toFixed(1)}</td></tr><tr><td>الشوط التاني</td><td dir="ltr">${D.c2}</td><td dir="ltr">${D.pct}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">متوسط <b dir="ltr">${D.per}</b> ركنية لكل ماتش. الفرق بترمي أكتر في التاني لأن اللي ورا بيدفع ناس للأمام والكرات بتبقى في آخر تلت الملعب أكتر.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الفارق مش ضخم (2.7 نقطة)، فلو فريقك مسيطر على الركنيات في الأول، التوقع إنه يكمل مش مضمون — الرقم بيقرب من النص في التاني.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: <b dir="ltr">274</b> ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026، من أحداث ESPN الرسمية.</div>`);
};
window.CARD290C={n:274,avg:4.0,s5:71.5,s10:93.1};
window.mkH2S274=function(card,hn,an,s,gh,ga){
 const D=window.CARD290C;if(!D)return;
 card('⏱️ الشوط التاني بيبدأ أسرع: أول تسديدة بعد 4 دقايق',
  `<div style="font-size:14px;line-height:1.95">أول تسديدة في الشوط التاني بتيجي بعد <b dir="ltr">${D.avg}</b> دقيقة من بداية الشوط (يعني الدقيقة 49 تقريبًا) في المتوسط. و<b dir="ltr">${D.s5}%</b> من الماتشات فيها تسديدة في أول 5 دقايق من التاني، و<b dir="ltr">${D.s10}%</b> في أول 10.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">يعني الاستراحة مش بتوقف الإيقاع: الفريقين بيرجعوا بنفس الضغط تقريبًا من أول دقيقة. لو فريقك كان بيدخل الشوط التاني بهدوء، الأرقام بتقول إن الخصم غالبًا هيسدد قبله.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">المقارنة: أول تسديدة في الماتش كله بتيجي بعد <b dir="ltr">4.7</b> دقيقة — يعني نفس السرعة تقريبًا من غير أي إحماء.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: <b dir="ltr">274</b> ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026. أول تسديدة بعد الاستراحة من أحداث ESPN الرسمية (كل التسديدات).</div>`);
};
window.CARD290D={h:1.95,a:2.17,away:[["Villarreal",1.67,6.0],["Lille",1.0,4.0],["AS Roma",1.0,3.67],["Frosinone",1.33,4.0]],home:[["Levante",4.0,1.0],["Valencia",4.0,1.5],["Málaga",3.67,1.5]]};
window.mkCARDHA274=function(card,hn,an,s,gh,ga){
 const D=window.CARD290D;if(!D)return;
 const aw=D.away.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 const hm=D.home.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🟨 بره أرضك بتاخد كروت أكتر',
  `<div style="font-size:14px;line-height:1.95">متوسط الكروت: <b dir="ltr">${D.a}</b> للفريق الضيف مقابل <b dir="ltr">${D.h}</b> لصاحب الأرض — يعني الضيف بياخد <b dir="ltr">11%</b> كروت أكتر. الفارق صغير لكنه ثابت في اتجاهه.</div>`+
  `<table style="margin-top:8px"><tr><th>فريق</th><th>كروت على أرضه</th><th>بره</th></tr>${aw}${hm}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أوضح الحالات: فياريال 1.67 على أرضه مقابل 6.0 بره، وليل 1.0 مقابل 4.0. وفي الاتجاه العكسي ليفانتي 4.0 على أرضه مقابل 1.0 بره. الفارق هنا فردي أكتر منه ظاهرة، لأن الأرقام من 5-7 ماتشات للفريق.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: <b dir="ltr">274</b> ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026، من أحداث ESPN الرسمية. الكروت الصفراء والحمراء والصفراء التانية محسوبة.</div>`);
};
window.CARD290E={pct:56.6,top:[["Lille",77.5,5],["Mainz",71.4,5],["SC Paderborn 07",71.1,5],["Fiorentina",67.0,6],["Werder Bremen",66.7,5],["Newcastle United",65.9,7]],low:[["Parma",43.1,6],["Osasuna",44.3,6],["Deportivo",44.4,6],["Hull City",44.4,6]]};
window.mkSHT2H274=function(card,hn,an,s,gh,ga){
 const D=window.CARD290E;if(!D)return;
 const rows=D.top.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🔁 مين بيجمع تسديده في الشوط التاني',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.pct}%</b> من كل التسديدات في السامبل بتيجي في الشوط التاني. بس فيه فرق بين الفرق: اللي بيسيب شغله للآخر وبيضغط متأخر، واللي بيوزع مجهوده على الماتش.</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>٪ تسديداته في التاني</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">في القاع: ${D.low.map(o=>o[0]+' ('+o[1]+'%)').join('، ')}. ليل 77.5% من تسديده في التاني — فريق بيلعب على الشوط التاني، وبارما 43.1% بيسدد أكتر في الأول وبيخلص الماتش بأقل.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: <b dir="ltr">274</b> ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026. النسب من أحداث ESPN الرسمية لكل فريق (5-7 ماتشات للفريق، فالأرقام الفردية تقريبية).</div>`);
};

/* ===== v291: five sample-level cards from the fresh ESPN sample (274 matches, 1 Nov - 14 Dec 2026) ===== */
window.CARD291A={n:274,gpm:3.0,shots:29.0,sot:9.3,cards:4.12,corn:10.2,off:3.64,fouls:22.4,subs:9.2,hw:43.8,dr:24.1,aw:32.1};
window.mkSNAP291=function(card,hn,an,s,gh,ga){
 const D=window.CARD291A;if(!D)return;
 const rows=[['أهداف لكل ماتش',D.gpm],['تسديدات لكل ماتش',D.shots],['تسديد على المرمى',D.sot],['كروت لكل ماتش',D.cards],['ركنيات لكل ماتش',D.corn],['تسلل لكل ماتش',D.off],['أخطاء لكل ماتش',D.fouls],['تبديلات لكل ماتش',D.subs]].map(o=>`<tr><td class="mut">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 card('📋 بطاقة السامبل الجديد: 3.0 هدف للماتش',
  `<div style="font-size:13px;line-height:1.9">دي الأرقام اللي كل كروت السامبل الجديد مبنية عليها: <b dir="ltr">274</b> ماتش في 5 دوريات (إنجليزي، إسباني، إيطالي، ألماني، فرنسي) من 1 نوفمبر لـ14 ديسمبر 2026.</div>`+
  `<table style="margin-top:8px">${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">نتايج السامبل: صاحب الأرض كسب <b dir="ltr">${D.hw}%</b>، تعادل <b dir="ltr">${D.dr}%</b>، والضيف كسب <b dir="ltr">${D.aw}%</b>.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">ملاحظة مهمة: ده سامبل مختلف عن سامبل الـ617 القديم اللي كروت تانية في الصفحة مبنية عليه — الأرقام هنا محدّثة بس مش مقارنة مباشرة، والسامبل مش الموسم كامل.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">الأهداف والنتايج من نتايج ESPN الرسمية، والباقي من أحداث الماتشات بعد إزالة الأحداث المكررة. أي رقم هنا تقدير محسوب مش إحصائية رسمية.</div>`);
};
window.CARD291B={sh:7939,sot:2550,pct:32.1,g:822,gps:3.1};
window.mkSOT291=function(card,hn,an,s,gh,ga){
 const D=window.CARD291B;if(!D)return;
 card('🎯 التسديد على المرمى: 32% بس',
  `<div style="font-size:14px;line-height:1.95">من <b dir="ltr">${D.sh}</b> تسديدة في السامبل، <b dir="ltr">${D.sot}</b> بس على المرمى (<b dir="ltr">${D.pct}%</b>)، و<b dir="ltr">${D.g}</b> هدف. يعني هدف واحد لكل <b dir="ltr">${D.gps}</b> تسديدة على المرمى.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">التفصيل: تلت التسديدات بتوصل للمرمى، وتلت اللي بيوصل بيدخل. عشان كده الفريق اللي بيسدد 15 مرة بيسجل في المتوسط هدف ونص بس، والفرق بين فريق بيسجل وفريق لأ هو اللي بيحصل في الـ6 تسديدات اللي على المرمى مش في الـ15.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: <b dir="ltr">274</b> ماتش، 1 نوفمبر–14 ديسمبر 2026. التسديدات من أحداث ESPN الرسمية (على المرمى، برا، ومتصدية)، والأهداف العكسية (29) مش محسوبة كتسديدة.</div>`);
};
window.CARD291C={n:274,five:47,pct:17.2,avg:6.0,dist:[[0,5.5],[1,14.2],[2,23.7],[3,22.3],[4,17.2],[5,7.3]]};
window.mkGOALS291=function(card,hn,an,s,gh,ga){
 const D=window.CARD291C;if(!D)return;
 const rows=D.dist.map(o=>`<tr><td dir="ltr">${o[0]}${o[0]===5?'+':''}</td><td dir="ltr">${o[1]}%</td></tr>`).join('');
 card('🔥 الماتشات المفتوحة: 17% فيها 5 أهداف أو أكتر',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.five}</b> ماتش من <b dir="ltr">${D.n}</b> (<b dir="ltr">${D.pct}%</b>) خلصوا بـ5 أهداف أو أكتر، ومتوسط الأهداف فيهم <b dir="ltr">${D.avg}</b>.</div>`+
  `<table style="margin-top:8px"><tr><th>أهداف الماتش</th><th>٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أغلب الماتشات (46%) بتخلص بـ2 أو 3 أهداف. الماتش الهادي (0 أو هدف) 19.7% بس، والماتش المجنون (6+) 9.9%. يعني لو بتتفرج على ماتش وبتقول «ده هيكون مفتوح»، الاحتمال الأكبر إنه يخلص 2-1 أو 1-1 مش 5-3.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: <b dir="ltr">274</b> ماتش، 1 نوفمبر–14 ديسمبر 2026، من نتايج ESPN الرسمية.</div>`);
};
window.CARD291D={th:1096,z:50.2,o:33.9,t:11.0,tt:4.8};
window.mkHALFD291=function(card,hn,an,s,gh,ga){
 const D=window.CARD291D;if(!D)return;
 card('📊 توزيع أهداف الفريق في الشوط: نص الأنصاف بتنتهي صفر',
  `<table><tr><th>أهداف الفريق في الشوط</th><th>٪ من أنصاف الشوطين</th></tr><tr><td>0</td><td dir="ltr">${D.z}</td><td></td></tr><tr><td>1</td><td dir="ltr">${D.o}</td><td></td></tr><tr><td>2</td><td dir="ltr">${D.t}</td><td></td></tr><tr><td>3+</td><td dir="ltr">${D.tt}</td><td></td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">من <b dir="ltr">${D.th}</b> نصف شوط (فريق × شوط)، <b dir="ltr">${D.z}%</b> خلصوا من غير هدف، و<b dir="ltr">${D.t+D.tt}%</b> بس فيهم هدفين أو أكتر. الشوط اللي فيه 3 أهداف أو أكتر نادر: <b dir="ltr">${D.tt}%</b>.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الاستخدام العملي: لو فريقك استقبل هدف، الاحتمال الأكبر إن الشوط يخلص بهدف واحد لكل فريق أو بلا زيادة — مش انهيار. واللي بيسجل هدفين في شوط واحد بيكسب 86% (كارت تاني في الصفحة).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: <b dir="ltr">274</b> ماتش، 1 نوفمبر–14 ديسمبر 2026، من أحداث ESPN الرسمية. الأهداف العكسية مش محسوبة للفريق.</div>`);
};
window.CARD291E={n:154,tot:548,w:118,d:24,l:12,pct:76.6,dp:15.6,lp:7.8};
window.mkHALF2G291=function(card,hn,an,s,gh,ga){
 const D=window.CARD291E;if(!D)return;
 card('⚽ هدفين في شوط واحد = 77% فوز',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${D.n}</b> حالة فريق سجل هدفين أو أكتر في شوط واحد (من <b dir="ltr">${D.tot}</b> مشاركة فريق في السامبل)، الفريق كسب <b dir="ltr">${D.w}</b>، تعادل <b dir="ltr">${D.d}</b>، وخسر <b dir="ltr">${D.l}</b> بس — يعني <b dir="ltr">${D.pct}%</b> فوز.</div>`+
  `<table style="margin-top:8px"><tr><th>النتيجة</th><th>عدد</th><th>٪</th></tr><tr><td>فوز</td><td dir="ltr">${D.w}</td><td dir="ltr">${D.pct}</td></tr><tr><td>تعادل</td><td dir="ltr">${D.d}</td><td dir="ltr">${D.dp}</td></tr><tr><td>خسارة</td><td dir="ltr">${D.l}</td><td dir="ltr">${D.lp}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الشوط اللي فيه هدفين هو الفرق بين ماتش متعادل وماتش محسوم: 12 خسارة بس من 154، و24 تعادل. عشان كده أخطر حاجة في الماتش مش الهدف الأول — هي الدقايق اللي الفريق بياخد فيها هدفين ورا بعض.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: <b dir="ltr">274</b> ماتش، 1 نوفمبر–14 ديسمبر 2026، من أحداث ESPN الرسمية. الحالة محسوبة لكل فريق في كل ماتش (548 مشاركة فريق).</div>`);
};
/* ===== v292: five more cards from the fresh ESPN sample (274 matches, 1 Nov - 14 Dec 2026) ===== */
window.CARD292A={n:2521,b:[[10.3,'قبل الاستراحة (≤45)'],[9.4,'46-60'],[39.9,'61-75'],[40.3,'76+']],after60:80.2,med:71.9};
window.mkSUBT292=function(card,hn,an,s,gh,ga){
 const D=window.CARD292A;if(!D)return;
 const rows=D.b.map(o=>`<tr><td class="mut" style="overflow-wrap:anywhere">${o[1]}</td><td dir="ltr">${o[0]}%</td></tr>`).join('');
 card('🔁 التبديلات: 80% بعد الدقيقة 60',
  `<div style="font-size:14px;line-height:1.95">من <b dir="ltr">${D.n}</b> تبديل في السامبل، <b dir="ltr">${D.after60}%</b> حصلوا بعد الدقيقة 60، والدقيقة المتوسطة للتبديل <b dir="ltr">${D.med}</b>.</div>`+
  `<table style="margin-top:8px"><tr><th>وقت التبديل</th><th>٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">التوزيع بيقول حاجة مهمة: المدربين بيستنوا لآخر تلت الماتش. التبديل قبل الاستراحة نادر (10.3%)، وأغلب الشغل بيحصل في آخر 30 دقيقة. يعني لو فريقك محتاج تغيير بدري، هو بيعمل حاجة الأغلبية مش بتعملها.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: <b dir="ltr">274</b> ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026، من أحداث ESPN الرسمية (بعد إزالة الأحداث المكررة).</div>`);
};
window.CARD292B={n:48,b:[[16.7,'≤30'],[18.8,'31-60'],[18.8,'61-80'],[45.8,'81+']]};
window.mkREDT292=function(card,hn,an,s,gh,ga){
 const D=window.CARD292B;if(!D)return;
 const rows=D.b.map(o=>`<tr><td dir="ltr">${o[1]}</td><td dir="ltr">${o[0]}%</td></tr>`).join('');
 card('🟥 الكروت الحمراء بتطلع في الآخر: 46% بعد 81',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.n}</b> كارت أحمر في السامبل (كارت أحمر مباشر أو أصفر تاني). <b dir="ltr">45.8%</b> منهم بعد الدقيقة 81 — يعني آخر 10 دقايق فيها ضعف نص الكروت الحمراء المتوقعة لو كانوا متوزعين بالتساوي.</div>`+
  `<table style="margin-top:8px"><tr><th>الدقيقة</th><th>٪ من الحمراء</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">السبب مش غامض: التعب، والفريق اللي ورا بيدخل بتدخلات متأخرة، والوقت بدل الضائع بيطول. عشان كده الفريق اللي متقدم بهدف في آخر 10 دقايق لازم يلعب بذكاء — الخطر مش بس هدف، ده كمان نقص لاعب.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: <b dir="ltr">274</b> ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026، من أحداث ESPN الرسمية.</div>`);
};
window.CARD292C=[["Raphinha","Barcelona",7,18],["Donyell Malen","AS Roma",6,22],["Amine Gouiri","Marseille",6,19],["Patrik Schick","Bayer Leverkusen",6,18],["Francesco Pio Esposito","Internazionale",6,12],["Yassir Zabiri","Racing Santander",5,27],["Felix Nmecha","Borussia Dortmund",5,18],["Esteban Lepaul","Stade Rennais",5,17]];
window.mkTOPCLUB292=function(card,hn,an,s,gh,ga){
 const D=window.CARD292C||[];if(!D.length)return;
 const rows=D.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td class="mut" style="overflow-wrap:anywhere">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('👟 هداف كل فريق: رافينيا 7 مع برشلونة',
  `<div style="font-size:13px;line-height:1.9">أعلى هداف لكل نادي في السامبل (96 فريق، أعلى 8). العمود الأخير: عدد التسديدات.</div>`+
  `<table style="margin-top:8px"><tr><th>اللاعب</th><th>الفريق</th><th>أهداف</th><th>تسديد</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">رافينيا في القمة بـ7 أهداف من 18 تسديدة، وإسبوزيتو 6 أهداف من 12 تسديدة بس (أعلى تحويل بين الكبار). زابيري محتاج 27 تسديدة لـ5 أهداف — فريق بيوصله الكورة كتير من غير نتيجة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: <b dir="ltr">274</b> ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026. الأهداف من أحداث ESPN الرسمية (الأهداف العكسية مش محسوبة للاعب).</div>`);
};
window.CARD292D={n:87,sc:67,sv:13,mi:7,pct:77.0,every:3.1};
window.mkPEN292=function(card,hn,an,s,gh,ga){
 const D=window.CARD292D;if(!D)return;
 card('⚽ البنالتي: 87 ضربة، 77% دخلت',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.n}</b> ضربة جزاء في <b dir="ltr">274</b> ماتش — واحدة كل <b dir="ltr">${D.every}</b> ماتش. <b dir="ltr">${D.sc}</b> دخلت (<b dir="ltr">${D.pct}%</b>)، <b dir="ltr">${D.sv}</b> اتصدت، و<b dir="ltr">${D.mi}</b> بره.</div>`+
  `<table style="margin-top:8px"><tr><th>النتيجة</th><th>عدد</th><th>٪</th></tr><tr><td>هدف</td><td dir="ltr">${D.sc}</td><td dir="ltr">${D.pct}</td></tr><tr><td>تصدي</td><td dir="ltr">${D.sv}</td><td dir="ltr">14.9</td></tr><tr><td>بره</td><td dir="ltr">${D.mi}</td><td dir="ltr">8.0</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">يعني كل 4 بنالتي فيهم واحدة بتضيع. الرقم ده بيخلي البنالتي مش «هدف مضمون» زي ما الناس فاكرة، وأي فريق بيعتمد على البنالتي كخطة هجومية بيخسر فرص.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: <b dir="ltr">274</b> ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026، من أحداث ESPN الرسمية.</div>`);
};
window.CARD292E={g:29,m:27,n:274,pct:9.9};
window.mkOG292=function(card,hn,an,s,gh,ga){
 const D=window.CARD292E;if(!D)return;
 card('🥅 الأهداف العكسية: 29 هدف في 27 ماتش',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.g}</b> هدف عكسي في <b dir="ltr">${D.m}</b> ماتش من <b dir="ltr">${D.n}</b> — يعني <b dir="ltr">${D.pct}%</b> من الماتشات فيها هدف عكسي، وهدف من كل 28 هدف في السامبل تقريبًا.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">ده رقم مش صغير: الهدف العكسي مش حادثة نادرة، هو تقريبًا هدف كل 9 ماتشات. وأغلبها بيحصل من كرات مشتركة بين المدافع والحارس أو تشتيت متسرع.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">عشان كده أي تحليل بيحسب نقاط فريق لازم يفصل الهدف العكسي: مش مؤشر على هجوم قوي، ومش بالضرورة غلطة دفاعية كبيرة — ساعات هو رد فعل على كورة في مكان صعب.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: <b dir="ltr">274</b> ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026، من أحداث ESPN الرسمية.</div>`);
};

/* ===== v293: shot zones, long-range goals, fouls (sample 274 matches, 1 Nov - 14 Dec 2026) ===== */
window.CARD293A={z:[["جوه 6 متر",350,144],["6–16.5 متر",3673,488],["16.5–25 متر",2387,126],["برا 25 متر",1529,35]],sh:7939,g:793};
window.mkZONE293=function(card,hn,an,s,gh,ga){
 const D=window.CARD293A;if(!D)return;
 const rows=D.z.map(o=>{const c=(100*o[2]/o[1]);return `<tr><td class="mut" style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${c.toFixed(1)}</td></tr>`}).join('');
 const inShots=D.z[0][1]+D.z[1][1], inGoals=D.z[0][2]+D.z[1][2];
 card('🎯 من فين بتدخل الأهداف: 80% من جوه 16 متر',
  `<div style="font-size:13px;line-height:1.9">توزيع <b dir="ltr">${D.sh}</b> تسديدة و<b dir="ltr">${D.g}</b> هدف على مسافات التسديد. العمود الأخير: كام تسديدة بقت هدف.</div>`+
  `<table style="margin-top:8px"><tr><th>المسافة</th><th>تسديد</th><th>هدف</th><th>تحويل٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">التسديد من جوه 16.5 متر هو <b dir="ltr">${(100*inShots/D.sh).toFixed(1)}%</b> من التسديدات بس بيسجل <b dir="ltr">${(100*inGoals/D.g).toFixed(1)}%</b> من الأهداف. جوه 6 متر التحويل <b dir="ltr">${(100*D.z[0][2]/D.z[0][1]).toFixed(1)}%</b> — كل 2.4 تسديدة هدف.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 1 نوفمبر–14 ديسمبر 2026. المسافات محسوبة على محاور ملعب 105×68 من مكان التسديدة في أحداث ESPN، والبنالتي مش داخل (مكانه ثابت).</div>`);
};
window.CARD293B={sh:1529,pct:19.3,g:35,gpct:4.4,teams:["Villarreal","Atlético Madrid","Deportivo","Genoa","Hamburg SV","Marseille"]};
window.mkLONG293=function(card,hn,an,s,gh,ga){
 const D=window.CARD293B;if(!D)return;
 card('🎯 التسديد من برا: 19% من التسديدات و4.4% من الأهداف',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.sh}</b> تسديدة من برا 25 متر (<b dir="ltr">${D.pct}%</b> من كل التسديدات) سجلت <b dir="ltr">${D.g}</b> هدف بس (<b dir="ltr">${D.gpct}%</b> من كل الأهداف).</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">والـ35 هدف دول جايين من <b>35 لاعب مختلف</b> — مفيش لاعب سجل أكتر من هدف واحد من برا المنطقة في السامبل كله. على مستوى الفرق، أعلى رقم هدفين لكل فريق: ${D.teams.join('، ')}.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">القراءة: التسديد من بعيد مش خطة، هو لحظة فردية. الفريق اللي بيسدد كتير من برا (زي اللي بيلاقي نفسه مقفول) نادرًا ما بياخد منها نتيجة — التحويل 2.3% يعني 44 تسديدة لكل هدف.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026، من أحداث ESPN الرسمية. المسافة من مكان التسديدة على ملعب 105×68.</div>`);
};
window.CARD293C=[["Ilario Monterisi","Frosinone",22],["Antoine Mille","Troyes",17],["Umar Sadiq","Valencia",16],["Jayden Bogle","Leeds United",15],["Liam Delap","Nottingham Forest",15],["Trai Hume","Sunderland",15],["Álex Berenguer","Athletic Club",15],["Patrizio Masini","Frosinone",15]];
window.mkFOULP293=function(card,hn,an,s,gh,ga){
 const D=window.CARD293C||[];if(!D.length)return;
 const rows=D.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td class="mut" style="overflow-wrap:anywhere">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🟨 مين بيعمل أخطاء أكتر: مونتيريزي 22',
  `<div style="font-size:13px;line-height:1.9">أكتر اللاعبين عملًا للأخطاء في السامبل. الرقم = عدد الأخطاء اللي اتحسبت عليه.</div>`+
  `<table style="margin-top:8px"><tr><th>اللاعب</th><th>الفريق</th><th>أخطاء</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">مونتيريزي 22 خطأ — يعني 4 في الماتش تقريبًا لو لعب 5-6 ماتشات. ده مش بالضرورة لاعب عنيف: المدافع اللي بيلعب على المهاجم في الكرات الطويلة بيعمل أخطاء كتير، والوسط اللي بيقطع بيعمل أكتر.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 1 نوفمبر–14 ديسمبر 2026. الأخطاء من أحداث ESPN الرسمية، واللاعب من صاحب الحدث.</div>`);
};
window.CARD293D=[["Gessime Yassine","Angers",24],["Gustav Isaksen","AS Roma",22],["Jack Grealish","Brighton & Hove Albion",19],["Nicolò Cambiaghi","Como",19],["Johan Manzambi","Coventry City",17],["Lamine Camara","Stade Rennais",17],["Vinícius Júnior","Osasuna",16],["Bruno Guimarães","AFC Bournemouth",15]];
window.mkFOULW293=function(card,hn,an,s,gh,ga){
 const D=window.CARD293D||[];if(!D.length)return;
 const rows=D.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td class="mut" style="overflow-wrap:anywhere">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🟨 مين بيكسب أخطاء أكتر: ياسين 24',
  `<div style="font-size:13px;line-height:1.9">اللاعبين اللي اتعمل عليهم أخطاء أكتر في السامبل — الوجه التاني لكارت الأخطاء.</div>`+
  `<table style="margin-top:8px"><tr><th>اللاعب</th><th>الفريق</th><th>أخطاء ليه</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">ياسين 24 خطأ ليه في 5-6 ماتشات — لاعب بيستدرج الخصم وبيوقف اللعب. اللاعيبة دي بتكسب فاولات وبتشيل كروت للخصم، وده جزء من قيمتهم مش مذكور في الأهداف والصناعة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026، من أحداث ESPN الرسمية.</div>`);
};
window.CARD293E={top:[["AJ Auxerre",17.3,6],["Alavés",16.2,5],["Le Havre AC",16.0,5],["Valencia",15.8,6],["Sevilla",15.7,6],["Osasuna",15.0,6]],low:[["Bayern Munich",7.0,5],["Como",7.3,6],["FC Cologne",7.7,6],["Real Madrid",7.7,7]]};
window.mkFOULT293=function(card,hn,an,s,gh,ga){
 const D=window.CARD293E;if(!D)return;
 const rows=D.top.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🟨 الفرق: أوكسير بيعمل 17 خطأ في الماتش',
  `<div style="font-size:13px;line-height:1.9">متوسط الأخطاء لكل فريق في الماتش. الفرق اللي بتلعب ضغط عالي أو دفاع فردي بتعمل أخطاء أكتر.</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>خطأ/ماتش</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">في القاع: ${D.low.map(o=>o[0]+' ('+o[1]+')').join('، ')}. الفرق الكبيرة بتعمل نص الأخطاء: بايرن 7 في الماتش مقابل 17.3 لأوكسير — الفرق إن الكبيرة بتوصل للكورة من غير تدخل، والصغيرة بتلعب على قطعها.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026. الفرق اللي لعبت 5-7 ماتشات بس أرقامها أقل ثباتًا.</div>`);
};

/* ===== v294: possession, passing accuracy, saves (sample 274 matches, 1 Nov - 14 Dec 2026) ===== */
window.CARD294A={top:[["Bayern Munich",66.8],["Como",66.0],["Strasbourg",64.8],["RB Leipzig",62.9],["Tottenham Hotspur",62.5],["AS Roma",62.4]],low:[["Hull City",30.1],["Sunderland",31.2],["Parma",36.4],["Getafe",37.3],["Angers",37.9]]};
window.mkPOSS294=function(card,hn,an,s,gh,ga){
 const D=window.CARD294A;if(!D)return;
 const rows=D.top.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 card('🧭 الاستحواذ: بايرن 67% في القمة',
  `<div style="font-size:13px;line-height:1.9">متوسط الاستحواذ لكل فريق في السامبل (فرق لعبت 5 ماتشات أو أكتر).</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>استحواذ٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">في القاع: ${D.low.map(o=>o[0]+' ('+o[1]+'%)').join('، ')} — فرق بتسيب الكورة وبتلعب على المرتدة. هال سيتي 30% بس ومع كده بيكسب ماتشات (شوف كارت «اللي بيكسب بأقل كورة»).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026، من إحصائيات ESPN الرسمية لكل ماتش.</div>`);
};
window.CARD294B={w:67,tw:208,pct:32.2,ex:[["Hull City","20.4","2-0 ضد توتنهام"],["Nottingham Forest","22.0","3-1 ضد مان سيتي"],["Alavés","25.7","2-1 بره ريال مدريد"]]};
window.mkLOWP294=function(card,hn,an,s,gh,ga){
 const D=window.CARD294B;if(!D)return;
 const rows=D.ex.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}%</td><td class="mut" style="overflow-wrap:anywhere">${o[2]}</td></tr>`).join('');
 card('🧭 اللي بيكسب بأقل كورة: 32% من الانتصارات',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.w}</b> انتصار من <b dir="ltr">${D.tw}</b> في السامبل (<b dir="ltr">${D.pct}%</b>) كان الفريق اللي كسب فيه مستحوذ أقل من 45% من الكورة.</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>استحواذ</th><th>الماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">تلت الانتصارات تقريبًا بتيجي من غير سيطرة. الفريق اللي بيسيب الكورة بيلعب على المساحات والكرات الطويلة، وده أسلوب ناجح مش عيب — بس محتاج دفاع منظم وحارس بيشتغل.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026. الاستحواذ من إحصائيات ESPN الرسمية.</div>`);
};
window.CARD294C={rows:[["Tottenham Hotspur",69.5,70.2],["Como",67.9,62.1],["Strasbourg",64.9,64.7],["Bayern Munich",64.0,61.6],["RB Leipzig",65.8,64.8],["AS Roma",64.4,59.6]]};
window.mkPOSW294=function(card,hn,an,s,gh,ga){
 const D=window.CARD294C;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🧭 الاستحواذ مش بيتغير مع النتيجة',
  `<div style="font-size:13px;line-height:1.9">نفس الفرق، استحواذهم في الماتشات اللي كسبوها مقابل اللي خسروها. لو الاستحواذ بيصنع الفوز، المفروض يبقى أعلى بكتير في الانتصارات.</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>في الفوز٪</th><th>في الخسارة٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">توتنهام استحوذ <b dir="ltr">70.2%</b> في الخسارة مقابل <b dir="ltr">69.5%</b> في الفوز — أكتر في الخسارة! الفرق الكبيرة بتحتفظ بنفس أسلوبها مهما كانت النتيجة، والفارق بيبقى في اللمسة الأخيرة والدفاع مش في الكورة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026، من إحصائيات ESPN الرسمية.</div>`);
};
window.CARD294D={top:[["Paris Saint-Germain",91.6],["Barcelona",91.5],["Como",90.1],["Bayern Munich",90.1],["Paris FC",90.1],["Strasbourg",89.8]],low:[["Hull City",62.7],["Sunderland",69.3],["Getafe",70.4],["Borussia Mönchengladbach",73.9]],avg:82.5};
window.mkPASS294=function(card,hn,an,s,gh,ga){
 const D=window.CARD294D;if(!D)return;
 const rows=D.top.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 card('🎯 أدق الفرق في التمرير: باريس سان جيرمان 91.6%',
  `<div style="font-size:13px;line-height:1.9">نسبة التمريرات الصحيحة لكل فريق (محسوبة من عدد التمريرات الصح ÷ الإجمالي، مش من رقم ESPN المختصر). متوسط السامبل <b dir="ltr">${D.avg}%</b>.</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>دقة٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">في القاع: ${D.low.map(o=>o[0]+' ('+o[1]+'%)').join('، ')}. الفرق بين باريس 91.6% وهال سيتي 62.7% هو 29 نقطة — تقريبًا تمريرة غلط من كل 3 في هال مقابل واحدة من كل 12 في باريس.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026. الدقة محسوبة من إجمالي التمريرات الصح والإجمالي في إحصائيات ESPN الرسمية.</div>`);
};
window.CARD294E={top:[["Hull City",5.67],["Borussia Mönchengladbach",5.4],["Marseille",5.17],["Crystal Palace",5.0],["Parma",5.0],["Mainz",5.0]],low:[["Stade Rennais",1.4],["Como",1.5],["Strasbourg",1.5],["Paris FC",1.67]]};
window.mkSAV294=function(card,hn,an,s,gh,ga){
 const D=window.CARD294E;if(!D)return;
 const rows=D.top.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 card('🧤 الحراس: هال سيتي 5.7 تصدي في الماتش',
  `<div style="font-size:13px;line-height:1.9">متوسط التصديات لكل فريق في الماتش — الرقم بيقيس شغل الحارس وكم الكورة اللي بتوصل لمرماه.</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>تصدي/ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">هال سيتي 5.7 تصدي في الماتش — منطقي مع 30% استحواذ: الفريق بيسيب الكورة وبيستقبل تسديد، وحارسه بيشتغل أكتر من أي حارس تاني. في القاع: ${D.low.map(o=>o[0]+' ('+o[1]+')').join('، ')} — فرق بتستحوذ وبتقفل الماتش من بعيد.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026، من إحصائيات ESPN الرسمية (تصديات الفريق).</div>`);
};

/* ===== v295: time trend, league splits (sample 274 matches, 1 Nov - 14 Dec 2026) ===== */
window.CARD295A={nov:{n:165,g:2.93,c:4.07,co:9.77,d:21.2},dec:{n:109,g:3.10,c:4.19,co:10.85,d:28.4}};
window.mkTIME295=function(card,hn,an,s,gh,ga){
 const D=window.CARD295A;if(!D)return;
 const row=(k,a,b)=>`<tr><td class="mut" style="overflow-wrap:anywhere">${k}</td><td dir="ltr">${a}</td><td dir="ltr">${b}</td></tr>`;
 card('📅 نوفمبر مقابل ديسمبر: الأهداف زادت والركنيات 11%',
  `<div style="font-size:13px;line-height:1.9">السامبل مقسوم على شهرين: <b dir="ltr">${D.nov.n}</b> ماتش في نوفمبر و<b dir="ltr">${D.dec.n}</b> في ديسمبر (لحد 14 ديسمبر).</div>`+
  `<table style="margin-top:8px"><tr><th></th><th>نوفمبر</th><th>ديسمبر</th></tr>${row('أهداف/ماتش',D.nov.g,D.dec.g)}${row('كروت/ماتش',D.nov.c,D.dec.c)}${row('ركنيات/ماتش',D.nov.co,D.dec.co)}${row('تعادل٪',D.nov.d,D.dec.d)}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">ديسمبر شاف أهداف أكتر (3.10 مقابل 2.93) وركنيات أكتر بـ11% (10.85 مقابل 9.77)، والتعادل طلع من 21.2% لـ28.4%. الأخطاء والكروت تقريبًا زي ما هما، يعني الفرق مش بقت أخشن — بقت بتضغط أكتر وبتوصل أكتر.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026، من أحداث ESPN الرسمية ونتايجها. شهرين مش موسم، والفرق في الأعداد صغيرة.</div>`);
};
window.CARD295B={up:[["Chelsea",0.0,2.33],["Aston Villa",1.0,2.33],["Newcastle United",1.25,2.0],["Manchester City",0.67,1.67],["Crystal Palace",0.0,1.33]],down:[["AFC Bournemouth",3.0,0.33],["Atlético Madrid",2.0,0.33],["Everton",1.75,0.33],["Tottenham Hotspur",2.0,0.67],["Leeds United",3.0,1.33]],n:26};
window.mkFORM295=function(card,hn,an,s,gh,ga){
 const D=window.CARD295B;if(!D)return;
 const rows=D.up.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 const dn=D.down.map(o=>`${o[0]} (من ${o[1]} لـ${o[2]})`).join('، ');
 card('📅 الفرق اللي اتحسنت في ديسمبر: تشيلسي من 0 لـ2.33',
  `<div style="font-size:13px;line-height:1.9">نقاط لكل ماتش في نوفمبر مقابل ديسمبر، لـ<b dir="ltr">${D.n}</b> فريق لعب 3 ماتشات على الأقل في كل شهر.</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>نوفمبر</th><th>ديسمبر</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أكبر نزول: ${dn}. تشيلسي وأستون فيلا الأكتر تحسنًا (فيلا من 1.0 لـ2.33)، وبورنموث وأتلتيكو نزلوا من 3.0 و2.0 لـ0.33 — ده مش انهيار فريق، ده 3 ماتشات في شهر.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 1 نوفمبر–14 ديسمبر 2026. 3 ماتشات لكل شهر = عينة صغيرة جدًا، فالأرقام دي للاستئناس مش حكم على الفريق.</div>`);
};
window.CARD295C={rows:[["ألمانيا",3.47,32.2],["إسبانيا",3.12,28.1],["إنجلترا",2.87,28.3],["إيطاليا",2.84,29.1],["فرنسا",2.76,27.6]]};
window.mkLGG295=function(card,hn,an,s,gh,ga){
 const D=window.CARD295C;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🌍 أهداف الدوريات: ألمانيا 3.47 وفرنسا 2.76',
  `<table><tr><th>الدوري</th><th>أهداف/ماتش</th><th>تسديدات/ماتش</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الألماني أعلى أهداف وأكتر تسديد (32.2 في الماتش)، والفرنسي أقل أهداف وأقل تسديد (27.6). الفرق بينهم 0.7 هدف في الماتش — رقم بيبان على مدار الموسم.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">ملاحظة: ده السامبل بتاعنا (47-62 ماتش لكل دوري) مش جدول رسمي، والأرقام بتتأثر بالفرق اللي لعبت في الفترة دي.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 1 نوفمبر–14 ديسمبر 2026، من نتايج وأحداث ESPN الرسمية.</div>`);
};
window.CARD295D={rows:[["إيطاليا",50.9,22.8,26.3],["ألمانيا",48.9,21.3,29.8],["فرنسا",44.0,14.0,42.0],["إنجلترا",43.5,32.3,24.2],["إسبانيا",32.8,27.6,39.6]]};
window.mkLGH295=function(card,hn,an,s,gh,ga){
 const D=window.CARD295D;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('🌍 الأرض: إيطاليا 51% فوز لأصحاب الأرض وإسبانيا 33%',
  `<table><tr><th>الدوري</th><th>أرض٪</th><th>تعادل٪</th><th>ضيف٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">إيطاليا أعلى أفضلية أرض (50.9% فوز)، وإسبانيا أقلها (32.8%) — الضيف في إسبانيا بيكسب 39.6%. إنجلترا أكتر دوري تعادلات (32.3%)، وفرنسا أقلها (14%) وضيفها بيكسب 42%.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 1 نوفمبر–14 ديسمبر 2026، من نتايج ESPN الرسمية (47-62 ماتش لكل دوري).</div>`);
};
window.CARD295E={rows:[["فرنسا",86.0],["إسبانيا",84.2],["إيطاليا",83.5],["ألمانيا",82.1],["إنجلترا",81.2]]};
window.mkLGP295=function(card,hn,an,s,gh,ga){
 const D=window.CARD295E;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 card('🎯 التمرير: فرنسا أدق دوري بـ86%',
  `<div style="font-size:13px;line-height:1.9">دقة التمرير لكل دوري، محسوبة من التمريرات الصح ÷ إجمالي التمريرات في كل ماتشات السامبل.</div>`+
  `<table style="margin-top:8px"><tr><th>الدوري</th><th>دقة٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الفارق بين فرنسا (86.0%) وإنجلترا (81.2%) قريب من 5 نقاط — يعني تمريرة غلط زيادة كل 20 تمريرة في الإنجليزي. الأرقام دي بتقول إن أسلوب الدوري مش بس في الأهداف: الإنجليزي أسرع وأقل دقة، والفرنسي أهدى وأدق.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 1 نوفمبر–14 ديسمبر 2026، من إحصائيات ESPN الرسمية (تمريرات صح ÷ إجمالي).</div>`);
};

/* ===== v296: how the numbers translate to results (buckets), sample 274 matches ===== */
window.CARD296A={b:[["0-7 تسديدة",64,23.4,25.0],["8-12",151,31.1,21.2],["13-17",171,35.7,30.4],["18+",162,52.5,19.8]]};
window.mkSHB296=function(card,hn,an,s,gh,ga){
 const D=window.CARD296A;if(!D)return;
 const rows=D.b.map(o=>`<tr><td class="mut" style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('📊 التسديدات: 18 تسديدة أو أكتر = 52% فوز',
  `<div style="font-size:13px;line-height:1.9">كل مشاركة فريق في السامبل (548) مقسومة على عدد تسديداته، ومعاها نسبة الفوز والتعادل.</div>`+
  `<table style="margin-top:8px"><tr><th>تسديدات</th><th>حالات</th><th>فوز٪</th><th>تعادل٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الفرق واضح في القمة بس: اللي بيسدد 18+ بيكسب 52.5%، واللي أقل من 8 بيكسب 23.4%. في النص (8-17 تسديدة) الفرق صغير (31% لـ36%) — يعني مش كل تسديدة زيادة بتفرق، اللي بيفرق هو إنك توصل لعدد كبير من التسديدات.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026. التسديدات من أحداث ESPN الرسمية، والنتايج من نتايج ESPN.</div>`);
};
window.CARD296B={b:[["0 كارت",59,47.5,13.6],["1-2 كارت",303,42.9,25.4],["3 كروت",102,25.5,25.5],["4+ كروت",84,28.6,25.0]]};
window.mkCAB296=function(card,hn,an,s,gh,ga){
 const D=window.CARD296B;if(!D)return;
 const rows=D.b.map(o=>`<tr><td class="mut" style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('🟨 الكروت: 3 كروت تنزّل فرصك لـ25%',
  `<table><tr><th>كروت الفريق</th><th>حالات</th><th>فوز٪</th><th>تعادل٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الفريق اللي بياخد 3 كروت أو أكتر بيكسب في 25-29% بس، مقابل 43-47% لو أخد كروت أقل. ملاحظة مهمة: الكروت مش سبب الخسارة دايمًا — الفريق اللي بيتعرض للضغط بيعمل أخطاء وبياخد كروت، فالاتنين نتيجة لنفس السبب.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 1 نوفمبر–14 ديسمبر 2026، من أحداث ESPN الرسمية (أصفر + أحمر + أصفر تاني).</div>`);
};
window.CARD296C={b:[["0-3 ركنية",198,33.8,21.2],["4-6",184,37.5,29.3],["7-8",95,43.2,23.2],["9+",71,43.7,19.7]]};
window.mkCOB296=function(card,hn,an,s,gh,ga){
 const D=window.CARD296C;if(!D)return;
 const rows=D.b.map(o=>`<tr><td class="mut" style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('⛳ الركنيات: 7+ ركنية = 43% فوز',
  `<table><tr><th>ركنيات الفريق</th><th>حالات</th><th>فوز٪</th><th>تعادل٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">العلاقة موجودة بس أضعف من التسديدات: من 33.8% (0-3 ركنية) لـ43.7% (9+). الركنية مؤشر على إن الفريق واصل لآخر تلت الملعب، مش إنها هي اللي بتكسب — عشان كده الزيادة 10 نقاط بس.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026، من أحداث ESPN الرسمية.</div>`);
};
window.CARD296D={b:[["أقل من 40%",126,33.3,21.4],["40-49%",146,39.0,25.3],["50-59%",150,34.7,27.3],["60%+",126,45.2,21.4]]};
window.mkPOB296=function(card,hn,an,s,gh,ga){
 const D=window.CARD296D;if(!D)return;
 const rows=D.b.map(o=>`<tr><td class="mut" style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('🧭 الاستحواذ: 60%+ = 45% فوز',
  `<table><tr><th>استحواذ الفريق</th><th>حالات</th><th>فوز٪</th><th>تعادل٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الاستحواذ مش خط مستقيم: من أقل من 40% لـ50-59% النسبة ثابتة تقريبًا (33% لـ35%)، والفارق بيبان بس فوق 60% (45.2%). يعني مش «كل ما تملك أكتر تكسب أكتر» — لكن الفريق اللي بيملك 60%+ فعلًا بيفرض أسلوبه.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 1 نوفمبر–14 ديسمبر 2026، الاستحواذ من إحصائيات ESPN الرسمية.</div>`);
};
window.CARD296E={b:[["0 تسلل",111,34.2,23.4],["1-2",292,38.4,25.7],["3-4",113,38.1,22.1],["5+",32,46.9,18.8]]};
window.mkOFB296=function(card,hn,an,s,gh,ga){
 const D=window.CARD296E;if(!D)return;
 const rows=D.b.map(o=>`<tr><td class="mut" style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('🚩 التسلل: 5+ تسلل = 47% فوز',
  `<table><tr><th>تسلل الفريق</th><th>حالات</th><th>فوز٪</th><th>تعادل٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">عكس اللي الناس فاكرة، التسلل الكتير مش بيضر: الفريق اللي بيتسلل 5+ مرات بيكسب 46.9%. السبب إن التسلل مؤشر على مهاجمين بيجروا في العمق وبيوصلوا لكرات بينية — الفريق ده بياخد فرص أكتر، وكمان بياخد التسلسل الصح في مرة من كام.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 1 نوفمبر–14 ديسمبر 2026، من أحداث ESPN الرسمية. خانة 5+ فيها 32 حالة بس، فالرقم أقل ثباتًا.</div>`);
};

/* ===== v297: per-team leaderboards (early/late goals, 1st-half cards, long-range shots, set pieces) ===== */
window.CARD297A={rows:[["Atlético Madrid",0.83,6],["Villarreal",0.6,5],["Internazionale",0.6,5],["Nice",0.6,5],["Liverpool",0.57,7],["Aston Villa",0.5,6]]};
window.mkEARLY297=function(card,hn,an,s,gh,ga){
 const D=window.CARD297A;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('⏱️ الفرق اللي بتسجل بدري: أتلتيكو 0.83',
  `<div style="font-size:13px;line-height:1.9">أهداف كل فريق في أول 15 دقيقة لكل ماتش (فرق لعبت 5 ماتشات أو أكتر).</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>هدف/ماتش</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أتلتيكو بيسجل هدف في أول ربع ساعة في 5 من 6 ماتشات تقريبًا — فريق بيدخل الماتش بضغط من أول دقيقة. الفرق اللي في القايمة دي بتلعب على فرض الإيقاع بدري، وده بيخلي الخصم يفتح من غير خطة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026، من أحداث ESPN الرسمية (الأهداف العكسية مش محسوبة).</div>`);
};
window.CARD297B={rows:[["Bayer Leverkusen",1.2,5],["Chelsea",1.0,6],["Aston Villa",1.0,6],["Barcelona",1.0,6],["Brentford",0.83,6],["Sevilla",0.83,6]]};
window.mkLATE297=function(card,hn,an,s,gh,ga){
 const D=window.CARD297B;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('⏱️ الفرق اللي بتسجل في الآخر: ليفركوزن 1.2',
  `<div style="font-size:13px;line-height:1.9">أهداف كل فريق بعد الدقيقة 75 لكل ماتش.</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>هدف/ماتش</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">ليفركوزن بيسجل 1.2 هدف بعد الدقيقة 75 في الماتش — يعني في أغلب ماتشاته بيجيب هدف في آخر ربع ساعة. الفرق دي بتحسم من الدكة واللياقة، ومش بالضرورة من الشوط الأول.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 1 نوفمبر–14 ديسمبر 2026، من أحداث ESPN الرسمية. الفرق اللي لعبت 5-7 ماتشات أرقامها أقل ثباتًا.</div>`);
};
window.CARD297C={rows:[["Fulham",1.5,6],["Werder Bremen",1.4,5],["Hull City",1.33,6],["Mainz",1.2,5],["RB Leipzig",1.2,5],["Osasuna",1.17,6]],low:[["Nice",0.0],["Lorient",0.0],["SC Paderborn 07",0.0],["Marseille",0.17]]};
window.mkCARD1H297=function(card,hn,an,s,gh,ga){
 const D=window.CARD297C;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🟨 الشوط الأول: فولهام 1.5 كارت قبل الاستراحة',
  `<div style="font-size:13px;line-height:1.9">كروت كل فريق في الشوط الأول لكل ماتش.</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>كارت/ماتش</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">فولهام بياخد 1.5 كارت قبل الاستراحة في المتوسط — ده فريق بيدخل بخشونة من الأول. في المقابل ${D.low.map(o=>o[0]).join('، ')} صفر كروت في الشوط الأول. الفارق مش عشوائي: أسلوب الضغط والتدخلات.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026، من أحداث ESPN الرسمية (أصفر + أحمر + أصفر تاني).</div>`);
};
window.CARD297D={rows:[["Rayo Vallecano",5.2,6],["Levante",4.8,6],["Manchester United",4.7,6],["Fiorentina",4.7,6],["Werder Bremen",4.6,5],["Atlético Madrid",4.5,6]]};
window.mkLRSH297=function(card,hn,an,s,gh,ga){
 const D=window.CARD297D;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🎯 التسديد من برا: رايو 5.2 تسديدة في الماتش',
  `<div style="font-size:13px;line-height:1.9">تسديدات كل فريق من برا 25 متر لكل ماتش.</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>تسديدة/ماتش</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">رايو 5.2 تسديدة من برا في الماتش — تقريبًا خمس تسديداته كلها من بعيد. التحويل من برا في السامبل 2.3% بس، يعني الفريق ده بيضيع تسديدات كتير على حاجة نادرًا ما بتسجل (شوف كارت «التسديد من برا»).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 1 نوفمبر–14 ديسمبر 2026. المسافة من مكان التسديدة على ملعب 105×68 في أحداث ESPN.</div>`);
};
window.CARD297E={rows:[["Sunderland",40.0],["Alavés",40.0],["Lecce",33.3],["Troyes",33.3],["Atlético Madrid",28.6],["Brighton & Hove Albion",25.0]]};
window.mkSETP297=function(card,hn,an,s,gh,ga){
 const D=window.CARD297E;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td></tr>`).join('');
 card('⚽ الكرات الثابتة: سندرلاند وألافيس 40% من أهدافهم',
  `<div style="font-size:13px;line-height:1.9">نسبة أهداف كل فريق اللي جت من ضربة جزاء أو ضربة حرة مباشرة.</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>٪ من أهدافه</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">سندرلاند وألافيس 40% من أهدافهم من كرات ثابتة مباشرة — يعني أهدافهم مش بتيجي من لعب مفتوح. الفريق اللي بيعتمد على الثابتة بيبقى صعب تقفله، بس كمان بيبقى أسهل توقعه: من غير فاول في مكان خطر، مفيش خطة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026. البنالتي والضربة الحرة المباشرة بس (الركنيات والعرضيات مش محسوبة هنا).</div>`);
};

/* ===== v298: distributions and consistency (sample 274 matches, 1 Nov - 14 Dec 2026) ===== */
window.CARD298A={d:[[0,26.8],[1,32.1],[2,23.2],[3,17.9]],tot:548};
window.mkGDIST298=function(card,hn,an,s,gh,ga){
 const D=window.CARD298A;if(!D)return;
 const rows=D.d.map(o=>`<tr><td dir="ltr">${o[0]}${o[0]===3?'+':''}</td><td dir="ltr">${o[1]}%</td></tr>`).join('');
 card('🎯 توزيع أهداف الفريق في الماتش: 27% بيسجل صفر',
  `<div style="font-size:13px;line-height:1.9">كل مشاركة فريق في السامبل (<b dir="ltr">${D.tot}</b>) مقسومة على عدد أهدافه في الماتش.</div>`+
  `<table style="margin-top:8px"><tr><th>أهداف الفريق</th><th>٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أكبر خانة هي هدف واحد (32%)، وبعدها صفر (27%) — يعني <b>59%</b> من مشاركات الفرق بتنتهي بهدف أو من غير هدف. هدفين 23%، وتلاتة أو أكتر 18%. عشان كده الفريق اللي بيسجل 2+ بيدخل في تلت الحالات بس، واللي بيسجل 3 نادر (أقل من 6%).</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026، من نتايج ESPN الرسمية.</div>`);
};
window.CARD298B={d:[[20.4,"0-2 تسديدة على المرمى"],[45.1,"3-5"],[34.5,"6+"]]};
window.mkSOTD298=function(card,hn,an,s,gh,ga){
 const D=window.CARD298B;if(!D)return;
 const rows=D.d.map(o=>`<tr><td class="mut" style="overflow-wrap:anywhere">${o[1]}</td><td dir="ltr">${o[0]}%</td></tr>`).join('');
 card('🎯 التسديد على المرمى: 20% بيسددوا 2 أو أقل',
  `<div style="font-size:13px;line-height:1.9">توزيع التسديدات على المرمى لكل فريق في الماتش (548 مشاركة فريق).</div>`+
  `<table style="margin-top:8px"><tr><th>تسديدات على المرمى</th><th>٪</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أغلب مشاركات الفرق (45%) بتوصل لـ3-5 تسديدات على المرمى، و35% بيوصلوا 6+. الخانة اللي فيها 2 أو أقل 20% بس — يعني الفريق اللي بيسدد على المرمى مرتين أو أقل في الماتش بيلعب غالبًا من غير خطة هجومية واضحة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026، من أحداث ESPN الرسمية.</div>`);
};
window.CARD298C={rows:[["Arsenal",7,7],["Real Madrid",7,7],["Manchester City",6,6],["Crystal Palace",6,6],["Atlético Madrid",6,6],["Villarreal",5,5]]};
window.mkSCOREALL298=function(card,hn,an,s,gh,ga){
 const D=window.CARD298C;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}/${o[2]}</td></tr>`).join('');
 card('📈 الفرق اللي بتسجل في كل ماتش: أرسنال 7 من 7',
  `<div style="font-size:13px;line-height:1.9">فرق سجلت في كل ماتشاتها في السامبل (5 ماتشات أو أكتر).</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>سجل في</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أرسنال وريال مدريد 7 من 7. الاستمرارية دي أهم من أي رقم تاني: فريق بيسجل في كل ماتش محتاج ماتش استثنائي عشان يخسر. وبالمقابل في فرق (مش في القايمة) عندها 3-4 ماتشات من غير ولا هدف.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026، من نتايج ESPN الرسمية. الأهداف العكسية محسوبة للفريق المستفيد في النتيجة بس مش كهدف ليه هنا.</div>`);
};
window.CARD298D={rows:[["Fulham",6,6],["Crystal Palace",6,6],["Ipswich Town",6,6],["Manchester United",6,6],["Racing Santander",6,6],["Málaga",5,5]]};
window.mkCONCALL298=function(card,hn,an,s,gh,ga){
 const D=window.CARD298D;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}/${o[2]}</td></tr>`).join('');
 card('📉 الفرق اللي بتستقبل في كل ماتش: فولهام وكريستال بالاس',
  `<div style="font-size:13px;line-height:1.9">فرق استقبلت هدف على الأقل في كل ماتشاتها في السامبل.</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>استقبل في</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">كريستال بالاس موجود في القايمة دي وكمان في قايمة «بيسجل في كل ماتش» — فريق بيلعب مفتوح: بيسجل وبيستقبل في كل ماتش. مان يونايتد وإبسويتش كمان بيستقبلوا دايمًا، وده بيخلي أي تحليل دفاعي ليهم لازم يبدأ من هنا.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026، من نتايج ESPN الرسمية.</div>`);
};
window.CARD298E={rows:[["Villarreal",5,5],["Barcelona",6,6],["Internazionale",5,5],["Bayer Leverkusen",5,5],["Aston Villa",5,6],["Lazio",5,6]]};
window.mkTWOALL298=function(card,hn,an,s,gh,ga){
 const D=window.CARD298E;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}/${o[2]}</td></tr>`).join('');
 card('📈 هدفين أو أكتر: فياريال وبرشلونة في كل ماتش',
  `<div style="font-size:13px;line-height:1.9">فرق سجلت هدفين أو أكتر في كل ماتشاتها في السامبل (5 ماتشات أو أكتر).</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>سجل 2+ في</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">فياريال وبرشلونة وإنتر وليفركوزن: هدفين في كل ماتش. الفرق دي بتحول كل ماتش لماتش مفتوح، ومعدل أهدافها ثابت — عكس فرق بتسجل 4 في ماتش وتصفّر في اللي بعده.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026، من نتايج ESPN الرسمية.</div>`);
};

/* ===== v299: player-level cards (sample 274 matches, 1 Nov - 14 Dec 2026) ===== */
window.CARD299A=[["Julio Enciso","Ipswich Town",13],["Bruno Fernandes","Manchester United",12],["Nico Paz","Como",10],["Armand Laurienté","Sassuolo",8],["Victor Torp","Coventry City",7],["Tom Bischof","Bayern Munich",7],["Rayan","AFC Bournemouth",7],["Pedro Díaz","Rayo Vallecano",7]];
window.mkLRSHP299=function(card,hn,an,s,gh,ga){
 const D=window.CARD299A||[];if(!D.length)return;
 const rows=D.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td class="mut" style="overflow-wrap:anywhere">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🎯 التسديد من برا لكل لاعب: إنيسو 13',
  `<div style="font-size:13px;line-height:1.9">أكتر اللاعبين تسديدًا من برا 25 متر في السامبل.</div>`+
  `<table style="margin-top:8px"><tr><th>اللاعب</th><th>الفريق</th><th>تسديد من برا</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">إنيسو 13 تسديدة من برا في 6 ماتشات — أكتر من تسديدتين في الماتش من مسافة بعيدة. التحويل من برا في السامبل 2.3% بس، فالأرقام دي بتقول إن اللاعب بياخد قرارات صعبة كتير. برونو فيرنانديز 12، وبرونو بيسجل من برا فعلًا أكتر من غيره.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026. المسافة من مكان التسديدة في أحداث ESPN على ملعب 105×68.</div>`);
};
window.CARD299B=[["Konstantinos Tzolakis","Hull City",34,6],["Jeffrey de Lange","Marseille",31,6],["Giovanni Daffara","Parma",30,6],["Dean Henderson","Crystal Palace",30,6],["Frederik Ronnow","1. FC Union Berlin",29,6],["Caoimhín Kelleher","Brentford",28,6]];
window.mkGK299=function(card,hn,an,s,gh,ga){
 const D=window.CARD299B||[];if(!D.length)return;
 const rows=D.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td class="mut" style="overflow-wrap:anywhere">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td></tr>`).join('');
 card('🧤 الحراس: تزولاكيس 34 تصدي',
  `<div style="font-size:13px;line-height:1.9">أكتر الحراس تصديًا في السامبل (حراس لعبوا 5 ماتشات أو أكتر).</div>`+
  `<table style="margin-top:8px"><tr><th>الحارس</th><th>الفريق</th><th>تصديات</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">تزولاكيس (هال سيتي) 34 تصدي في 6 ماتشات — 5.7 في الماتش، وده متسق مع فريق بيستحوذ 30% وبيستقبل تسديد كتير. الرقم ده مش بالضرورة مدح للحارس: أكتر تصدي غالبًا معناه دفاع بيسمح بفرص.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026، تصديات من إحصائيات ESPN لكل حارس.</div>`);
};
window.CARD299C=[["Amine Gouiri","Marseille",5,6],["Yassir Zabiri","Racing Santander",4,6],["Rodrigo Muniz","Fulham",4,6],["Raphinha","Barcelona",4,6],["Patrik Schick","Bayer Leverkusen",4,5],["Nikola Krstovic","Atalanta",4,6],["Nick Woltemade","Juventus",4,6],["Oliver McBurnie","Hull City",4,6]];
window.mkMATCHSC299=function(card,hn,an,s,gh,ga){
 const D=window.CARD299C||[];if(!D.length)return;
 const rows=D.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td class="mut" style="overflow-wrap:anywhere">${o[1]}</td><td dir="ltr">${o[2]}/${o[3]}</td></tr>`).join('');
 card('⚽ اللاعبين اللي بيسجلوا في أكتر ماتشات: جويري 5',
  `<div style="font-size:13px;line-height:1.9">عدد الماتشات اللي سجل فيها اللاعب (مش عدد الأهداف) — مقياس الاستمرارية.</div>`+
  `<table style="margin-top:8px"><tr><th>اللاعب</th><th>الفريق</th><th>ماتشات سجل فيها</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">جويري سجل في 5 ماتشات من 6 — استمرارية أعلى من أي حد. الفرق بين ده وبين «أكتر هداف» مهم: لاعب ممكن يسجل هاتريك في ماتش ويصفّر في 5. اللاعيبة دي بتسجل كل ماتش تقريبًا، وده اللي بيفرق في جدول الدوري.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026، من أحداث ESPN الرسمية.</div>`);
};
window.CARD299D={best:[["Petar Ratkov","RB Leipzig",3,3],["Oliver McBurnie","Hull City",5,8],["Alejandro Grimaldo","Bayer Leverkusen",4,7],["Amine El Ouazzani","SC Paderborn 07",4,8],["Pio Esposito","Internazionale",6,12]],worst:[["Farès Ghedjemis","Frosinone",3,24],["Kylian Mbappé","Real Madrid",4,31],["Ludovic Ajorque","Brest",3,23],["Arda Güler","Real Madrid",3,21]]};
window.mkEFF299=function(card,hn,an,s,gh,ga){
 const D=window.CARD299D;if(!D)return;
 const row=o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td class="mut" style="overflow-wrap:anywhere">${o[1]}</td><td dir="ltr">${o[2]}</td><td dir="ltr">${o[3]}</td><td dir="ltr">${(o[3]/o[2]).toFixed(1)}</td></tr>`;
 card('🎯 مين محتاج أقل تسديدات لكل هدف: راتكوف 3 من 3',
  `<div style="font-size:13px;line-height:1.9">لاعبين سجلوا 3 أهداف أو أكتر، مرتّبين على عدد التسديدات لكل هدف. العمود الأخير: كام تسديدة لكل هدف.</div>`+
  `<table style="margin-top:8px"><tr><th>اللاعب</th><th>الفريق</th><th>أهداف</th><th>تسديد</th><th>تسديدة/هدف</th></tr>${D.best.map(row).join('')}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">في القاع: ${D.worst.map(o=>o[0]+' ('+o[3]+' تسديدة لـ'+o[2]+' أهداف)').join('، ')}. مبابي محتاج 7.8 تسديدة لكل هدف في السامبل — رقم عالي جدًا للاعب بمستواه، وسنة الفريق نفسها بتأثر عليه.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026. الأهداف العكسية مش محسوبة للاعب، واللاعب اللي بيسدد 3 ويسجل 3 رقمه مش ثابت إحصائيًا.</div>`);
};

/* ===== v300: stoppage time and corner sequences (sample 274 matches, 1 Nov - 14 Dec 2026) ===== */
window.CARD300A={g:82,g1:25,g2:57,tot:793,pct:10.3};
window.mkSTOPG300=function(card,hn,an,s,gh,ga){
 const D=window.CARD300A;if(!D)return;
 card('⏱️ الوقت بدل الضائع: 82 هدف = 10% من الأهداف',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.g}</b> هدف من <b dir="ltr">${D.tot}</b> (<b dir="ltr">${D.pct}%</b>) اتسجلوا في الوقت بدل الضائع: <b dir="ltr">${D.g1}</b> في 45+ و<b dir="ltr">${D.g2}</b> في 90+.</div>`+
  `<table style="margin-top:8px"><tr><th>الوقت</th><th>أهداف</th></tr><tr><td>45+ (بدل ضائع الشوط الأول)</td><td dir="ltr">${D.g1}</td></tr><tr><td>90+ (بدل ضائع الماتش)</td><td dir="ltr">${D.g2}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الـ90+ لوحده فيه 57 هدف — أكتر من ضعف الـ45+. ده مش صدفة: الفريق اللي محتاج هدف بيرمي كل حاجة في الآخر، والحكم بيطول الوقت. لو فريقك متقدم بهدف في الدقيقة 88، الخطر الحقيقي لسه جاي.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026. الوقت بدل الضائع محسوب من دقايق ESPN (45+ و90+) مش من لوحة الحكم الرابع.</div>`);
};
window.CARD300B={c:185,tot:1128,pct:16.4};
window.mkSTOPC300=function(card,hn,an,s,gh,ga){
 const D=window.CARD300B;if(!D)return;
 card('🟨 كروت الوقت بدل الضائع: 16% من الكروت',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.c}</b> كارت من <b dir="ltr">${D.tot}</b> (<b dir="ltr">${D.pct}%</b>) طلعوا في الوقت بدل الضائع (45+ أو 90+).</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الوقت بدل الضائع في الماتش تقريبًا 4-6 دقايق من 90 (5-6% من الوقت)، بس بياخد <b>16.4%</b> من الكروت — يعني تركيز الكروت فيه 3 أضعاف المتوقع. السبب: تعب، أعصاب، وفريق بيحاول يوقف الوقت أو يضغط في آخر لحظة.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">عمليًا: لو فريقك بيدافع عن نتيجة، آخر 5 دقايق أخطر من أي وقت تاني — كارت أو خطأ في مكان خطر بيقلب الماتش.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026، من أحداث ESPN الرسمية (أصفر + أحمر + أصفر تاني).</div>`);
};
window.CARD300C={n:164,gt:793,pct:20.7,corn:2795,cpct:5.9};
window.mkCORNG300=function(card,hn,an,s,gh,ga){
 const D=window.CARD300C;if(!D)return;
 card('⛳ الركنية: 21% من الأهداف بعد ركنية',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.n}</b> هدف من <b dir="ltr">${D.gt}</b> (<b dir="ltr">${D.pct}%</b>) جت في أول حدثين بعد ركنية لنفس الفريق. وده من <b dir="ltr">${D.corn}</b> ركنية في السامبل — يعني <b dir="ltr">${D.cpct}%</b> من الركنيات بتخلص بهدف في التسلسل اللي بعدها.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الرقم مش معناه إن الركنية «بتعمل» الهدف — كتير منها بيرجع للعب مفتوح بعد التشتيت. بس خُمس الأهداف بتيجي في تسلسل مرتبط بركنية، وده بيخلي الكرات الثابتة أهم مما بيبان في الإحصائيات العادية.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026. التسلسل محسوب من ترتيب أحداث ESPN (هدف في الحدثين اللي بعد الركنية لنفس الفريق).</div>`);
};
window.CARD300D={rows:[["Eintracht Frankfurt",7,6],["Athletic Club",5,7],["Frosinone",5,6],["Lazio",5,6],["Borussia Dortmund",5,5],["Aston Villa",4,6]]};
window.mkCORNT300=function(card,hn,an,s,gh,ga){
 const D=window.CARD300D;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('⛳ أهداف بعد الركنية: آينتراخت 7',
  `<div style="font-size:13px;line-height:1.9">أكتر فرق سجلت من تسلسل بعد ركنية (هدف في أول حدثين بعد الركنية).</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>أهداف</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">آينتراخت 7 أهداف في 6 ماتشات — أكتر من هدف في الماتش من كرات ثابتة. بوروسيا دورتموند 5 في 5 ماتشات. الفرق دي بتستغل الركنية كسلاح أساسي مش كحاجة عابرة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 1 نوفمبر–14 ديسمبر 2026، من ترتيب أحداث ESPN. الأهداف العكسية مش محسوبة.</div>`);
};
window.CARD300E={rows:[["Bologna",2.4,6],["Bayer Leverkusen",2.4,5],["Paris Saint-Germain",2.4,5],["Eintracht Frankfurt",2.3,6],["Strasbourg",2.3,6],["TSG Hoffenheim",2.2,6]],low:[["SC Paderborn 07",0.2],["Crystal Palace",0.2],["Sunderland",0.2],["Osasuna",0.2]]};
window.mkF10300=function(card,hn,an,s,gh,ga){
 const D=window.CARD300E;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🎯 أول 10 دقايق: بولونيا وليفركوزن 2.4 تسديدة',
  `<div style="font-size:13px;line-height:1.9">متوسط تسديدات كل فريق في أول 10 دقايق من الماتش.</div>`+
  `<table style="margin-top:8px"><tr><th>الفريق</th><th>تسديدة/ماتش</th><th>ماتشات</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">بولونيا وليفركوزن وباريس سان جيرمان 2.4 تسديدة في أول 10 دقايق — يعني بيدخلوا الماتش بضغط فوري. في القاع: ${D.low.map(o=>o[0]).join('، ')} بـ0.2 تسديدة بس — فرق بتستنى وتقرأ الخصم قبل ما تهاجم.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد: 274 ماتش، 5 دوريات، 1 نوفمبر–14 ديسمبر 2026، من أحداث ESPN الرسمية (كل التسديدات).</div>`);
};

/* ===== v301: Champions League sample (36 matches, 4 matchdays, 16 Sep - 10 Dec 2026) ===== */
window.CARD301A={n:36,g:129,gpm:3.58,lggpm:3.0,home:41.7,draw:16.7,away:41.7};
window.mkUCLG301=function(card,hn,an,s,gh,ga){
 const D=window.CARD301A;if(!D)return;
 card('🏆 دوري الأبطال: 3.58 هدف في الماتش',
  `<div style="font-size:14px;line-height:1.95">في <b dir="ltr">${D.n}</b> ماتش من دوري أبطال أوروبا (4 جولات، 16 سبتمبر–10 ديسمبر 2026)، اتسجل <b dir="ltr">${D.g}</b> هدف — <b dir="ltr">${D.gpm}</b> هدف في الماتش.</div>`+
  `<table style="margin-top:8px"><tr><th></th><th>الأبطال</th><th>الدوريات الخمسة</th></tr><tr><td>أهداف/ماتش</td><td dir="ltr">${D.gpm}</td><td dir="ltr">${D.lggpm}</td></tr><tr><td>فوز الأرض٪</td><td dir="ltr">${D.home}</td><td dir="ltr">43.8</td></tr><tr><td>تعادل٪</td><td dir="ltr">${D.draw}</td><td dir="ltr">24.1</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الأبطال أعلى أهداف بنص هدف تقريبًا من الدوريات المحلية — طبيعي في مسابقة بتجمع فرق من مستويات مختلفة. والتعادل أقل بكتير (16.7% مقابل 24.1%)، لأن الفرق بتحاول تحسم.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد للأبطال: 36 ماتش (4 جولات) من نتايج ESPN الرسمية. السامبل ده منفصل عن سامبل الـ274 ماتش بتاع الدوريات الخمسة.</div>`);
};
window.CARD301B={n:36,home:41.7,draw:16.7,away:41.7,lg:[43.8,24.1,32.1]};
window.mkUCLH301=function(card,hn,an,s,gh,ga){
 const D=window.CARD301B;if(!D)return;
 card('🏆 الأرض مش بتفرق في الأبطال: 42% لكل فريق',
  `<table><tr><th></th><th>الأبطال</th><th>الدوريات الخمسة</th></tr><tr><td>فوز صاحب الأرض</td><td dir="ltr">${D.home}%</td><td dir="ltr">${D.lg[0]}%</td></tr><tr><td>تعادل</td><td dir="ltr">${D.draw}%</td><td dir="ltr">${D.lg[1]}%</td></tr><tr><td>فوز الضيف</td><td dir="ltr">${D.away}%</td><td dir="ltr">${D.lg[2]}%</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">في الأبطال، صاحب الأرض والضيف بيكسبوا بنفس النسبة بالظبط (41.7%). في الدوريات المحلية صاحب الأرض بيكسب 43.8% والضيف 32.1% — فرق 11.7 نقطة اختفى في الأبطال.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">السبب المنطقي: في الأبطال بتلعب فرق من دوريات مختلفة، والسفر والجمهور بيبقى عامل جديد، وكمان الفرق الكبيرة بتعرف تكسب بره. مش معناه إن الأرض مش مهمة — بس مش هي اللي بتحسم.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الأبطال: 36 ماتش (4 جولات)، 16 سبتمبر–10 ديسمبر 2026، من نتايج ESPN.</div>`);
};
window.CARD301C={rows:[["Lens","1-9","Como"],["Lille","2-4","Galatasaray"],["Arsenal","2-4","Real Madrid"],["Como","4-1","Manchester United"],["Real Madrid","4-1","RB Leipzig"]]};
window.mkUCLBIG301=function(card,hn,an,s,gh,ga){
 const D=window.CARD301C;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td style="overflow-wrap:anywhere">${o[2]}</td></tr>`).join('');
 card('🏆 أكبر نتيجة في الأبطال: لانس 1-9 كومو',
  `<div style="font-size:13px;line-height:1.9">أكبر 5 نتايج في سامبل الأبطال.</div>`+
  `<table style="margin-top:8px"><tr><th>صاحب الأرض</th><th>النتيجة</th><th>الضيف</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">1-9 رقم استثنائي حتى في الأبطال: كومو سجل 9 أهداف في ماتش واحد بره أرضه. باقي النتايج (2-4، 4-1) بتأكد إن الأبطال بيفتح الماتشات — الأهداف مش بتتوزع بالتساوي على الماتشات، فيه ماتشات بتتسع لـ6 و7 أهداف.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الأبطال: 36 ماتش (4 جولات)، 16 سبتمبر–10 ديسمبر 2026، من نتايج ESPN.</div>`);
};
window.CARD301D={rows:[["Tasos Douvikas","Como",4],["Luis Suárez","Sporting CP",4],["Kylian Mbappé","Real Madrid",4],["Nico Paz","Como",3],["Alexander Isak","Liverpool",3],["Viktor Gyökeres","Arsenal",2],["Yan Diomande","Real Madrid",2],["Vedat Muriqi","Fenerbahce",2]]};
window.mkUCLTOP301=function(card,hn,an,s,gh,ga){
 const D=window.CARD301D;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td class="mut" style="overflow-wrap:anywhere">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🏆 هدافو الأبطال: دوفيكاس وسواريز ومبابي 4',
  `<div style="font-size:13px;line-height:1.9">هدافو سامبل الأبطال (36 ماتش، 4 جولات).</div>`+
  `<table style="margin-top:8px"><tr><th>اللاعب</th><th>الفريق</th><th>أهداف</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">دوفيكاس (كومو) ولويس سواريز (سبورتنج) ومبابي في القمة بـ4. كومو عندها اتنين من الهدّافين (دوفيكاس ونيكو باز) — فريق صاعد بقوة في السامبل ده، وده متسق مع فوزهم 9-1 على لانس.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الأبطال: 36 ماتش، من أحداث ESPN الرسمية. الأهداف العكسية مش محسوبة للاعب.</div>`);
};
window.CARD301E={g1:48,g2:77,pct:61.6};
window.mkUCLH2301=function(card,hn,an,s,gh,ga){
 const D=window.CARD301E;if(!D)return;
 card('🏆 الأبطال بيسجلوا في التاني: 62% من الأهداف',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.g1}</b> هدف في الشوط الأول مقابل <b dir="ltr">${D.g2}</b> في التاني — <b dir="ltr">${D.pct}%</b> من أهداف الأبطال بتيجي بعد الاستراحة.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">ده أعلى من الدوريات المحلية (57%). في مسابقة بتحسم على فارق أهداف، الفرق بتفتح في التاني وبتدفع ناس للأمام. لو بتتفرج على ماتش أبطال 0-0 في الأول، الاحتمال الأكبر إنه يفتح بعد الاستراحة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الأبطال: 36 ماتش (4 جولات)، 16 سبتمبر–10 ديسمبر 2026، من أحداث ESPN.</div>`);
};

/* ===== v302: Europa League sample (80 matches, 5 matchdays, 17 Sep - 10 Dec 2026) ===== */
window.CARD302A={n:80,g:268,gpm:3.35,ucl:3.58,lg:3.0,home:40.0,draw:18.8,away:41.2};
window.mkUELG302=function(card,hn,an,s,gh,ga){
 const D=window.CARD302A;if(!D)return;
 card('🥈 الدوري الأوروبي: 3.35 هدف في الماتش',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.n}</b> ماتش من الدوري الأوروبي (5 جولات، 17 سبتمبر–10 ديسمبر 2026)، <b dir="ltr">${D.g}</b> هدف — <b dir="ltr">${D.gpm}</b> في الماتش.</div>`+
  `<table style="margin-top:8px"><tr><th></th><th>الأوروبي</th><th>الأبطال</th><th>الدوريات الخمسة</th></tr><tr><td>أهداف/ماتش</td><td dir="ltr">${D.gpm}</td><td dir="ltr">${D.ucl}</td><td dir="ltr">${D.lg}</td></tr><tr><td>فوز الأرض٪</td><td dir="ltr">${D.home}</td><td dir="ltr">41.7</td><td dir="ltr">43.8</td></tr><tr><td>تعادل٪</td><td dir="ltr">${D.draw}</td><td dir="ltr">16.7</td><td dir="ltr">24.1</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الأوروبي في النص بين الأبطال والدوريات المحلية: أهداف أكتر من الدوريات وأقل من الأبطال. والتعادل 18.8% — أقل من الدوريات المحلية (24.1%)، زي الأبطال بالظبط: المسابقات الأوروبية بتحسم أكتر.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد للأوروبي: 80 ماتش (5 جولات) من نتايج ESPN. سامبل منفصل عن سامبل الـ274 وعن سامبل الأبطال (36).</div>`);
};
window.CARD302B={n:80,home:40.0,draw:18.8,away:41.2};
window.mkUELH302=function(card,hn,an,s,gh,ga){
 const D=window.CARD302B;if(!D)return;
 card('🥈 الأوروبي: الضيف بيكسب أكتر من صاحب الأرض',
  `<table><tr><th></th><th>٪</th></tr><tr><td>فوز صاحب الأرض</td><td dir="ltr">${D.home}</td></tr><tr><td>تعادل</td><td dir="ltr">${D.draw}</td></tr><tr><td>فوز الضيف</td><td dir="ltr">${D.away}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الضيف بيكسب أكتر من صاحب الأرض (41.2% مقابل 40%) — نفس اللي بيحصل في الأبطال (41.7% لكل فريق). في المسابقات الأوروبية، الأرض مش ميزة واضحة، وده مختلف عن الدوريات المحلية (43.8% للأرض).</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">السبب: فرق من دوريات مختلفة، سفر طويل، وجمهور الضيف بيبقى شايل فريقه. لو بتحلل ماتش أوروبي، متديش الأرض وزن زيادة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الأوروبي: 80 ماتش (5 جولات)، 17 سبتمبر–10 ديسمبر 2026، من نتايج ESPN.</div>`);
};
window.CARD302C={rows:[["Benfica","6-1","OFI Crete"],["Lillestrom","0-6","Real Sociedad"],["Dinamo Zagreb","2-4","NEC Nijmegen"],["Olympiacos","2-4","AC Milan"],["Sparta Prague","2-4","AZ Alkmaar"]]};
window.mkUELBIG302=function(card,hn,an,s,gh,ga){
 const D=window.CARD302C;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td style="overflow-wrap:anywhere">${o[2]}</td></tr>`).join('');
 card('🥈 أكبر نتيجة في الأوروبي: بنفيكا 6-1',
  `<div style="font-size:13px;line-height:1.9">أكبر 5 نتايج في سامبل الدوري الأوروبي (80 ماتش).</div>`+
  `<table style="margin-top:8px"><tr><th>صاحب الأرض</th><th>النتيجة</th><th>الضيف</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أكبر نتيجة 7 أهداف (6-1)، وأكبر فوز بره الأرض 6-0 (ريال سوسيداد في ليلستروم). الأوروبي فيه فرق من مستويات مختلفة، فالماتشات بتتفتح أكتر من الدوريات المحلية.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الأوروبي: 80 ماتش، 17 سبتمبر–10 ديسمبر 2026، من نتايج ESPN.</div>`);
};
window.CARD302D={rows:[["Bryan Linssen","NEC Nijmegen",6],["Randal Kolo Muani","Juventus",4],["Oumar Diakité","SK Sturm Graz",4],["Christophe Kabongo","Viktoria Plzen",4],["Camilo Durán","Celtic",4],["Taxiarchis Fountas","OFI Crete",3],["Sergio Gómez","Real Sociedad",3],["Rayan","AFC Bournemouth",3]]};
window.mkUELTOP302=function(card,hn,an,s,gh,ga){
 const D=window.CARD302D;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td class="mut" style="overflow-wrap:anywhere">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🥈 هدافو الأوروبي: لينسن 6',
  `<div style="font-size:13px;line-height:1.9">هدافو سامبل الدوري الأوروبي (80 ماتش، 5 جولات).</div>`+
  `<table style="margin-top:8px"><tr><th>اللاعب</th><th>الفريق</th><th>أهداف</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">برايان لينسن (NEC نيميخن) 6 أهداف — أعلى من أي حد في الأبطال (4). وبعده 4 لاعبين بـ4 أهداف. الفرق الصغيرة في الأوروبي بتسجل من غير ضغط، والهدافين بيرفعوا أرقامهم.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الأوروبي: 80 ماتش، من أحداث ESPN الرسمية. الأهداف العكسية مش محسوبة للاعب.</div>`);
};
window.CARD302E={cards:4.25,fouls:23.7,lgc:4.12,lgf:22.4,uclc:3.69,uclf:21.4};
window.mkUELD302=function(card,hn,an,s,gh,ga){
 const D=window.CARD302E;if(!D)return;
 card('🥈 الأوروبي أخشن: 4.25 كارت و23.7 خطأ',
  `<table><tr><th></th><th>الأوروبي</th><th>الأبطال</th><th>الدوريات الخمسة</th></tr><tr><td>كروت/ماتش</td><td dir="ltr">${D.cards}</td><td dir="ltr">${D.uclc}</td><td dir="ltr">${D.lgc}</td></tr><tr><td>أخطاء/ماتش</td><td dir="ltr">${D.fouls}</td><td dir="ltr">${D.uclf}</td><td dir="ltr">${D.lgf}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الأوروبي أخشن مسابقة في التلاتة: 4.25 كارت في الماتش مقابل 3.69 في الأبطال و4.12 في الدوريات، و23.7 خطأ مقابل 21.4 و22.4. الفرق اللي بتلعب على نتيجة واحدة بتحاول توقف الماتش بأي طريقة، والحكام في المسابقات الأوروبية بيطلعوا كروت أسرع.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل الأوروبي: 80 ماتش، 17 سبتمبر–10 ديسمبر 2026، من أحداث ESPN الرسمية.</div>`);
};

/* ===== v303: five Conference League cards from a fresh ESPN sample (72 matches, 4 rounds) ===== */
window.CARD303A={n:72,g:202,gpm:2.81,lg:3.0,uel:3.35,ucl:3.58};
window.mkCLG303=function(card,hn,an,s,gh,ga){
 const D=window.CARD303A;if(!D)return;
 card('🥉 دوري المؤتمر: 2.81 هدف في الماتش',
  `<div style="font-size:14px;line-height:1.95"><b dir="ltr">${D.g}</b> هدف في <b dir="ltr">${D.n}</b> ماتش = <b dir="ltr">${D.gpm}</b> هدف للماتش — أقل مسابقة في السامبل كله.</div>`+
  `<table style="margin-top:8px"><tr><th>المسابقة</th><th>أهداف/ماتش</th><th>ماتشات</th></tr><tr><td>الأبطال</td><td dir="ltr">${D.ucl}</td><td dir="ltr">36</td></tr><tr><td>الأوروبي</td><td dir="ltr">${D.uel}</td><td dir="ltr">80</td></tr><tr><td>الدوريات الخمسة</td><td dir="ltr">${D.lg}</td><td dir="ltr">274</td></tr><tr><td>المؤتمر</td><td dir="ltr">${D.gpm}</td><td dir="ltr">${D.n}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">الفرق الصغيرة بتلعب على نتيجة واحدة وبتحافظ عليها، فالماتشات بتقفل. لو بتحلل ماتش مؤتمر، توقع أقل أهداف من أي مسابقة تانية في الصفحة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل جديد للمؤتمر: <b dir="ltr">72</b> ماتش، 4 جولات (22 أكتوبر–10 ديسمبر 2026)، من نتايج ESPN. سامبل منفصل عن الـ274 وعن الأبطال (36) والأوروبي (80). الرقم تقدير محسوب مش إحصائية رسمية.</div>`);
};
window.CARD303B={n:72,home:47.2,draw:19.4,away:33.3,ucl:41.7,uel:40.0,lg:43.8};
window.mkCLH303=function(card,hn,an,s,gh,ga){
 const D=window.CARD303B;if(!D)return;
 card('🥉 المؤتمر: الأرض بترجع تفرق',
  `<table><tr><th></th><th>٪</th></tr><tr><td>فوز صاحب الأرض</td><td dir="ltr">${D.home}</td></tr><tr><td>تعادل</td><td dir="ltr">${D.draw}</td></tr><tr><td>فوز الضيف</td><td dir="ltr">${D.away}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أعلى نسبة فوز لأصحاب الأرض في أي مسابقة أوروبية هنا: 47.2% مقابل 41.7% في الأبطال و40% في الأوروبي، والتعادل 19.4% بس. السبب غالبًا السفر: فرق من دوريات صغيرة بتمشي مسافات طويلة وتلعب في ملاعب مش متعودة عليها، وصاحب الأرض بياخد النقاط.</div>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">في الدوريات المحلية (274 ماتش) الأرض بتدي 43.8% — يعني في المؤتمر ميزة الأرض أقوى بـ3.4 نقطة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل المؤتمر: <b dir="ltr">72</b> ماتش، 4 جولات، من نتايج ESPN. نسبة على 72 ماتش = تقدير، والفرق بين 47% و44% جوّه هامش الخطأ.</div>`);
};
window.CARD303C={cards:4.39,fouls:24.72,uelc:4.25,uelf:23.68,uclc:3.69,uclf:21.39,lgc:4.12,lgf:22.4};
window.mkCLD303=function(card,hn,an,s,gh,ga){
 const D=window.CARD303C;if(!D)return;
 card('🥉 المؤتمر أخشن مسابقة: 4.39 كارت و24.7 خطأ',
  `<table><tr><th></th><th>المؤتمر</th><th>الأوروبي</th><th>الأبطال</th><th>الدوريات</th></tr><tr><td>كروت/ماتش</td><td dir="ltr">${D.cards}</td><td dir="ltr">${D.uelc}</td><td dir="ltr">${D.uclc}</td><td dir="ltr">${D.lgc}</td></tr><tr><td>أخطاء/ماتش</td><td dir="ltr">${D.fouls}</td><td dir="ltr">${D.uelf}</td><td dir="ltr">${D.uclf}</td><td dir="ltr">${D.lgf}</td></tr></table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">أعلى رقمين في الصفحة كلها. 24.7 خطأ في الماتش يعني خطأ كل 3.6 دقيقة — ماتش متقطع. الفرق اللي مستواها أقل بتعوّض بالفاول، والحكام في المسابقة بيطلعوا كروت أسرع من الدوريات الكبيرة.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل المؤتمر: <b dir="ltr">72</b> ماتش، من أحداث ESPN الرسمية بعد إزالة الأحداث المكررة. الكروت الصفراء والحمراء والصفراء التانية محسوبة.</div>`);
};
window.CARD303D={rows:[["FC Midtjylland","1-6","Ajax Amsterdam"],["Riga FC","1-6","Atalanta"],["Kairat Almaty","1-5","Panathinaikos"],["Ajax Amsterdam","4-0","FC Thun"],["Brighton & Hove Albion","4-0","Universitatea Craiova"],["Braga","4-0","KuPS Kuopio"]]};
window.mkCLBIG303=function(card,hn,an,s,gh,ga){
 const D=window.CARD303D;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td dir="ltr">${o[1]}</td><td style="overflow-wrap:anywhere">${o[2]}</td></tr>`).join('');
 card('🥉 أكبر نتيجة في المؤتمر: 1-6 مرتين',
  `<div style="font-size:13px;line-height:1.9">أكبر 6 نتايج في سامبل المؤتمر (72 ماتش).</div>`+
  `<table style="margin-top:8px"><tr><th>صاحب الأرض</th><th>النتيجة</th><th>الضيف</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px">مرتين 1-6: أياكس في ميتيولاند وأتالانتا في ريجا. الفرق الكبيرة بتنزل المؤتمر وبتاخد الماتشات بره بسهولة، وده اللي بيرفع نسبة فوز الضيف في الماتشات دي — بس المتوسط العام لسه في صالح الأرض.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل المؤتمر: <b dir="ltr">72</b> ماتش، 22 أكتوبر–10 ديسمبر 2026، من نتايج ESPN.</div>`);
};
window.CARD303E={rows:[["Tolu Arokodare","Ajax Amsterdam",3],["Santiago Godoy","CSKA Sofia",3],["Samed Bazdar","Sint-Truidense",3],["Noah Holm","SK Brann",3],["Ibrahim Osman","Brighton & Hove Albion",3],["Ibrahim Adel","FC Nordsjælland",3],["Elmin Rastoder","Panathinaikos",3],["Edan Diop","AS Monaco",3]],dist:152,g:202};
window.mkCLTOP303=function(card,hn,an,s,gh,ga){
 const D=window.CARD303E;if(!D)return;
 const rows=D.rows.map(o=>`<tr><td style="overflow-wrap:anywhere">${o[0]}</td><td class="mut" style="overflow-wrap:anywhere">${o[1]}</td><td dir="ltr">${o[2]}</td></tr>`).join('');
 card('🥉 هدافو المؤتمر: مفيش هداف — 8 لاعبين بـ3',
  `<div style="font-size:13px;line-height:1.9">أعلى رصيد في سامبل المؤتمر 3 أهداف بس، ومتقاسم بين 8 لاعبين.</div>`+
  `<table style="margin-top:8px"><tr><th>اللاعب</th><th>الفريق</th><th>أهداف</th></tr>${rows}</table>`+
  `<div style="font-size:13px;line-height:1.95;margin-top:8px"><b dir="ltr">${D.dist}</b> لاعب مختلف سجلوا الـ<b dir="ltr">${D.g}</b> هدف — أعلى توزيع في أي مسابقة هنا. في الأوروبي الهداف وصل 6 وفي الأبطال 4؛ المؤتمر مالوش نجم بياخد الأهداف لوحده.</div>`+
  `<div class="mut" style="font-size:11px;line-height:1.7">سامبل المؤتمر: 72 ماتش، من أحداث ESPN الرسمية. الأهداف العكسية مش محسوبة للاعب. 4 جولات بس، فالترتيب بيتغير بسرعة.</div>`);
};
