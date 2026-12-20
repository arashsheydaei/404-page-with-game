(() => {
  const canvas = document.getElementById('game');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const overlay = document.getElementById('game-overlay');
  const message = document.getElementById('overlay-message');
  const button = document.getElementById('start-button');
  const status = document.getElementById('game-status');
  const progress = document.getElementById('progress');
  const W = 900, H = 480, floor = 372, target = 3;
  const player = {x:145, y:floor-48, w:40, h:48, vy:0};
  let mode = 'ready', obstacles = [], cleared = 0, tick = 0, last = 0, spawnIn = 85, shake = 0;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rand = (a,b) => a + Math.random()*(b-a);
  function start(){
    mode='playing'; obstacles=[]; cleared=0; tick=0; spawnIn=55; shake=0;
    player.y=floor-player.h; player.vy=0;
    progress.textContent='0 / 3'; status.textContent='مسیر را پیدا کن'; overlay.hidden=true;
  }
  function end(won){
    mode=won?'won':'lost'; overlay.hidden=false;
    message.textContent=won?'پیداش کردی! حالا بریم صفحهٔ اصلی؟':'به لینک خراب خوردی؛ دوباره امتحان کن!';
    button.innerHTML=won?'رفتن به سایت <span>←</span>':'تلاش دوباره <span>←</span>';
    status.textContent=won?'مسیر پیدا شد':'لینک شکسته!';
  }
  function jump(){
    if(mode==='ready'||mode==='lost'){start();return;}
    if(mode==='won'){location.href='/';return;}
    if(player.y>=floor-player.h-1){player.vy=-20;}
  }
  button.addEventListener('click',()=>{if(mode==='won')location.href='/';else start();});
  canvas.addEventListener('pointerdown',jump);
  document.addEventListener('keydown',e=>{if(['Space','ArrowUp','KeyW'].includes(e.code)){e.preventDefault();if(!e.repeat)jump();}});
  function rect(x,y,w,h,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();}
  function line(x,y,x2,y2,color,width=1){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.stroke();}
  function draw(t){
    const bg=ctx.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#232b44');bg.addColorStop(1,'#141927');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
    ctx.save();if(shake>0&&!reduced){ctx.translate(rand(-shake,shake),rand(-shake,shake));shake*=.77;}
    for(let i=0;i<15;i++){let x=(i*131+73)%W,y=(i*83+28)%285;rect(x,y,2,2,1,'#7983a977');}
    ctx.font='600 12px ui-monospace,monospace';ctx.fillStyle='#7e88a5';ctx.fillText('/missing-page',40,60);ctx.fillText('route: unknown',W-178,60);
    const glow=ctx.createRadialGradient(570,180,10,570,180,330);glow.addColorStop(0,'#a993ff13');glow.addColorStop(1,'#a993ff00');ctx.fillStyle=glow;ctx.fillRect(0,0,W,H);
    line(0,floor,W,floor,'#a89df184',2);rect(0,floor,W,H-floor,0,'#101522');
    for(let i=0;i<12;i++){let x=(i*95-(t*2)%95+95)%W;rect(x,floor+40,50,3,2,'#636c884c');}
    ctx.font='800 128px ui-monospace,monospace';ctx.fillStyle='#ffffff08';ctx.fillText('404',W-320,235);
    obstacles.forEach(o=>{
      rect(o.x,o.y,o.w,o.h,10,'#ef7c9470');rect(o.x+3,o.y+3,o.w-6,o.h-6,8,'#522839');
      line(o.x+10,o.y+11,o.x+o.w-10,o.y+o.h-11,'#ff9aae',3);
      line(o.x+o.w-10,o.y+11,o.x+10,o.y+o.h-11,'#ff9aae',3);
      ctx.font='700 12px ui-monospace,monospace';ctx.fillStyle='#ffd1d9';ctx.fillText('404',o.x+14,o.y-9);
    });
    rect(player.x-8,floor+8,player.w+18,7,6,'#00000055');
    const aura=ctx.createRadialGradient(player.x+20,player.y+24,5,player.x+20,player.y+24,85);aura.addColorStop(0,'#a5f1d630');aura.addColorStop(1,'#a5f1d600');ctx.fillStyle=aura;ctx.fillRect(player.x-65,player.y-65,170,170);
    rect(player.x,player.y,player.w,player.h,11,'#a5f1d6');rect(player.x+7,player.y+8,player.w-14,player.h-17,5,'#1c3c42');
    rect(player.x+12,player.y+19,5,5,2,'#a5f1d6');rect(player.x+24,player.y+19,5,5,2,'#a5f1d6');
    rect(player.x+7,player.y+player.h-1,10,8,3,'#a5f1d6');rect(player.x+25,player.y+player.h-1,10,8,3,'#a5f1d6');
    ctx.restore();
  }
  function update(dt){
    if(mode!=='playing')return;
    const d=Math.min(dt/16.67,2);tick+=d;
    player.vy+=.72*d;player.y=Math.min(floor-player.h,player.y+player.vy*d);if(player.y===floor-player.h)player.vy=0;
    spawnIn-=d;
    if(spawnIn<=0&&cleared+obstacles.length<target){obstacles.push({x:W+20,y:floor-47,w:51,h:47,passed:false});spawnIn=90;}
    for(const o of obstacles){
      o.x-=5.8*d;
      if(!o.passed&&o.x+o.w<player.x){o.passed=true;cleared++;progress.textContent=`${cleared} / ${target}`;status.textContent=cleared===target?'خروجی پیدا شد!':'عالیه، ادامه بده';if(cleared===target){end(true);break;}}
      if(player.x+player.w-8>o.x+8&&player.x+8<o.x+o.w-8&&player.y+player.h-5>o.y+7){shake=9;end(false);break;}
    }
    obstacles=obstacles.filter(o=>o.x+o.w>-10);
  }
  function frame(ts){const dt=last?ts-last:16.67;last=ts;update(dt);draw(ts*.06);requestAnimationFrame(frame);}
  requestAnimationFrame(frame);
})();
