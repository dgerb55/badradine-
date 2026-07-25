console.log("Boutique Badradine Miel active 🍯");



// =========================
// PANIER
// =========================


const buttons = document.querySelectorAll(".order-btn");

const cartCount = document.querySelector("#cart-count");



let panier = 0;





buttons.forEach((button)=>{


button.addEventListener("click",()=>{


panier++;



if(cartCount){

cartCount.textContent = panier;

}





const produit = button.dataset.product;



localStorage.setItem(

"produitChoisi",

produit

);





button.textContent = "Ajouté ✓";





setTimeout(()=>{


button.textContent = "Commander";


},1000);





});


});