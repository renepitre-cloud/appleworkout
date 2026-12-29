(()=>{
/* Original animated figure: side view (faces right) and front view.
   Angles: 0 = straight down, 90 = to the right, 180 = up. Torso t: 0 = upright, 90 = head to the right. */
const R=Math.PI/180,UA=26,FA=25,TH=40,SH=40,TO=50,G=212;
const C={skin:'#e6b08a',skin2:'#c98f69',top:'#17807a',top2:'#0f5f5a',leg:'#26374f',leg2:'#1a273a',shoe:'#e8603c',shoe2:'#b9482b',hair:'#5a3825',eq:'#8d99a6',eq2:'#5d6975',pad:'#3f4a57',cable:'#6b7683',iron:'#2b333c',floor:'#cfd6d3'};
const S0={h:[150,127],t:0,L:['p',145,205],M:['p',157,205],A:['a',4,12]};
const st=(o)=>Object.assign({},S0,o);
const seat={h:[140,150],t:-4,L:['p',178,205],A:['a',20,60]};
const se=o=>Object.assign({},seat,o);
const sup={h:[180,161],t:-90,L:['p',222,205],A:['r',35,150]};  // on back on a bench, head left
const su=o=>Object.assign({},sup,o);
const mat={h:[170,200],t:-90,L:['p',215,205],A:['a',90,90]};
const ma=o=>Object.assign({},mat,o);
const fr={h:[160,127],t:0,L:['p',14,205],A:['a',8,2]};
const ff=o=>Object.assign({},fr,o);
const sw1=['a',-35,45],sw2=['a',35,120];
function lat(cross,span){const k=[],xs=[-span,-span/3,span/3,span];const go=(arr,dir)=>arr.forEach((x,i)=>{
  k.push(ff({x:x,L:['p',dir>0?26:10,dir>0?198:205],M:['p',dir>0?-10:-26,dir>0?205:198],A:['a',25,140]}));
  k.push(ff({x:x+dir*10,h:[160,124],L:['p',cross?-12:7,dir>0?205:200],M:['p',cross?12:-7,dir>0?200:205],A:['a',35,120]}));});
  go(xs,1);go(xs.slice().reverse(),-1);return k;}
const lying=['bench',98,196,168];
const A={
 curlAlt:{k:[st(),st({A:['a',8,142],B:S0.A}),st(),st({B:['a',8,142]})],e:[['db']]},
 hammer:{k:[st(),st({A:['a',8,140]})],e:[['dbh']]},
 ezcurl:{k:[st(),st({A:['a',8,142]})],e:[['plate']]},
 frontAlt:{k:[st(),st({A:['a',88,90],B:S0.A}),st(),st({B:['a',88,90]})],e:[['db']]},
 ropeFront:{k:[st({t:4,A:['a',-6,4]}),st({t:-2,A:['a',86,90]})],e:[['stack',38],['cable',52,196]]},
 pushdown:{k:[st({t:8,A:['a',6,118]}),st({t:8,A:['a',4,12]})],e:[['stack',262],['cable',232,34],['rope']]},
 revPush:{k:[st({t:8,A:['a',6,118],B:['a',0,10]}),st({t:8,A:['a',4,12],B:['a',0,10]})],e:[['stack',262],['cable',232,34,1]]},
 pullover:{k:[st({h:[142,130],t:28,A:['a',128,122]}),st({h:[146,128],t:14,A:['a',6,10]})],e:[['stack',276],['cable',250,28],['bar']]},
 facepull:{k:[st({t:-3,A:['p',204,62,1]}),st({t:-5,A:['p',164,54,1]})],e:[['stack',284],['cable',268,52],['rope']]},
 row:{k:[st({h:[142,130],A:['p',196,106]}),st({h:[142,130],t:-3,A:['p',160,110]})],e:[['stack',284],['cable',268,118],['bar']]},
 cpress:{k:[st({h:[150,130],t:10,A:['p',170,92],L:['p',170,205],M:['p',122,203],Fm:25}),st({h:[150,130],t:10,A:['p',206,112],L:['p',170,205],M:['p',122,203],Fm:25})],e:[['stack',36],['cable',52,46]]},
 flyLow:{v:'f',k:[ff({A:['a',88,82]}),ff({A:['a',22,-22]})],e:[['stack',18],['stack',302],['cable2',30,290,40]]},
 flyMid:{v:'f',k:[ff({A:['a',92,88]}),ff({A:['a',58,-62]})],e:[['stack',18],['stack',302],['cable2',30,290,84]]},
 cshoulder:{v:'f',k:[ff({A:['a',58,172]}),ff({A:['a',160,178]})],e:[['stack',18],['stack',302],['cable2',30,290,192]]},
 mshoulder:{v:'f',k:[ff({h:[160,150],L:['p',20,205],A:['a',52,176]}),ff({h:[160,150],L:['p',20,205],A:['a',158,180]})],e:[['fseat'],['lever2']]},
 pulldown:{k:[se({t:-6,A:['p',160,50]}),se({t:-14,A:['p',156,98]})],e:[['seat',140,158],['kneepad',164,140],['stack',262],['beam',178,262,14],['cable',178,18],['bar']]},
 pulldown1:{k:[se({t:-6,A:['p',160,50],B:['a',30,70]}),se({t:-10,A:['p',156,98],B:['a',30,70]})],e:[['seat',140,158],['stack',262],['beam',178,262,14],['cable',178,18,1]]},
 highrow:{k:[se({t:4,A:['p',182,66]}),se({t:0,A:['p',160,106]})],e:[['seat',140,158],['chestpad',168,112],['post',250],['lever',250,40]]},
 shrug:{k:[st({A:['a',3,3]}),st({A:['a',3,3],u:9})],e:[['post',272],['lever',272,150]]},
 deadlift:{k:[st({h:[126,146],t:56,A:['a',2,2]}),st({A:['a',4,4]})],e:[['post',276],['lever',276,178]]},
 bbrow:{k:[st({h:[130,138],t:52,A:['a',2,4]}),st({h:[130,138],t:50,A:['a',-62,14]})],e:[['plate']]},
 backext:{k:[{h:[152,132],t:128,L:['p',97,190],F:40,A:['r',35,150]},{h:[152,132],t:48,L:['p',97,190],F:40,A:['r',35,150]}],hold:1,e:[['hyper']]},
 ballhyper:{k:[{h:[140,152],t:104,n:-25,L:['a',-42,-42],A:['p',198,207,1]},{h:[140,152],t:104,n:-25,L:['a',-96,-96],A:['p',198,207,1]}],hold:1,e:[['ball',156,182,30]]},
 revfly:{v:'f',k:[ff({f:.8,h:[160,135],L:['p',20,205],A:['a',4,2]}),ff({f:.8,h:[160,135],L:['p',20,205],A:['a',82,88]})],e:[['dbh'],['fpadF']]},
 incfly:{v:'f',k:[ff({f:.85,h:[160,150],L:['p',22,205],A:['a',88,106]}),ff({f:.85,h:[160,150],L:['p',22,205],A:['a',162,192]})],e:[['fpad'],['dbh']]},
 dbpress:{k:[su({A:['a',62,178]}),su({A:['a',176,180]})],e:[lying,['dbh']]},
 cgbench:{k:[su({A:['a',72,196]}),su({A:['a',176,180]})],e:[lying,['plate']]},
 crunch:{k:[su(),su({t:-86,t2:-48,n:12})],hold:1,e:[lying]},
 kneeraise:{k:[{h:[158,160],t:-32,L:['a',88,78],A:['p',128,164]},{h:[158,160],t:-24,L:['a',148,38],A:['p',128,164]}],e:[['bench',98,176,168]]},
 situp:{k:[{h:[178,146],t:-108,L:['p',226,164],A:['r',35,150]},{h:[178,146],t:-6,t2:12,L:['p',226,164],A:['r',35,150]}],e:[['decline']]},
 bicycle:{k:[ma({t2:-62,L:['a',178,92],M:['a',106,100],A:['r',140,215]}),ma({t2:-62,L:['a',106,100],M:['a',178,92],A:['r',140,215]})],e:[['mat']]},
 legraise:{k:[ma({L:['a',93,91],M:['a',160,160]}),ma({L:['a',160,160],M:['a',93,91]})],e:[['mat']]},
 plank:{still:1,k:[{h:[138,185],t:87,n:-8,L:['p',60,203],F:80,A:['a',0,88]},{h:[138,183.5],t:86,n:-8,L:['p',60,203],F:80,A:['a',0,88]}],e:[['mat']]},
 sideplank:{hold:1,k:[{h:[140,197],t:73,n:0,L:['p',62,204],F:10,A:['a',0,80],B:['a',178,180]},{h:[138,183],t:88,n:-5,L:['p',62,204],F:10,A:['a',0,80],B:['a',178,180]}],e:[['mat']]},
 hipdrop:{k:[{h:[140,198],t:48,n:0,L:['p',62,204],F:10,A:['a',0,86],B:['a',20,-30]},{h:[139,181],t:72,n:-5,L:['p',62,204],F:10,A:['a',0,86],B:['a',20,-30]}],e:[['bosu',192]]},
 bridge:{hold:1,k:[ma({h:[150,200],L:['p',192,205]}),ma({h:[145,172],t:-122,n:32,L:['p',192,205]})],e:[['mat']]},
 thrust:{hold:1,k:[{h:[143,178],t:-56,L:['p',194,205],A:['a',40,85]},{h:[150,151],t:-90,n:20,L:['p',194,205],A:['a',70,95]}],e:[['backpad'],['hippad']]},
 legext:{k:[se({h:[126,150],L:['a',86,4],M:['a',86,4],A:['a',2,20]}),se({h:[126,150],L:['a',88,84],M:['a',86,4],A:['a',2,20]})],e:[['seatb',126,158],['roller']]},
 bosusquat:{k:[st({h:[150,112],L:['p',142,190],M:['p',160,190],A:['r',30,150]}),st({h:[132,150],t:30,n:-15,L:['p',142,190],M:['p',160,190],A:['r',30,150]})],e:[['bosuf',152],['dbv']]},
 frog:{v:'f',k:[ff({h:[160,136],L:['p',36,205],A:['a',30,-140]}),ff({h:[160,178],L:['p',36,205],A:['a',30,-140]})],e:[]},
 calf:{k:[st({h:[150,107],L:['p',146,191],M:['p',150,191],F:-14,Fm:-14}),st({h:[150,93],L:['p',148,172],M:['p',152,172],F:48,Fm:48})],e:[['step',152,212,188]]},
 backlunge:{k:[st(),st({h:[140,160],t:6,L:['p',168,205],M:['p',92,198],Fm:62})],e:[]},
 frontlunge:{k:[st(),st({h:[158,160],t:4,L:['p',196,205],M:['p',116,198],Fm:62}),st(),st({h:[158,160],t:4,M:['p',196,205],L:['p',116,198],F:62})],e:[]},
 stepup:{k:[st({h:[138,127],L:['p',134,205],M:['p',146,205]}),st({h:[150,125],t:12,L:['p',192,171],M:['p',146,203],Fm:15}),st({h:[194,94],L:['p',190,171],M:['p',201,171]}),st({h:[150,125],t:12,L:['p',192,171],M:['p',146,203],Fm:15})],e:[['step',178,236,178]]},
 tankpush:{ms:480,k:[st({h:[112,142],t:48,n:-22,L:['p',146,204],M:['p',68,200],Fm:55,A:['p',192,120]}),st({h:[112,142],t:48,n:-22,M:['p',146,204],L:['p',68,200],F:55,A:['p',192,120]})],e:[['tank',1]]},
 tankpull:{ms:560,k:[st({h:[112,150],t:-22,n:12,L:['p',152,204],M:['p',100,204],A:['a',72,82]}),st({h:[112,150],t:-22,n:12,M:['p',152,204],L:['p',100,204],A:['a',72,82]})],e:[['tank',-1]]},
 climber:{ms:380,k:[{h:[136,160],t:80,n:-12,L:['p',172,198],M:['p',58,203],Fm:80,F:50,A:['p',190,206]},{h:[136,160],t:80,n:-12,M:['p',172,198],L:['p',58,203],F:80,Fm:50,A:['p',190,206]}],e:[['mat']]},
 burpee:{ms:520,k:[st({A:['p',158,128]}),st({h:[132,176],t:66,n:-20,A:['p',184,207]}),st({h:[118,160],t:80,n:-12,L:['p',42,203],M:['p',42,203],F:80,Fm:80,A:['p',172,206]}),st({h:[132,176],t:66,n:-20,A:['p',184,207]}),st({h:[150,98],L:['p',146,177],M:['p',154,177],F:50,Fm:50,A:['p',160,2,1]})],e:[]},
 wallball:{ms:420,k:[st({h:[142,132],t:4,A:['p',164,90],ball:[176,88]}),st({h:[146,128],t:8,A:['p',200,84],ball:[212,82]}),st({h:[146,128],t:8,A:['p',200,84],ball:[268,76]}),st({h:[146,128],t:8,A:['p',200,84],ball:[212,82]})],e:[['wall'],['mball']]},
 ropes:{ms:260,k:[st({h:[128,146],t:30,n:-15,L:['p',134,205],M:['p',150,205],A:['a',78,108],B:['a',20,48]}),st({h:[128,146],t:30,n:-15,L:['p',134,205],M:['p',150,205],B:['a',78,108],A:['a',20,48]})],e:[['ropes']]},
 incpush:{k:[{h:[139,150],t:48,n:-10,L:['p',80,203],F:62,A:['p',212,154]},{h:[147,162],t:58,n:-10,L:['p',80,203],F:62,A:['p',212,154]}],e:[['rack',212,157]]},
 dips:{k:[se({h:[136,150],A:['p',160,108]}),se({h:[136,150],A:['p',157,147]})],e:[['seatb',136,158],['post',252],['lever',252,150]]},
 incpress:{k:[se({t:-18,A:['p',152,98]}),se({t:-18,A:['p',174,72]})],e:[['seatb2',140,158],['post',252],['lever',252,36]]},
 mtri:{k:[se({A:['a',52,132]}),se({A:['a',52,62]})],e:[['seatb',140,158],['armpad'],['post',262],['lever',262,150]]},
 preacher:{k:[se({h:[132,150],t:6,A:['a',46,58]}),se({h:[132,150],t:6,A:['a',46,164]})],e:[['seat',132,158],['preach'],['plate']]},
 preacher1:{k:[se({h:[132,150],t:6,A:['a',46,58],B:['a',30,60]}),se({h:[132,150],t:6,A:['a',46,164],B:['a',30,60]})],e:[['seat',132,158],['preach'],['db',1]]},
 abroll:{k:[{h:[114,166],t:62,L:['p',78,204],F:60,A:['p',168,196]},{h:[136,176],t:78,L:['p',82,204],F:60,A:['p',228,196]}],e:[['mat'],['wheel']]},
 catcow:{ms:1500,k:[{h:[115,165],t:62,t2:118,n:38,L:['p',78,204],F:0,A:['p',166,207]},{h:[115,165],t:112,t2:68,n:-34,L:['p',78,204],F:0,A:['p',166,207]}],e:[['mat']]},
 quad:{hold:2,ms:1500,k:[{h:[121,166],t:0,L:['p',84,204],F:0,A:['a',10,30]},{h:[95,181],t:-14,L:['p',84,203],F:0,A:['a',-28,-22]}],e:[['mat']]},
 glute:{hold:2,ms:1500,k:[{h:[132,190],t:6,L:['a',76,-84],M:['a',-78,-84],A:['p',160,176]},{h:[132,190],t:58,n:10,L:['a',76,-84],M:['a',-78,-84],A:['p',212,204]}],e:[['mat']]},
 treadmill:{lin:1,ms:260,k:[0,1,2,3,4,5,6,7].map(i=>{const f=i=>{i%=8;return i<5?['p',178-i*13,197]:['p',[126,146,168][i-5],[186,180,188][i-5]];},F=i=>{i%=8;return i===4?35:i===5?55:i===6?30:0;},s=Math.cos(i*Math.PI/4);return st({h:[150,120],t:4,L:f(i),M:f(i+4),F:F(i),Fm:F(i+4),A:['a',-24*s,45-24*s],B:['a',24*s,45+24*s]});}),e:[['tread']]},
 bike:{lin:1,ms:150,k:[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4,q=b=>['p',168+15*Math.cos(b),176+15*Math.sin(b)];return st({h:[136,126],t:22,n:-10,L:q(a),M:q(a+Math.PI),A:['p',194,106]});}),e:[['bike']]},
 elliptical:{lin:1,ms:190,k:[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4,q=b=>['p',152+27*Math.cos(b),186+9*Math.sin(b)];return st({h:[150,114],t:4,L:q(a),M:q(a+Math.PI),A:['p',184-13*Math.cos(a),92],B:['p',184+13*Math.cos(a),92]});}),e:[['ellip']]},
 rower:{ms:900,k:[{h:[166,172],t:26,n:-10,L:['p',208,178],F:-50,A:['p',232,146]},{h:[128,172],t:-16,L:['p',208,178],F:-50,A:['p',140,146]}],e:[['rowm']]},
 toetap:{ms:380,k:[st({h:[146,126],t:3,L:['p',184,178],M:['p',146,205],A:sw1,B:sw2}),st({h:[146,122],t:3,L:['p',158,196],M:['p',158,196],A:['a',0,80]}),st({h:[146,126],t:3,M:['p',184,178],L:['p',146,205],A:sw2,B:sw1}),st({h:[146,122],t:3,L:['p',158,196],M:['p',158,196],A:['a',0,80]})],e:[['step',176,232,185]]},
 lside:{v:'f',ms:260,k:lat(0,66),e:[['ladf']]},
 lcross:{v:'f',ms:320,k:lat(1,66),e:[['ladf']]},
 lknee:{ms:330,k:[st({h:[150,125],L:['a',96,6],M:['a',0,0],A:sw1,B:sw2}),st({h:[150,125],M:['a',96,6],L:['a',0,0],A:sw2,B:sw1})],e:[['lads']]},
 lkick:{ms:330,k:[st({h:[150,125],t:8,L:['a',6,-118],M:['a',0,0],A:sw2,B:sw1}),st({h:[150,125],t:8,M:['a',6,-118],L:['a',0,0],A:sw1,B:sw2})],e:[['lads']]},
 lquick:{ms:190,k:[st({h:[150,128],t:8,L:['a',38,-18],M:['a',0,0],A:sw1,B:sw2}),st({h:[150,128],t:8,M:['a',38,-18],L:['a',0,0],A:sw2,B:sw1})],e:[['lads']]}
};
const lerp=(a,b,u)=>typeof a==='number'?a+(b-a)*u:Array.isArray(a)?a.map((x,i)=>lerp(x,b[i]===undefined?x:b[i],u)):a;
function norm(p,front){const q=Object.assign({t:0,n:0,F:0,u:0,f:1,x:0},p);if(q.t2===undefined)q.t2=q.t;
 const mir=l=>[l[0],-l[1],l[0]==='p'?l[2]:-l[2]].concat(l[3]?[-l[3]]:[]);
 if(!q.B)q.B=front?mir(q.A):q.A;if(!q.M)q.M=front?mir(q.L):q.L;if(q.Fm===undefined)q.Fm=q.F;
 if(q.L[0]==='p'&&q.L.length<4)q.L=q.L.concat(1);if(q.M[0]==='p'&&q.M.length<4)q.M=q.M.concat(front?-1:1);
 ['A','B'].forEach(k=>{if(q[k][0]==='p'&&q[k].length<4)q[k]=q[k].concat(-1);});return q;}
const reg=k=>{A[k].k=A[k].k.map(p=>norm(p,A[k].v==='f'));};for(const k in A)reg(k);
window.addAnims=f=>{const n=f({st,se,su,ma,ff,sw1,sw2,lying});for(const k in n){A[k]=n[k];reg(k);}};
const dir=(p,a,l)=>[p[0]+Math.sin(a*R)*l,p[1]+Math.cos(a*R)*l];
function limb(o,s,l1,l2,tt,ox){
 if(s[0]==='p'){let x=s[1]+(ox||0),y=s[2],dx=x-o[0],dy=y-o[1],d=Math.hypot(dx,dy)||1,m=l1+l2-.4;
  if(d>m){dx*=m/d;dy*=m/d;d=m;}const lo=Math.abs(l1-l2)+1;if(d<lo){dx*=lo/d;dy*=lo/d;d=lo;}
  const a=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-a*a))*s[3];
  return [[o[0]+dx/d*a+dy/d*h,o[1]+dy/d*a-dx/d*h],[o[0]+dx,o[1]+dy]];}
 const off=s[0]==='r'?tt:0,j=dir(o,s[1]-off,l1);return [j,dir(j,s[2]-off,l2)];}
function solve(p,front){const J={},h=[p.h[0]+p.x,p.h[1]],T=TO*p.f/2;
 const m=[h[0]+Math.sin(p.t*R)*T,h[1]-Math.cos(p.t*R)*T],s=[m[0]+Math.sin(p.t2*R)*T,m[1]-Math.cos(p.t2*R)*T];
 const na=p.t2+p.n;J.h=h;J.m=m;J.s=s;J.hd=[s[0]+Math.sin(na*R)*21,s[1]-Math.cos(na*R)*21];J.na=na;
 const sx=front?17:0,hx=front?9:0;
 J.sA=[s[0]+sx,s[1]-p.u+3];J.sB=[s[0]-sx+(front?0:3),s[1]-p.u+3];J.hL=[h[0]+hx,h[1]];J.hM=[h[0]-hx+(front?0:2),h[1]];
 const ox=front?h[0]:0;
 [J.eA,J.A]=limb(J.sA,p.A,UA,FA,p.t2,ox);[J.eB,J.B]=limb(J.sB,p.B,UA,FA,p.t2,ox);
 [J.kL,J.L]=limb(J.hL,p.L,TH,SH,0,ox);[J.kM,J.M]=limb(J.hM,p.M,TH,SH,0,ox);J.p=p;return J;}
function pose(a,t){const n=a.k.length,ms=a.ms||(a.still?1600:950),hold=a.hold?a.hold*650:(a.ms?0:180),seg=ms+hold;let c=t%(seg*n),i=Math.floor(c/seg),u=Math.min(1,(c-i*seg)/ms);
 u=a.lin?u:a.ms&&a.ms<600?.5-.5*Math.cos(Math.PI*u):u*u*(3-2*u);const p=a.k[i],q=a.k[(i+1)%n],r={};for(const k in p)r[k]=q[k]===undefined?p[k]:lerp(p[k],q[k],u);return r;}
function draw(c,W,H,a,t){const front=a.v==='f',J=solve(pose(a,t),front),z=Math.min(W/320,H/232);c.save();c.clearRect(0,0,W,H);c.translate((W-320*z)/2,H-232*z);c.scale(z,z);c.lineCap='round';c.lineJoin='round';
 const ln=(pts,w,col)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.lineWidth=w;c.strokeStyle=col;c.stroke();},
 ci=(p,r,col)=>{c.beginPath();c.arc(p[0],p[1],r,0,7);c.fillStyle=col;c.fill();},
 rr=(x,y,w,h,r,col)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.fillStyle=col;c.fill();};
 const hands=(one)=>one?[J.A]:[J.B,J.A];
 ln([[14,G],[306,G]],2,C.floor);
 const back={
  stack:x=>{rr(x-11,8,22,G-8,3,'#dfe4e6');for(let y=120;y<200;y+=9)rr(x-8,y,16,7,1,C.eq);ln([[x,14],[x,118]],1.5,C.cable);},
  beam:(x1,x2,y)=>ln([[x1,y],[x2,y]],6,C.eq),post:x=>{ln([[x,30],[x,G-3]],8,C.eq);ln([[x-18,G-3],[x+18,G-3]],7,C.eq2);},
  bench:(x1,x2,y)=>{ln([[x1+14,y+5],[x1+14,G-3]],5,C.eq);ln([[x2-14,y+5],[x2-14,G-3]],5,C.eq);ln([[x1,y+4],[x2,y+4]],9,C.pad);},
  decline:()=>{ln([[186,160],[186,G-3]],5,C.eq);ln([[118,184],[118,G-3]],5,C.eq);ln([[192,154],[106,184]],9,C.pad);ln([[192,154],[226,176]],5,C.eq);ci([222,150],6,C.pad);},
  seat:(x,y)=>{ln([[x,y+6],[x,G-3]],6,C.eq);ln([[x-16,y+4],[x+16,y+4]],9,C.pad);},
  seatb:(x,y)=>{back.seat(x,y);ln([[x-15,y-6],[x-19,y-54]],8,C.pad);},seatb2:(x,y)=>{back.seat(x,y);ln([[x-14,y-6],[x-32,y-58]],8,C.pad);},
  fseat:()=>{rr(139,92,42,66,8,C.pad);rr(134,150,52,11,5,C.pad);ln([[160,160],[160,G-3]],6,C.eq);},fpad:()=>{rr(140,88,40,72,8,C.pad);ln([[160,160],[160,G-3]],6,C.eq);},
  chestpad:(x,y)=>{ln([[x+4,y],[250,y+20]],4,C.eq);ln([[x,y-14],[x,y+16]],9,C.pad);},kneepad:(x,y)=>ln([[x-6,y],[x+10,y]],10,C.pad),
  hyper:()=>{ln([[140,150],[126,G-3]],6,C.eq);ln([[88,G-3],[176,G-3]],6,C.eq);ln([[100,G-6],[150,146]],5,C.eq);ln([[132,152],[150,138]],11,C.pad);},
  ball:(x,y,r)=>{ci([x,y],r,'#d9a441');ci([x-9,y-10],r*.3,'#e7bd6c');},
  mat:()=>ln([[34,G-1],[286,G-1]],5,'#9cc5bd'),
  backpad:()=>{ln([[86,168],[86,G-3]],7,C.eq);ln([[84,142],[100,170]],13,C.pad);ln([[86,G-3],[210,G-3]],5,C.eq);},
  bosu:x=>{c.beginPath();c.arc(x,G-3,27,Math.PI,0);c.fillStyle='#5b8fc7';c.fill();ln([[x-29,G-2],[x+29,G-2]],5,C.pad);},
  bosuf:x=>{c.beginPath();c.ellipse(x,196,34,15,0,0,Math.PI);c.fillStyle='#5b8fc7';c.fill();ln([[x-36,196],[x+36,196]],5,C.pad);},
  step:(x1,x2,y)=>{rr(x1,y,x2-x1,G-y,4,C.eq);rr(x1-3,y,x2-x1+6,7,3,C.pad);},
  wall:()=>rr(284,20,14,G-20,2,'#c3ccd1'),rack:(x,y)=>{ln([[x+4,y-26],[x+4,G-3]],6,C.eq);ln([[x-14,G-3],[x+22,G-3]],6,C.eq2);},
  preach:()=>{ln([[186,158],[186,G-3]],6,C.eq);ln([[150,120],[182,152]],9,C.pad);ln([[172,G-3],[200,G-3]],6,C.eq2);},
  armpad:()=>{ln([[168,132],[168,G-3]],5,C.eq);ln([[152,120],[174,128]],8,C.pad);},
  tank:d=>{const o=(t*.06*d)%36;for(let x=-36;x<340;x+=36){const q=x-o;if(q>14&&q<290)ln([[q,G+7],[q+14,G+7]],2,C.floor);}
    rr(214,166,78,24,5,C.pad);ln([[222,168],[222,100]],6,C.eq2);ln([[222,120],[196,120]],5,C.eq2);[230,276].forEach(x=>{ci([x,196],15,C.iron);ci([x,196],6,C.eq);const w=t*.004*d;ln([[x,196],[x+11*Math.cos(w),196+11*Math.sin(w)]],2,C.eq);});},
  tread:()=>{ln([[78,209],[240,209]],9,C.pad);const o=(t*.05)%20;for(let x=0;x<160;x+=20){const q=236-((x+o)%156);ln([[q,205],[q-6,205]],2,C.eq);}ln([[232,206],[222,112]],6,C.eq2);ln([[222,112],[198,112]],5,C.eq);ln([[216,106],[228,100]],9,C.iron);},
  bike:()=>{ci([214,180],24,C.iron);ci([214,180],19,'#424c57');ln([[126,G-3],[236,G-3]],6,C.eq2);ln([[138,134],[156,G-3]],6,C.eq);ln([[168,176],[214,180]],6,C.eq);ln([[206,G-3],[196,108]],6,C.eq);ln([[126,136],[150,136]],8,C.pad);ln([[186,104],[204,106]],5,C.iron);ln([J.M,[168,176]],4,C.eq2);},
  ellip:()=>{ln([[96,G-3],[262,G-3]],6,C.eq2);ci([244,184],22,C.iron);ci([244,184],17,'#424c57');[[J.M,J.B],[J.L,J.A]].forEach(([f,h])=>{ln([[f[0]-12,f[1]+7],[f[0]+18,f[1]+7],[240,186]],5,C.eq);ln([[204,G-6],[h[0]+3,h[1]-10]],4,C.eq2);});},
  rowm:()=>{ln([[88,192],[250,192]],6,C.eq);ln([[98,192],[98,G-3]],6,C.eq2);ln([[250,192],[250,G-3]],6,C.eq2);ci([258,168],24,C.iron);ci([258,168],19,'#424c57');ln([[J.h[0]-12,185],[J.h[0]+12,185]],8,C.pad);ln([[210,190],[222,166]],6,C.eq2);},
  pbar:(x,y)=>{ln([[x-34,y],[x-34,G-3]],6,C.eq);ln([[x-34,y],[x+6,y]],6,C.eq);ln([[x-52,G-3],[x-10,G-3]],7,C.eq2);ci([x,y],4.5,C.iron);},
  wallL:x=>rr(x-14,20,14,G-20,2,'#c3ccd1'),
  legp:()=>{ln([[92,G-3],[262,G-3]],6,C.eq2);ln([[150,G-5],[232,86]],6,C.eq);ln([[126,178],[94,120]],9,C.pad);ln([[108,180],[136,180]],8,C.pad);ln([[118,184],[118,G-5]],6,C.eq);},
  stairs:()=>{ln([[118,G-3],[238,G-3]],7,C.eq2);ln([[214,G-5],[204,98]],6,C.eq);ln([[190,102],[210,96]],6,C.iron);[J.M,J.L].forEach(f=>{ln([[f[0]-14,f[1]+8],[f[0]+18,f[1]+8]],6,C.pad);ln([[f[0]+18,f[1]+8],[210,186]],4,C.eq);});},
  ladf:()=>{c.globalAlpha=.9;ln([[24,200],[296,200]],3,'#e0a72e');ln([[10,222],[310,222]],3,'#e0a72e');for(let i=0;i<=6;i++)ln([[24+i*272/6,200],[10+i*50,222]],3,'#e0a72e');c.globalAlpha=1;},
  lads:()=>{const o=(t*.07)%44;ln([[24,206],[296,206]],2.5,'#e0a72e');ln([[14,220],[306,220]],2.5,'#e0a72e');for(let x=0;x<340;x+=44){const q=x-o+20;if(q>26&&q<296)ln([[q,206],[q-9,220]],2.5,'#e0a72e');}}
 };
 const fore={
  cable:(x,y,one)=>{hands(one).slice(-1).forEach(h=>{ln([[x,y],h],1.8,C.cable);});ci([x,y],5,C.eq2);},
  cable2:(x1,x2,y)=>{ln([[x1,y],J.B],1.8,C.cable);ln([[x2,y],J.A],1.8,C.cable);ci([x1,y],5,C.eq2);ci([x2,y],5,C.eq2);[J.A,J.B].forEach(h=>ln([[h[0]-4,h[1]+3],[h[0]+4,h[1]-3]],4,C.iron));},
  rope:()=>{ln([J.A,[J.A[0]-2,J.A[1]+9]],4,'#b48b52');ci([J.A[0]-2,J.A[1]+11],3.4,C.iron);},bar:()=>{ci(J.A,5,C.iron);ci(J.A,2,C.eq);},
  db:one=>hands(one).forEach(h=>{ci(h,8,C.iron);ci(h,3,C.eq);}),
  dbh:()=>[[J.eB,J.B],[J.eA,J.A]].forEach(([e,h])=>{const d=Math.hypot(h[0]-e[0],h[1]-e[1])||1;let nx=-(h[1]-e[1])/d,ny=(h[0]-e[0])/d;ln([[h[0]-nx*9,h[1]-ny*9],[h[0]+nx*9,h[1]+ny*9]],3,C.eq);[-1,1].forEach(s=>ln([[h[0]+s*nx*8,h[1]+s*ny*8],[h[0]+s*nx*12,h[1]+s*ny*12]],9,C.iron));}),
  dbv:()=>{const h=J.A;ln([[h[0],h[1]-7],[h[0],h[1]+9]],3,C.eq);ln([[h[0]-4,h[1]-8],[h[0]+4,h[1]-8]],7,C.iron);ln([[h[0]-4,h[1]+10],[h[0]+4,h[1]+10]],7,C.iron);},
  plate:()=>{ci(J.A,12,C.iron);ci(J.A,9,'#424c57');ci(J.A,3,C.eq);},
  lever:(x,y)=>{ln([[x,y],J.A],5,C.eq2);ci([x,y],7,C.iron);ci(J.A,4.5,C.iron);},
  lever2:()=>{[[J.A,1],[J.B,-1]].forEach(([h,s])=>{ln([[160+s*74,60+(h[1]-60)*.5],[h[0]+s*4,h[1]]],5,C.eq2);ln([[160+s*74,60+(h[1]-60)*.5],[160+s*74,G-3]],5,C.eq);ci(h,5,C.iron);});},
  roller:()=>{ln([[152,158],[J.L[0]-4,J.L[1]-6]],4,C.eq2);ci([J.L[0]+4*Math.cos((J.p.L[2])*R),J.L[1]-8-4*Math.sin(J.p.L[2]*R)],7,C.pad);},
  hippad:()=>{const p=[J.h[0]+10,J.h[1]-13];ln([[210,G-10],p],5,C.eq2);ci(p,10,C.pad);},
  fpadF:()=>{rr(142,100,36,62,8,C.pad);ln([[160,160],[160,G-3]],6,C.eq);},
  bike:()=>ln([[168,176],J.L],4,C.eq2),rowm:()=>{ln([J.A,[252,150]],2,C.cable);ci(J.A,4.5,C.iron);},
  bbs:()=>{const p=[J.s[0]-7,J.s[1]-2];ci(p,13,C.iron);ci(p,10,'#424c57');ci(p,3,C.eq);},
  kb:()=>{const d=Math.hypot(J.A[0]-J.eA[0],J.A[1]-J.eA[1])||1,p=[J.A[0]+(J.A[0]-J.eA[0])/d*12,J.A[1]+(J.A[1]-J.eA[1])/d*12];ln([J.A,p],5,C.eq2);ci(p,8,C.iron);},
  band:()=>ln([J.B,J.A],3.5,'#c94a28'),
  plat:()=>{const f=J.L;ln([[f[0]-6,f[1]-22],[f[0]+22,f[1]+14]],8,C.eq2);},
  jrope:()=>{const w=t*.013,x=J.h[0]+6+34*Math.cos(w),y=118+122*Math.sin(w);c.beginPath();c.moveTo(J.A[0],J.A[1]);c.quadraticCurveTo(x+18,y,J.h[0]+4,Math.max(26,Math.min(G-1,112+100*Math.sin(w))));c.quadraticCurveTo(x-18,y,J.B[0],J.B[1]);c.lineWidth=2.5;c.strokeStyle='#7a5a36';c.stroke();},
  mball:()=>{const b=J.p.ball;ci(b,12,'#b5452c');ln([[b[0]-8,b[1]-6],[b[0]+8,b[1]+6]],2,'#8d321f');},
  ropes:()=>{[[J.B,Math.PI],[J.A,0]].forEach(([h,f],i)=>{const pts=[];for(let u=0;u<=1.001;u+=.04){const x=h[0]+(300-h[0])*u,b=h[1]+(206-h[1])*Math.pow(u,.6);pts.push([x,b+Math.sin(u*14-t*.024+f)*13*(1-u)*Math.min(1,u*5)]);}ln(pts,5,i?'#7a5a36':'#5d4428');});ci([300,204],6,C.iron);},
  wheel:()=>{ci([J.A[0],G-13],11,C.iron);ci([J.A[0],G-13],4,C.eq);}
 };
 a.e.forEach(e=>back[e[0]]&&back[e[0]](...e.slice(1)));
 const foot=(k,an,F,isA,far)=>{let d;if(front){ln([an,[an[0]+(an[0]>J.h[0]?3:-3),an[1]+3]],9,C.shoe);return;}
   if(isA){d=Math.atan2(an[0]-k[0],an[1]-k[1])/R+90;}else d=90-F;ln([an,dir(an,d,11)],8.5,far?C.shoe2:C.shoe);};
 const leg=(h,k,an,F,s,far)=>{foot(k,an,F,s[0]!=='p',far);const col=far?C.leg2:C.leg;ln([h,k],15,col);ln([k,an],11,col);},
 arm=(s,e,h,far)=>{ln([s,e],10.5,far?C.top2:C.top);ln([e,h],8,far?C.skin2:C.skin);ci(h,5,far?C.skin2:C.skin);};
 leg(J.hM,J.kM,J.M,J.p.Fm,J.p.M,!front);if(!front)arm(J.sB,J.eB,J.B,1);
 const head=()=>{const hd=J.hd,b=J.na*R,fx=Math.cos(b),fy=Math.sin(b),ux=Math.sin(b),uy=-Math.cos(b);ln([J.s,hd],9,C.skin2);
  if(front){ci([hd[0],hd[1]-15],6.5,C.hair);ci([hd[0],hd[1]-2],12.8,C.hair);ci(hd,11,C.skin);c.beginPath();c.arc(hd[0],hd[1],11.6,Math.PI*1.08,Math.PI*1.92);c.fillStyle=C.hair;c.fill();ci([hd[0]-4,hd[1]+1],1.3,C.hair);ci([hd[0]+4,hd[1]+1],1.3,C.hair);}
  else{ci([hd[0]-fx*13+ux*3,hd[1]-fy*13+uy*3],5.5,C.hair);ci(hd,11.5,C.hair);ci([hd[0]+fx*3-ux*2,hd[1]+fy*3-uy*2],9.6,C.skin);ci([hd[0]+fx*8,hd[1]+fy*8],1.3,C.hair);}};
 if(front){leg(J.hL,J.kL,J.L,J.p.F,J.p.L,0);head();c.beginPath();c.moveTo(J.s[0]-15,J.s[1]+2);c.lineTo(J.s[0]+15,J.s[1]+2);c.lineTo(J.h[0]+9,J.h[1]);c.lineTo(J.h[0]-9,J.h[1]);c.closePath();c.fillStyle=C.top;c.fill();c.lineWidth=11;c.strokeStyle=C.top;c.stroke();
  a.e.forEach(e=>e[0]==='fpadF'&&fore.fpadF());arm(J.sB,J.eB,J.B,0);arm(J.sA,J.eA,J.A,0);}
 else{head();c.beginPath();c.moveTo(J.h[0],J.h[1]);c.quadraticCurveTo(J.m[0]*2-(J.h[0]+J.s[0])/2,J.m[1]*2-(J.h[1]+J.s[1])/2,J.s[0],J.s[1]);c.lineWidth=20;c.strokeStyle=C.top;c.stroke();leg(J.hL,J.kL,J.L,J.p.F,J.p.L,0);}
 if(!front){a.e.forEach(e=>['cable','lever','ropes','roller','hippad','wheel','mball','bike','rowm','bbs','kb','plat','jrope'].includes(e[0])&&fore[e[0]](...e.slice(1)));a.e.forEach(e=>['plate','db','dbh','rope','bar','dbv'].includes(e[0])&&fore[e[0]](...e.slice(1)));
  if(a.e.some(e=>e[0]==='tank'&&e[1]<0))ln([J.A,[222,120]],3,'#b48b52');arm(J.sA,J.eA,J.A,0);}
 else a.e.forEach(e=>e[0]!=='fpadF'&&fore[e[0]]&&fore[e[0]](...e.slice(1)));
 c.restore();}
window.ANIM=A;window.drawAnim=draw;
window.animMid=a=>{const s=(a.ms||(a.still?1600:950)),h=a.hold?a.hold*650:(a.ms?0:180);return s+h*.5;};
})();
