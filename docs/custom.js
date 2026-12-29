/* Custom plans: day id = weekday number (1 Monday to 7 Sunday), so edits never shift logged workouts. */
const TYPES={
 Cardio:[4,['bike','treadmill','toeTaps','ladderSide','ropes','ladderQuick','tankPush','elliptical','rower','climber','burpee']],
 Arms:[6,['altCurl','ropeTri','hammer','seatTri','preacher1','revTri','ezCurl','cgBench','preacherEZ','incPushTri']],
 Legs:[6,['legExt','stepUp','hipThrust','backLunge','calfRaise','bridge','bosuSquat','machDead','frog','frontLunge']],
 Chest:[5,['dbPress','decChestPress','incMach','cableFly','incPush','chestDip','incFly','decFly']],
 Back:[5,['cableRow','pulldown1','highRow','facePull','lbExt','cablePullover','bbRow','vbarPull','ropePullover']],
 Shoulders:[5,['shPress','facePull','frontRaise','revFly','shrug','cableRow','highRow','cableShPress','ropeFront']],
 Core:[5,['plank','crunch','bridge','legRaise','sidePlank','bicycle','kneeRaise','declineSitup','ballHyper','abRoller','hipDrop']],
 'Full body':[6,['dbPress','cableRow','legExt','hipThrust','altCurl','ropeTri','plank','stepUp','highRow','bridge']],
 Stretch:[3,['catCow','quadStretch','hockey']]};
const SHORT={Shoulders:'Shldr','Full body':'Full'},PFIX=Object.assign({},FIXREP,{bike:'15 min',treadmill:'15 min',elliptical:'15 min',rower:'10 min',quadStretch:'hold',hockey:'hold',ropes:'30 s',climber:'20/side',burpee:'7',bicycle:'15/side',kneeRaise:'12',declineSitup:'15',ballHyper:'10',abRoller:'15',hipDrop:'12',ladderSide:'1 length',ladderKick:'1 length',ladderCross:'1 length',ladderKnee:'1 length',tankPull:'x1',frog:'12'});
Object.assign(PFIX,LIBFIX);for(const t in LIBTYPE)TYPES[t][1].push(...LIBTYPE[t]);
const ONE=id=>EX[id][3]===2||['catCow','quadStretch','hockey','pendulum'].includes(id)?1:0;
const mk=id=>['',id,PFIX[id]||'','',ONE(id)],relab=a=>{a.forEach((x,i)=>x[0]=String(i+1));return a;};
function fill(t){const [n,l]=TYPES[t],ids=l.filter(k=>risk(k).lv<2).slice(0,n);if(!['Cardio','Stretch'].includes(t)&&risk('catCow').lv<2)ids.push('catCow');return relab(ids.map(mk));}
const isC=ph=>!!(PH[ph]&&PH[ph].custom);
function syncPlans(){for(const k in PH)if(PH[k].custom&&!(S.plans||{})[k])delete PH[k];Object.assign(PH,S.plans||{});}
/* Workouts not yet started follow the edited plan. Anything with logged sets keeps the exercises it was logged with. */
function touch(id){for(const k in S.logs){const l=S.logs[k],r=S.runs.find(r=>r.id===k.split('|')[0]);if(r&&r.ph===id&&!l.done&&!l.v.some(x=>x&&x.some(y=>y))){if(l.skip){delete l.its;}else delete S.logs[k];}}save();}
/* A day can hold several areas. x = [name, exercises, areas joined by +, edited flag] */
const PART=[0,1,.5,.34,.25],areas=x=>x?x[2].split('+'):[],aname=a=>a.length<3?a.join(' and '):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
function fillMany(ts){if(ts.length===1)return fill(ts[0]);const f=PART[Math.min(ts.length,4)],seen=new Set(),out=[];
 ts.forEach(t=>{const [n,l]=TYPES[t];l.filter(k=>risk(k).lv<2&&!seen.has(k)).slice(0,Math.max(2,Math.ceil(n*f))).forEach(k=>{seen.add(k);out.push(k);});});
 if(ts.some(t=>!['Cardio','Stretch'].includes(t))&&risk('catCow').lv<2&&!seen.has('catCow'))out.push('catCow');return relab(out.map(mk));}
const setAreas=(p,d,ts)=>{if(!ts.length)delete p.d[d];else p.d[d]=[aname(ts),fillMany(ts),ts.join('+')];},setDay=(p,d,t)=>setAreas(p,d,t==='Rest'?[]:[t]);
function startPlan(id){const t=today(),r={id:'r'+Date.now(),ph:id,start:t,from:t,first:1,days:[]};S.runs.push(r);S.run=r.id;save();}
Object.assign(viewers,{
builder(){const p=PH[V.id],r=run(),act=r&&r.ph===V.id,n=days(V.id).length;
 return hdr(act?'Edit my plan':'Build my plan')+`<h2 style="margin-top:4px">Plan name</h2><input class="f" id="pname" maxlength="30" aria-label="Plan name" value="${esc(p.n)}">
 <h2>Quick start</h2><div class="chips"><button data-a="quick" data-v="0">Cardio, arms, legs: 3 days</button><button data-a="quick" data-v="1">Cardio, arms, legs, twice: 6 days</button></div>
 <h2>Your week</h2>${DL.map((dn,i)=>{const x=p.d[i+1],a=x?x[1].filter(q=>risk(q[1]).lv===2).length:0;return `<div class="area"><button class="row" style="min-height:48px" data-a="areas" data-d="${i+1}" aria-expanded="${V.o===i+1}"><b style="width:44px">${DN[i]}</b><span class="gr" ${x?'':'style="color:var(--mut)"'}>${x?esc(aname(areas(x))):'Rest'}</span><span class="tag">${V.o===i+1?'Close':'Choose areas'}</span></button>${V.o===i+1?`<p class="sm mut">Tap one or more for ${dn}.</p><div class="chips" style="margin-bottom:8px"><button data-a="area" data-d="${i+1}" data-v="Rest" class="${x?'':'on'}" aria-pressed="${!x}">Rest</button>${Object.keys(TYPES).map(t=>`<button data-a="area" data-d="${i+1}" data-v="${t}" class="${areas(x).includes(t)?'on':''}" aria-pressed="${areas(x).includes(t)}">${t}</button>`).join('')}</div>`:''}
 ${x?`<button class="row" style="min-height:48px;margin-top:4px" data-a="day" data-d="${i+1}"><span class="gr sm">${x[0]!==aname(areas(x))?'<b>'+esc(x[0])+'</b>, ':''}${x[1].length} exercise${x[1].length===1?'':'s'}, about ${r5(daySecs(x[1],2))} min${a?`, <span style="color:var(--cor)">${a} to avoid</span>`:''}</span><span class="lk" style="min-height:0">Change exercises</span></button>`:''}</div>`;}).join('')}
 <p class="sm mut">${n?n+' workout'+(n>1?'s':'')+' a week for 8 weeks, about '+tot(p)+' in total each week. Changes save by themselves.':'Choose an area for at least one day.'}${injOn()?' Exercises your injury filter says to avoid are left out when a day is filled.':''}</p>
 ${n===7?'<div class="note">There is no rest day in this week. Consider leaving at least one.</div>':''}
 ${act?'<button class="btn" data-a="back">Done</button>':`<button class="btn" data-a="pstart">Start this plan today</button>${r?`<p class="sm mut">Your ${esc(PH[r.ph].n)} progress is kept, and you can go back to it from Plan.</p>`:''}${S.runs.some(q=>q.ph===V.id)?'':'<button class="btn txt" data-a="pdel">Delete this plan</button>'}`}`;},
day(){const p=PH[V.id],x=p.d[V.d],ds=daySecs(x[1],2),R=['','6','8','10','12','15','20','20 s','30 s','40 s','60 s','10/side','15/side','20/side','1 length','2 lengths','5 min','10 min','15 min','20 min','30 min','45 min'];
 return hdr(DL[V.d-1],p.n)+`<h2 style="margin-top:4px">Workout name</h2><input class="f" id="dname" maxlength="24" aria-label="Workout name" value="${esc(x[0])}"><button class="card row" data-a="time"><div class="gr"><b>About ${r5(ds)} minutes</b><div class="sm mut">Warm-up and rest included, in a normal week</div></div><span class="tag">Why?</span></button>${ds>75*60?'<div class="note">That’s a long workout. Removing an exercise or a set would make it easier to keep up.</div>':''}<h2>Exercises</h2>
 ${x[1].map((it,i)=>{const o=R.includes(it[2])?R:R.concat(it[2]);return `<div class="card"><div class="row"><button class="row gr" data-a="ex" data-id="${it[1]}">${thumb(it[1])}<div class="gr"><b>${EX[it[1]][0]}</b><div class="sm mut">${EX[it[1]][2]}. About ${mins(exSecs(it,2))} min</div></div>${rtag(it[1])}</button></div>
 <div class="two"><select class="f" data-sets="${i}" aria-label="Sets of ${EX[it[1]][0]}">${[0,1,2,3,4,5].map(n=>`<option value="${n}" ${it[4]===n?'selected':''}>${n?n+' set'+(n>1?'s':''):'Weekly sets'}</option>`).join('')}</select><select class="f" data-reps="${i}" aria-label="Reps of ${EX[it[1]][0]}">${o.map(v=>`<option value="${v}" ${it[2]===v?'selected':''}>${v?rp(v):'Weekly reps'}</option>`).join('')}</select></div>
 <div class="two"><button data-a="mv" data-i="${i}" data-v="-1" ${i?'':'disabled'}>Move up</button><button data-a="mv" data-i="${i}" data-v="1" ${i<x[1].length-1?'':'disabled'}>Move down</button><button data-a="rm" data-i="${i}">Remove</button></div></div>`;}).join('')||'<p class="mut">No exercises yet. Add at least one.</p>'}
 <button class="btn sec" data-a="pick">Add exercises</button><button class="btn" data-a="back">Done</button><p class="sm mut">“Weekly” follows the 8-week pattern: light in weeks 1 and 5, then heavier with fewer reps.</p>`;},
pick(){const x=PH[V.id].d[V.d],q=(V.q||'').toLowerCase(),c=V.c||'',ids=(c?TYPES[c][1]:Object.keys(EX).sort((a,b)=>EX[a][0]<EX[b][0]?-1:1)).filter(k=>(EX[k][0]+' '+EX[k][2]).toLowerCase().includes(q));
 return hdr('Add exercises',DL[V.d-1]+', '+x[1].length+' chosen, about '+r5(daySecs(x[1],2))+' min')+`<input class="f" id="q" type="search" aria-label="Search exercises" placeholder="Search by name or muscle" value="${esc(V.q||'')}"><div class="chips">${['All'].concat(Object.keys(TYPES)).map(t=>`<button data-a="pc" data-v="${t==='All'?'':t}" class="${c===(t==='All'?'':t)?'on':''}">${t}</button>`).join('')}</div>
 <div id="dl">${ids.map(k=>{const on=x[1].some(i=>i[1]===k);return `<button class="row" style="padding:9px 0;border-bottom:1px solid var(--line)" data-a="padd" data-id="${k}" aria-pressed="${on}">${thumb(k)}<div class="gr"><b>${EX[k][0]}</b><div class="sm mut">${EX[k][2]}</div>${rtag(k)}</div><span class="tag ${on?'':'m'}">${on?'✓ Added':'Add'}</span></button>`;}).join('')||'<p class="mut">Nothing matches.</p>'}</div><button class="btn" data-a="back">Done</button>`;}});
const tot=p=>{const m=Object.values(p.d).reduce((a,x)=>a+daySecs(x[1],2),0)/60,h=Math.floor(m/60),q=Math.round(m%60/5)*5;return (h?h+' h ':'')+(q&&q<60?q+' min':q===60?'55 min':'');};
const newPlan=()=>{S.plans=S.plans||{};const id='c'+Date.now(),p={n:'My plan'+(Object.keys(S.plans).length?' '+(Object.keys(S.plans).length+1):''),info:'Your own plan.',custom:1,full:1,d:{}};S.plans[id]=p;[1,3,5].forEach((d,i)=>setDay(p,d,['Cardio','Arms','Legs'][i]));syncPlans();save();return id;};
Object.assign(ACT,{
 build:()=>go({t:'builder',id:newPlan()}),pedit:b=>go({t:'builder',id:b.dataset.id}),
 quick:b=>{const p=PH[V.id];if(days(V.id).some(d=>p.d[d][3])&&!confirm('This replaces the exercises you changed. Continue?'))return;p.d={};(+b.dataset.v?[1,2,3,4,5,6]:[1,3,5]).forEach((d,i)=>setDay(p,d,['Cardio','Arms','Legs'][i%3]));touch(V.id);keep();},
 areas:b=>{const d=+b.dataset.d;V.o=V.o===d?0:d;keep();},
 area:b=>{const p=PH[V.id],d=+b.dataset.d,t=b.dataset.v,x=p.d[d],cur=areas(x);if(t==='Rest'&&!x)return;if(x&&x[3]&&!confirm('This refills the day and replaces the exercises you changed. Continue?'))return;setAreas(p,d,t==='Rest'?[]:cur.includes(t)?cur.filter(q=>q!==t):cur.concat(t));touch(V.id);keep();},
 day:b=>go({t:'day',id:V.id,d:+b.dataset.d}),pick:()=>go({t:'pick',id:V.id,d:V.d}),pc:b=>{V.c=b.dataset.v;keep();},
 padd:b=>{const x=PH[V.id].d[V.d],i=x[1].findIndex(q=>q[1]===b.dataset.id);if(i>=0)x[1].splice(i,1);else x[1].push(mk(b.dataset.id));relab(x[1]);x[3]=1;touch(V.id);keep();},
 mv:b=>{const x=PH[V.id].d[V.d],i=+b.dataset.i,j=i+ +b.dataset.v;[x[1][i],x[1][j]]=[x[1][j],x[1][i]];relab(x[1]);x[3]=1;touch(V.id);keep();},
 rm:b=>{const x=PH[V.id].d[V.d];x[1].splice(+b.dataset.i,1);relab(x[1]);x[3]=1;touch(V.id);keep();},
 pstart:()=>{const ds=days(V.id);if(!ds.length||ds.some(d=>!PH[V.id].d[d][1].length)){alert(ds.length?'One of your days has no exercises. Add some or set it to Rest.':'Choose an area for at least one day first.');return;}startPlan(V.id);st=[];V={t:'today'};render();M.scrollTop=0;},
 pdel:()=>{if(!confirm('Delete this plan?'))return;const id=V.id;delete S.plans[id];st=st.filter(x=>x[0].id!==id);syncPlans();save();if(!back()){V={t:run()?'plan':'setup'};render();}},
 resume:b=>{const r=S.runs.find(x=>x.id===b.dataset.id),n=nextS(r);if(n){r.start=add(monday(today()),-(n.w-r.first)*7);delete r.from;}S.run=r.id;save();st=[];V={t:'today'};render();M.scrollTop=0;}});
document.addEventListener('change',e=>{const t=e.target,p=PH[V.id];if(t.id==='pname'){p.n=t.value.trim()||'My plan';save();}else if(t.id==='dname'){const x=p.d[V.d];x[0]=t.value.trim()||aname(areas(x));touch(V.id);}
 else if(t.dataset.sets){const x=p.d[V.d];x[1][+t.dataset.sets][4]=+t.value;x[3]=1;touch(V.id);keep();}else if(t.dataset.reps){const x=p.d[V.d];x[1][+t.dataset.reps][2]=t.value;x[3]=1;touch(V.id);keep();}});
syncPlans();render();autoCheck();
