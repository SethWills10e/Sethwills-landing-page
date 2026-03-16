function saveCart(product){

let cart=JSON.parse(localStorage.getItem("cart")||"[]")

cart.push(product)

localStorage.setItem("cart",JSON.stringify(cart))

}


window.onload=()=>{

const cart=JSON.parse(localStorage.getItem("cart")||"[]")

if(cart.length>0){

alert("You still have items in your cart!")

}

}