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
const forgiveBox=document.getElementById('forgiveBox');

const interval=setInterval(()=>{
if(char<fullText.length){
cursor.insertAdjacentText('beforebegin',fullText[char++]);
}else{
clearInterval(interval);
setTimeout(()=>{
forgiveBox.style.display="block";
},600);
}
},40);
}

function forgive(){
const letter=document.querySelector('.letter');
letter.style.transform="scale(1.05)";
setTimeout(()=>letter.style.transform="scale(1)",600);
heartBurst();
}

function heartBurst(){
for(let i=0;i<25;i++){
const h=document.createElement('div');
h.className='floating-heart';
h.textContent='❤';
h.style.left=Math.random()*100+'vw';
h.style.fontSize=16+Math.random()*18+'px';
h.style.animationDuration=3+Math.random()*3+'s';
document.body.appendChild(h);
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
const card=document.querySelector(".letter");
const rect=card.getBoundingClientRect();
const maxX=rect.width-100;
const maxY=rect.height-60;
btn.style.position="absolute";
btn.style.left=Math.random()*maxX+"px";
btn.style.top=Math.random()*maxY+"px";
}

window.addEventListener("click",function(){
music.play().catch(()=>{});
},{once:true});