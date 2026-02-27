const screens=document.querySelectorAll('.screen');
let index=0;
const music=document.getElementById('bgMusic');

function nextScreen(){
screens[index].classList.remove('active');
index=Math.min(index+1,screens.length-1);
screens[index].classList.add('active');

if(index===3){
startTyping();
music.play().catch(()=>{});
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
const el=document.getElementById('typing');
const cursor=document.getElementById('cursor');

const interval=setInterval(()=>{
if(char<fullText.length){
cursor.insertAdjacentText('beforebegin',fullText[char++]);
}else{
clearInterval(interval);
}
},35);
}

// floating hearts
for(let i=0;i<55;i++){
const h=document.createElement('div');
h.className='floating-heart';
h.textContent='❤';
h.style.left=Math.random()*100+'vw';
h.style.fontSize=10+Math.random()*22+'px';
h.style.animationDuration=7+Math.random()*12+'s';
h.style.animationDelay=Math.random()*10+'s';
document.body.appendChild(h);
}

// autoplay fallback
window.addEventListener("click",function(){
music.play().catch(()=>{});
},{once:true});