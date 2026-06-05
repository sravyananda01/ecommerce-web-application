let products = JSON.parse(localStorage.getItem("products")) || [

{
name:"MacBook Air M3",
price:114999,
category:"Laptop",
image:"https://images.unsplash.com/photo-1517336714739-489689fd1ca8?auto=format&fit=crop&w=800&q=80"
},

{
name:"Dell XPS 13",
price:89999,
category:"Laptop",
image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80"
},

{
name:"iPhone 16",
price:79999,
category:"Smartphone",
image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80"
},

{
name:"Samsung Galaxy S25",
price:74999,
category:"Smartphone",
image:"https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80"
},

{
name:"Sony WH-1000XM5",
price:24999,
category:"Headphone",
image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"
},

{
name:"AirPods Pro",
price:19999,
category:"Headphone",
image:"https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=800&q=80"
},

{
name:"Apple Watch",
price:39999,
category:"Watch",
image:"https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=800&q=80"
},

{
name:"Galaxy Watch",
price:29999,
category:"Watch",
image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80"
}

];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

displayProducts();
displayCart();

function scrollToProducts(){
document
.getElementById("products")
.scrollIntoView({behavior:"smooth"});
}

function displayProducts(){

const productGrid =
document.getElementById("productGrid");

productGrid.innerHTML="";

products.forEach((product,index)=>{

productGrid.innerHTML += `

<div class="product-card">

<div class="product-image">
<img src="${product.image}" alt="${product.name}">
</div>

<div class="product-info">

<h3>${product.name}</h3>

<p>${product.category}</p>

<div class="rating">
⭐⭐⭐⭐⭐ 4.8
</div>

<div class="price">
₹${product.price.toLocaleString()}
</div>

<button
class="add-cart-btn"
onclick="addToCart(${index})">

Add To Cart

</button>

<button
class="wishlist-btn"
onclick="addToWishlist(${index})">

♡ Wishlist

</button>

</div>

</div>

`;

});

saveProducts();

}

function addToCart(index){

cart.push(products[index]);

saveCart();

displayCart();

alert("Added to cart successfully.");

}

function displayCart(){

const cartItems =
document.getElementById("cartItems");

cartItems.innerHTML="";

let total = 0;

cart.forEach((item,index)=>{

total += item.price;

cartItems.innerHTML += `

<div class="cart-item">

<div>

<strong>${item.name}</strong>

<br>

₹${item.price.toLocaleString()}

</div>

<button onclick="removeFromCart(${index})">

Remove

</button>

</div>

`;

});

document.getElementById("cartCount")
.innerText = cart.length;

document.getElementById("totalPrice")
.innerText =
"Total: ₹" +
total.toLocaleString();

}

function removeFromCart(index){

cart.splice(index,1);

saveCart();

displayCart();

}

function addToWishlist(index){

wishlist.push(products[index]);

localStorage.setItem(
"wishlist",
JSON.stringify(wishlist)
);

alert("Added to wishlist.");

}

function checkout(){

if(cart.length===0){

alert("Your cart is empty.");

return;

}

const orderId =
"TK" + Date.now();

const deliveryDate =
new Date();

deliveryDate.setDate(
deliveryDate.getDate() + 5
);

document.getElementById(
"orderTracker"
).innerHTML = `

<h3>Order Confirmed</h3>

<p><strong>Order ID:</strong> ${orderId}</p>

<p>✔ Order Confirmed</p>

<p>✔ Packed</p>

<p>🚚 Shipped</p>

<p>📦 Out For Delivery Soon</p>

<p>
<strong>Expected Delivery:</strong>
${deliveryDate.toDateString()}
</p>

`;

alert(
"Order placed successfully!"
);

cart=[];

saveCart();

displayCart();

}

function searchProducts(){

const value =
document
.getElementById("searchInput")
.value
.toLowerCase();

const cards =
document.querySelectorAll(
".product-card"
);

cards.forEach(card=>{

const title =
card.querySelector("h3")
.innerText
.toLowerCase();

if(title.includes(value))
card.style.display="block";

else
card.style.display="none";

});

}

function filterProducts(){

const category =
document
.getElementById(
"categoryFilter"
).value;

const productGrid =
document.getElementById(
"productGrid"
);

productGrid.innerHTML="";

products.forEach((product,index)=>{

if(
category==="All" ||
product.category===category
){

productGrid.innerHTML += `

<div class="product-card">

<div class="product-image">
<img src="${product.image}" alt="${product.name}">
</div>

<div class="product-info">

<h3>${product.name}</h3>

<p>${product.category}</p>

<div class="rating">
⭐⭐⭐⭐⭐ 4.8
</div>

<div class="price">
₹${product.price.toLocaleString()}
</div>

<button
class="add-cart-btn"
onclick="addToCart(${index})">

Add To Cart

</button>

<button
class="wishlist-btn"
onclick="addToWishlist(${index})">

♡ Wishlist

</button>

</div>

</div>

`;

}

});

}

function addProduct(){

const name =
document
.getElementById(
"productName"
).value;

const price =
document
.getElementById(
"productPrice"
).value;

const category =
document
.getElementById(
"productCategory"
).value;

if(
name.trim()==="" ||
price.trim()===""
){

alert(
"Please fill all fields."
);

return;

}

products.push({

name:name,
price:Number(price),
category:category,
image:"https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=800&q=80"

});

saveProducts();

displayProducts();

document.getElementById(
"productName"
).value="";

document.getElementById(
"productPrice"
).value="";

alert(
"Product Added Successfully"
);

}

function saveProducts(){

localStorage.setItem(
"products",
JSON.stringify(products)
);

}

function saveCart(){

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

}