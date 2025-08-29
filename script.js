// Product data
const products = [
  {name: "Wireless Headphones", price: 2999, category: "Electronics", img: "images/product1.webp"},
  {name: "Smart Watch", price: 1199, category: "Electronics", img: "images/product2.webp"},
  {name: "Bluetooth Speaker", price: 799, category: "Electronics", img: "images/product3.webp"},
  {name: "Denim Jacket", price: 1599, category: "Clothing", img: "images/product4.webp"},
  {name: "Sneakers", price: 1349, category: "Clothing", img: "images/product5.webp"},
  {name: "Mystery Novel", price: 499, category: "Books", img: "images/product6.webp"},
  {name: "Cookbook", price: 389, category: "Books", img: "images/product7.webp"},
  {name: "Table Lamp", price: 899, category: "Home", img: "images/product8.webp"},
  {name: "Wall Clock", price: 649, category: "Home", img: "images/product9.webp"}
];
// Navigation toggle for mobile
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle.addEventListener('click', ()=> navLinks.classList.toggle('active'));
const grid = document.getElementById('products');
const filter = document.getElementById('categoryFilter');
// Filtering products by category
function displayProducts(cat="All") {
  grid.innerHTML = "";
  (products.filter(p=>cat==="All"||p.category===cat)).forEach((p,i)=>{
    grid.innerHTML += `
      <div class="product-card">
        <img src="${p.img}" alt="${p.name}" loading="lazy"/>
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <div class="product-category">${p.category}</div>
        <button class="add-to-cart" data-index="${i}">Add to Cart</button>
      </div>`;
  });
  // Attach events to new buttons
  document.querySelectorAll('.add-to-cart').forEach(btn=>{
    btn.onclick = function() {
      addToCart(Number(btn.getAttribute('data-index')));
    };
  });
}
filter.onchange = ()=>displayProducts(filter.value);
displayProducts();
// Cart logic
let cart = [];
function addToCart(idx) {
  let prod = products[idx];
  let item = cart.find(i=>i.idx===idx);
  if(item) item.qty++;
  else cart.push({idx:idx, qty:1});
  renderCart();
}
function renderCart() {
  let ul = document.getElementById('cartItems');
  ul.innerHTML = "";
  let total = 0;
  if (cart.length) {
    cart.forEach(({idx,qty})=>{
      let prod = products[idx];
      total += prod.price * qty;
      ul.innerHTML += `<li>${prod.name} (${prod.category}) x${qty} = ₹${prod.price * qty}</li>`;
    });
  } else {
    ul.innerHTML = "<li>No items in cart.</li>";
  }
  document.getElementById('cartTotal').innerText = "Total: ₹" + total;
}
document.getElementById('clearCart').onclick = function() {
  cart = [];
  renderCart();
  document.getElementById('message').innerText = ""; // clear message on cart clear
};
document.getElementById('buyBtn').onclick = function() {
  document.getElementById('message').innerText = "Thanks for shopping!";
  cart = [];
  renderCart();
};
// Initial cart display
renderCart();
