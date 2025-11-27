// Simple e-commerce interactions: search, filter, cart with LocalStorage
const productsEl = document.getElementById('products');
const searchEl = document.getElementById('search');
const categorySelect = document.getElementById('category-select');
const cartBtn = document.getElementById('cart-btn');
const cartCountEl = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const cartItemsEl = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total');
const closeCartBtn = document.getElementById('close-cart');
const checkoutBtn = document.getElementById('checkout');

let CART = JSON.parse(localStorage.getItem('cart')||'[]');

function renderProducts(filter='all',query=''){
  productsEl.innerHTML='';
  const items = PRODUCTS.filter(p=>{
    const matchCat = filter==='all' || p.category===filter;
    const matchQuery = p.name.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });
  items.forEach(p=>{
    const card = document.createElement('div');
    card.className='card';
    card.innerHTML = `<img src="${p.image}" alt="${p.name}"><h3>${p.name}</h3><div class="price">₹${p.price}</div><button data-id="${p.id}">Add to cart</button>`;
    productsEl.appendChild(card);
  });
}

function addToCart(id){
  const prod = PRODUCTS.find(p=>p.id==id);
  const existing = CART.find(c=>c.id==id);
  if(existing) existing.qty++;
  else CART.push({id:prod.id,name:prod.name,price:prod.price,qty:1});
  saveCart();
}

function saveCart(){
  localStorage.setItem('cart',JSON.stringify(CART));
  renderCartCount();
}

function renderCartCount(){
  const count = CART.reduce((s,i)=>s+i.qty,0);
  cartCountEl.textContent = count;
}

function openCart(){
  cartModal.classList.remove('hidden');
  renderCartItems();
}

function renderCartItems(){
  cartItemsEl.innerHTML='';
  let total=0;
  CART.forEach(item=>{
    total += item.price*item.qty;
    const div = document.createElement('div');
    div.innerHTML = `<div><strong>${item.name}</strong> x ${item.qty} — ₹${item.price*item.qty}</div>`;
    cartItemsEl.appendChild(div);
  });
  cartTotalEl.textContent = total;
}

function init(){
  renderProducts();
  renderCartCount();
  document.addEventListener('click',e=>{
    if(e.target.matches('button[data-id]')) addToCart(e.target.dataset.id);
    if(e.target.id==='cart-btn') openCart();
  });
  searchEl.addEventListener('input',()=> renderProducts(categorySelect.value, searchEl.value));
  categorySelect.addEventListener('change',()=> renderProducts(categorySelect.value, searchEl.value));
  closeCartBtn.addEventListener('click',()=> cartModal.classList.add('hidden'));
  checkoutBtn.addEventListener('click',()=> { alert('Checkout simulated.'); CART=[]; saveCart(); renderCartItems(); cartModal.classList.add('hidden'); });
}
init();
