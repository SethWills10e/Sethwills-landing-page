export default async function handler(req,res){

const reference = req.query.reference

const product = req.query.product

const response = await fetch(

"https://api.paystack.co/transaction/verify/"+reference,

{

headers:{

Authorization:`Bearer ${process.env.PAYSTACK_SECRET}`

}

})

const data = await response.json()

if(data.data.status==="success"){

console.log("Order:",product)

}

res.status(200).json(data)

}