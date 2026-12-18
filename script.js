const meals=[
{name:"Waakye Special",price:35,cat:"rice",pop:true,img:"waakye special.jpeg"},
{name:"Jollof Rice + Chicken",price:45,cat:"rice",img:"jollof and chicken.jpeg"},
{name:"Fufu with Light Soup",price:50,cat:"swallow",pop:true,img:"fufu.jpeg"},
{name:"Banku with Tilapia",price:60,cat:"swallow",img:"banku.jpeg"},
{name:"Groundnut Soup and Rice Balls",price:40,cat:"soup",img:"omo tuo with groundnut soup.jpeg"},
{name:"Palm Nut Soup",price:20,cat:"soup",img:"palm nut soup.jpeg"},
{name:"Tuo Zaafi",price:45,cat:"swallow",img:"tuo zaafi.jpeg"},
{name:"Kenkey with Fish",price:30,cat:"swallow",img:"Kenkey.jpeg"},
{name:"Fried Plantain with Beans",price:25,cat:"chew",img:"Beans.jpeg"},
{name:"Eto with Egg",price:35,cat:"chew",img:"Eto.jpeg"},
{name:"Ampesie with Tilapia",price:40,cat:"chew",img:"Ampesi.jpeg"},
{name:"Akple with Okro stew",price:30,cat:"swallow",img:"akple.jpeg"},
{name:"Akyeke with Fish",price:50,cat:"swallow",img:"akyeke.jpeg"},
{name:"Aprapransa + crab",price:30,cat:"chew",img:"aprapransa.jpeg"},
{name:"Kokonte with Groundnut Soup",price:35,cat:"swallow",img:"kokonte.jpeg"},
];
let cart=0,total=0;
const grid=document.getElementById("menuGrid");
function show(list){
 grid.innerHTML="";
 list.forEach(m=>{
  grid.innerHTML+=`<div class="card"><img src="${m.img}"><h3>${m.name}</h3><p class="price">GH₵ ${m.price}</p><button onclick="add(${m.price})">Add to Cart</button></div>`;
 });
}
show(meals);
function add(price){cart++;total+=price;document.getElementById("cartCount").textContent=cart;document.getElementById("total").textContent=total;alert("Added to cart!");}
document.querySelectorAll(".filter").forEach(btn=>{
 btn.onclick=()=>{
  document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));
  btn.classList.add("active");
  const f=btn.dataset.filter;
  show(f==="all"?meals:meals.filter(m=>m.cat===f));
 }
});
document.getElementById("darkBtn").onclick=()=>document.body.classList.toggle("dark");
document.getElementById("orderForm").onsubmit=e=>{
 e.preventDefault();
 const name=document.getElementById("name").value;
 const phone=document.getElementById("phone").value;
 const meal=document.getElementById("meal").value;
 const msg=document.getElementById("msg");
 if(!name||!phone||!meal){msg.textContent="Please fill name, phone and select meal.";msg.style.color="red";}
 else{msg.textContent=`Thank you ${name}! Your ${meal} order is received. We will call ${phone}.`;msg.style.color="green";e.target.reset();}
};