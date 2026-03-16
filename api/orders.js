let orders=[]

export default function handler(req,res){

if(req.method==="POST"){

orders.push(req.body)

}

res.status(200).json(orders)

}