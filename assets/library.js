/* More gym exercises, drawn with the same animated figure. Fields as in data.js, injury codes as in injury.js. */
addAnims(({st,se,su,ma,ff,sw1,sw2,lying})=>{
 const sq=st({h:[126,162],t:36,n:-18,L:['p',146,205],M:['p',158,205]}),dog={h:[122,162],t:88,n:-20,L:['a',0,-86],M:['a',0,-86],A:['a',0,2],B:['a',0,2]},dg=o=>Object.assign({},dog,o),
 hang={h:[152,124],t:0,L:['a',-4,-46],A:['p',156,24]},bug=ma({L:['a',178,92],M:['a',178,92],A:['a',180,180],B:['a',180,180]}),bg=o=>Object.assign({},bug,o);
 return {
 incdb:{k:[se({t:-30,A:['a',62,178]}),se({t:-30,A:['a',168,180]})],e:[['seatb2',140,158],['dbh']]},
 pushup:{k:[{h:[138,175],t:70,n:-14,L:['p',62,203],F:80,A:['p',194,207]},{h:[141,193],t:83,n:-14,L:['p',62,203],F:80,A:['p',194,207]}],e:[['mat']]},
 kneepush:{k:[{h:[144,184],t:58,n:-10,L:['a',-58,-125],A:['p',194,207]},{h:[148,195],t:76,n:-14,L:['a',-76,-140],A:['p',194,207]}],e:[['mat']]},
 pecdeck:{v:'f',k:[ff({h:[160,150],L:['p',20,205],A:['a',90,178]}),ff({h:[160,150],L:['p',20,205],A:['a',22,176]})],e:[['fseat']]},
 pullup:{k:[hang,Object.assign({},hang,{h:[150,94]})],e:[['pbar',156,22]]},
 seatrow:{k:[{h:[132,178],t:14,L:['p',204,182],F:-60,A:['p',196,150]},{h:[132,178],t:-6,L:['p',204,182],F:-60,A:['p',152,152]}],e:[['bench',96,176,186],['stack',284],['cable',268,152],['bar']]},
 dbrow:{k:[{h:[138,130],t:76,n:-14,L:['p',134,205],M:['a',2,-88],A:['a',0,2],B:['p',194,164]},{h:[138,130],t:76,n:-14,L:['p',134,205],M:['a',2,-88],A:['a',-72,4],B:['p',194,164]}],e:[['bench',92,212,170],['db',1]]},
 superman:{hold:1,k:[{h:[140,201],t:90,n:-6,L:['a',-90,-90],A:['a',90,90]},{h:[140,201],t:84,t2:68,n:-8,L:['a',-101,-104],A:['a',106,108]}],e:[['mat']]},
 birddog:{ms:900,k:[dog,dg({L:['a',-90,-92],B:['a',94,94]}),dog,dg({M:['a',-90,-92],A:['a',94,94]})],e:[['mat']]},
 latraise:{v:'f',k:[ff({A:['a',6,4]}),ff({A:['a',84,86]})],e:[['dbh']]},
 dbshoulder:{v:'f',k:[ff({h:[160,150],L:['p',20,205],A:['a',62,178]}),ff({h:[160,150],L:['p',20,205],A:['a',160,182]})],e:[['fseat'],['dbh']]},
 extrot:{v:'f',k:[ff({A:['a',3,-72],B:['a',-8,-3]}),ff({A:['a',3,76],B:['a',-8,-3]})],e:[['stack',20],['cable',34,112,1]]},
 pullapart:{v:'f',k:[ff({A:['a',66,-78]}),ff({A:['a',86,90]})],e:[['band']]},
 pendulum:{ms:590,k:[st({h:[122,132],t:70,L:['p',118,205],M:['p',132,205],A:['a',-20,-22],B:['p',206,152]}),st({h:[122,132],t:70,L:['p',118,205],M:['p',132,205],A:['a',20,22],B:['p',206,152]})],e:[['bench',186,264,156]]},
 cablecurl:{k:[st(),st({A:['a',8,140]})],e:[['stack',276],['cable',250,196],['bar']]},
 ohtri:{k:[st({A:['a',170,-28]}),st({A:['a',172,-182]})],e:[['db',1]]},
 trikick:{k:[st({h:[130,134],t:58,n:-12,A:['a',-64,4],B:['a',4,8]}),st({h:[130,134],t:58,n:-12,A:['a',-64,-72],B:['a',4,8]})],e:[['db',1]]},
 benchdip:{k:[{h:[164,150],t:-4,L:['p',224,205],A:['p',138,148]},{h:[166,176],t:-6,L:['p',224,205],A:['p',138,148]}],e:[['bench',84,148,152]]},
 skull:{k:[su({A:['a',178,180]}),su({A:['a',184,262]})],e:[lying,['plate']]},
 squat:{k:[st({A:['r',-24,166]}),Object.assign({},sq,{A:['r',-24,166]})],e:[['bbs']]},
 goblet:{k:[st({A:['r',30,150]}),Object.assign({},sq,{A:['r',30,150]})],e:[['dbv']]},
 bbdead:{k:[st({h:[118,162],t:60,n:-16,A:['a',2,2]}),st({A:['a',4,4]})],e:[['plate']]},
 rdl:{k:[st({A:['a',4,4]}),st({h:[122,134],t:74,n:-16,A:['a',0,0]})],e:[['plate']]},
 legpress:{k:[{h:[122,172],t:-34,L:['p',168,142],F:-128,A:['a',10,50]},{h:[122,172],t:-34,L:['p',186,122],F:-128,A:['a',10,50]}],e:[['legp'],['plat']]},
 legcurl:{k:[se({h:[126,150],L:['a',88,82],A:['a',2,20]}),se({h:[126,150],L:['a',88,-18],A:['a',2,20]})],e:[['seatb',126,158],['roller']]},
 splitsq:{k:[st({h:[142,130],L:['p',168,205],M:['p',92,158],Fm:62}),st({h:[140,160],t:8,L:['p',168,205],M:['p',92,158],Fm:62})],e:[['bench',66,112,166]]},
 wallsit:{still:1,k:[{h:[134,165],t:-1,L:['p',173,205],A:['a',30,80]},{h:[134,166],t:-1,L:['p',173,205],A:['a',30,80]}],e:[['wallL',122]]},
 donkey:{k:[dog,dg({L:['a',-90,-172]})],e:[['mat']]},
 sideleg:{k:[ma({A:['a',70,95],B:['a',-84,-110],L:['a',90,90]}),ma({A:['a',70,95],B:['a',-84,-110],L:['a',126,126]})],e:[['mat']]},
 deadbug:{ms:900,k:[bug,bg({L:['a',104,98],B:['a',258,262]}),bug,bg({M:['a',104,98],A:['a',258,262]})],e:[['mat']]},
 hangknee:{k:[Object.assign({},hang,{L:['a',2,-8]}),Object.assign({},hang,{L:['a',98,4],t:-8})],e:[['pbar',156,22]]},
 flutter:{ms:300,k:[ma({t2:-72,L:['a',99,97],M:['a',116,114]}),ma({t2:-72,L:['a',116,114],M:['a',99,97]})],e:[['mat']]},
 revcrunch:{k:[ma({L:['a',168,80]}),ma({h:[168,194],t:-98,n:8,L:['a',212,128]})],e:[['mat']]},
 jumprope:{ms:242,k:[st({A:['a',-8,72]}),st({h:[150,114],L:['p',145,193],M:['p',157,193],F:36,Fm:36,A:['a',-8,72]})],e:[['jrope']]},
 jacks:{v:'f',ms:380,k:[ff({A:['a',10,6]}),ff({h:[160,131],L:['p',38,205],A:['a',148,172]})],e:[]},
 march:{ms:520,k:[st({h:[150,125],L:['a',88,2],M:['a',0,0],A:sw1,B:sw2}),st({h:[150,125],M:['a',88,2],L:['a',0,0],A:sw2,B:sw1})],e:[]},
 stairs:{ms:520,k:[st({h:[150,112],t:8,L:['p',164,162],M:['p',150,190],A:['p',192,102]}),st({h:[150,112],t:8,M:['p',164,162],L:['p',150,190],A:['p',192,102]})],e:[['stairs']]},
 kbswing:{ms:598,k:[st({h:[122,146],t:58,n:-14,A:['a',-22,-26]}),st({A:['a',84,86]})],e:[['kb']]}};});
const LIBFIX={},LIBTYPE={};
/* id | name | animation | muscles | input 0 none 1 weight 2 minutes | injury codes | swap group | plan types | fixed reps | tips */
`benchPress|Barbell bench press|cgbench|Chest, triceps|1|sh2p el1g wr1g|0|Chest|| Shoulder blades back, feet flat.; Lower the bar to mid chest with control.; Press up. Use a spotter for heavy sets.
inclineDb|Incline dumbbell press|incdb|Upper chest, shoulders|1|sh2o el1g wr1g|0|Chest||Set the bench to a low incline.; Lower to chest level with elbows slightly in.; Press up without shrugging.
pushUp|Push ups|pushup|Chest, triceps, core|0|sh2r wr2r el1g|0|Chest,Full body|10|Hands under your shoulders or a little wider.; Keep a straight line from head to heels.; Lower with control, then press the floor away.
kneePushUp|Knee push ups|kneepush|Chest, triceps|0|sh1r wr2r el1g kn1k|0|Chest|10|Knees on a mat, body straight from head to knees.; Lower your chest toward the floor.; Press back up without sagging.
pecDeck|Pec deck machine|pecdeck|Chest|1|sh2w|0|Chest||Set the seat so your elbows are at chest height.; Bring the pads together slowly.; Stop the return before your shoulders strain.
pullUp|Pull ups|pullup|Lats, biceps|0|sh2o el2g wr1q|1|Back|5|Hang with your shoulders pulled down.; Pull your chest toward the bar.; Lower slowly. Use an assisted machine if you need to.
latPulldown|Lat pulldown|pulldown|Lats, biceps|1|sh2o el1g wr1q|1|Back||Grip just wider than your shoulders.; Pull the bar to your upper chest.; Let it rise slowly.
seatedRow|Seated cable row|seatrow|Mid back, lats|1|bk1h el1g sh1m wr1q|1|Back,Full body||Sit tall with knees soft.; Pull the handle to your stomach.; Reach forward without rounding your back.
dbRow|One-arm dumbbell row|dbrow|Lats, mid back|1|bk1h el1g sh1m wr1q kn1k|1|Back||One hand and knee on the bench, back flat.; Pull the weight toward your hip.; Lower until your arm is long.
superman|Superman hold|superman|Low back, glutes|0|bk2a nk1n sh1o|6|Core|10|Lie face down with your arms ahead.; Lift your arms, chest and legs a little.; Hold briefly, then lower.
birdDog|Bird dog|birddog|Core, low back, glutes|0|wr1r kn1k sh1r|5|Core|8/side|Hands under shoulders, knees under hips.; Reach one arm and the opposite leg long.; Keep your hips level, then switch.
lateralRaise|Dumbbell lateral raises|latraise|Side shoulders|1|sh2w nk1n wr1q|2|Shoulders||Use light weights with soft elbows.; Raise out to the side, no higher than your shoulders.; Lower slowly.
dbShoulder|Dumbbell shoulder press|dbshoulder|Shoulders, triceps|1|sh2o nk1n el1g wr1g|2|Shoulders||Sit with your back supported.; Press up without arching.; Lower to ear level or your comfortable range.
extRot|Cable external rotation|extrot|Rotator cuff|1|sh1m wr1q|2|Shoulders||Tuck your elbow at your side, bent 90 degrees.; Turn your forearm outward slowly.; Use a very light weight.
pullApart|Band pull-aparts|pullapart|Rear shoulders, upper back|0|sh1m wr1q|2|Shoulders,Back|12|Hold a light band in front of your chest.; Pull it apart until your arms are wide.; Return slowly.
pendulum|Shoulder pendulum|pendulum|Shoulder mobility|0|bk1h|8|Stretch|30 s|Lean on a bench with your good arm.; Let the sore arm hang and swing gently.; Keep it relaxed. The swing should not hurt.
cableCurl|Cable curls|cablecurl|Biceps|1|el1g bk1c wr1q|3|Arms||Stand tall, elbows at your sides.; Curl the bar up without swinging.; Lower slowly against the cable.
reverseCurl|Reverse curls|ezcurl|Forearms, biceps|1|el1g wr2g bk1c|3|Arms||Palms face down on the bar.; Use a lighter weight than normal curls.; Keep your wrists straight.
ohTri|Overhead dumbbell tricep extension|ohtri|Triceps|1|sh2o el2g wr1q|4|Arms||Hold one dumbbell overhead.; Bend your elbows to lower it behind your head.; Straighten without arching your back.
triKick|Dumbbell tricep kickbacks|trikick|Triceps|1|el1g bk1h wr1q|4|Arms||Hinge forward with a flat back.; Keep your upper arm still by your side.; Straighten your arm behind you.
benchDip|Bench dips|benchdip|Triceps, chest|0|sh2p wr2r el1g|4|Arms|10|Hands on the edge of the bench.; Lower only until your upper arms are level.; Press back up.
lyingTri|Lying tricep extensions|skull|Triceps|1|el2g sh1m wr1g|4|Arms||Lie on the bench with the bar over your chest.; Bend only your elbows to lower it toward your head.; Straighten slowly.
squat|Barbell back squat|squat|Quads, glutes|1|kn2d bk2c gr1m sh1m an1m|6|Legs||Bar on your upper back, feet shoulder width.; Sit back and down with your chest up.; Drive up through your whole foot. Use safety bars.
gobletSquat|Goblet squat|goblet|Quads, glutes|1|kn2d bk1c gr1m an1m wr1q|6|Legs,Full body||Hold one dumbbell at your chest.; Sit down between your knees.; Stand up tall.
bbDeadlift|Barbell deadlift|bbdead|Glutes, hamstrings, back|1|bk2h gr1m kn1m sh1m wr1q|6|Legs||Bar over the middle of your feet, back flat.; Push the floor away and stand up.; Lower it close to your legs.
romanian|Romanian deadlift|rdl|Hamstrings, glutes|1|bk2h gr1t wr1q|6|Legs||Start standing with soft knees.; Push your hips back and slide the bar down your thighs.; Stop when your hamstrings feel tight, then stand.
legPress|Leg press|legpress|Quads, glutes|1|kn2d bk1c gr1m|6|Legs||Feet shoulder width on the plate.; Lower until your knees are near 90 degrees.; Press without locking your knees.
legCurl|Seated leg curl|legcurl|Hamstrings|1|kn1m|6|Legs||Line your knees up with the pivot.; Pull your heels under you.; Return slowly.
splitSquat|Bulgarian split squat|splitsq|Quads, glutes|1|kn2d gr2t an1b wr1q|6|Legs||Rest your back foot on a bench.; Lower straight down on the front leg.; Finish one side, then switch.
wallSit|Wall sit|wallsit|Quads|0|kn2d|6|Legs|30 s|Slide down a wall until your thighs are near level.; Keep your back flat on the wall.; Hold higher if your knees complain.
donkeyKick|Donkey kicks|donkey|Glutes|0|wr1r kn1k bk1a|6|Legs|12/side|Start on your hands and knees.; Push one heel toward the ceiling.; Keep your back still, then switch.
sideLeg|Side-lying leg raises|sideleg|Outer hips, glutes|0|gr1m|6|Legs|12/side|Lie on your side with your body straight.; Lift the top leg slowly.; Lower without rolling back.
deadBug|Dead bug|deadbug|Core|0|sh1o gr1l|5|Core|8/side|Lie on your back with arms and knees up.; Lower the opposite arm and leg.; Keep your low back on the mat.
hangKnee|Hanging knee raises|hangknee|Lower abs|0|sh2o el1g wr1q gr2l bk1f|5|Core|10|Hang from the bar without swinging.; Bring your knees up toward your chest.; Lower slowly.
flutter|Flutter kicks|flutter|Lower abs|0|bk2a gr2l nk1n|5|Core|20 s|Press your low back into the mat.; Make small, quick kicks.; Raise your legs higher if your back lifts.
revCrunch|Reverse crunches|revcrunch|Lower abs|0|bk1f gr1l|5|Core|12|Lie on your back with knees bent.; Curl your hips off the mat.; Lower slowly.
jumpRope|Jump rope|jumprope|Cardio, calves|0|an2i kn2i gr1i bk1c sh1m wr1q|7|Cardio|30 s|Jump just high enough to clear the rope.; Turn the rope with your wrists.; Land softly.
jacks|Jumping jacks|jacks|Cardio, full body|0|an2i kn2i gr2s sh1o|7|Cardio|30 s|Jump your feet out as your arms go up.; Jump back in.; Step side to side for a low-impact version.
march|Marching in place|march|Cardio, hip flexors|0|gr1l|7|Cardio|60 s|Lift one knee at a time.; Swing your arms and stand tall.; Go faster to raise your heart rate.
stairs|Stair climber|stairs|Cardio, legs|2|kn1d an1m gr1m|7|Cardio|10 min|Put your whole foot on each step.; Stand tall and hold the rails lightly.; Start slow.
kbSwing|Kettlebell swings|kbswing|Glutes, hamstrings, cardio|1|bk2h sh1m gr1m wr1q|7|Cardio,Full body|12|Hinge at your hips with a flat back.; Snap your hips forward to swing the bell.; Let it float to chest height.`
.split('\n').forEach(l=>{const [id,n,a,m,w,r,g,t,f,c]=l.split('|');EX[id]=[n,a,m,+w,c.split(';').map(x=>x.trim())];RISK[id]=r.split(' ').map(x=>[x.slice(0,2),+x[2],x[3]]);GROUPS[g][0].push(id);if(f)LIBFIX[id]=f;t.split(',').forEach(x=>(LIBTYPE[x]=LIBTYPE[x]||[]).push(id));});
