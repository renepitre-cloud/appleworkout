/* Time estimates. Basis: 4 seconds a rep (2 up, 2 down: the ACSM moderate speed, and inside the 2 to 8 seconds reviews support),
   the gym sheet's rest of up to 60 seconds between sets, 1 minute to set up each exercise, 8 to 10 minutes of warm-up. */
const T_REP=4,T_REST=60,T_SET=60,T_WARM=9*60;
const LADDER=20,TANK=25;
function setSecs(it,w,s){const r=rep(it,w,s),n=parseFloat(r)||10,id=it[1];if(/min/.test(r))return n*60;const side=/side/.test(r)?2:1;if(/ s\b| s\//.test(r))return n*side;if(/length/.test(r))return n*LADDER;if(/^x\d/.test(r))return parseInt(r.slice(1))*TANK;if(r==='hold')return 60;if(/total/.test(r))return n;
 if(id==='catCow')return 50;if(id==='climber'||id==='bicycle')return n*side*1.5;return n*side*T_REP*(SIDES.includes(id)?2:1);}
/* Done one side at a time, so each set takes twice as long */
const SIDES='legExt backLunge pulldown1 revTri preacher1 dbRow triKick extRot splitSquat altCurl frontRaise frontLunge stepUp'.split(' ');
function exSecs(it,w){const n=nSets(it,w);let t=T_SET;for(let s=0;s<n;s++)t+=setSecs(it,w,s);return t+(n-1)*T_REST;}
const mins=s=>Math.max(1,Math.round(s/60)),r5=s=>Math.max(5,Math.round(s/300)*5);
/* Exercises paired on the sheet (2a, 2b) share their rest: one moves while the other recovers */
function daySecs(its,w){let t=T_WARM,i=0;while(i<its.length){const g=(its[i][0].match(/^(\d+)[a-z]$/)||[])[1],b=[its[i++]];while(g&&i<its.length&&(its[i][0].match(/^(\d+)[a-z]$/)||[])[1]===g)b.push(its[i++]);
  if(b.length===1){t+=exSecs(b[0],w);continue;}t+=T_SET*b.length;const n=Math.max(...b.map(x=>nSets(x,w)));for(let s=0;s<n;s++)b.forEach(x=>{if(s<nSets(x,w))t+=setSecs(x,w,s);});t+=(n-1)*T_REST;}return t;}
const about=its=>w=>'about '+r5(daySecs(its,w))+' min';
Object.assign(viewers,{time(){return hdr('How long it takes')+`<p>Times are estimates. Allow longer while you learn a machine or wait for one.</p>
 <h2>What the app counts</h2><table><tr><td>Warm-up</td><td>8 to 10 min</td></tr><tr><td>One rep</td><td>4 seconds: 2 up, 2 down</td></tr><tr><td>Rest between sets</td><td>60 seconds</td></tr><tr><td>Setting up each exercise</td><td>1 min</td></tr><tr><td>Holds, stretches, cardio</td><td>The time set</td></tr></table><p class="sm mut">Paired exercises, like 2a and 2b, share their rest. One-sided moves count both sides.</p>
 <h2>What the research says</h2><ul style="padding-left:20px"><li><b>Rep speed:</b> muscle growth was similar from half a second to 8 seconds a rep. Slower than 10 seconds did worse. (Schoenfeld, 2015)</li><li><b>Rest:</b> 1 to 2 minutes suits most muscle building, and under 90 seconds suits light, high-rep sets. (ACSM, 2009)</li><li><b>Strength sessions:</b> 20 to 30 minutes, two or three times a week, can bring clear gains. (Mayo Clinic)</li><li><b>Cardio:</b> aim for 150 minutes a week at a moderate effort. (US guidelines)</li><li><b>Stretches:</b> hold 10 to 30 seconds, or 30 to 60 if you’re older. (ACSM)</li></ul>
 <p class="sm mut">Building up slowly is fine. If your trainer or physiotherapist gives you other times, use theirs.</p>`;}});
ACT.time=()=>go({t:'time'});
