export default function handler(req,res){

const cart=req.body

console.log("Abandoned cart:",cart)

res.json({status:"saved"})

}