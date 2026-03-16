const PUBLIC_KEY = "pk_test_5314cf3a90b6c8c2949490fc35c29e3c9e4524a9";

function buyProduct(product,price){

const email = prompt("Enter your email");

const delivery = parseInt(
document.getElementById("location").value
);

const total = price + delivery;


let handler = PaystackPop.setup({

key: PUBLIC_KEY,

email: email,

amount: total * 100,

currency: "NGN",

callback:function(response){

verifyPayment(response.reference,product)

}

})

handler.openIframe()

}


function verifyPayment(reference,product){

fetch(`/api/verifyPayment?reference=${reference}&product=${product}`)

.then(res=>res.json())

.then(data=>{

alert("Payment successful!")

})

}