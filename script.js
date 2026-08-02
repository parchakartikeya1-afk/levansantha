
/*==========================================
        LEVANSANTHA
        PREMIUM JAVASCRIPT
==========================================*/

// ==============================
// CUSTOM CURSOR
// ==============================

const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

});

// ==============================
// NAVBAR SCROLL EFFECT
// ==============================

const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        nav.classList.add("scrolled");

    } else {

        nav.classList.remove("scrolled");

    }

});

// ==============================
// SCROLL REVEAL
// ==============================

const reveals = document.querySelectorAll("section");

function revealSections() {

    const trigger = window.innerHeight * 0.85;

    reveals.forEach(section => {

        const top = section.getBoundingClientRect().top;

        if (top < trigger) {

            section.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealSections);

revealSections();

// ==============================
// GLASS CARD TILT
// ==============================

const glass = document.querySelector(".glassCard");

if(glass){

glass.addEventListener("mousemove", (e) => {

    const rect = glass.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateY = (x - rect.width / 2) / 18;
    const rotateX = -(y - rect.height / 2) / 18;

    glass.style.transform =
        `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

});

glass.addEventListener("mouseleave", () => {

    glass.style.transform =
        "rotateX(0deg) rotateY(0deg)";

});

}

// ==============================
// MAGNETIC BUTTONS
// ==============================

const buttons = document.querySelectorAll(".btn1,.btn2,.navButton,.cta a");

buttons.forEach(btn=>{

btn.addEventListener("mousemove",(e)=>{

const rect=btn.getBoundingClientRect();

const x=e.clientX-rect.left-rect.width/2;

const y=e.clientY-rect.top-rect.height/2;

btn.style.transform=
`translate(${x*0.15}px,${y*0.15}px)`;

});

btn.addEventListener("mouseleave",()=>{

btn.style.transform="translate(0,0)";

});

});

// ==============================
// FLOATING BLOBS PARALLAX
// ==============================

const blobs=document.querySelectorAll(".blob");

document.addEventListener("mousemove",(e)=>{

const x=e.clientX/window.innerWidth;

const y=e.clientY/window.innerHeight;

blobs.forEach((blob,index)=>{

const speed=(index+1)*18;

blob.style.transform=
`translate(${x*speed}px,${y*speed}px)`;

});

});

// ==============================
// SMOOTH LINKS
// ==============================

document.querySelectorAll('a[href^="#"]').forEach(link=>{

link.addEventListener("click",function(e){

const target=document.querySelector(this.getAttribute("href"));

if(target){

e.preventDefault();

target.scrollIntoView({

behavior:"smooth"

});

}

});

});

// ==============================
// HERO TITLE ANIMATION
// ==============================

const title=document.querySelector(".heroLeft h1");

if(title){

title.style.opacity=0;

setTimeout(()=>{

title.style.transition="1.2s";

title.style.opacity=1;

},300);

}

// ==============================
// CARD HOVER LIFT
// ==============================

document.querySelectorAll(".card,.product").forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

const rotateY=(x-rect.width/2)/30;

const rotateX=-(y-rect.height/2)/30;

card.style.transform=
`perspective(800px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-10px)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform=
"perspective(800px) rotateX(0) rotateY(0) translateY(0)";

});

});

// ==============================
// RANDOM GLOW PULSE
// ==============================

setInterval(()=>{

document.querySelectorAll(".blob").forEach(blob=>{

blob.style.opacity=
0.2+Math.random()*0.4;

});

},3000);

// ==============================
// LOGO SPIN
// ==============================

const logo=document.querySelector(".glassCard img");

if(logo){

logo.addEventListener("mouseenter",()=>{

logo.style.transition=".8s";

logo.style.transform="rotate(360deg)";

});

logo.addEventListener("mouseleave",()=>{

logo.style.transform="rotate(0deg)";

});

}

// ==============================
// PAGE LOADED
// ==============================

window.onload=()=>{

document.body.classList.add("loaded");

console.log("LEVANSANTHA WEBSITE LOADED");

};