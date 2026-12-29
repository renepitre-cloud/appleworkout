/* Injury filter. Each exercise: area + strain (1 = some, 2 = high) + reason code. General guidance only. */
const AREA={sh:'Shoulder',nk:'Neck',el:'Elbow',wr:'Wrist or hand',bk:'Low back',gr:'Groin or hip',kn:'Knee',an:'Ankle or foot'};
const WHY={o:'lifts or reaches to shoulder height or above',w:'opens the arms wide under load',p:'pushes hard through the joint',r:'puts body weight through the arm',g:'loads the elbow and grip',h:'loads the back in a bent-over position',f:'bends or twists the spine repeatedly',a:'can arch the low back',c:'adds load through the spine',i:'has quick steps or impact',d:'bends or loads the knee deeply',k:'puts pressure on the knees',s:'uses side steps, crossing or a wide stance',l:'works the hip flexors hard',t:'stretches the area strongly',b:'needs a lot of balance',n:'tightens or pulls on the neck',m:'puts some load on the area',q:'needs a firm grip or pressure through the hand'};
const RISK=Object.fromEntries(`declineSitup bk2f nk1n gr1l
frontRaise sh2o nk1n
ladderSide gr2s an2i kn1i
tankPush bk1h kn1m an1m sh1p gr1m
legRaise bk1a gr1l
ropeTri el1g
preacherEZ el1g wr1g
altCurl el1g bk1c
incPushTri sh1p wr2r el1g
ropePullover sh2o bk1h
ladderKick an2i kn1i gr1i
facePull sh1o nk1n
abRoller bk2a sh2r wr1r kn1k
machDead bk2h gr1m
hammer el1g bk1c
ezCurl el1g wr1g bk1c
toeTaps an1i kn1i gr1l
decChestPress sh1p el1g
ladderCross gr2s an2i kn1i
dbPress sh1p el1g wr1g
crunch bk1f nk1n
ropeFront sh2o nk1n
ladderQuick an2i kn1i gr1i
revTri el1g wr1g
vbarPull sh2o el1g
bbRow bk2h el1g sh1m
lbExt bk1a gr1m
bicycle bk2f nk1n gr1l
preacher1 el1g
shrug nk2n sh1m
ladderKnee gr2l an2i kn1i
wallSlam sh2p wr1g el1g bk1c
burpee bk2f wr2r sh1r kn2i an2i gr1i
climber wr2r sh1r gr2l bk1a an1m
decCablePress sh1p el1g
plank sh1r el1r bk1a
seatTri el1g
legExt kn2d
bosuSquat kn2d an2b gr1m bk1c
chestDip sh2p el1g wr1g
incMach sh2o el1g wr1g
cableFly sh2w
sidePlank sh2r el1r bk1c gr1m
catCow wr1r kn1k
quadStretch kn2d gr1t an1t
calfRaise an2m
backLunge kn2d gr1t an1b
cableRow bk1c el1g sh1m
bridge nk1n kn1m
highRow sh1o el1g
pulldown1 sh2o el1g
incFly sh2w
shPress sh2o nk1n el1g
cablePullover sh2o bk1h
ballHyper bk1a sh1r wr1r
revFly sh2w nk1n
kneeRaise bk2a gr2l
cableShPress sh2o nk1n bk2c
ropes sh2m bk1h wr1g el1g
decFly sh2w
incPush sh1p wr2r el1g
cgBench sh1p el2g wr1g
frog gr2s kn2d an1t
tankPull sh1m bk1h kn1m an1m gr1m
frontLunge kn2d gr2t an1b
stepUp kn1m gr1m an1m
hipThrust bk1c gr1m kn1m
hipDrop sh2r el1r bk1f gr1m
hockey gr2t kn2t
bike kn1m gr1m
treadmill kn1i an1i gr1m
elliptical kn1m an1m gr1m sh1m
rower bk1h kn1m gr1l sh1m el1g`.split('\n').map(l=>{const [k,...a]=l.split(' ');return [k,a.map(x=>[x.slice(0,2),+x[2],x[3]])];}));
/* Anything held or gripped also counts for the wrist and hand */
'altCurl hammer preacher1 machDead bbRow cableRow highRow pulldown1 vbarPull shrug tankPull tankPush rower ropeTri seatTri ropePullover cablePullover facePull incFly revFly cableFly decFly decChestPress decCablePress incMach shPress cableShPress frontRaise ropeFront bosuSquat sidePlank hipDrop'.split(' ').forEach(k=>{if(!RISK[k].some(x=>x[0]==='wr'))RISK[k].push(['wr',1,'q']);});
/* Swaps stay within the same kind of work, gentlest options first */
const GROUPS=[
 [['decChestPress','decCablePress','dbPress','incMach','cableFly','decFly','incFly','chestDip','incPush','wallSlam'],['decChestPress','dbPress','incPush','incMach']],
 [['cableRow','highRow','bbRow','pulldown1','vbarPull','cablePullover','ropePullover','facePull','revFly'],['cableRow','facePull','highRow','pulldown1']],
 [['frontRaise','ropeFront','shPress','cableShPress','shrug'],['facePull','cableRow','highRow']],
 [['altCurl','hammer','ezCurl','preacherEZ','preacher1'],['preacher1','hammer','altCurl','preacherEZ']],
 [['ropeTri','revTri','seatTri','cgBench','incPushTri'],['ropeTri','seatTri','revTri']],
 [['declineSitup','crunch','bicycle','legRaise','kneeRaise','plank','sidePlank','hipDrop','abRoller','climber'],['bridge','legRaise','plank','crunch','sidePlank']],
 [['machDead','lbExt','ballHyper','bridge','hipThrust','legExt','bosuSquat','frog','frontLunge','backLunge','stepUp','calfRaise'],['bridge','hipThrust','calfRaise','stepUp','legExt','lbExt']],
 [['ladderSide','ladderKick','ladderCross','ladderQuick','ladderKnee','toeTaps','burpee','tankPush','tankPull','ropes','bike','treadmill','elliptical','rower'],['bike','treadmill','elliptical','toeTaps','tankPush','ladderQuick','bridge','calfRaise']],
 [['catCow','quadStretch','hockey'],['catCow']]];
const FIXREP={plank:'30 s',sidePlank:'20 s/side',crunch:'12',legRaise:'10/side',bridge:'12',lbExt:'8',toeTaps:'30 total',ladderQuick:'1 length',tankPush:'x1',catCow:'7-10',bike:'10 min',treadmill:'10 min',elliptical:'10 min'};
/* lv 0 fine, 1 careful, 2 avoid. flare = blocked by an area marked Flare-up */
function risk(id){const inj=S.inj||{},o={lv:0,why:[],flare:false};RISK[id].forEach(([a,r,c])=>{const m=inj[a];if(!m)return;let lv=m===2?2:r;if(m===1&&lv===2&&(S.okx||{})[id])lv=1;if(m===2)o.flare=true;o.lv=Math.max(o.lv,lv);o.why.push(AREA[a]+': '+WHY[c]);});return o;}
function swaps(id,taken){const g=GROUPS.find(g=>g[0].includes(id));return g[1].filter(k=>k!==id&&!taken.includes(k)&&risk(k).lv<2).sort((a,b)=>risk(a).lv-risk(b).lv).slice(0,3);}
