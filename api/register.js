let users=[]

export default function handler(req,res){

const {email,password}=req.body

users.push({email,password})

res.json({success:true})

}