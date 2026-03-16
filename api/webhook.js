export default async function handler(req,res){

const event=req.body

if(event.event==="charge.success"){

const data=event.data

console.log("Payment successful:",data.reference)

}

res.sendStatus(200)

}