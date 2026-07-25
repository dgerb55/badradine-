console.log("Histoire Badradine Miel active 🍯");



// =========================
// ANIMATION DES CARTES
// =========================


const cards = document.querySelectorAll(".story-card");



const observer = new IntersectionObserver((elements)=>{


elements.forEach((element)=>{


if(element.isIntersecting){


element.target.classList.add("show");


}


});


},{

threshold:0.25

});





cards.forEach((card)=>{


observer.observe(card);


});









// =========================
// EFFET 3D AVEC LA SOURIS
// =========================


cards.forEach((card)=>{


card.addEventListener("mousemove",(event)=>{


const rect = card.getBoundingClientRect();



const x = event.clientX - rect.left;

const y = event.clientY - rect.top;



const centerX = rect.width / 2;

const centerY = rect.height / 2;



const rotateX =

-(y - centerY) / 20;



const rotateY =

(x - centerX) / 20;




card.style.transform =

`

translateY(-10px)

rotateX(${rotateX}deg)

rotateY(${rotateY}deg)

`;



});






card.addEventListener("mouseleave",()=>{


card.style.transform = "translateY(0)";


});



});