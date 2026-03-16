function bookLesson(){

const name = prompt("Enter your name")

const email = prompt("Enter your email")

const lessonType = "Private Lesson"

fetch("/api/orders",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

type:"lesson",

name:name,

email:email,

lesson:lessonType

})

})

.then(res=>res.json())

.then(data=>{

alert("Lesson booking request submitted!")

})

}


window.addEventListener("scroll",()=>{

const hero = document.querySelector(".hero")

if(window.scrollY > 100){

hero.style.opacity = "0.8"

}else{

hero.style.opacity = "1"

}

})