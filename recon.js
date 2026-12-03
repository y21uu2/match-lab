/* Match Lab AI reconstruction layer (v31).
   Builds a full 0-90 minute ball script: passes between REAL lineup players, possession share from the real match stats,
   anchored exactly on REAL events (shots, goals, fouls, corners at their real times/positions, with the real player as the last receiver).
   Everything between the real events is a seeded reconstruction (generated rules), NOT tracking data. No network, light on weak phones.
   v31: one-two give-and-go, back-passes to the keeper, build-up from the back, defender pressure (interceptions),
        pass timing/speed tied to pass distance. All still generated, never touching the real event rows. */
(function(){
function rng(seed){let a=seed>>>0||1;return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
window.reconBuild=function(c){
 const {anchors,P,teams,W,Hh,maxT,seed,share}=c;
 const R=rng(seed||7);
 const live=(ti,t)=>P.filter(p=>p.ti==ti&&t>=p.from&&t<p.to);
 const home=(p,ti)=>{const ox=p.gk?p.base.x:p.base.x*1.45;return{x:ti==0?ox:W-ox,y:ti==0?p.base.y:Hh-p.base.y}};
 const clampX=x=>Math.max(2,Math.min(W-2,x)),clampY=y=>Math.max(2,Math.min(Hh-2,y));
 const out=[];
 const push=w=>out.push(w);
 const ownGk=(ti,t)=>live(ti,t).find(p=>p.gk)||null;
 // nearest opponent to a point (for pressure / interceptions)
 function nearestOpp(ti,t,x,y){let best=null,bd=1e9;live(1-ti,t).forEach(p=>{const h=home(p,1-ti);const d=Math.hypot(h.x-x,h.y-y);if(d<bd){bd=d;best=p}});return{p:best,d:bd}}
 // choose a receiver for team ti at time t given ball position, drifting upfield (dir)
 function pickRec(ti,t,cur,from,fwdBias,tx,ty,mode){
  const dir=ti==0?1:-1;const cand=live(ti,t).filter(p=>p!==from&&!p.gk);if(!cand.length)return null;
  let best=null,bs=-1e9;
  cand.forEach(p=>{const h=home(p,ti);
   const px=clampX(h.x+dir*(7+fwdBias*4)+(cur.x-52.5)*.3),py=clampY(h.y+(cur.y-34)*.22+(R()-.5)*6);
   const d=Math.hypot(px-cur.x,py-cur.y);let s=-Math.abs(d-16)*.35+dir*(px-cur.x)*.12*fwdBias+R()*3.2;
   if(d<4)s-=6;if(d>38)s-=8;
   if(tx!=null)s-=Math.hypot(px-tx,py-ty)*.12;
   if(mode=='wing'){s+=Math.abs(py-34)*.45-(Math.abs(py-34)<14?8:0)}
   else if(mode=='long'){s+=-Math.abs(d-38)*.5+dir*(px-cur.x)*.2;if(d<24)s-=10}
   else if(mode=='cross'){const gx=ti==0?W-11:11;s=-Math.hypot(px-gx,py-34)*.7+R()*2}
   else if(mode=='through'){s+=dir*(px-cur.x)*.35;if(dir*(px-cur.x)<8)s-=8}
   if(s>bs){bs=s;best={p,x:px,y:py}}});
  return best;
 }
 for(let i=0;i<anchors.length;i++){
  const a=anchors[i];push(a);const n=anchors[i+1];if(!n)break;
  const gap=n.t-a.t;if(gap<0.6)continue;
  let t=a.t,team=a.poss,cur={x:a.x,y:a.y},carrier=a.rec||null;
  const endFree=n.t-0.7;
  let chainLeft=3+Math.floor(R()*5),fwd=1;
  let gkBall=false;        // keeper has it -> next ball is played long/out
  let backLine=0;          // passes left in a patient build-up from the back
  while(t<endFree){
   const dir=team==0?1:-1;
   const inFinal=dir*(cur.x-52.5)>14,wide=Math.abs(cur.y-34)>17,deep=dir*(cur.x-52.5)<-22;
   let r=null,kind='pass',lob=false;
   // 1) under pressure deep in our own half: roll it back to the keeper
   if(!r&&carrier&&!carrier.gk){
    const gk=ownGk(team,t),pr=nearestOpp(team,t,cur.x,cur.y);
    if(gk&&gk!==carrier&&(deep||(dir*(cur.x-52.5)<-12&&pr.d<9))&&R()<.32){
     const h=home(gk,team);r={p:gk,x:clampX(h.x),y:clampY(h.y)};kind='back';
    }
   }
   // 2) normal pass, with mode chosen from where the ball is
   if(!r){
    let mode='';
    if(gkBall){mode='long';kind='long';lob=true}
    else if(backLine>0){mode='';kind='pass'}
    else if(inFinal&&wide&&R()<.55){mode='cross';kind='cross';lob=true}
    else if((deep||!carrier||carrier.gk)&&R()<.24){mode='long';kind='long';lob=true}
    else if(R()<.22){mode='wing';kind='wing'}
    else if(R()<.12){mode='through';kind='through'}
    // throw-in: ball goes out wide and is thrown back in by the nearest team player
    if(!mode&&!gkBall&&wide&&R()<.18){
     const sy=cur.y<34?.8:67.2;const sx=clampX(cur.x+dir*2);
     const th=live(team,t).filter(p=>!p.gk&&p!==carrier).map(p=>{const h=home(p,team);return{p,d:Math.hypot(h.x-sx,h.y-sy)}}).sort((u,v)=>u.d-v.d)[0];
     if(th){t+=.12;push({t,x:sx,y:sy,poss:team,rec:th.p,from:carrier||null,rcv:th.p.name,gen:true,kind:'throw'});cur={x:sx,y:sy>34?66:2};carrier=th.p;gkBall=false;backLine=0;continue}
    }
    r=pickRec(team,t,cur,carrier,fwd,null,null,mode);
   }
   if(!r){break}
   // distance decides the pace of the ball: short and quick, long and slow
   const dist=Math.hypot(r.x-cur.x,r.y-cur.y);
   const step=Math.max(.15,Math.min(.62,.14+dist*.013+(R()-.5)*.06));
   t+=step;if(t>=endFree)break;
   // 3) defender pressure: a closed-down pass can be cut out
   const opp=nearestOpp(team,t,r.x,r.y);
   const underPressure=opp.p&&opp.d<7.5;
   if(underPressure&&kind!=='back'&&kind!=='one-two'&&R()<(opp.d<5?.34:.2)){
    const mx=(cur.x+r.x)/2,my=(cur.y+r.y)/2;
    push({t,x:clampX(mx+(R()-.5)*3),y:clampY(my+(R()-.5)*3),poss:1-team,rec:opp.p,from:carrier||null,rcv:opp.p.name,gen:true,kind:'intercept'});
    cur={x:mx,y:my};carrier=opp.p;team=1-team;gkBall=false;backLine=0;
    chainLeft=3+Math.floor(R()*5+(share[team]>52?2:0));fwd=.2;
    continue;
   }
   // 4) the pass itself, then a give-and-go straight back to the passer who pushed on
   const passer=carrier;
   push({t,x:r.x,y:r.y,poss:team,rec:r.p,from:passer||null,rcv:r.p.name,gen:true,kind,lob});
   let car2=r.p,cur2={x:r.x,y:r.y};
   const t2=t+0.3+R()*0.22;
   if(passer&&!passer.gk&&!r.p.gk&&kind!=='back'&&t2<endFree&&R()<.26&&live(team,t2).indexOf(passer)>=0){
    const hc=home(passer,team),rx=clampX(hc.x+dir*5),ry=clampY(hc.y+(R()-.5)*4);
    push({t:t2,x:rx,y:ry,poss:team,rec:passer,from:r.p,rcv:passer.name,gen:true,kind:'one-two'});
    cur2={x:rx,y:ry};car2=passer;t=t2;
   }
   gkBall=!!car2.gk;
   if(gkBall)backLine=0;
   else if(backLine>0)backLine--;
   cur=cur2;carrier=car2;chainLeft--;fwd=Math.min(3,fwd+.4);
   // turnover: chain ends (interception, tackle, bad touch, clearance)
   if(chainLeft<=0||(R()<.06)){
    const tot=(share[0]+share[1])||100;
    team=R()<share[0]/tot?0:1;
    chainLeft=3+Math.floor(R()*5+(share[team]>52?2:0));fwd=.2;carrier=null;gkBall=false;
    // winning the ball: nearest defender/mid of the new team takes it right there
    const c2=live(team,t).filter(p=>!p.gk).map(p=>{const h=home(p,team);return{p,d:Math.hypot(h.x-cur.x,h.y-cur.y)}}).sort((u,v)=>u.d-v.d)[0];
    if(c2){t+=.1;push({t,x:cur.x+(R()-.5)*3,y:cur.y+(R()-.5)*3,poss:team,rec:c2.p,from:null,rcv:c2.p.name,gen:true});carrier=c2.p}
    // won deep: patient build-up from the back instead of hoofing it
    const dir2=team==0?1:-1;
    backLine=(dir2*(cur.x-52.5)<-18&&R()<.6)?(2+Math.floor(R()*2)):0;
   }
  }
  // build-up into the real event: passes into the anchor position by the anchor team, last receiver = the real player
  const tgtTeam=n.poss;
  if(team!=tgtTeam&&t<n.t-0.5){t+=.1;const c3=live(tgtTeam,t).filter(p=>!p.gk).map(p=>{const h=home(p,tgtTeam);return{p,d:Math.hypot(h.x-cur.x,h.y-cur.y)}}).sort((u,v)=>u.d-v.d)[0];if(c3){push({t,x:cur.x,y:cur.y,poss:tgtTeam,rec:c3.p,from:null,rcv:c3.p.name,gen:true});carrier=c3.p}team=tgtTeam}
  const left=n.t-t;const k=left>1.1?3:left>.7?2:1;
  for(let j=1;j<=k;j++){
   const f=j/(k+1),tt=t+(n.t-0.1-t)*f;if(tt<=t)continue;
   const tx=cur.x+(n.x-cur.x)*f,ty=cur.y+(n.y-cur.y)*f;
   const r=pickRec(tgtTeam,tt,{x:tx,y:ty},carrier,2,n.x,n.y);if(!r)continue;
   push({t:tt,x:(r.x+tx)/2,y:(r.y+ty)/2,poss:tgtTeam,rec:r.p,from:carrier,rcv:r.p.name,gen:true});carrier=r.p;
  }
 }
 out.sort((p,q)=>p.t-q.t);
 // clamp + report stats
 out.forEach(w=>{w.x=Math.max(-2,Math.min(W+2,w.x))});
 out.stats={gen:out.filter(w=>w.gen).length,real:out.filter(w=>!w.gen).length,
  oneTwo:out.filter(w=>w.kind=='one-two').length,back:out.filter(w=>w.kind=='back').length,
  intercept:out.filter(w=>w.kind=='intercept').length};
 return out;
};
})();
