const chatBox=document.createElement("div")

chatBox.innerHTML=`
<div id="chatbot">

<h3>Sethwills Support</h3>

<div id="chatMessages"></div>

<input id="chatInput" placeholder="Ask a question...">

<button onclick="sendChat()">Send</button>

</div>
`

document.body.appendChild(chatBox)

function sendChat(){

const input=document.getElementById("chatInput").value

let response=""

if(input.includes("delivery")){

response="Delivery is ₦1500 Abuja, ₦2500 Lagos."

}

else if(input.includes("lesson")){

response="Music lessons start from ₦10,000."

}

else if(input.includes("merch")){

response="We sell hoodies, tees, caps and more."

}

else{

response="Please contact us on WhatsApp for more help."

}

document.getElementById("chatMessages").innerHTML+=
`<p><b>You:</b> ${input}</p>
<p><b>Bot:</b> ${response}</p>`

}