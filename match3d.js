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
