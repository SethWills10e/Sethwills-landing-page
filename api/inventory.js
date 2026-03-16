let inventory={

tshirt:50,

hoodie:30,

cap:40,

tote:25,

sticker:100

}

export default function handler(req,res){

res.status(200).json(inventory)

}