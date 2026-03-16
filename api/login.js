let users=[]

export default function handler(req,res){

const {email,password}=req.body

const user=users.find(
u=>u.email===email && u.password===password
)

if(user){

res.json({success:true})

}

else{

res.json({success:false})

}

}