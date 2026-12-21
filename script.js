const meals=[
{name:"Waakye Special",price:35,cat:"rice",img:"waakye special.jpeg"},
{name:"Jollof Rice + Chicken",price:45,cat:"rice",img:"jollof and chicken.jpeg"},
{name:"Fufu with Light Soup",price:50,cat:"swallow",img:"fufu.jpeg"},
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
let cart = Number(localStorage.getItem("bedibi_cart")) || 0;
let total = Number(localStorage.getItem("bedibi_total")) || 0;
let cartItems = JSON.parse(localStorage.getItem("bedibi_items") || "[]");
function updateCartUI(){
  const cartCount = document.getElementById("cartCount"); if(cartCount) cartCount.textContent = cart;
  const totalElement = document.getElementById("total"); if(totalElement) totalElement.textContent = total;
  const drawerTotal = document.getElementById("drawerTotal"); if(drawerTotal) drawerTotal.textContent = total;
  const cartItemsElement = document.getElementById("cartItems");
  if(cartItemsElement){ cartItemsElement.innerHTML = cartItems.length ? "" : "<p>Cart empty</p>"; cartItems.forEach(m=>{ cartItemsElement.innerHTML += `<p>${m.name} - GH₵ ${m.price}</p>`; }); }
  localStorage.setItem("bedibi_cart", cart); localStorage.setItem("bedibi_total", total); localStorage.setItem("bedibi_items", JSON.stringify(cartItems));
}
const grid = document.getElementById("menuGrid");
function show(list){
  if(!grid) return;
  grid.innerHTML="";
  list.forEach(m=>{ grid.innerHTML+=`<div class="card"><img src="${m.img}" alt="${m.name}"><h3>${m.name}</h3><p class="price">GH₵ ${m.price}</p><button onclick="add('${m.name}',${m.price})">Add to Cart</button></div>`; });
}
if(grid) show(meals);
function add(name, price){ cart++; total+=price; cartItems.push({name, price}); updateCartUI(); const toast=document.getElementById("toast"); if(toast){ toast.textContent=name+" added to cart!"; setTimeout(()=>toast.textContent="",2000); } }
document.querySelectorAll(".filter").forEach(btn=>{ btn.onclick=()=>{ document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active")); btn.classList.add("active"); const f=btn.dataset.filter; show(f==="all"?meals:meals.filter(m=>m.cat===f)); } });
const search = document.getElementById("search");
if(search){ search.oninput=()=>{ const q=search.value.toLowerCase(); show(meals.filter(m=>m.name.toLowerCase().includes(q))); }; }
const darkBtn=document.getElementById("darkBtn"); if(darkBtn) darkBtn.onclick=()=>document.body.classList.toggle("dark");
const orderForm=document.getElementById("orderForm");
if(orderForm){ orderForm.onsubmit=e=>{ e.preventDefault(); const name=document.getElementById("name").value; const phone=document.getElementById("phone").value; const meal=document.getElementById("meal").value; const msg=document.getElementById("msg"); if(!name||!phone||!meal){ msg.textContent="Please fill name, phone and select meal."; msg.style.color="red"; } else{ msg.textContent=`Thank you ${name}! Your ${meal} order is received. We will call ${phone}.`; msg.style.color="green"; e.target.reset(); } }; }
function openCart(){ const d=document.getElementById("cartDrawer"); if(d) d.style.display="block"; updateCartUI(); }
function closeCart(){ const d=document.getElementById("cartDrawer"); if(d) d.style.display="none"; }
function checkoutWhatsApp(){ if(cartItems.length===0){ alert("Cart empty!"); return; } const text="Hello BƐDI BI! I want to order:\n"+cartItems.map(m=>"- "+m.name+" GH₵ "+m.price).join("\n")+"\nTotal: GH₵ "+total; window.open("https://wa.me/233244058073?text="+encodeURIComponent(text),"_blank"); }
const reviews=[`<h3>Eduane wei de3 3d3! - Ama</h3>`, `<h3>Fufu was so fresh, delivery fast - Kwame</h3>`, `<h3>Banku with tilapia be 10/10, a fi lick ma hand - Efua</h3>`]; let ri=0;
function nextReview(){ const r=document.getElementById("review"); if(!r) return; r.innerHTML=reviews[ri]; ri=(ri+1)%reviews.length; }
if(document.getElementById("review")) nextReview();
const topBtn=document.getElementById("topBtn"); if(topBtn) topBtn.onclick=()=>window.scrollTo({top:0,behavior:"smooth"});
updateCartUI();