import nodemailer from "nodemailer"

export default async function handler(req,res){

const {email,product,amount}=req.body

let transporter=nodemailer.createTransport({

service:"gmail",

auth:{
user:process.env.EMAIL_USER,
pass:process.env.EMAIL_PASS
}

})

await transporter.sendMail({

from:"Sethwills",

to:email,

subject:"Order Confirmation",

text:`Your order for ${product} is confirmed.
Amount paid ₦${amount}.`

})

res.json({status:"sent"})

}