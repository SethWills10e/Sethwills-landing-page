export default function handler(req,res){

const location = req.query.location

let fee = 3500

if(location === "abuja") fee = 1500
if(location === "lagos") fee = 2500

res.status(200).json({

location:location,

delivery_fee:fee

})

}