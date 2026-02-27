const screens=document.querySelectorAll('.screen');
let index=0;
const music=document.getElementById('bgMusic');
music.volume=0.2;
let typingStarted=false;

function nextScreen(){
  screens[index].classList.remove('active');
  index=Math.min(index+1,screens.length-1);
  screens[index].classList.add('active');
  if(index===3 && !typingStarted){
    startTyping();
    music.play().catch(()=>{});
    typingStarted=true;
  }
}

const messages=[
  "I did not know my words affected you so much and I'm really sorry for that.",
  "I promise I'll be better for you.",
  "Please forgive me princess, You mean so much to me."
];

function reveal(el){
  if(!el.dataset.done && messages.length>0){
    el.textContent=messages.shift();
    el.dataset.done=true;
  }
}

const fullText="For hurting you and making you feel upset, I'm truly sorry. I never wanted to cancel anything of yours. You matter to me more than I always manage to show, and I hate that I did something like that. I promise to never do it, to listen to you, and to be better for you every single day. Thank you for giving me your patience and your heart.";

let char=0;
function startTyping(){
  const cursor=document.getElementById('cursor');
  const continueBtn=document.getElementById('continueBtn');
  const interval=setInterval(()=>{
    if(char<fullText.length){
      cursor.insertAdjacentText('beforebegin',fullText[char++]);
    } else {
      clearInterval(interval);
      cursor.style.display="none";
      setTimeout(()=>{
        continueBtn.style.display="inline-block";
        continueBtn.addEventListener("click",()=>{
          document.querySelector(".card").style.opacity="0";
          document.getElementById("forgiveScreen").classList.add("show");
          createHearts();
        });
      },800);
    }
  },35);
}

function createHearts(){
  const forgiveScreen=document.querySelector('.forgive-screen');
  setInterval(()=>{
    const heart=document.createElement('div');
    heart.classList.add('floating-heart');
    heart.textContent="❤";
    heart.style.left=Math.random()*100+"vw";
    heart.style.fontSize=(15+Math.random()*20)+"px";
    forgiveScreen.appendChild(heart);
    setTimeout(()=>heart.remove(),8000);
  },600);
}

function forgive(){
  document.getElementById("forgiveScreen").classList.remove("show");
  document.getElementById("loveScreen").classList.add("show");
  heartBurst();
  startFireworks();
}

function heartBurst(){
  for(let i=0;i<30;i++){
    const h=document.createElement('div');
    h.className='floating-heart';
    h.textContent='❤';
    h.style.left=Math.random()*100+'vw';
    h.style.fontSize=16+Math.random()*20+'px';
    h.style.animationDuration=3+Math.random()*3+'s';
    document.body.appendChild(h);
    setTimeout(()=>h.remove(),6000);
  }
}

document.addEventListener("DOMContentLoaded",()=>{
  const noBtn=document.getElementById("noBtn");
  if(noBtn){
    noBtn.addEventListener("mouseover",()=>moveNoButton(noBtn));
    noBtn.addEventListener("click",(e)=>{
      e.preventDefault();
      moveNoButton(noBtn);
    });
  }
});

function moveNoButton(btn){
  const maxX=window.innerWidth-100;
  const maxY=window.innerHeight-60;
  btn.style.position="absolute";
  btn.style.left=Math.random()*maxX+"px";
  btn.style.top=Math.random()*maxY+"px";
}

window.addEventListener("click",function(){
  music.play().catch(()=>{});
},{once:true});

/* ================= FIREWORKS ================= */
function startFireworks(){
  const canvas=document.getElementById("fireworksCanvas");
  const ctx=canvas.getContext("2d");

  function resize(){
    canvas.width=window.innerWidth;
    canvas.height=window.innerHeight;
  }
  resize();
  window.addEventListener("resize",resize);

  let fireworks=[];

  function Firework(){
    this.x=Math.random()*canvas.width;
    this.y=canvas.height;
    this.targetY=Math.random()*canvas.height/2;
    this.speed=6;
    this.exploded=false;
    this.particles=[];
  }

  Firework.prototype.update=function(){
    if(!this.exploded){
      this.y-=this.speed;
      if(this.y<=this.targetY){
        this.exploded=true;
        for(let i=0;i<80;i++){
          this.particles.push(new Particle(this.x,this.y));
        }
      }
    }
  };

  Firework.prototype.draw=function(){
    if(!this.exploded){
      ctx.beginPath();
      ctx.arc(this.x,this.y,3,0,Math.PI*2);
      ctx.fillStyle="#f2c9d6";
      ctx.fill();
    }
  };

  function Particle(x,y){
    this.x=x;
    this.y=y;
    this.angle=Math.random()*Math.PI*2;
    this.speed=Math.random()*4+2;
    this.life=100;
  }

  Particle.prototype.update=function(){
    this.x+=Math.cos(this.angle)*this.speed;
    this.y+=Math.sin(this.angle)*this.speed;
    this.life--;
  };

  Particle.prototype.draw=function(){
    ctx.save();
    ctx.translate(this.x,this.y);
    ctx.rotate(this.angle);
    ctx.scale(0.8,0.8);
    ctx.fillStyle="#ff8fb1";
    ctx.beginPath();
    ctx.moveTo(0,0);
    ctx.bezierCurveTo(0,-6,-10,-6,-10,0);
    ctx.bezierCurveTo(-10,6,0,12,0,16);
    ctx.bezierCurveTo(0,12,10,6,10,0);
    ctx.bezierCurveTo(10,-6,0,-6,0,0);
    ctx.fill();
    ctx.restore();
  };

  function animate(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    if(Math.random()<0.08) fireworks.push(new Firework());
    fireworks.forEach((fw,i)=>{
      fw.update();
      fw.draw();
      if(fw.exploded){
        fw.particles.forEach((p,pi)=>{
          p.update();
          p.draw();
          if(p.life<=0) fw.particles.splice(pi,1);
        });
        if(fw.particles.length===0) fireworks.splice(i,1);
      }
    });
    requestAnimationFrame(animate);
  }
  animate();
}