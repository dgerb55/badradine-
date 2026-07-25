console.log("Badradine Miel lancé 🍯");



// =========================
// FERMETURE ANIMATION
// =========================


setTimeout(()=>{


const opening = document.querySelector("#opening");


if(opening){

opening.remove();

}


},6500);









// =========================
// MENU TELEPHONE
// =========================


const menuBtn = document.querySelector("#menu-btn");

const navMenu = document.querySelector("#nav-menu");



if(menuBtn){


menuBtn.addEventListener("click",()=>{


navMenu.classList.toggle("active");


});


}









// =========================
// PARTICULES DOREES
// =========================


const particles = document.querySelector("#particles");



if(particles){


for(let i = 0; i < 40; i++){



let particle = document.createElement("span");


particle.classList.add("particle");



particle.style.left =

Math.random()*100+"%";



particle.style.animationDelay =

Math.random()*5+"s";



particle.style.animationDuration =

(3 + Math.random()*5)+"s";



particles.appendChild(particle);



}


}