
document.addEventListener("DOMContentLoaded",()=>{
updateProgress();
});

function updateProgress(){
const step=document.body.dataset.step;
const fill=document.getElementById("progressFill");
if(!fill) return;
if(step==="1") fill.style.width="33%";
if(step==="2") fill.style.width="66%";
if(step==="3") fill.style.width="100%";
}

function goToPage(page){
document.body.style.opacity=0;
setTimeout(()=>window.location.href=page,500);
}

function startJourney(){
playMusic();
goToPage("question.html");
}

function yesChoice(){
goToPage("about.html");
}

function noChoice(){
document.getElementById("response").innerText="Okay, thank you.";
}

function playMusic(){
const music=document.getElementById("music");
if(music){
music.volume=.5;
music.play().catch(()=>{});
}
}

function checkPassword(){
const val=document.getElementById("passwordInput").value;
if(val==="Kofo"){
document.getElementById("lock-screen").style.display="none";
secretAnimation();
}else{
document.getElementById("error").innerText="Wrong password";
}
}

function secretAnimation(){
for(let i=0;i<20;i++){
const heart=document.createElement("div");
heart.className="secret-heart";
heart.innerText="💖";
heart.style.left=(window.innerWidth/2+(Math.random()*200-100))+"px";
heart.style.top=(window.innerHeight/2)+"px";
document.body.appendChild(heart);
setTimeout(()=>heart.remove(),1600);
}
}
