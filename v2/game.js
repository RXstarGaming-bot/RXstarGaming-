(()=> {
const $=id=>document.getElementById(id),canvas=$("scene"),ctx=canvas.getContext("2d"),KEY="jetrushx-v2";
let saved={};try{saved=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
let balance=saved.balance??100000,best=saved.best??0,flights=saved.flights??0,last=saved.last??"—",phase=saved.phase??0;
const routes=[["CLOUDPORT","SKYWAY STATION"],["SUNSET RIDGE","SUNSET TERMINAL"],["FROSTPEAK","NORTH STATION"],["METEOR BELT","ORBITAL DOCK"],["AURORA COAST","AURORA TERMINAL"]];
let active=false,elapsed=0,mult=1,score=0,distance=0,endAt=0,planeX=.34,planeY=.62,rocks=[],particles=[],clouds=[],stars=[],streaks=[],shake=0,flash=0,lastFrame=0,frameNo=0,wind=0;
const rand=(a,b)=>a+Math.random()*(b-a),fmt=n=>Math.floor(n).toLocaleString();
function persist(){localStorage.setItem(KEY,JSON.stringify({balance,best,flights,last,phase}))}
function say(t){$("message").textContent=t}
function ui(){$("balance").textContent=fmt(balance);$("best").textContent=best.toFixed(2)+"×";$("flights").textContent=flights;$("last").textContent=last;$("phase").textContent="ROUTE "+String(phase+1).padStart(2,"0")+" · "+routes[phase][0];$("destination").textContent="NEXT STOP · "+routes[phase][1];$("multiplier").innerHTML=mult.toFixed(2)+'<span>×</span>';$("score").textContent=fmt(score);$("distance").textContent=Math.floor(distance)+" km";$("progress").style.width=Math.min(100,distance/(90+phase*22)*100)+"%"}
function resize(){let r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);canvas.width=Math.max(1,Math.round(r.width*d));canvas.height=Math.max(1,Math.round(r.height*d));ctx.setTransform(d,0,0,d,0,0);clouds=Array.from({length:12},()=>({x:rand(0,r.width),y:rand(25,r.height*.68),s:rand(.5,1.6),p:rand(0,6)}));stars=Array.from({length:90},()=>({x:rand(0,r.width),y:rand(0,r.height*.72),r:rand(.5,1.7),a:rand(.2,.9)}));streaks=[]}
function path(points,fill,stroke,lw=1){ctx.beginPath();ctx.moveTo(points[0][0],points[0][1]);for(let i=1;i<points.length;i++)ctx.lineTo(points[i][0],points[i][1]);ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.stroke()}}
function drawSky(w,h,t,dt){let night=phase===3,top=night?"#08152f":phase===1?"#a94f66":phase===2?"#73b5d5":phase===4?"#285c83":"#2477a5",mid=night?"#233b67":phase===1?"#ef9b79":"#8ed0dc";let g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,top);g.addColorStop(.66,mid);g.addColorStop(1,night?"#1c304a":"#f4d8a3");ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
if(night){stars.forEach(s=>{ctx.globalAlpha=s.a*(.55+.45*Math.sin(t*2+s.x));ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill()});ctx.globalAlpha=1}
let sunX=w*.76,sunY=h*.28;let glow=ctx.createRadialGradient(sunX,sunY,2,sunX,sunY,h*.23);glow.addColorStop(0,night?"#b8d9ff66":"#fff8d9aa");glow.addColorStop(1,"#ffffff00");ctx.fillStyle=glow;ctx.fillRect(0,0,w,h*.7);
clouds.forEach(c=>{c.x-=dt*(active?55:15)*c.s;if(c.x<-120)c.x=w+110;let x=c.x,y=c.y+Math.sin(t+c.p)*3;ctx.fillStyle=night?"#a9c7e044":"#ffffff88";ctx.beginPath();ctx.ellipse(x,y,42*c.s,13*c.s,0,0,Math.PI*2);ctx.ellipse(x+24*c.s,y-8*c.s,25*c.s,16*c.s,0,0,Math.PI*2);ctx.ellipse(x-23*c.s,y-5*c.s,24*c.s,14*c.s,0,0,Math.PI*2);ctx.fill()});
let horizon=h*.78;ctx.fillStyle=night?"#1a2d49":"#739b88";ctx.beginPath();ctx.moveTo(0,horizon);for(let x=0;x<=w+20;x+=20)ctx.lineTo(x,horizon+Math.sin(x*.011+t*.12)*h*.025+Math.sin(x*.027)*h*.012);ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.fill();
ctx.fillStyle=night?"#253e5b":"#9cbb9c";ctx.beginPath();ctx.moveTo(0,h*.86);for(let x=0;x<=w+20;x+=20)ctx.lineTo(x,h*.82+Math.sin(x*.008+1)*h*.028);ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.fill();
}
function drawJet(w,h,t){let x=w*planeX,y=h*planeY;ctx.save();ctx.translate(x,y);ctx.rotate(active?Math.sin(t*2.4)*.035:Math.sin(t)*.012);ctx.scale(1.02,1.02);
let flame=ctx.createLinearGradient(-88,0,-43,0);flame.addColorStop(0,"#fff5b3");flame.addColorStop(.35,"#ffb347");flame.addColorStop(1,"#ff6c2d00");ctx.fillStyle=flame;ctx.beginPath();ctx.moveTo(-48,-5);ctx.quadraticCurveTo(-88,-18,-rand(72,104),0);ctx.quadraticCurveTo(-88,18,-48,5);ctx.fill();
ctx.shadowColor="#061b2b99";ctx.shadowBlur=20;ctx.shadowOffsetY=12;
// far wing and tail
let wing=ctx.createLinearGradient(0,-38,0,35);wing.addColorStop(0,"#7896ad");wing.addColorStop(.5,"#f6fbff");wing.addColorStop(1,"#9cb6c8");
path([[-5,-3],[-31,-43],[-10,-40],[28,-8],[34,0],[28,8],[-10,40],[-31,43],[-5,3]],wing,"#dff6ff",1.2);
path([[-38,-3],[-59,-20],[-48,-20],[-24,-5],[-24,5],[-48,20],[-59,20]],"#dceaf4","#9dbbd0",1);
let fus=ctx.createLinearGradient(0,-14,0,15);fus.addColorStop(0,"#ffffff");fus.addColorStop(.45,"#dcebf5");fus.addColorStop(1,"#7595ad");
path([[58,0],[36,-8],[-38,-9],[-48,-4],[-48,4],[-38,9],[36,8]],fus,"#f8ffff",1.5);
path([[53,0],[36,-4],[25,-2],[25,2],[36,4]],"#30c7e6");
ctx.fillStyle="#173a54";ctx.beginPath();ctx.ellipse(17,-4,12,3.2,-.12,0,Math.PI*2);ctx.fill();ctx.fillStyle="#c7f5ff";ctx.beginPath();ctx.ellipse(18,-5,8,1.5,-.12,0,Math.PI*2);ctx.fill();
ctx.fillStyle="#15354d";[-1,1].forEach(s=>{ctx.beginPath();ctx.ellipse(-14,s*10,7,2.8,0,0,Math.PI*2);ctx.fill()});
ctx.shadowBlur=0;ctx.shadowOffsetY=0;ctx.fillStyle="#ffdf91";ctx.beginPath();ctx.arc(53,0,2.4+Math.sin(t*20)*.8,0,Math.PI*2);ctx.fill();ctx.restore()}
function addRock(w,h){rocks.push({x:w+35,y:rand(25,h*.76),r:rand(7,16),v:rand(145,240),rot:rand(0,6),spin:rand(-2,2),kind:Math.random()})}
function burst(x,y){for(let i=0;i<54;i++){let a=rand(0,Math.PI*2),v=rand(55,260);particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:rand(.45,1.15),max:1.15,r:rand(1.5,4.5),color:Math.random()>.45?"#ffb13d":"#fff0ad"})}}
function drawRock(r){ctx.save();ctx.translate(r.x,r.y);ctx.rotate(r.rot);ctx.fillStyle="#554b4a";ctx.strokeStyle="#b58b6e";ctx.lineWidth=1.5;ctx.beginPath();for(let i=0;i<9;i++){let a=i*Math.PI*2/9,rr=r.r*(i%2?.78:1.12);let x=Math.cos(a)*rr,y=Math.sin(a)*rr;if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)}ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle="#b88a69";ctx.beginPath();ctx.arc(-r.r*.2,-r.r*.18,r.r*.19,0,Math.PI*2);ctx.fill();ctx.restore()}
function draw(w,h,t,dt){ctx.save();if(shake>0){ctx.translate(rand(-shake,shake),rand(-shake,shake));shake=Math.max(0,shake-dt*26)}drawSky(w,h,t,dt);
if(active&&Math.random()<dt*1.7)addRock(w,h);
rocks.forEach(r=>{r.x-=r.v*dt*(active?1:.24);r.rot+=r.spin*dt;drawRock(r)});rocks=rocks.filter(r=>r.x>-40);
drawJet(w,h,t);
particles.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.985;p.vy*=.985;p.life-=dt;ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle=p.color;ctx.shadowColor=p.color;ctx.shadowBlur=12;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill()});ctx.globalAlpha=1;ctx.shadowBlur=0;particles=particles.filter(p=>p.life>0);
if(flash>0){ctx.fillStyle="rgba(255,225,180,"+flash+")";ctx.fillRect(0,0,w,h);flash=Math.max(0,flash-dt*1.8)}ctx.restore()}
function start(){if(active)return;active=true;elapsed=0;mult=1;score=0;distance=0;endAt=8+Math.random()*13;rocks=[];particles=[];$("status").textContent="IN FLIGHT · CHASE VIEW";$("status").style.color="#6df2c8";$("fly").disabled=true;$("land").disabled=false;$("fly").textContent="FLIGHT IN PROGRESS";say("Climb through the route. The multiplier grows with flight time. Land to bank your arcade score.");ui()}
function finish(label,points){active=false;flights++;last=label;best=Math.max(best,mult);$("status").textContent=label.toUpperCase();$("fly").disabled=false;$("fly").textContent="✈ FLY AGAIN";$("land").disabled=true;persist();ui();say(label+" · "+fmt(points)+" points added to your hangar.")}
function land(){if(!active)return;let earned=score;balance+=earned;phase=Math.min(phase+1,routes.length-1);finish("Safe landing",earned)}
function crash(){if(!active)return;let r=canvas.getBoundingClientRect();burst(r.width*planeX,r.height*planeY);shake=13;flash=.8;let lost=score;finish("Flight ended",0);say("Flight ended before landing. "+fmt(lost)+" unbanked points were not saved; your hangar balance is safe.")}
function tick(now){let dt=Math.min((now-lastFrame)/1000||0,.04);lastFrame=now;if(active){elapsed+=dt;mult=1+elapsed*.19;score=Math.floor(elapsed*115*mult);distance+=dt*(7+phase*1.1);let px=canvas.clientWidth*planeX,py=canvas.clientHeight*planeY;for(let r of rocks){if(Math.hypot(r.x-px,r.y-py)<r.r+25){crash();break}}if(active&&elapsed>=endAt)crash();ui()}let w=canvas.clientWidth,h=canvas.clientHeight;if(w&&h)draw(w,h,now/1000,dt);requestAnimationFrame(tick)}
$("fly").onclick=start;$("land").onclick=land;window.addEventListener("resize",resize);resize();ui();requestAnimationFrame(tick);
})();