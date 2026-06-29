// ===============================
// Mobile Menu Toggle
// ===============================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

// ===============================
// Sticky Navbar Shadow
// ===============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.15)";
    } else {
        header.style.boxShadow = "0 2px 15px rgba(0,0,0,.08)";
    }
});

// ===============================
// Smooth Scroll
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({
                behavior:"smooth"
            });

        }

    });

});

// ===============================
// Active Navigation Link
// ===============================

const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll(".nav-links a").forEach(link => {

    const href = link.getAttribute("href");

    if(href === currentPage){

        link.classList.add("active");

    }

});

// ===============================
// Fade-in Animation on Scroll
// ===============================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("visible");

        }

    });

},{

    threshold:0.2

});

document.querySelectorAll(".feature-box,.card,.review").forEach(el=>{

    el.classList.add("hidden");

    observer.observe(el);

});

// ===============================
// Back To Top Button
// ===============================

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.className = "top-btn";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

    if(window.scrollY > 400){

        topBtn.style.display="block";

    }

    else{

        topBtn.style.display="none";

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// ===============================
// Hero Button Animation
// ===============================

const buttons = document.querySelectorAll(".btn,.btn2");

buttons.forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.transform="scale(1.05)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.transform="scale(1)";

});

});

// ===============================
// Cart, Like & Toast Interactions
// ===============================

let cart = [];
let likedItems = [];

const cartToggle = document.querySelector(".nav-cart-toggle");
const cartPanel = document.querySelector(".cart-panel");
const cartOverlay = document.querySelector(".cart-overlay");
const cartItems = document.querySelector(".cart-items");
const cartCount = document.querySelector(".nav-cart-toggle span");
const cartTotal = document.querySelector(".cart-total span");
const checkoutBtn = document.querySelector(".checkout-btn");
const toast = document.querySelector(".toast");

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timeout);
    showToast.timeout = setTimeout(() => toast.classList.remove("show"), 1800);
}

function openCart() {
    cartPanel.classList.add("open");
    cartOverlay.classList.add("show");
    document.body.classList.add("cart-open");
}

function closeCart() {
    cartPanel.classList.remove("open");
    cartOverlay.classList.remove("show");
    document.body.classList.remove("cart-open");
}

function renderCart() {
    if (!cartItems) return;

    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart">Your cart is empty.<br>Try adding a favorite café item.</div>';
        if (cartTotal) cartTotal.textContent = '0';
        if (cartCount) cartCount.textContent = '0';
        return;
    }

    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        const row = document.createElement('div');
        row.className = 'cart-item';
        row.innerHTML = `
            <div class="cart-item-info">
                <strong>${item.name}</strong>
                <p>₹${item.price} each</p>
            </div>
            <div class="cart-item-actions">
                <button class="quantity-btn" data-action="decrease" data-index="${index}">−</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn" data-action="increase" data-index="${index}">+</button>
            </div>
        `;
        cartItems.appendChild(row);
    });

    if (cartTotal) cartTotal.textContent = total;
    if (cartCount) cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name, price, quantity: 1 });
    }
    renderCart();
    openCart();
    showToast(`${name} added to your cart`);
}

function toggleLike(button) {
    const name = button.getAttribute('data-name');
    const icon = button.querySelector('i');

    if (likedItems.includes(name)) {
        likedItems = likedItems.filter(item => item !== name);
        button.classList.remove('liked');
        icon.classList.remove('fa-solid');
        icon.classList.add('fa-regular');
        showToast(`${name} removed from favorites`);
    } else {
        likedItems.push(name);
        button.classList.add('liked');
        icon.classList.remove('fa-regular');
        icon.classList.add('fa-solid');
        showToast(`${name} added to favorites`);
    }
}

document.addEventListener('click', (event) => {
    const addButton = event.target.closest('.add-to-cart-btn');
    if (addButton) {
        addToCart(addButton.getAttribute('data-name'), Number(addButton.getAttribute('data-price')));
    }

    const likeButton = event.target.closest('.like-btn');
    if (likeButton) {
        toggleLike(likeButton);
    }

    if (event.target.closest('.quantity-btn')) {
        const button = event.target.closest('.quantity-btn');
        const index = Number(button.getAttribute('data-index'));
        const action = button.getAttribute('data-action');

        if (action === 'increase') {
            cart[index].quantity += 1;
        } else if (action === 'decrease') {
            if (cart[index].quantity > 1) {
                cart[index].quantity -= 1;
            } else {
                cart.splice(index, 1);
            }
        }

        renderCart();
    }
});

if (cartToggle) {
    cartToggle.addEventListener('click', openCart);
}

if (cartOverlay) {
    cartOverlay.addEventListener('click', closeCart);
}

if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('Your cart is empty');
            return;
        }
        showToast('Order placed successfully!');
        cart = [];
        renderCart();
        closeCart();
    });
}

const cartClose = document.querySelector('.cart-close-btn');
if (cartClose) {
    cartClose.addEventListener('click', closeCart);
}

const sliderSection = document.querySelector('.featured-slider');
if (sliderSection) {
    const slides = Array.from(sliderSection.querySelectorAll('.slide'));
    const dots = Array.from(sliderSection.querySelectorAll('.dot'));
    const prevBtn = sliderSection.querySelector('.slider-btn.prev');
    const nextBtn = sliderSection.querySelector('.slider-btn.next');
    let activeIndex = 0;

    function showSlide(index) {
        activeIndex = (index + slides.length) % slides.length;
        slides.forEach((slide, i) => slide.classList.toggle('active', i === activeIndex));
        dots.forEach((dot, i) => dot.classList.toggle('active', i === activeIndex));
    }

    prevBtn?.addEventListener('click', () => showSlide(activeIndex - 1));
    nextBtn?.addEventListener('click', () => showSlide(activeIndex + 1));
    dots.forEach((dot, index) => dot.addEventListener('click', () => showSlide(index)));

    setInterval(() => showSlide(activeIndex + 1), 4500);
}

renderCart();