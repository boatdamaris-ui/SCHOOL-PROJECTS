const meals=[
{name:"Waakye Special",price:35,cat:"rice",img:"https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=600"},
{name:"Jollof Rice + Chicken",price:45,cat:"rice",img:"https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600"},
{name:"Fufu with Light Soup",price:50,cat:"swallow",img:"https://images.unsplash.com/photo-1547592180-85f173990554?w=600"},
{name:"Banku with Tilapia",price:60,cat:"swallow",img:"https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?w=600"},
{name:"Groundnut Soup",price:40,cat:"soup",img:"https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600"},
{name:"Palm Nut Soup",price:42,cat:"soup",img:"https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?w=600"}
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