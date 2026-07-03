/* ==========================================================
   OUR LOVE STORY V1.0
   SCRIPT.JS - PART 1
========================================================== */

"use strict";

/* ==========================================================
   DOM ELEMENTS
========================================================== */

const pages = document.querySelectorAll(".page");

const nextButtons = document.querySelectorAll(".nextBtn");

const restartBtn = document.getElementById("restartBtn");

const musicBtn = document.getElementById("musicBtn");

const bgMusic = document.getElementById("bgMusic");

const typewriter = document.getElementById("typewriter");

const loader = document.getElementById("loader");

/* ==========================================================
   LOADER
========================================================== */

window.addEventListener("load",()=>{

setTimeout(()=>{

if(loader){

loader.style.opacity="0";

setTimeout(()=>{

loader.style.display="none";

},800);

}

},2200);

});

/* ==========================================================
   PAGE NAVIGATION
========================================================== */

function showPage(id){

pages.forEach(page=>{

page.classList.remove("active");

});

const target=document.getElementById(id);

if(target){

target.classList.add("active");

window.scrollTo({

top:0,

behavior:"smooth"

});

}

}

nextButtons.forEach(button=>{

button.addEventListener("click",()=>{

showPage(button.dataset.next);

});

});

/* ==========================================================
   RESTART
========================================================== */

let isPlaying=false;

if(restartBtn){

restartBtn.addEventListener("click",()=>{

showPage("page1");

if(bgMusic){

bgMusic.pause();

bgMusic.currentTime=0;

}

if(musicBtn){

musicBtn.textContent="Play Our Song";

}

isPlaying=false;

});

}

/* ==========================================================
   MUSIC PLAYER
========================================================== */

if(musicBtn && bgMusic){

musicBtn.addEventListener("click",()=>{

if(!isPlaying){

bgMusic.play();

musicBtn.textContent="Pause Our Song";

isPlaying=true;

}else{

bgMusic.pause();

musicBtn.textContent="Play Our Song";

isPlaying=false;

}

});

}

/* ==========================================================
   AUTO MUSIC
========================================================== */

nextButtons.forEach(button=>{

button.addEventListener("click",()=>{

if(button.dataset.next==="page3"){

bgMusic.play().catch(()=>{});

musicBtn.textContent="Pause Our Song";

isPlaying=true;

}

});

});

/* ==========================================================
   LOVE LETTER
========================================================== */

const letter=

`My Love,

Every story has a beginning.

Ours became my favorite.

Every smile of yours,

every memory,

every little moment,

became a treasure inside my heart.

Whenever I remember you,

I smile.

Whenever I pray,

I ask Allah to keep you happy.

Thank you for making my life beautiful.

No matter what happens,

you will always remain

the most beautiful chapter

of my life.

Forever Yours ❤️`;

let index=0;

/* ==========================================================
   TYPEWRITER
========================================================== */

function startTyping(){

if(!typewriter) return;

typewriter.innerHTML="";

index=0;

typing();

}

function typing(){

if(index<letter.length){

typewriter.innerHTML+=letter.charAt(index);

index++;

setTimeout(typing,38);

}

}

nextButtons.forEach(button=>{

button.addEventListener("click",()=>{

if(button.dataset.next==="page3"){

startTyping();

}

});

});

/* ==========================================================
   BUTTON HOVER
========================================================== */

document.querySelectorAll("button").forEach(button=>{

button.addEventListener("mouseenter",()=>{

button.style.transform="translateY(-5px) scale(1.03)";

});

button.addEventListener("mouseleave",()=>{

button.style.transform="translateY(0) scale(1)";

});

});

/* ==========================================================
   PAGE ANIMATION
========================================================== */

pages.forEach(page=>{

page.style.transition=".5s ease";

});

/* ==========================================================
   READY
========================================================== */

console.log("Our Love Story Part 1 Loaded ❤️");
/* ==========================================================
   OUR LOVE STORY V1.0
   SCRIPT.JS - PART 2 (FINAL)
========================================================== */

/* ==========================================================
   GALLERY & LIGHTBOX
========================================================== */

const galleryImages = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");
const prevImage = document.getElementById("prevImage");
const nextImage = document.getElementById("nextImage");
const imageCounter = document.getElementById("imageCounter");

let currentImage = 0;

function openImage(index){

currentImage = index;

lightbox.style.display = "flex";

updateImage();

}

function updateImage(){

lightboxImage.src = galleryImages[currentImage].src;

lightboxImage.alt = galleryImages[currentImage].alt;

imageCounter.textContent =
`${currentImage+1} / ${galleryImages.length}`;

}

galleryImages.forEach((img,index)=>{

img.addEventListener("click",()=>{

openImage(index);

});

});

closeLightbox.onclick=()=>{

lightbox.style.display="none";

};

prevImage.onclick=()=>{

currentImage--;

if(currentImage<0){

currentImage=galleryImages.length-1;

}

updateImage();

};

nextImage.onclick=()=>{

currentImage++;

if(currentImage>=galleryImages.length){

currentImage=0;

}

updateImage();

};

/* ==========================================================
   MOBILE SWIPE SUPPORT
========================================================== */

let touchStartX = 0;

let touchEndX = 0;

lightbox.addEventListener("touchstart",(e)=>{

touchStartX = e.changedTouches[0].screenX;

});

lightbox.addEventListener("touchend",(e)=>{

touchEndX = e.changedTouches[0].screenX;

if(touchStartX-touchEndX>50){

nextImage.click();

}

if(touchEndX-touchStartX>50){

prevImage.click();

}

});

/* ==========================================================
   KEYBOARD SUPPORT
========================================================== */

document.addEventListener("keydown",(e)=>{

if(lightbox.style.display!=="flex") return;

if(e.key==="ArrowRight") nextImage.click();

if(e.key==="ArrowLeft") prevImage.click();

if(e.key==="Escape") lightbox.style.display="none";

});

/* ==========================================================
   FLOATING HEARTS
========================================================== */

function createHeart(){

const heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.bottom="-30px";

heart.style.fontSize=(16+Math.random()*18)+"px";

heart.style.pointerEvents="none";

heart.style.zIndex="999";

heart.style.transition="all 7s linear";

document.body.appendChild(heart);

setTimeout(()=>{

heart.style.transform="translateY(-120vh) rotate(360deg)";

heart.style.opacity="0";

},50);

setTimeout(()=>{

heart.remove();

},7000);

}

setInterval(createHeart,1800);

/* ==========================================================
   ROSE PETALS
========================================================== */

function createPetal(){

const petal=document.createElement("div");

petal.innerHTML="🌹";

petal.style.position="fixed";

petal.style.left=Math.random()*100+"vw";

petal.style.top="-50px";

petal.style.fontSize="22px";

petal.style.pointerEvents="none";

petal.style.transition="all 10s linear";

petal.style.zIndex="998";

document.body.appendChild(petal);

setTimeout(()=>{

petal.style.transform="translateY(120vh) rotate(720deg)";

petal.style.opacity="0";

},50);

setTimeout(()=>{

petal.remove();

},10000);

}

setInterval(createPetal,4500);

/* ==========================================================
   SHOOTING STAR
========================================================== */

function shootingStar(){

const star=document.createElement("div");

star.style.position="fixed";

star.style.top=Math.random()*30+"vh";

star.style.left="-120px";

star.style.width="140px";

star.style.height="2px";

star.style.background="linear-gradient(to right,#fff,transparent)";

star.style.boxShadow="0 0 20px white";

star.style.transform="rotate(-25deg)";

star.style.zIndex="999";

document.body.appendChild(star);

let x=-120;

const move=setInterval(()=>{

x+=18;

star.style.left=x+"px";

star.style.top=(parseFloat(star.style.top)+8)+"px";

if(x>window.innerWidth+200){

clearInterval(move);

star.remove();

}

},20);

}

setInterval(shootingStar,15000);

/* ==========================================================
   BUTTON RIPPLE
========================================================== */

document.querySelectorAll("button").forEach(btn=>{

btn.addEventListener("click",()=>{

btn.animate([

{transform:"scale(1)"},

{transform:"scale(.92)"},

{transform:"scale(1.05)"},

{transform:"scale(1)"}

],{

duration:300

});

});

});

/* ==========================================================
   FINAL MESSAGE
========================================================== */

console.log("Our Love Story V1.0 Ready ❤️");