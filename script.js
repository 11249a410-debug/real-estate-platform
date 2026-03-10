let properties = [

{
title:"Luxury House",
location:"Hyderabad",
price:5000000,
type:"House"
},

{
title:"City Apartment",
location:"Bangalore",
price:3000000,
type:"Apartment"
},

{
title:"Farm Land",
location:"Chennai",
price:2000000,
type:"Land"
}

]

function displayProperties(list){

let container = document.getElementById("propertyList")
container.innerHTML=""

list.forEach(property => {

let card = document.createElement("div")
card.className="property"

card.innerHTML = `
<h3>${property.title}</h3>
<p>Location: ${property.location}</p>
<p>Price: ₹${property.price}</p>
<p>Type: ${property.type}</p>
`

container.appendChild(card)

})

}

displayProperties(properties)

function addProperty(){

let title=document.getElementById("title").value
let location=document.getElementById("location").value
let price=document.getElementById("price").value
let type=document.getElementById("type").value

let newProperty={
title,
location,
price,
type
}

properties.push(newProperty)

displayProperties(properties)

}

function filterProperties(){

let type=document.getElementById("filterType").value

if(type==="all"){
displayProperties(properties)
}
else{

let filtered=properties.filter(p=>p.type===type)

displayProperties(filtered)

}

}
