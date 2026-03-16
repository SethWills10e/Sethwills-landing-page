async function loadAnalytics(){

const res=await fetch("/api/analytics")

const data=await res.json()

document.getElementById("sales").innerHTML=
"Total Sales: ₦"+data.totalSales

document.getElementById("orders").innerHTML=
"Orders: "+data.orders

}