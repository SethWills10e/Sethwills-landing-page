export default function handler(req,res){

const id=req.query.id

res.json({

order:id,

status:"In Transit",

location:"Abuja Hub",

eta:"2 days"

})

}