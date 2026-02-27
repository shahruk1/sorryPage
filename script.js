const screens=document.querySelectorAll('.screen');
let index=0;
const music=document.getElementById('bgMusic');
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
el.style.transition="all .4s ease";
el.style.transform="scale(1.05)";
setTimeout(()=>el.style.transform="scale(1)",300);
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
if(forgiveBox){
setTimeout(()=>{
forgiveBox.style.display="block";
forgiveBox.style.opacity="0";
forgiveBox.style.transition="opacity .8s ease";
setTimeout(()=>forgiveBox.style.opacity="1",50);
},600);
}
}
},40); // slightly slower for softer feel
}

function forgive(){
const letter=document.querySelector('.letter');
letter.style.transition="all .8s ease";
letter.style.transform="scale(1.05)";
letter.style.boxShadow="0 0 40px rgba(255,182,193,.6)";

setTimeout(()=>{
letter.style.transform="scale(1)";
},600);

heartBurst();
}

function heartBurst(){
for(let i=0;i<20;i++){
const h=document.createElement('div');
h.className='floating-heart';
h.textContent='❤';
h.style.left=45+Math.random()*10+'vw';
h.style.fontSize=16+Math.random()*18+'px';
h.style.animationDuration=3+Math.random()*3+'s';
document.body.appendChild(h);
}
}

// floating background hearts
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

window.addEventListener("click",function(){
music.play().catch(()=>{});
},{once:true});