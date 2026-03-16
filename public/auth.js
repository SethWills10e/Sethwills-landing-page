async function login(){

const email=document.getElementById("email").value
const password=document.getElementById("password").value

const res=await fetch("/api/login",{

method:"POST",

headers:{"Content-Type":"application/json"},

body:JSON.stringify({email,password})

})

const data=await res.json()

if(data.success){

localStorage.setItem("user",email)

window.location="dashboard.html"

}

else{

alert("Login failed")

}

}


async function register(){

const email=document.getElementById("email").value
const password=document.getElementById("password").value

await fetch("/api/register",{

method:"POST",

headers:{"Content-Type":"application/json"},

body:JSON.stringify({email,password})

})

alert("Account created")

}