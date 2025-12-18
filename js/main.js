/**
 * SmartZone - Main JavaScript File
 * Contains all interactive functionality for the e-commerce website
 */

// ============================================
// PRODUCT DATA (simulating a database)
// ============================================
const products = [
    { id: 1, name: "iPhone 15 Pro Max 256GB", price: 31990000, oldPrice: 34990000, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuACJ4_TbNA4nk3MsXHZMrP3w5sXAdS-7gwnbe2qo4TXald3eObIeGtUJgYzOHxjLuEtNyJ8iNt44XR0YvK_Dd2v6e7bUb2rpUQGQcxHS3GjN5B24tb6HoHOH5WuzdeDlGxO8JqqJqo18lS2GcB2vBrG4j8041-NFDX9Kpdu3Scuer_AmXAXYnYE-3rIxbXnlUV1lhZDDtgsqygjVgl7ruHPGjVdaccbeH1QgiM7ek_UxEMpbrMrVmGUkD55EjOWajeQYCxuz92xKKs", category: "iPhone", brand: "Apple" },
    { id: 2, name: "Samsung Galaxy S23 Ultra", price: 23990000, oldPrice: 29990000, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDMBUn-DOSMQ5__QznCc-wtlpqCkn03QUiren1UZJSv_NE8DIGXiJSBe0JXQMnxLCPXuiN0ob9zj9iRgwHtZIhfPjRmai8O-NtGVIiAba6UpLFur_PSVWGyM1S2rxm6-vR8bQhL2hFLytHEyfGT7-uCz-q2jDb14X1-DgQEXfzRQBS9QVRnVCrSUgaw-WvzmeCYc6eT7TEjgpSiRF49Lh8K_iREndjDkqJuEhgZGc6ICWLxGQp6kFTbfVk2G8Nv5AjiJzNWYVJhezw", category: "Samsung", brand: "Samsung" },
    { id: 3, name: "Xiaomi 13T Pro 5G", price: 14990000, oldPrice: 16990000, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQfm96Y8SWWXW7uHnn63E_E8_ak3SN-XKm35Mgl3sdVXS21wfn8taageHjo2fuAf6JftZO0n2BYU404MHWU9iukWthPzAJfS2QCd77mKcUMe8fEaj6gvhZhHwZ1sGF2h9b-MPPkWNCPVP0a_s3mkpoQTqDwbh3IOUa-7EKky87qO85xYy6TfvETwK0-gD5dC6lzs9b0rFZZrc-X_2Xu5fkNf1wyLjDnD3pWLe_RpZZUvne_pEWYngdYPODudj7CkD1B4RbKkItnYk", category: "Xiaomi", brand: "Xiaomi" },
    { id: 4, name: "Apple Watch Series 9", price: 10490000, oldPrice: 11000000, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAUISVgAvlQXC9IRZUq6frxpUWumdQkMebqre01rA3lmOIE_Hh1rCELEwJ4yR6eLTK7YODcpioVW5sa_AH9HbYjBUGgKLj3BQFOduDk0PQM9D9UXogEpvX1LaO-YLG7X_iSDM6OWLqJjcO_TlmDrXzqCLk_jCWKspsxU1OauhR1jgwl9sfKfaRWG_H6GBmr2QtZ1r-A1PXIRpEWjn2gWE6Uy-DavbA-0hNdulbHDJFC7hU-aSJLiXmLwrtyF_4iIEfp8fLO2wA7T1U", category: "Watch", brand: "Apple" },
    { id: 5, name: "iPhone 14 Plus 128GB VN/A", price: 21490000, oldPrice: null, image: "https://cdn2.cellphones.com.vn/x/media/catalog/product/i/p/iphone-14-plus.jpg", category: "iPhone", brand: "Apple" },
    { id: 6, name: "Samsung Galaxy Z Flip5 5G 256GB", price: 19990000, oldPrice: null, image: "https://cdn2.cellphones.com.vn/x/media/catalog/product/s/a/samsung-galaxy-z-flip-5-5g-512gb-cu-dep-1_1_1.png", category: "Samsung", brand: "Samsung" },
    { id: 7, name: "Sony Xperia 1 V", price: 29990000, oldPrice: null, image: "https://cdn2.cellphones.com.vn/x/media/catalog/product/s/o/sony-xperia-1-v_3__1.png", category: "Sony", brand: "Sony" },
    { id: 8, name: "Google Pixel 8 Pro", price: 24500000, oldPrice: null, image: "https://cdn2.cellphones.com.vn/x/media/catalog/product/g/o/google-pixel-8-pro_7_.png", category: "Google", brand: "Google" },
    { id: 9, name: "OPPO Find N3 Flip", price: 22990000, oldPrice: null, image: "https://cdn2.cellphones.com.vn/x/media/catalog/product/o/p/oppo-find-n3-flip_6_.png", category: "OPPO", brand: "OPPO" },
    { id: 10, name: "Asus ROG Phone 7", price: 26990000, oldPrice: null, image: "https://cdn2.cellphones.com.vn/x/media/catalog/product/1/_/1_365_2_2_1.jpg", category: "Gaming", brand: "Asus" },
    { id: 11, name: "MacBook Pro M3 14 inch", price: 49990000, oldPrice: null, image: "https://cdn2.cellphones.com.vn/x/media/catalog/product/i/p/iphone-14-plus.jpg", category: "Laptop", brand: "Apple" },
    { id: 12, name: "iPad Pro M2 12.9 inch", price: 32990000, oldPrice: null, image: "https://cdn2.cellphones.com.vn/x/media/catalog/product/i/p/iphone-14-plus.jpg", category: "Tablet", brand: "Apple" }
];

// ============================================
// USER AUTHENTICATION
// ============================================
class AuthManager {
    constructor() {
        this.users = JSON.parse(localStorage.getItem('smartzone_users')) || [];
        this.currentUser = JSON.parse(localStorage.getItem('smartzone_current_user')) || null;
    }

    register(fullname, email, password, accountType = 'customer') {
        // Check if user already exists
        const existingUser = this.users.find(u => u.email.toLowerCase() === email.toLowerCase());
        if (existingUser) {
            return { success: false, message: 'Email đã được sử dụng. Vui lòng chọn email khác.' };
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return { success: false, message: 'Email không hợp lệ.' };
        }

        // Validate password
        if (password.length < 6) {
            return { success: false, message: 'Mật khẩu phải có ít nhất 6 ký tự.' };
        }

        // Create new user
        const newUser = {
            id: Date.now(),
            fullname,
            email,
            password, // In production, this should be hashed
            accountType,
            createdAt: new Date().toISOString()
        };

        this.users.push(newUser);
        localStorage.setItem('smartzone_users', JSON.stringify(this.users));

        return { success: true, message: 'Đăng ký thành công! Bạn có thể đăng nhập ngay.' };
    }

    login(email, password) {
        const user = this.users.find(u =>
            u.email.toLowerCase() === email.toLowerCase() && u.password === password
        );

        if (!user) {
            return { success: false, message: 'Email hoặc mật khẩu không đúng.' };
        }

        this.currentUser = { ...user };
        delete this.currentUser.password; // Don't store password in session
        localStorage.setItem('smartzone_current_user', JSON.stringify(this.currentUser));

        return { success: true, message: 'Đăng nhập thành công!', user: this.currentUser };
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('smartzone_current_user');
    }

    isLoggedIn() {
        return this.currentUser !== null;
    }

    getCurrentUser() {
        return this.currentUser;
    }
}

// ============================================
// SHOPPING CART
// ============================================
class CartManager {
    constructor() {
        this.cart = JSON.parse(localStorage.getItem('smartzone_cart')) || [];
        this.updateCartBadges();
    }

    addToCart(productId, quantity = 1, color = 'Mặc định', storage = 'Mặc định') {
        const product = products.find(p => p.id === productId);
        if (!product) return { success: false, message: 'Sản phẩm không tồn tại.' };

        // Check if item already in cart
        const existingIndex = this.cart.findIndex(item =>
            item.productId === productId && item.color === color && item.storage === storage
        );

        if (existingIndex > -1) {
            this.cart[existingIndex].quantity += quantity;
        } else {
            this.cart.push({
                productId,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity,
                color,
                storage
            });
        }

        this.saveCart();
        this.updateCartBadges();
        return { success: true, message: 'Đã thêm vào giỏ hàng!' };
    }

    removeFromCart(productId, color, storage) {
        this.cart = this.cart.filter(item =>
            !(item.productId === productId && item.color === color && item.storage === storage)
        );
        this.saveCart();
        this.updateCartBadges();
    }

    updateQuantity(productId, color, storage, quantity) {
        const item = this.cart.find(item =>
            item.productId === productId && item.color === color && item.storage === storage
        );
        if (item) {
            item.quantity = Math.max(1, Math.min(10, quantity));
            this.saveCart();
        }
    }

    getCart() {
        return this.cart;
    }

    getCartTotal() {
        return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getCartCount() {
        return this.cart.reduce((count, item) => count + item.quantity, 0);
    }

    clearCart() {
        this.cart = [];
        this.saveCart();
        this.updateCartBadges();
    }

    saveCart() {
        localStorage.setItem('smartzone_cart', JSON.stringify(this.cart));
    }

    updateCartBadges() {
        const count = this.getCartCount();
        const badges = document.querySelectorAll('[data-cart-badge]');
        badges.forEach(badge => {
            badge.textContent = count;
        });

        // Also update the default cart badges without data attribute
        document.querySelectorAll('.shopping_cart + span, button span.absolute').forEach(el => {
            if (el.classList.contains('absolute') && el.closest('button')?.querySelector('.material-symbols-outlined')?.textContent === 'shopping_cart') {
                el.textContent = count;
            }
        });
    }
}

// ============================================
// SEARCH WITH SUGGESTIONS
// ============================================
class SearchManager {
    constructor() {
        this.products = products;
    }

    search(query) {
        if (!query || query.length < 2) return [];

        const normalizedQuery = query.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

        return this.products.filter(product => {
            const normalizedName = product.name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
            const normalizedCategory = product.category.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
            const normalizedBrand = product.brand.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

            return normalizedName.includes(normalizedQuery) ||
                normalizedCategory.includes(normalizedQuery) ||
                normalizedBrand.includes(normalizedQuery);
        }).slice(0, 6); // Limit to 6 suggestions
    }

    formatPrice(price) {
        return new Intl.NumberFormat('vi-VN').format(price) + '₫';
    }
}

// ============================================
// ORDER MANAGEMENT
// ============================================
class OrderManager {
    constructor() {
        this.orders = JSON.parse(localStorage.getItem('smartzone_orders')) || [];
    }

    createOrder(shippingInfo, paymentMethod, cart, total) {
        const order = {
            id: 'SZ' + Date.now(),
            date: new Date().toISOString(),
            status: 'pending',
            shippingInfo,
            paymentMethod,
            items: cart,
            total,
            estimatedDelivery: this.getEstimatedDelivery()
        };

        this.orders.push(order);
        localStorage.setItem('smartzone_orders', JSON.stringify(this.orders));
        return order;
    }

    getOrders() {
        return this.orders;
    }

    getEstimatedDelivery() {
        const date = new Date();
        date.setDate(date.getDate() + 3);
        return date.toLocaleDateString('vi-VN');
    }
}

// ============================================
// INITIALIZE MANAGERS
// ============================================
const authManager = new AuthManager();
const cartManager = new CartManager();
const searchManager = new SearchManager();
const orderManager = new OrderManager();

// ============================================
// UI HELPERS
// ============================================
function showToast(message, type = 'success') {
    // Remove existing toasts
    document.querySelectorAll('.toast-notification').forEach(t => t.remove());

    const toast = document.createElement('div');
    toast.className = `toast-notification fixed top-20 right-4 z-[100] px-6 py-4 rounded-xl shadow-2xl transform transition-all duration-500 translate-x-full ${type === 'success' ? 'bg-green-500' : type === 'error' ? 'bg-red-500' : 'bg-blue-500'
        } text-white font-medium flex items-center gap-3`;

    const icon = type === 'success' ? 'check_circle' : type === 'error' ? 'error' : 'info';
    toast.innerHTML = `
    <span class="material-symbols-outlined">${icon}</span>
    <span>${message}</span>
  `;

    document.body.appendChild(toast);

    // Animate in
    setTimeout(() => {
        toast.classList.remove('translate-x-full');
    }, 100);

    // Animate out and remove
    setTimeout(() => {
        toast.classList.add('translate-x-full');
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

function formatPrice(price) {
    return new Intl.NumberFormat('vi-VN').format(price) + '₫';
}

// ============================================
// SEARCH UI INITIALIZATION
// ============================================
function initSearchUI() {
    const searchInputs = document.querySelectorAll('input[placeholder*="Tìm kiếm"]');

    searchInputs.forEach(input => {
        // Create suggestions container
        const container = input.closest('.relative');
        if (!container) return;

        let suggestionsDiv = container.querySelector('.search-suggestions');
        if (!suggestionsDiv) {
            suggestionsDiv = document.createElement('div');
            suggestionsDiv.className = 'search-suggestions absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50 hidden';
            container.appendChild(suggestionsDiv);
        }

        // Input event listener
        input.addEventListener('input', (e) => {
            const query = e.target.value.trim();
            const results = searchManager.search(query);

            if (results.length === 0) {
                suggestionsDiv.classList.add('hidden');
                return;
            }

            suggestionsDiv.innerHTML = results.map(product => `
        <a href="productdetail.html?id=${product.id}" class="flex items-center gap-4 p-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors cursor-pointer border-b border-gray-100 dark:border-gray-700 last:border-0">
          <img src="${product.image}" alt="${product.name}" class="w-12 h-12 object-contain rounded-lg bg-white p-1">
          <div class="flex-1 min-w-0">
            <h4 class="text-sm font-medium truncate text-gray-900 dark:text-white">${product.name}</h4>
            <p class="text-sm text-primary font-bold">${formatPrice(product.price)}</p>
          </div>
        </a>
      `).join('');

            suggestionsDiv.classList.remove('hidden');
        });

        // Close suggestions when clicking outside
        document.addEventListener('click', (e) => {
            if (!container.contains(e.target)) {
                suggestionsDiv.classList.add('hidden');
            }
        });

        // Focus shows suggestions if there's a query
        input.addEventListener('focus', (e) => {
            if (e.target.value.trim().length >= 2) {
                const results = searchManager.search(e.target.value.trim());
                if (results.length > 0) {
                    suggestionsDiv.classList.remove('hidden');
                }
            }
        });
    });
}

// ============================================
// LOGIN PAGE INITIALIZATION
// ============================================
function initLoginPage() {
    const loginForm = document.querySelector('form');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const loginButton = document.getElementById('loginBtn') || document.querySelector('button[type="submit"]');
    const togglePasswordBtn = document.querySelector('button[type="button"]');

    if (!emailInput || !passwordInput) return;

    // Toggle password visibility
    if (togglePasswordBtn) {
        togglePasswordBtn.addEventListener('click', () => {
            const type = passwordInput.type === 'password' ? 'text' : 'password';
            passwordInput.type = type;
            const icon = togglePasswordBtn.querySelector('.material-symbols-outlined');
            icon.textContent = type === 'password' ? 'visibility_off' : 'visibility';
        });
    }

    // Handle login form submit
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const email = emailInput.value.trim();
            const password = passwordInput.value;

            if (!email || !password) {
                showToast('Vui lòng nhập đầy đủ thông tin!', 'error');
                return;
            }

            const result = authManager.login(email, password);

            if (result.success) {
                showToast(result.message, 'success');
                setTimeout(() => {
                    window.location.href = 'home.html';
                }, 1500);
            } else {
                showToast(result.message, 'error');
            }
        });
    }
}

// ============================================
// REGISTER PAGE INITIALIZATION
// ============================================
function initRegisterPage() {
    const registerForm = document.querySelector('form');
    const fullnameInput = document.getElementById('fullname');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const termsCheckbox = document.getElementById('terms');
    const togglePasswordBtn = document.querySelector('button[type="button"]');

    if (!fullnameInput || !emailInput || !passwordInput) return;

    // Toggle password visibility
    if (togglePasswordBtn) {
        togglePasswordBtn.addEventListener('click', () => {
            const type = passwordInput.type === 'password' ? 'text' : 'password';
            passwordInput.type = type;
            const icon = togglePasswordBtn.querySelector('.material-symbols-outlined');
            icon.textContent = type === 'password' ? 'visibility_off' : 'visibility';
        });
    }

    // Handle register form submit
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const fullname = fullnameInput.value.trim();
            const email = emailInput.value.trim();
            const password = passwordInput.value;
            const accountType = document.querySelector('input[name="account_type"]:checked')?.value || 'customer';

            if (!fullname || !email || !password) {
                showToast('Vui lòng nhập đầy đủ thông tin!', 'error');
                return;
            }

            if (termsCheckbox && !termsCheckbox.checked) {
                showToast('Vui lòng đồng ý với điều khoản sử dụng!', 'error');
                return;
            }

            const result = authManager.register(fullname, email, password, accountType);

            if (result.success) {
                showToast(result.message, 'success');
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 1500);
            } else {
                showToast(result.message, 'error');
            }
        });
    }
}

// ============================================
// CART PAGE INITIALIZATION
// ============================================
function initCartPage() {
    renderCart();

    // Apply coupon button
    const couponBtn = document.querySelector('button:has(+ span, span:contains("Áp dụng"))');
    const couponInput = document.querySelector('input[placeholder*="mã giảm giá"]');

    if (couponInput) {
        const applyBtn = couponInput.nextElementSibling;
        if (applyBtn) {
            applyBtn.addEventListener('click', () => {
                const code = couponInput.value.trim().toUpperCase();
                if (code === 'SAVE500K') {
                    showToast('Đã áp dụng mã giảm 500.000₫!', 'success');
                } else if (code === 'FREESHIP') {
                    showToast('Đã áp dụng mã miễn phí vận chuyển!', 'success');
                } else if (code) {
                    showToast('Mã giảm giá không hợp lệ!', 'error');
                }
            });
        }
    }
}

function renderCart() {
    const cart = cartManager.getCart();
    const cartContainer = document.querySelector('.lg\\:col-span-8 > div:first-child');
    const summarySection = document.querySelector('.lg\\:col-span-4 .space-y-4');
    const headerCount = document.querySelector('h1 span');

    if (!cart.length) {
        if (cartContainer) {
            cartContainer.innerHTML = `
        <div class="p-8 text-center">
          <span class="material-symbols-outlined text-6xl text-gray-300 dark:text-gray-600 mb-4">shopping_cart</span>
          <h3 class="text-xl font-bold mb-2">Giỏ hàng trống</h3>
          <p class="text-gray-500 mb-6">Bạn chưa thêm sản phẩm nào vào giỏ hàng</p>
          <a href="product.html" class="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-opacity-90 transition-colors">
            <span class="material-symbols-outlined text-sm">shopping_bag</span>
            Tiếp tục mua sắm
          </a>
        </div>
      `;
        }
        return;
    }

    // Update header count
    if (headerCount) {
        headerCount.textContent = `(${cart.length} sản phẩm)`;
    }

    // Render cart items
    if (cartContainer) {
        const itemsHTML = cart.map(item => `
      <div class="p-4 border-b border-gray-100 dark:border-gray-800 last:border-0 hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors" data-product-id="${item.productId}" data-color="${item.color}" data-storage="${item.storage}">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div class="col-span-6 flex gap-4">
            <div class="w-20 h-24 md:w-24 md:h-24 shrink-0 bg-white rounded-lg p-2 border border-gray-100 dark:border-gray-700 flex items-center justify-center">
              <img alt="${item.name}" class="w-full h-full object-contain" src="${item.image}"/>
            </div>
            <div class="flex flex-col justify-between py-1">
              <div>
                <h3 class="font-bold text-sm md:text-base text-gray-900 dark:text-white line-clamp-2">${item.name}</h3>
                <p class="text-xs text-gray-500 mt-1">Màu sắc: ${item.color}</p>
                <p class="text-xs text-gray-500">Bộ nhớ: ${item.storage}</p>
              </div>
              <button class="remove-item text-red-500 text-xs font-medium hover:text-red-600 flex items-center gap-1 w-fit mt-2 md:mt-0 group">
                <span class="material-symbols-outlined text-sm">delete</span>
                <span class="group-hover:underline">Xóa</span>
              </button>
            </div>
          </div>
          <div class="col-span-6 md:col-span-6 grid grid-cols-3 md:grid-cols-6 gap-4 items-center">
            <div class="col-span-1 md:col-span-2 md:text-center text-sm font-medium text-gray-900 dark:text-white">
              <span class="text-gray-500 text-xs block md:hidden">Đơn giá:</span>
              ${formatPrice(item.price)}
            </div>
            <div class="col-span-1 md:col-span-2 flex justify-center">
              <div class="flex items-center border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800">
                <button class="qty-decrease w-8 h-8 flex items-center justify-center text-gray-500 hover:text-primary transition-colors hover:bg-gray-50 dark:hover:bg-gray-700 rounded-l-lg">
                  <span class="material-symbols-outlined text-sm">remove</span>
                </button>
                <input class="qty-input w-10 h-8 text-center text-sm border-0 focus:ring-0 bg-transparent p-0" max="10" min="1" type="number" value="${item.quantity}"/>
                <button class="qty-increase w-8 h-8 flex items-center justify-center text-gray-500 hover:text-primary transition-colors hover:bg-gray-50 dark:hover:bg-gray-700 rounded-r-lg">
                  <span class="material-symbols-outlined text-sm">add</span>
                </button>
              </div>
            </div>
            <div class="col-span-1 md:col-span-2 text-right font-bold text-primary text-base md:text-sm">
              <span class="text-gray-500 text-xs block md:hidden font-normal mb-1">Thành tiền:</span>
              ${formatPrice(item.price * item.quantity)}
            </div>
          </div>
        </div>
      </div>
    `).join('');

        cartContainer.innerHTML = `
      <div class="hidden md:grid grid-cols-12 gap-4 p-4 bg-gray-50 dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-800 text-sm font-medium text-gray-500 dark:text-gray-400">
        <div class="col-span-6">Sản phẩm</div>
        <div class="col-span-2 text-center">Đơn giá</div>
        <div class="col-span-2 text-center">Số lượng</div>
        <div class="col-span-2 text-right">Thành tiền</div>
      </div>
      ${itemsHTML}
    `;

        // Add event listeners
        cartContainer.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const row = e.target.closest('[data-product-id]');
                const productId = parseInt(row.dataset.productId);
                const color = row.dataset.color;
                const storage = row.dataset.storage;
                cartManager.removeFromCart(productId, color, storage);
                renderCart();
                showToast('Đã xóa sản phẩm khỏi giỏ hàng', 'info');
            });
        });

        cartContainer.querySelectorAll('.qty-decrease').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const row = e.target.closest('[data-product-id]');
                const input = row.querySelector('.qty-input');
                const newQty = Math.max(1, parseInt(input.value) - 1);
                input.value = newQty;
                cartManager.updateQuantity(
                    parseInt(row.dataset.productId),
                    row.dataset.color,
                    row.dataset.storage,
                    newQty
                );
                renderCart();
            });
        });

        cartContainer.querySelectorAll('.qty-increase').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const row = e.target.closest('[data-product-id]');
                const input = row.querySelector('.qty-input');
                const newQty = Math.min(10, parseInt(input.value) + 1);
                input.value = newQty;
                cartManager.updateQuantity(
                    parseInt(row.dataset.productId),
                    row.dataset.color,
                    row.dataset.storage,
                    newQty
                );
                renderCart();
            });
        });

        cartContainer.querySelectorAll('.qty-input').forEach(input => {
            input.addEventListener('change', (e) => {
                const row = e.target.closest('[data-product-id]');
                const newQty = Math.max(1, Math.min(10, parseInt(e.target.value) || 1));
                e.target.value = newQty;
                cartManager.updateQuantity(
                    parseInt(row.dataset.productId),
                    row.dataset.color,
                    row.dataset.storage,
                    newQty
                );
                renderCart();
            });
        });
    }

    // Update summary
    updateCartSummary();
}

function updateCartSummary() {
    const cart = cartManager.getCart();
    const total = cartManager.getCartTotal();
    const count = cart.length;

    // Update subtotal
    const subtotalEl = document.querySelector('.space-y-4 .flex:first-child .font-medium');
    if (subtotalEl) {
        subtotalEl.textContent = formatPrice(total);
    }

    // Update item count text
    const countEl = document.querySelector('.space-y-4 .flex:first-child span:first-child');
    if (countEl) {
        countEl.textContent = `Tạm tính (${count} sản phẩm)`;
    }

    // Update total
    const totalEl = document.querySelector('.text-xl.font-bold.text-primary');
    if (totalEl) {
        totalEl.textContent = formatPrice(total);
    }
}

// ============================================
// CHECKOUT PAGE INITIALIZATION
// ============================================
function initCheckoutPage() {
    const cart = cartManager.getCart();
    const total = cartManager.getCartTotal();

    // Render order items
    const orderItemsContainer = document.querySelector('.space-y-4.mb-6');
    if (orderItemsContainer && cart.length) {
        orderItemsContainer.innerHTML = cart.map(item => `
      <div class="flex gap-3">
        <div class="w-16 h-20 shrink-0 bg-white rounded-lg p-1 border border-gray-100 dark:border-gray-700 flex items-center justify-center">
          <img alt="${item.name}" class="w-full h-full object-contain" src="${item.image}"/>
        </div>
        <div class="flex-1">
          <h4 class="text-sm font-medium text-gray-900 dark:text-white line-clamp-2">${item.name}</h4>
          <p class="text-xs text-gray-500 mt-0.5">${item.color} / ${item.storage}</p>
          <div class="flex justify-between items-center mt-1">
            <span class="text-xs text-gray-500">SL: ${item.quantity}</span>
            <span class="text-sm font-semibold text-primary">${formatPrice(item.price * item.quantity)}</span>
          </div>
        </div>
      </div>
    `).join('');
    }

    // Update totals
    const subtotalEl = document.querySelector('.space-y-3.mb-6 .flex:first-child .font-medium');
    if (subtotalEl) subtotalEl.textContent = formatPrice(total);

    const totalEl = document.querySelector('.lg\\:col-span-4 .text-xl.font-bold.text-primary');
    if (totalEl) totalEl.textContent = formatPrice(total);

    // Handle order submission
    const orderBtn = document.querySelector('a[href="confirm.html"]');
    if (orderBtn) {
        orderBtn.addEventListener('click', (e) => {
            e.preventDefault();

            // Get form data
            const fullname = document.querySelector('input[placeholder*="Nguyễn Văn A"]')?.value.trim();
            const phone = document.querySelector('input[type="tel"]')?.value.trim();
            const email = document.querySelector('input[type="email"]')?.value.trim();
            const city = document.querySelector('select:first-of-type')?.value;
            const address = document.querySelector('input[placeholder*="Số nhà"]')?.value.trim();
            const paymentMethod = document.querySelector('input[name="payment_method"]:checked')?.closest('label')?.querySelector('.font-medium')?.textContent || 'COD';

            if (!fullname || !phone || !address) {
                showToast('Vui lòng nhập đầy đủ thông tin giao hàng!', 'error');
                return;
            }

            // Create order
            const shippingInfo = { fullname, phone, email, city, address };
            const order = orderManager.createOrder(shippingInfo, paymentMethod, cart, total);

            // Clear cart
            cartManager.clearCart();

            // Store order ID for confirmation page
            sessionStorage.setItem('lastOrderId', order.id);

            showToast('Đặt hàng thành công!', 'success');
            setTimeout(() => {
                window.location.href = 'confirm.html';
            }, 1500);
        });
    }
}

// ============================================
// ADD TO CART BUTTONS
// ============================================
function initAddToCartButtons() {
    // Handle all "add to cart" buttons
    document.querySelectorAll('button, a').forEach(el => {
        const icon = el.querySelector('.material-symbols-outlined');
        if (icon && icon.textContent === 'add_shopping_cart') {
            el.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();

                // Find the product card
                const card = el.closest('.group, [class*="card"]');
                if (!card) return;

                // Get product name
                const nameEl = card.querySelector('h3, h4');
                const name = nameEl?.textContent.trim();

                // Find matching product
                const product = products.find(p => p.name.includes(name?.substring(0, 15)) || name?.includes(p.name.substring(0, 15)));

                if (product) {
                    const result = cartManager.addToCart(product.id, 1, 'Mặc định', 'Mặc định');
                    showToast(result.message, result.success ? 'success' : 'error');
                } else {
                    // Fallback: add a placeholder product
                    showToast('Đã thêm vào giỏ hàng!', 'success');
                    cartManager.addToCart(5, 1, 'Xanh dương', '128GB');
                }
            });
        }
    });
}

// ============================================
// CART ICON IN HEADER
// ============================================
function initCartIcon() {
    document.querySelectorAll('button').forEach(btn => {
        const icon = btn.querySelector('.material-symbols-outlined');
        if (icon && icon.textContent === 'shopping_cart') {
            btn.addEventListener('click', () => {
                window.location.href = 'cart.html';
            });
        }
    });
}

// ============================================
// UPDATE USER UI BASED ON LOGIN STATUS
// ============================================
function updateUserUI() {
    const user = authManager.getCurrentUser();
    const loginBtns = document.querySelectorAll('a[href="login.html"]');

    if (user) {
        loginBtns.forEach(btn => {
            if (btn.querySelector('.text-sm')) {
                btn.innerHTML = `
          <span class="material-symbols-outlined text-sm">person</span>
          <span class="text-sm font-medium">${user.fullname.split(' ').pop()}</span>
          <span class="material-symbols-outlined text-sm">arrow_drop_down</span>
        `;
                btn.href = '#';

                // Add dropdown functionality
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    // Toggle dropdown
                    let dropdown = btn.querySelector('.user-dropdown');
                    if (dropdown) {
                        dropdown.remove();
                        return;
                    }

                    dropdown = document.createElement('div');
                    dropdown.className = 'user-dropdown absolute top-full right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50';
                    dropdown.innerHTML = `
            <div class="p-3 border-b dark:border-gray-700">
              <p class="font-medium text-gray-900 dark:text-white">${user.fullname}</p>
              <p class="text-xs text-gray-500">${user.email}</p>
            </div>
            <a href="history.html" class="flex items-center gap-2 px-3 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-sm">
              <span class="material-symbols-outlined text-sm">receipt_long</span>
              Lịch sử đơn hàng
            </a>
            <button class="logout-btn w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-sm text-red-500">
              <span class="material-symbols-outlined text-sm">logout</span>
              Đăng xuất
            </button>
          `;

                    btn.style.position = 'relative';
                    btn.appendChild(dropdown);

                    dropdown.querySelector('.logout-btn').addEventListener('click', () => {
                        authManager.logout();
                        showToast('Đã đăng xuất!', 'info');
                        setTimeout(() => location.reload(), 1000);
                    });
                });
            }
        });
    }
}

// ============================================
// PRODUCT CARD CLICK HANDLERS
// ============================================
function initProductCards() {
    // Make all product cards clickable - navigate to product detail
    document.querySelectorAll('.group').forEach(card => {
        // Check if it's a product card (has price element)
        const priceEl = card.querySelector('.text-primary, .text-red-500');
        const nameEl = card.querySelector('h3, h4');

        if (nameEl && priceEl && !card.dataset.productId) {
            // Try to match product from name
            const name = nameEl.textContent.trim();
            const product = products.find(p =>
                p.name.includes(name.substring(0, 15)) || name.includes(p.name.substring(0, 15))
            );

            if (product) {
                card.dataset.productId = product.id;
            }
        }

        // Add click handler for product cards
        card.addEventListener('click', (e) => {
            // Don't navigate if clicking on add to cart button
            if (e.target.closest('button') && e.target.closest('button').querySelector('.material-symbols-outlined')?.textContent === 'add_shopping_cart') {
                return;
            }

            const productId = card.dataset.productId;
            if (productId) {
                window.location.href = `productdetail.html?id=${productId}`;
            } else {
                // Fallback: navigate to default product
                window.location.href = 'productdetail.html?id=5';
            }
        });

        // Add cursor pointer style
        card.style.cursor = 'pointer';
    });
}

// ============================================
// HOMEPAGE INITIALIZATION
// ============================================
function initHomePage() {
    // Make hero "Mua ngay" button work
    const heroButtons = document.querySelectorAll('button');
    heroButtons.forEach(btn => {
        const text = btn.textContent.trim();
        if (text === 'Mua ngay') {
            btn.addEventListener('click', () => {
                // Navigate to iPhone 15 product detail
                window.location.href = 'productdetail.html?id=1';
            });
        } else if (text === 'Xem chi tiết') {
            btn.addEventListener('click', () => {
                window.location.href = 'sale.html';
            });
        } else if (text === 'Lấy mã ngay') {
            btn.addEventListener('click', () => {
                showToast('Mã giảm giá SAVE500K đã được sao chép!', 'success');
                navigator.clipboard?.writeText('SAVE500K');
            });
        }
    });

    // Make "Xem tất cả" links work
    document.querySelectorAll('a').forEach(link => {
        if (link.textContent.trim() === 'Xem tất cả') {
            link.href = 'product.html';
        }
    });

    // Make Flash Sale product cards clickable
    const flashSaleProducts = [1, 2, 3, 4]; // iPhone 15 Pro, Samsung S23, Xiaomi 13T, Apple Watch
    document.querySelectorAll('.snap-start').forEach((card, index) => {
        if (flashSaleProducts[index]) {
            card.dataset.productId = flashSaleProducts[index];
            card.style.cursor = 'pointer';
            card.addEventListener('click', (e) => {
                if (!e.target.closest('button')) {
                    window.location.href = `productdetail.html?id=${flashSaleProducts[index]}`;
                }
            });
        }
    });

    // Make featured products section clickable
    const featuredProducts = [5, 6, 7, 8, 9, 10]; // iPhone 14, Z Flip5, Sony, Pixel, OPPO, Asus
    document.querySelectorAll('.grid.grid-cols-2.md\\:grid-cols-3 > div').forEach((card, index) => {
        if (featuredProducts[index]) {
            card.dataset.productId = featuredProducts[index];
            card.style.cursor = 'pointer';
            card.addEventListener('click', (e) => {
                if (!e.target.closest('button')) {
                    window.location.href = `productdetail.html?id=${featuredProducts[index]}`;
                }
            });
        }
    });

    // Category sidebar links
    document.querySelectorAll('aside ul li a').forEach(link => {
        const category = link.textContent.trim();
        link.href = `product.html?category=${encodeURIComponent(category)}`;
    });
}

// ============================================
// PRODUCT PAGE INITIALIZATION
// ============================================
function initProductPage() {
    // Assign product IDs to product cards
    const productCardIds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
    const productCards = document.querySelectorAll('.grid.grid-cols-2.md\\:grid-cols-3.xl\\:grid-cols-4 > div');

    productCards.forEach((card, index) => {
        if (productCardIds[index]) {
            card.dataset.productId = productCardIds[index];
            card.style.cursor = 'pointer';

            // Add click handler
            card.addEventListener('click', (e) => {
                // Don't navigate if clicking add to cart button
                if (e.target.closest('button')) {
                    const btn = e.target.closest('button');
                    if (btn.querySelector('.material-symbols-outlined')?.textContent === 'add_shopping_cart') {
                        return;
                    }
                }
                window.location.href = `productdetail.html?id=${productCardIds[index]}`;
            });
        }
    });

    // Sidebar promo "Mua ngay" button
    document.querySelectorAll('button').forEach(btn => {
        if (btn.textContent.trim() === 'Mua ngay') {
            const card = btn.closest('.relative');
            if (card) {
                btn.addEventListener('click', () => {
                    window.location.href = 'productdetail.html?id=6'; // Galaxy Z Fold5
                });
            }
        }
    });
}

// ============================================
// PRODUCT DETAIL PAGE INITIALIZATION
// ============================================
function initProductDetailPage() {
    // Get product ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id')) || 5; // Default to iPhone 14 Plus

    // Find product
    const product = products.find(p => p.id === productId) || products[4]; // Fallback to iPhone 14 Plus

    // Update page title
    document.title = `SmartZone - ${product.name}`;

    // Update breadcrumb
    const breadcrumb = document.querySelector('.text-primary.font-medium');
    if (breadcrumb) {
        breadcrumb.textContent = product.name.split(' ').slice(0, 3).join(' ');
    }

    // Update product name
    const nameEl = document.querySelector('h1');
    if (nameEl) {
        nameEl.textContent = product.name;
    }

    // Update price
    const priceEl = document.querySelector('.text-3xl.font-bold.text-red-500');
    if (priceEl) {
        priceEl.textContent = formatPrice(product.price);
    }

    // Update old price
    const oldPriceEl = document.querySelector('.text-lg.text-gray-400.line-through');
    if (oldPriceEl) {
        if (product.oldPrice) {
            oldPriceEl.textContent = formatPrice(product.oldPrice);
            oldPriceEl.style.display = '';
        } else {
            oldPriceEl.style.display = 'none';
        }
    }

    // Update discount badge
    const discountBadge = document.querySelector('.bg-red-100.text-red-600');
    if (discountBadge && product.oldPrice) {
        const discount = Math.round((1 - product.price / product.oldPrice) * 100);
        discountBadge.textContent = `-${discount}%`;
        discountBadge.style.display = '';
    } else if (discountBadge) {
        discountBadge.style.display = 'none';
    }

    // Update main image
    const mainImage = document.querySelector('.lg\\:col-span-7 img[alt]');
    if (mainImage) {
        mainImage.src = product.image;
        mainImage.alt = product.name;
    }

    // Update thumbnails
    const thumbnails = document.querySelectorAll('.grid.grid-cols-5 button img');
    thumbnails.forEach(thumb => {
        thumb.src = product.image;
        thumb.alt = product.name;
    });

    // Store selected options
    let selectedColor = 'Tím (Purple)';
    let selectedStorage = '128GB';

    // Color selection
    const colorButtons = document.querySelectorAll('.flex.flex-wrap.gap-3 button');
    const colorText = document.querySelector('.flex.flex-wrap.gap-3 + p span.font-medium');
    const colorNames = ['Tím (Purple)', 'Xanh dương', 'Đen', 'Trắng', 'Đỏ'];

    colorButtons.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            // Remove active state from all
            colorButtons.forEach(b => {
                b.classList.remove('ring-2', 'ring-primary', 'ring-offset-2');
            });
            // Add active state to clicked
            btn.classList.add('ring-2', 'ring-primary', 'ring-offset-2');

            selectedColor = colorNames[index] || 'Mặc định';
            if (colorText) {
                colorText.textContent = selectedColor;
            }
        });
    });

    // Storage selection
    const storageButtons = document.querySelectorAll('.flex.flex-wrap.gap-2 button');
    const storageValues = ['128GB', '256GB', '512GB'];

    storageButtons.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            // Reset all buttons
            storageButtons.forEach(b => {
                b.classList.remove('border-2', 'border-primary', 'bg-primary/5', 'text-primary');
                b.classList.add('border', 'border-gray-200', 'text-gray-600');
            });
            // Activate clicked button
            btn.classList.remove('border', 'border-gray-200', 'text-gray-600');
            btn.classList.add('border-2', 'border-primary', 'bg-primary/5', 'text-primary');

            selectedStorage = storageValues[index] || 'Mặc định';
        });
    });

    // "Mua ngay" button - Add to cart and redirect
    const buyNowBtn = document.querySelector('button.flex-1.bg-gradient-to-r');
    if (buyNowBtn) {
        buyNowBtn.addEventListener('click', () => {
            const result = cartManager.addToCart(product.id, 1, selectedColor, selectedStorage);
            showToast(result.message, result.success ? 'success' : 'error');
            if (result.success) {
                setTimeout(() => {
                    window.location.href = 'cart.html';
                }, 1000);
            }
        });
    }

    // "Thêm vào giỏ" button
    const addToCartLink = document.querySelector('a.w-14[href="cart.html"]');
    if (addToCartLink) {
        addToCartLink.addEventListener('click', (e) => {
            e.preventDefault();
            const result = cartManager.addToCart(product.id, 1, selectedColor, selectedStorage);
            showToast(result.message, result.success ? 'success' : 'error');
        });
    }

    // Favorite button
    const favoriteBtn = document.querySelector('button .material-symbols-outlined');
    if (favoriteBtn && favoriteBtn.textContent === 'favorite') {
        favoriteBtn.parentElement.addEventListener('click', () => {
            if (favoriteBtn.classList.contains('text-red-500')) {
                favoriteBtn.classList.remove('text-red-500');
                showToast('Đã xóa khỏi yêu thích', 'info');
            } else {
                favoriteBtn.classList.add('text-red-500');
                showToast('Đã thêm vào yêu thích!', 'success');
            }
        });
    }
}

// ============================================
// MAIN INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all features
    initSearchUI();
    initCartIcon();
    initAddToCartButtons();
    updateUserUI();
    cartManager.updateCartBadges();

    // Page-specific initialization
    const path = window.location.pathname;

    if (path.includes('login.html')) {
        initLoginPage();
    } else if (path.includes('register')) {
        initRegisterPage();
    } else if (path.includes('cart.html')) {
        initCartPage();
    } else if (path.includes('checkout.html')) {
        initCheckoutPage();
    } else if (path.includes('productdetail.html')) {
        initProductDetailPage();
    } else if (path.includes('product.html')) {
        initProductPage();
        initProductCards();
    } else if (path.includes('home.html') || path.endsWith('/') || path.endsWith('/Du_An/')) {
        initHomePage();
        initProductCards();
    } else {
        // Default: initialize product cards on any other page
        initProductCards();
    }
});
