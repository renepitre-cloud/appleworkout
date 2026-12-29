/* Gym sheets and PDFs. Files are read and kept on this device: nothing is uploaded to a server. */
const ALIAS=`ropePullover:cable rope pulldown over|cable rope pulldover|rope pulldown over|rope pullover
cablePullover:cable pullovers|cable pullover|straight arm pulldown
revFly:reverse flies on incline bench|standing reverse flies|cable reverse flys|dumbbell reverse flies|reverse flys|rear delt fly
facePull:cable face pulls|face pulls|facepulls
bbRow:overhand bb rows|barbell rows|bent over row
lbExt:lb extensions|low back extensions|back extension|hyperextension
ballHyper:reverse hyper extensions on stability ball|reverse hyper extensions
bicycle:bicycle crunches|bycicle crunches
decFly:decline cable flies|decline cable chest flys|cable crossover
decChestPress:decline cable chest press|decline cable press
hammer:db hammer curls|dumbbell hammer curls|hammer curls
ezCurl:close grip ezbar curls|close grip ez bar curls|ez bar curls
preacherEZ:close grip preacher curls|preacher curls
preacher1:single arm db preacher curls|dumbbell single arm preacher curls|single arm preacher curls
altCurl:alternating dumbbell curls|standing alt db curls|alternate dumbbell curls|bicep curls|biceps curls|dumbbell curls
dbPress:flat db chest press|dumbbell flat chest press|flat dumbbell press|dumbbell chest press|dumbbell bench press|chest press
seatTri:seated machine tricep extensions|machine tricep extension
ropeTri:rope tricep extensions|tricep rope extensions|rope triceps ext|tricep pushdown|triceps pushdown|tricep extensions
revTri:single arm reverse grip tricep extensions|single arm reverse grip triceps ext|reverse grip tricep
wallSlam:medicine ball wall slams|wall balls|medicine ball slams
sidePlank:side planks|side plank hold|side plank
plank:plank
highRow:hammer strength machine high rows|machine high rows|high rows
cableRow:standing cable rows|cable rows
seatedRow:seated cable rows|seated rows|seated row
frontRaise:dumbbell front raises|alt db front shoulder raise|front raises|front shoulder raise
ropeFront:cable rope front raises|rope front raises
cgBench:close grip bench press
incPushTri:tricep pushups on incline bar|tricep pushups
incPush:push ups on incline bar|incline push ups
pushUp:push ups|pushups|press ups
hipThrust:machine hip thrusts|hip thrusts
stepUp:step ups alternating|step ups
kneeRaise:knee raises on bench|knee raises
cableShPress:standing cable shoulder press|cable shoulder press
shPress:seated machine shoulder press|machine shoulder press
dbShoulder:shoulder press|overhead press|military press
backLunge:single leg back lunges|back lunges|reverse lunges
frontLunge:front power lunges|front lunges|forward lunges|walking lunges|lunges
bridge:bridges on mat|glute bridge|bridges
calfRaise:calf raises on platform|calf raises|calf raise
incMach:incline chest press machine|incline chest press
incFly:dumbbell flys on incline bench|incline flys
cableFly:standing cable chest flies|cable chest flies|cable flys|chest flies
chestDip:machine chest dips|chest dips
benchDip:bench dips|tricep dips
legExt:single leg extensions|leg extensions|leg extension
bosuSquat:bosu squats
gobletSquat:goblet squats
squat:back squats|barbell squats|squats
frog:frog squats
machDead:machine deadlifts
bbDeadlift:barbell deadlift|deadlifts
romanian:romanian deadlift|stiff leg deadlift
vbarPull:v bar pulldowns|vbar pulldowns
pulldown1:single arm pulldowns|single arm pull downs
latPulldown:lat pulldowns|lat pull downs|lat pulldown
pullUp:pull ups|pullups|chin ups
shrug:machine shrugs|dumbbell shrugs|shrugs
abRoller:ab roller machine|ab roller|ab wheel
toeTaps:toe taps
legRaise:laying alternating leg raises|lying alternating leg raises|lying leg raises|leg raises
declineSitup:decline sit ups|sit ups|situps
crunch:crunches on same bench|crunches on flat bench|crunches on bench|crunches
climber:mountain climbers
burpee:burpees no push up|burpees
ropes:battle ropes
tankPush:tank push|sled push|prowler push
tankPull:tank pull|sled pull
ladderKick:ladder kickback|ladder kick back
ladderSide:ladder side to side shuffle|ladder side shuffle
ladderCross:ladder cross over shuffle|ladder crossover
ladderQuick:ladder quick feet
ladderKnee:ladder knee ups|ladder high knees
hipDrop:hip drops on bosu|hip drops
catCow:cat cows|cat cow|cat camel
quadStretch:sit back into quad stretch|quad stretch
hockey:hockey glute stretch|glute stretch|pigeon stretch
pendulum:pendulum swings|pendulum exercise|pendulum stretch|shoulder pendulum
extRot:external rotation|shoulder external rotation
pullApart:band pull aparts
birdDog:bird dog
deadBug:dead bug
bike:stationary bike|exercise bike|cycling
treadmill:treadmill
elliptical:elliptical
rower:rowing machine
jumpRope:jump rope|skipping rope
jacks:jumping jacks
stairs:stair climber|stairmaster
march:marching in place|marching on the spot
wallSit:wall sits|wall sit
superman:superman
lateralRaise:lateral raises|side raises
kbSwing:kettlebell swings`;
const letters=s=>s.toLowerCase().replace(/dumb+el+s?/g,'dumbbell').replace(/\bdb\b/g,'dumbbell').replace(/\bbb\b/g,'barbell').replace(/\blaying\b/g,'lying').replace(/tention/g,'tension').replace(/triceps/g,'tricep').replace(/\bfl(ies|yes|ys)\b/g,'fly').replace(/\balt(ernating|ernate)?\b\.?/g,'alt').replace(/[^a-z]/g,'');
const PHR=[];Object.keys(EX).forEach(k=>PHR.push([letters(EX[k][0].replace(/\(.*?\)/g,'')),k]));ALIAS.split('\n').forEach(l=>{const [k,v]=l.split(':');v.split('|').forEach(p=>PHR.push([letters(p),k]));});
/* Smallest number of edits that turns some stretch of t into p (so stray marks and joined words don't matter) */
function near(p,t,lim){let a=new Array(t.length+1).fill(0);for(let i=1;i<=p.length;i++){const b=[i];let m=i;for(let j=1;j<=t.length;j++){const v=Math.min(a[j-1]+(p[i-1]===t[j-1]?0:1),a[j]+1,b[j-1]+1);b.push(v);if(v<m)m=v;}if(m>lim)return 99;a=b;}return Math.min(...a);}
function match(line){const t=letters(line);if(t.length<5)return null;let best=null;for(const [p,k] of PHR){const L=p.length,lim=L<9?0:Math.floor(L*.2);if(t.length<L-lim)continue;const d=near(p,t,lim);if(d>lim)continue;const s=L-3*d;if(s>=4&&(!best||s>best.s))best={k,s,d,L};}return best;}
function reps(line){let m,o={r:'',n:0};if((m=line.match(/(\d)\s*(?:x|×|sets?\s*(?:of|x|,)?)\s*(\d{1,2})\b(?!\s*(?:sets|lb|kg))/i))&&+m[2]<=30){o.n=Math.min(5,+m[1]);o.r=m[2];}
 if(m=line.match(/(\d{1,3})\s*sec/i))o.r=m[1]+' s';else if(m=line.match(/(\d{1,2})\s*min/i))o.r=m[1]+' min';else if(m=line.match(/[({\[]\s*(\d{1,2})\s*(?:-\s*\d+\s*)?(?:reps?[^)]*|total[^)]*|per side|each side)?\s*[)\]}]/i))if(+m[1]>=5&&+m[1]<=30)o.r=m[1];else;else if(!o.r&&(m=line.match(/\b(\d{1,2})\s*(?:reps|per side|each side)/i)))o.r=m[1];
 if(o.r&&/per side|each side|per leg|each leg/i.test(line)&&/^\d+$/.test(o.r))o.r+='/side';return o;}
const LAB=/^[^A-Za-z0-9]{0,4}([0-9IlS][a-cA-CoO0-9]?)\s*[.\]):,]\s*/;
/* Text lines in, workout days out */
const DAYW='back biceps chest shoulders tris triceps arms core legs low lower upper posterior anterior chain full body push pull cardio glutes abs and stretch'.split(' ');
const tidy=n=>{const o=n.split(/[\s,&\/]+/).map(w=>{const l=w.toLowerCase();if(l.length<3)return '';return DAYW.find(d=>d===l||(d.length>3&&Math.abs(d.length-l.length)<2&&near(d,l,1)<=1))||'';}).filter(x=>x),u=[...new Set(o)].map(x=>x[0].toUpperCase()+x.slice(1));if(u.length===1&&/chain|body|low|full/i.test(u[0]))return '';return /chain|body|low/i.test(n)||u.length<2?u.join(' '):u.slice(0,-1).join(', ')+' & '+u[u.length-1];};
function parseSheet(lines,photo){const days=[];let cur=null;const open=n=>{cur={name:n||'Workout',items:[]};days.push(cur);};
 lines.forEach(raw=>{const line=raw.replace(/[_~|]{1,}/g,' ').replace(/\s+/g,' ').trim();if(line.length<5)return;
  if(/begin with|warm.?up before|hesitate|primary focus|rest periods|go light on|start date|member|custom/i.test(line))return;
  const h=line.match(/\bDay\s*([1-7])\b\s*[-–(:.]*\s*([A-Za-z&,\/ ]*)/i);if(h){let n=h[2].split(/\b(?:date|gate|week|jdate)\b/i)[0].replace(/\s+/g,' ').trim().replace(/[,&\/ ]+$/,'');if(photo)n=tidy(n);if(!/[a-z]{3}/i.test(n)||n.length>34)n='';open(n||'Day '+h[1]);return;}
  const lab=LAB.test(line),m=match(line),words=line.replace(/[^A-Za-z ]/g,' ').trim().split(/ +/).filter(w=>w.length>2).length;
  if(m&&(lab||words<=12)){if(!cur)open('');if(cur.items.some(x=>x.id===m.k))return;const q=reps(line);cur.items.push({id:m.k,r:q.r,n:q.n,raw:line.slice(0,60)});}
  else if(lab&&cur){const t=line.replace(LAB,'').replace(/[^A-Za-z() -].*$/,'').trim();if(t.replace(/[^a-z]/gi,'').length>=7&&words<=9)cur.items.push({id:'',r:'',n:0,raw:t.slice(0,60)});}});
 return days.filter(d=>d.items.some(x=>x.id));}
/* ---- reading files ---- */
const lib=(()=>{const q={};return f=>q[f]=q[f]||new Promise((ok,no)=>{const s=document.createElement('script');s.src='lib/'+f;s.onload=ok;s.onerror=()=>{delete q[f];no(new Error('load'));};document.head.append(s);});})();
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c;};
async function toImage(blob){try{return await createImageBitmap(blob,{imageOrientation:'from-image'});}catch(e){const u=URL.createObjectURL(blob);try{const i=new Image();i.src=u;await i.decode();return i;}catch(x){throw new Error('image');}finally{setTimeout(()=>URL.revokeObjectURL(u),5000);}}}
function scaled(im,max,rot){const iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height,s=Math.min(1,max/Math.max(iw,ih)),w=iw*s,h=ih*s,q=rot%180,c=canvas(q?h:w,q?w:h),x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.translate(c.width/2,c.height/2);x.rotate(rot*Math.PI/180);x.drawImage(im,-w/2,-h/2,w,h);return c;}
/* Evens out shadows: each pixel is compared with the paper around it */
function flatten(c){const W=c.width,H=c.height,x=c.getContext('2d',{willReadFrequently:true}),b=canvas(W/24,H/24);b.getContext('2d').drawImage(c,0,0,b.width,b.height);const z=canvas(W,H),zc=z.getContext('2d',{willReadFrequently:true});zc.drawImage(b,0,0,W,H);const A=x.getImageData(0,0,W,H),a=A.data,B=zc.getImageData(0,0,W,H).data;
 for(let i=0;i<a.length;i+=4){const g=.3*a[i]+.59*a[i+1]+.11*a[i+2],h=.3*B[i]+.59*B[i+1]+.11*B[i+2]+1;let v=255*Math.min(1,g/h*1.02);if(v<120)v*=.6;a[i]=a[i+1]=a[i+2]=v;}x.putImageData(A,0,0);return c;}
const jpeg=c=>new Promise(r=>c.toBlob(r,'image/jpeg',.82));
let OW=null;
async function ocr(c,psm){if(!OW){if(typeof WebAssembly==='undefined'||typeof DecompressionStream==='undefined')throw new Error('old');await lib('ocr-core.js');await lib('ocr-data.js');
  const src=`let api,M;onmessage=async e=>{const d=e.data;try{if(d.init){M=await SRC()({});const s=new Response(new Blob([d.init]).stream().pipeThrough(new DecompressionStream('gzip')));M.FS.writeFile('eng.traineddata',new Uint8Array(await s.arrayBuffer()));api=new M.TessBaseAPI();if(api.Init(null,'eng',1))throw 'init';postMessage({});return;}api.SetPageSegMode(d.psm);M.FS.writeFile('/input',new Uint8Array(d.img));api.SetImageFile(1,0);api.Recognize(null);postMessage({text:api.GetTSVText(0)});}catch(x){postMessage({err:String(x)});}};`;
  const w=new Worker(URL.createObjectURL(new Blob(['const SRC='+window.OCR_SRC.toString()+';',src])));const call=m=>new Promise((ok,no)=>{w.onmessage=e=>e.data.err?no(new Error('ocr')):ok(e.data.text);w.onerror=()=>no(new Error('ocr'));w.postMessage(m);});
  const b=atob(window.OCR_DATA),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);try{await call({init:u});}catch(e){w.terminate();throw new Error('old');}OW=call;}
 const bl=await new Promise(r=>c.toBlob(r,'image/png'));return OW({psm,img:await bl.arrayBuffer()});}
/* Words with positions, grouped into lines */
function tsv(t){const m=new Map();t.split('\n').forEach(l=>{const c=l.split('\t');if(c[0]!=='5'||!c[11]||!c[11].trim())return;const k=c[2]+'|'+c[3]+'|'+c[4],x=+c[6],y=+c[7],w=+c[8],h=+c[9];const q=m.get(k)||{t:[],x0:x,x1:x+w,y0:y,y1:y+h,w:[]};q.t.push(c[11].trim());q.w.push([x,x+w]);q.x0=Math.min(q.x0,x);q.x1=Math.max(q.x1,x+w);q.y0=Math.min(q.y0,y);q.y1=Math.max(q.y1,y+h);m.set(k,q);});return [...m.values()].map(q=>Object.assign(q,{text:q.t.join(' ')})).sort((a,b)=>(a.y0+a.y1)-(b.y0+b.y1));}
const score=ls=>ls.reduce((a,l)=>{const m=match(l.text);return a+(m?m.s:0)+(/\b(sets|date|week|reps|biceps|shoulders|warm|weight)\b/i.test(l.text)?3:0);},0);
/* Small tilt, found by looking for the angle where text rows line up best */
function tilt(c){const k=canvas(500,c.height*500/c.width),x=k.getContext('2d',{willReadFrequently:true});x.drawImage(c,0,0,k.width,k.height);const W=k.width,H=k.height,d=x.getImageData(0,0,W,H).data,pt=[];for(let y=0;y<H;y+=1)for(let q=0;q<W;q+=2)if(d[(y*W+q)*4]<140)pt.push(q,y);let best=[0,0];for(let a=-6;a<=6;a+=.5){const f=Math.tan(a*Math.PI/180),b=new Float32Array(H+160);for(let i=0;i<pt.length;i+=2){const v=Math.round(pt[i+1]-pt[i]*f)+80;if(v>=0&&v<b.length)b[v]++;}let e=0;for(let i=1;i<b.length;i++)e+=(b[i]-b[i-1])**2;if(e>best[1])best=[a,e];}return best[0];}
function turn(c,a){if(!a)return c;const o=canvas(c.width,c.height),x=o.getContext('2d',{willReadFrequently:true});x.fillStyle='#fff';x.fillRect(0,0,o.width,o.height);x.translate(o.width/2,o.height/2);x.rotate(-a*Math.PI/180);x.drawImage(c,-c.width/2,-c.height/2);return o;}
/* Wipes thin ruled and dotted lines that run across the column */
function unrule(c){const W=c.width,H=c.height,x=c.getContext('2d',{willReadFrequently:true}),A=x.getImageData(0,0,W,H),a=A.data,D=(X,Y)=>Y>=0&&Y<H&&a[(Y*W+X)*4]<175,seg=Math.max(40,W>>3),kill=[];
 for(let sx=0;sx<W;sx+=seg){const ex=Math.min(W,sx+seg);for(let y=0;y<H;y++){let n=0;for(let X=sx;X<ex;X++)if(D(X,y))n++;if(n<(ex-sx)*.34)continue;for(let X=sx;X<ex;X++){if(!D(X,y))continue;let u=y,v=y;while(D(X,u-1)&&y-u<7)u--;while(D(X,v+1)&&v-y<7)v++;if(v-u+1<=6)kill.push((y*W+X)*4);}}}
 kill.forEach(i=>a[i]=a[i+1]=a[i+2]=255);x.putImageData(A,0,0);return c;}
/* Adds rows that only the first look caught, next to the row they followed */
function merge(a,b){if(!b.length)return a;if(!a.length)return b;if(a.length!==b.length){const n=d=>d.reduce((x,q)=>x+q.items.filter(i=>i.id).length,0);if(n(a)>n(b))[a,b]=[b,a];return b;}
 b.forEach((d,i)=>{let at=0;a[i].items.forEach(x=>{if(!x.id)return;const p=d.items.findIndex(q=>q.id===x.id);if(p>=0){at=p+1;if(!d.items[p].r)d.items[p].r=x.r;return;}const nm=PHR.filter(q=>q[1]===x.id).map(q=>q[0]);if(d.items.some(q=>{const t=letters(q.raw);return nm.some(p=>near(p,t,Math.floor(p.length*.2))<=Math.floor(p.length*.2));}))return;d.items.splice(at,0,x);at++;});});return b;}
async function readImage(im,say){let best={s:-1,rot:0};for(const rot of [0,90,270,180]){say('Checking which way up it is');const v=score(tsv(await ocr(flatten(scaled(im,1400,rot)),6)));if(v>best.s)best={s:v,rot};if(v>110)break;}
 say('Reading the words');let c=flatten(scaled(im,2200,best.rot));const ang=tilt(c);c=turn(c,ang);const L1=tsv(await ocr(c,6)),d1=parseSheet(L1.map(l=>l.text),1),hit=L1.filter(l=>match(l.text));if(hit.length<2)return {days:d1,rot:best.rot};
 /* the exercise column: from the left edge of the matched rows to where the names end */
 const mid=v=>v.sort((p,q)=>p-q)[v.length>>1],x0=Math.max(0,Math.min(...hit.map(l=>l.x0))-c.width*.03),ends=hit.map(l=>{const m=match(l.text);let n=0,e=l.x1;for(let i=0;i<l.t.length;i++){n+=letters(l.t[i]).length;e=l.w[i][1];if(n>=m.L+2)break;}return e;}),x1=Math.min(c.width,Math.max(mid(ends.slice())+c.width*.12,ends.sort((p,q)=>p-q)[Math.floor(ends.length*.9)]+c.width*.05));
 say('Reading the exercise names again, up close');const big=scaled(im,Math.min(4000,Math.max(im.naturalWidth||im.width,im.naturalHeight||im.height)),best.rot),k=big.width/c.width,z=Math.min(1.6,2200/((x1-x0)||1)),src=turn(big,ang),col=canvas((x1-x0)*z,c.height*z);const g=col.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';g.drawImage(src,x0*k,0,(x1-x0)*k,src.height,0,0,col.width,col.height);
 unrule(flatten(col));const d2=parseSheet(tsv(await ocr(col,6)).map(l=>l.text),1);let d=merge(d1,d2);if(d.reduce((a,q)=>a+q.items.filter(i=>i.id).length,0)<14){const d3=parseSheet(tsv(await ocr(col,4)).map(l=>l.text),1);d=merge(d3,d);}
 return {days:d,rot:best.rot};}
async function readPdf(buf,say){await lib('pdf.worker.min.js');await lib('pdf.min.js');let doc;try{doc=await window.pdfjsLib.getDocument({data:buf,isEvalSupported:false,enableXfa:false}).promise;}catch(e){throw new Error(e&&e.name==='PasswordException'?'locked':'pdf');}
 const pages=[],lines=[],n=Math.min(doc.numPages,12);for(let i=1;i<=n;i++){say(`Reading page ${i} of ${n}`);const p=await doc.getPage(i),v=p.getViewport({scale:1}),vp=p.getViewport({scale:1800/Math.max(v.width,v.height)}),c=canvas(vp.width,vp.height);await p.render({canvasContext:c.getContext('2d'),viewport:vp,background:'#fff'}).promise;pages.push(await jpeg(scaled(c,1600,0)));
  const tc=await p.getTextContent(),rows=[];tc.items.forEach(it=>{if(!it.str.trim())return;const y=it.transform[5],x=it.transform[4],r=rows.find(r=>Math.abs(r.y-y)<4);r?r.a.push([x,it.str]):rows.push({y,a:[[x,it.str]]});});rows.sort((a,b)=>b.y-a.y);const t=rows.map(r=>r.a.sort((a,b)=>a[0]-b[0]).map(q=>q[1]).join(' '));
  if(t.join('').replace(/[^a-z]/gi,'').length>40)lines.push(...t);else lines.push({days:(await readImage(c,say)).days});}
 return {pages,lines,cut:doc.numPages>n};}
/* ---- keeping the sheets (images in IndexedDB, details in S.sheets) ---- */
const idb=(mode,f)=>new Promise((ok,no)=>{const o=indexedDB.open('workout',1);o.onupgradeneeded=()=>o.result.createObjectStore('sheets');o.onerror=()=>no(o.error);o.onsuccess=()=>{const t=o.result.transaction('sheets',mode),q=f(t.objectStore('sheets'));t.oncomplete=()=>{ok(q.result);o.result.close();};t.onerror=t.onabort=()=>no(t.error);};});
async function keepSheet(name,pages,ex){const id='s'+Date.now();await idb('readwrite',s=>s.put(pages,id));S.sheets=S.sheets||[];S.sheets.push({id,name:strip(name).slice(0,60),date:today(),n:pages.length,ex:[...new Set(ex)]});save();return id;}
const MSG={image:'That picture could not be opened. Try a JPG or PNG, or take a screenshot of it and use that.',pdf:'That PDF could not be opened. It may be damaged.',locked:'That PDF has a password. Save a copy without one and try again.',old:'This phone’s browser is too old to read photos. Update Android System WebView, or iOS, and try again. PDFs with typed text still work.',load:'The reader could not start. Connect to the internet once and try again.',ocr:'The photo could not be read. Try a brighter, straighter photo.'};
let RV=null,job=0;
/* only = exercise id: attach the file to that exercise without reading it */
function pickSheet(only){const i=document.createElement('input');i.type='file';i.accept='image/*,application/pdf,.pdf,.json,application/json';i.multiple=true;i.style.display='none';document.body.append(i);i.onchange=()=>{const f=[...i.files];i.remove();if(f.length)takeFiles(f,only);};i.click();}
async function takeFiles(files,only){if(/json$/i.test(files[0].name)||files[0].type==='application/json'){window.onFile(await files[0].text());return;}
 const me=++job,nm0=files[0].name.replace(/\.[a-z0-9]+$/i,'').replace(/[_]+/g,' ').trim(),name=/\.pdf$/i.test(files[0].name)&&/[a-z]{3}/i.test(nm0)?nm0:'Gym sheet '+nice(today()).slice(4),say=m=>{if(job===me&&V.t==='reading'){V.m=m;const e=$('#rmsg');if(e)e.textContent=m;}};go({t:'reading',m:'Opening the file'});
 try{const gone=()=>job!==me||V.t!=='reading',pages=[],lines=[];let cut=false;for(const f of files.slice(0,8)){const pdf=f.type==='application/pdf'||/\.pdf$/i.test(f.name);
   if(pdf){const o=await readPdf(new Uint8Array(await f.arrayBuffer()),only?()=>{}:say);pages.push(...o.pages);lines.push(...o.lines);cut=cut||o.cut;}
   else{const im=await toImage(f);let rot=0;if(!only){const o=await readImage(im,say);rot=o.rot;lines.push({days:o.days});}pages.push(await jpeg(scaled(im,1600,rot)));}
   if(gone())return;}
  if(only){await keepSheet(name,pages,[only]);if(!gone())back();return;}
  const txt=lines.filter(l=>typeof l==='string'),d=parseSheet(txt).concat(...lines.filter(l=>l.days).map(l=>l.days)).slice(0,7),wd=[[],[0],[0,3],[0,2,4],[0,1,3,4],[0,1,2,3,4],[0,1,2,3,4,5],[0,1,2,3,4,5,6]][d.length];d.forEach((x,i)=>x.wd=wd[i]);RV={name,pages,days:d,cut};V={t:'review'};render();M.scrollTop=0;
 }catch(e){if(job!==me||V.t!=='reading')return;back();alert(MSG[e&&e.message]||(e&&e.name==='QuotaExceededError'?'There is not enough space on the phone to keep this sheet.':'That file could not be read. Try a clear photo or a different PDF.'));}}
const TNAME={chest:'Chest',back:'Back',shoulders:'Shoulders',arms:'Arms',core:'Core',legs:'Legs',cardio:'Cardio',stretch:'Stretch'};
const found=()=>RV.days.reduce((a,d)=>a+d.items.filter(x=>x.id).length,0);
let URLS=[];const freeUrls=()=>{URLS.forEach(u=>URL.revokeObjectURL(u));URLS=[];};const urlOf=b=>{const u=URL.createObjectURL(b);URLS.push(u);return u;};
const sheetRow=s=>`<button class="row" style="min-height:54px;border-bottom:1px solid var(--line)" data-a="sheet" data-id="${s.id}"><div class="gr"><b>${esc(s.name)}</b><div class="sm mut">Added ${nice(s.date,1)}, ${s.n} page${s.n>1?'s':''}, ${s.ex.length} exercise${s.ex.length===1?'':'s'}</div></div><span class="tag">View</span></button>`;
const sheetsFor=id=>(S.sheets||[]).filter(s=>s.ex.includes(id));
const exSheets=id=>`<h2>Sheets and PDFs</h2>${sheetsFor(id).map(sheetRow).join('')||'<p class="sm mut">Attach a photo or PDF, such as a physio handout, to keep it with this exercise.</p>'}<button class="btn sec" data-a="attach" data-id="${id}">Attach a photo or PDF</button>`;
Object.assign(viewers,{
sheets(){return hdr('Gym sheets and PDFs')+`<p>Upload a photo or PDF of a gym sheet. The app finds the exercises and turns them into a plan with demos.</p><button class="btn" data-a="upload">Upload a photo or PDF</button><p class="sm mut">Pick several photos at once for a sheet with more than one page. Reading a photo can take a few minutes. Files stay on this phone.</p>${(S.sheets||[]).length?`<h2>Kept on this phone</h2>${S.sheets.slice().reverse().map(sheetRow).join('')}`:''}`;},
reading(){return hdr('Reading your sheet')+`<div class="card" style="text-align:center;padding:36px 16px"><div class="spin" aria-hidden="true"></div><p role="status"><b id="rmsg">${esc(V.m)}</b></p><p class="sm mut">A photo can take a few minutes. Keep the app open.</p></div><button class="btn sec" data-a="back">Cancel</button>`;},
review(){if(!RV){V={t:'sheets'};return viewers.sheets();}const n=found();return hdr('Check what was found',esc(RV.name))+(n?`<p><b>${n} exercise${n>1?'s':''} found.</b> Check each one against the sheet. Reading isn’t perfect, and handwritten weights aren’t copied.</p>`:`<p><b>No exercises were recognized.</b> You can still keep the sheet, or try again with a flat, bright, close-up photo.</p>`)+`${RV.cut?'<div class="note">Only the first 12 pages were read.</div>':''}
 <div style="display:flex;gap:8px;overflow-x:auto">${RV.pages.map((b,i)=>`<img src="${urlOf(b)}" alt="Page ${i+1} of the sheet" data-a="zoom" data-i="${i}" style="height:150px;border-radius:9px;border:1px solid var(--line)">`).join('')}</div><p class="sm mut">Tap a page to see it larger.</p>
 ${RV.days.map((d,di)=>`<h2>${esc(d.name)}</h2><div class="two"><input class="f" data-rn="${di}" maxlength="24" aria-label="Workout name" value="${esc(d.name)}" style="min-width:0;flex:1.3"><select class="f" data-rw="${di}" aria-label="Weekday" style="flex:1">${DL.map((x,i)=>`<option value="${i}" ${d.wd===i?'selected':''}>${x}</option>`).join('')}</select></div>
 ${d.items.map((x,i)=>`<div class="card">${x.id?`<div class="row">${thumb(x.id)}<div class="gr"><b>${EX[x.id][0]}</b><div class="sm mut">${x.n||x.r?(x.n?x.n+' set'+(x.n>1?'s':''):'Weekly sets')+(x.r?', '+rp(x.r):''):'Weekly sets and reps'}</div></div>${rtag(x.id)}</div>`:'<b>Not recognized</b>'}<p class="sm mut">Sheet says: ${esc(x.raw)}</p><div class="two"><button data-a="rvc" data-d="${di}" data-i="${i}">${x.id?'Change':'Choose exercise'}</button><button data-a="rvx" data-d="${di}" data-i="${i}">Remove</button></div></div>`).join('')}<button class="btn sec" data-a="rvc" data-d="${di}" data-i="-1">Add an exercise</button>`).join('')}
 ${n?'<button class="btn" data-a="rvsave">Make this my plan</button>':''}<button class="btn sec" data-a="rvkeep">Only keep the sheet</button>`;},
choose(){const q=(V.q||'').toLowerCase(),ids=Object.keys(EX).filter(k=>(EX[k][0]+' '+EX[k][2]).toLowerCase().includes(q)).sort((a,b)=>EX[a][0]<EX[b][0]?-1:1);return hdr('Choose the exercise',V.raw?'Sheet says: '+esc(V.raw):'')+`<input class="f" id="q" type="search" aria-label="Search exercises" placeholder="Search by name or muscle" value="${esc(V.q||'')}"><div id="dl">${ids.map(k=>`<button class="row" style="padding:9px 0;border-bottom:1px solid var(--line)" data-a="chosen" data-id="${k}">${thumb(k)}<div class="gr"><b>${EX[k][0]}</b><div class="sm mut">${EX[k][2]}</div></div>${rtag(k)}</button>`).join('')||'<p class="mut">Nothing matches.</p>'}</div>`;},
zoom(){return hdr('Sheet',`Page ${V.i+1}`)+`<div style="overflow:auto"><img src="${urlOf(RV.pages[V.i])}" alt="Page ${V.i+1}" style="width:200%;display:block"></div>`;},
sheet(){const s=(S.sheets||[]).find(x=>x.id===V.id);if(!s)return hdr('Sheet')+'<p>This sheet was deleted.</p>';idb('readonly',o=>o.get(s.id)).then(p=>{const e=$('#pages');if(!e||V.id!==s.id)return;e.innerHTML=p&&p.length?p.map((b,i)=>`<div style="overflow:auto;margin-top:10px;border:1px solid var(--line);border-radius:10px"><img src="${urlOf(b)}" alt="Page ${i+1}" style="width:${V.big?200:100}%;display:block"></div>`).join(''):'<p>The pages are not on this phone. Backups hold the list of sheets, not the pictures.</p>';}).catch(()=>{const e=$('#pages');if(e)e.innerHTML='<p>The pages could not be opened.</p>';});
 return hdr(esc(s.name),'Added '+nice(s.date,1))+`<button class="btn sec" data-a="big">${V.big?'Fit to screen':'Make larger'}</button><div id="pages"><p class="mut">Opening…</p></div>${s.ex.length?`<h2>Exercises on it</h2>${s.ex.filter(k=>EX[k]).map(k=>`<button class="row" style="padding:9px 0;border-bottom:1px solid var(--line)" data-a="ex" data-id="${k}">${thumb(k)}<b class="gr">${EX[k][0]}</b>${rtag(k)}</button>`).join('')}`:''}<button class="btn txt" data-a="sdel" data-id="${s.id}">Delete this sheet</button>`;}});
const rvIds=()=>RV.days.flatMap(d=>d.items.map(x=>x.id)).filter(x=>x);
Object.assign(ACT,{sheets:()=>go({t:'sheets'}),upload:()=>pickSheet(),attach:b=>pickSheet(b.dataset.id),sheet:b=>go({t:'sheet',id:b.dataset.id}),big:()=>{V.big=!V.big;keep();},zoom:b=>go({t:'zoom',i:+b.dataset.i}),
 sdel:b=>{if(!confirm('Delete this sheet from the phone? Plans made from it stay.'))return;const id=b.dataset.id;S.sheets=S.sheets.filter(x=>x.id!==id);save();idb('readwrite',s=>s.delete(id)).catch(()=>{});back();},
 rvx:b=>{RV.days[b.dataset.d].items.splice(+b.dataset.i,1);keep();},rvc:b=>{const x=RV.days[b.dataset.d].items[+b.dataset.i];go({t:'choose',d:+b.dataset.d,i:+b.dataset.i,raw:x?x.raw:''});},
 chosen:b=>{const d=RV.days[V.d],id=b.dataset.id;if(d.items.some((x,i)=>x.id===id&&i!==V.i)){alert('That exercise is already in this workout.');return;}if(V.i<0)d.items.push({id,r:'',n:0,raw:'Added by you'});else d.items[V.i].id=id;back();},
 rvkeep:async()=>{try{await keepSheet(RV.name,RV.pages,rvIds());}catch(e){alert('There is not enough space on the phone to keep this sheet.');return;}RV=null;V={t:'sheets'};render();M.scrollTop=0;},
 rvsave:async()=>{const ds=RV.days.filter(d=>d.items.some(x=>x.id));if(new Set(ds.map(d=>d.wd)).size<ds.length){alert('Two workouts are on the same weekday. Choose a different day for one of them.');return;}
  const left=ds.reduce((a,d)=>a+d.items.filter(x=>!x.id).length,0);if(left&&!confirm(left+' line'+(left>1?'s were':' was')+' not recognized and will be left out. Continue?'))return;
  try{await keepSheet(RV.name,RV.pages,rvIds());}catch(e){if(!confirm('There is not enough space to keep the pictures. Make the plan without them?'))return;}
  S.plans=S.plans||{};const id='c'+Date.now(),p={n:RV.name.slice(0,30),info:'Made from your sheet.',custom:1,full:1,d:{}};ds.forEach(d=>{const its=relab(d.items.filter(x=>x.id).map(x=>{const a=mk(x.id);if(x.r){a[2]=x.r;a[4]=0;}if(x.n)a[4]=x.n;return a;})),ar=[...new Set(its.map(x=>TNAME[MOF[x[1]]]))].filter(a=>a!=='Stretch');p.d[d.wd+1]=[d.name,its,(ar.length?ar:['Stretch']).join('+'),1];});
  S.plans[id]=p;syncPlans();save();RV=null;V={t:'builder',id};render();M.scrollTop=0;}});
document.addEventListener('change',e=>{const t=e.target;if(!RV)return;if(t.dataset.rn)RV.days[+t.dataset.rn].name=t.value.trim()||'Workout';else if(t.dataset.rw)RV.days[+t.dataset.rw].wd=+t.value;});
