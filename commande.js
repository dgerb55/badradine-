console.log("Commande Badradine Miel active 🍯");



// =========================
// RECUPERER LE PRODUIT
// =========================


const productName = document.querySelector("#product-name");

const savedProduct = localStorage.getItem("produitChoisi");



if(savedProduct && productName){


productName.textContent = savedProduct;


}









// =========================
// QUANTITE ET TOTAL
// =========================


const plus = document.querySelector("#plus");

const minus = document.querySelector("#minus");

const number = document.querySelector("#number");

const total = document.querySelector("#total");



let quantity = 1;


let price = 15.90;





function updateTotal(){


number.textContent = quantity;


total.textContent =

(price * quantity).toFixed(2);



}








if(plus){


plus.addEventListener("click",()=>{


quantity++;


updateTotal();


});


}







if(minus){


minus.addEventListener("click",()=>{


if(quantity > 1){


quantity--;


updateTotal();


}


});


}









// =========================
// CONFIRMATION COMMANDE
// =========================


const confirmBtn = document.querySelector("#confirm");



if(confirmBtn){


confirmBtn.addEventListener("click",()=>{


alert(

"Merci pour votre commande 🍯\n\nNous allons vous contacter rapidement."

);



});


}