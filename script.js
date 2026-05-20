
// ==========================================
const cartIcon = document.getElementById('cart-icon');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const closeCartBtn = document.getElementById('close-cart');


if (cartIcon) {
    cartIcon.addEventListener('click', (e) => {
        e.preventDefault();
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; 
    });
}


function closeCart() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = 'auto'; 
}

if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
if (cartOverlay) cartOverlay.addEventListener('click', closeCart);


let cart = JSON.parse(localStorage.getItem('freshGardenCart')) || [];

const cartContainer = document.getElementById('cart-items-container');
const cartTotalPrice = document.getElementById('cart-total-price');
const cartCount = document.getElementById('cart-count');


function saveCart() {
    localStorage.setItem('freshGardenCart', JSON.stringify(cart));
}


function updateCartUI() {
    if (!cartContainer) return;
    
    cartContainer.innerHTML = '';
    let totalMoney = 0;
    let totalItems = 0;

    cart.forEach(item => {
        totalMoney += item.price * item.quantity;
        totalItems += item.quantity;

        const itemHTML = `
        <div class="cart-item">
            <img src="${item.img}" alt="${item.name}" style="width:50px; height:50px; border-radius:5px;">
            <div class="cart-item-info">
                <h4 style="margin:0; font-size:0.9rem;">${item.name}</h4>
                <p style="margin:5px 0; color:var(--accent); font-weight:bold;">${item.price.toLocaleString('vi-VN')}₫</p>
                <div class="quantity-control">
                    <button class="qty-btn btn-decrease" data-id="${item.id}">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn btn-increase" data-id="${item.id}">+</button>
                </div>
            </div>
            <button class="remove-item" data-id="${item.id}" style="background:none; border:none; color:red; cursor:pointer;">Xóa</button>
        </div>
        `;
        cartContainer.insertAdjacentHTML('beforeend', itemHTML);
    });

    cartCount.innerText = totalItems;
    cartTotalPrice.innerText = totalMoney.toLocaleString('vi-VN') + '₫';
    saveCart(); 
}


document.addEventListener('click', function(e) {
    if (e.target.classList.contains('btn-add-cart')) {
        const btn = e.target;
        const id = btn.getAttribute('data-id');
        const name = btn.getAttribute('data-name');
        const price = parseInt(btn.getAttribute('data-price'));
        const img = btn.getAttribute('data-img');

        const existingItem = cart.find(item => item.id === id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ id, name, price, img, quantity: 1 });
        }

        updateCartUI();
        
       
        const originalText = btn.innerText;
        btn.innerText = "Đã thêm 🛒";
        btn.style.backgroundColor = "#219150";
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.backgroundColor = ""; 
        }, 1000);
    }
});


if (cartContainer) {
    cartContainer.addEventListener('click', function(e) {
        const id = e.target.getAttribute('data-id');
        if (!id) return;

        const item = cart.find(i => i.id === id);

        if (e.target.classList.contains('btn-increase')) {
            item.quantity++;
        } 
        else if (e.target.classList.contains('btn-decrease')) {
            if (item.quantity > 1) item.quantity--;
            else cart = cart.filter(i => i.id !== id);
        } 
        else if (e.target.classList.contains('remove-item')) {
            cart = cart.filter(i => i.id !== id);
        }
        updateCartUI();
    });
}


const filterButtons = document.querySelectorAll('.filter-btn');
filterButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        // Đổi màu nút đang chọn
        filterButtons.forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        const filter = this.getAttribute('data-filter');
        const products = document.querySelectorAll('.product-card');

        products.forEach(product => {
            const category = product.getAttribute('data-category');
            if (filter === 'all' || filter === category) {
                product.style.display = 'block';
            } else {
                product.style.display = 'none';
            }
        });
    });
});

updateCartUI();
const checkoutBtn = document.querySelector('.btn-checkout');

if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert("Giỏ hàng của bạn đang trống!");
            return;
        }
       
        window.location.href = "thanhtoan.html";
    });
}

// ==========================================//
document.addEventListener("DOMContentLoaded", () => {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const products = document.querySelectorAll(".product-card, .card");

    if (filterButtons.length > 0 && products.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener("click", () => {
               
                filterButtons.forEach(btn => btn.classList.remove("active"));
                button.classList.add("active");

              
                const filterValue = button.getAttribute("data-filter");

                
                products.forEach(product => {
                    const productCategory = product.getAttribute("data-category");

                    if (filterValue === "all" || productCategory === filterValue) {
                        product.style.setProperty("display", "flex", "important");
                    } else {
                        product.style.setProperty("display", "none", "important");
                    }
                });
            });
        });
    }
});