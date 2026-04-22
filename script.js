// Developed by Aishwarya - Amazon Clone JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const cartCount = document.getElementById('cart-count');
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    const searchCategory = document.getElementById('search-category');
    const priceFilter = document.getElementById('price-filter');
    const ratingFilter = document.getElementById('rating-filter');
    const wishlistButtons = document.querySelectorAll('.wishlist-btn');
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navUl = document.querySelector('nav ul');

    // Auth elements
    const accountElement = document.querySelector('.account');
    const accountText = document.getElementById('account-text');
    const accountSubtext = document.getElementById('account-subtext');
    const authModal = document.getElementById('auth-modal');
    const closeModal = document.querySelectorAll('.close');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const showSignup = document.getElementById('show-signup');
    const showLogin = document.getElementById('show-login');
    const loginBtn = document.getElementById('login-btn');
    const signupBtn = document.getElementById('signup-btn');

    // New elements
    const productModal = document.getElementById('product-modal');
    const cartModal = document.getElementById('cart-modal');
    const themeToggle = document.getElementById('theme-toggle');
    const productCards = document.querySelectorAll('.product-card');

    let cartItems = [];
    let wishlist = new Set();
    let currentUser = null;
    let darkMode = localStorage.getItem('darkMode') === 'true';

    // Load user and theme
    loadUser();
    if (darkMode) {
        document.body.classList.add('dark-mode');
        themeToggle.textContent = '☀️';
    }

    // Close modals
    closeModal.forEach(close => {
        close.addEventListener('click', function() {
            authModal.style.display = 'none';
            productModal.style.display = 'none';
            cartModal.style.display = 'none';
        });
    });

    window.addEventListener('click', function(event) {
        if (event.target === authModal) authModal.style.display = 'none';
        if (event.target === productModal) productModal.style.display = 'none';
        if (event.target === cartModal) cartModal.style.display = 'none';
    });

    // Load user from localStorage
    loadUser();

    // Mobile menu toggle
    mobileMenuToggle.addEventListener('click', function() {
        navUl.classList.toggle('show');
    });

    // Auth modal
    accountElement.addEventListener('click', function() {
        if (currentUser) {
            // Show user menu or logout
            const logout = confirm(`Logged in as ${currentUser.name}. Do you want to logout?`);
            if (logout) {
                logoutUser();
            }
        } else {
            authModal.style.display = 'block';
        }
    });

    closeModal.addEventListener('click', function() {
        authModal.style.display = 'none';
    });

    window.addEventListener('click', function(event) {
        if (event.target === authModal) {
            authModal.style.display = 'none';
        }
    });

    showSignup.addEventListener('click', function(e) {
        e.preventDefault();
        loginForm.style.display = 'none';
        signupForm.style.display = 'block';
    });

    showLogin.addEventListener('click', function(e) {
        e.preventDefault();
        signupForm.style.display = 'none';
        loginForm.style.display = 'block';
    });

    // Signup
    signupBtn.addEventListener('click', function() {
        const name = document.getElementById('signup-name').value.trim();
        const email = document.getElementById('signup-email').value.trim();
        const password = document.getElementById('signup-password').value;
        const confirmPassword = document.getElementById('signup-confirm-password').value;

        if (!name || !email || !password) {
            alert('Please fill all fields.');
            return;
        }

        if (password !== confirmPassword) {
            alert('Passwords do not match.');
            return;
        }

        if (password.length < 6) {
            alert('Password must be at least 6 characters.');
            return;
        }

        const users = JSON.parse(localStorage.getItem('amazonUsers') || '[]');
        if (users.find(u => u.email === email)) {
            alert('Email already registered.');
            return;
        }

        users.push({ name, email, password });
        localStorage.setItem('amazonUsers', JSON.stringify(users));
        localStorage.setItem('currentUser', JSON.stringify({ name, email }));

        currentUser = { name, email };
        updateUI();
        authModal.style.display = 'none';
        alert(`Welcome ${name}! Account created successfully.`);
    });

    // Login
    loginBtn.addEventListener('click', function() {
        const email = document.getElementById('login-email').value.trim();
        const password = document.getElementById('login-password').value;

        if (!email || !password) {
            alert('Please enter email and password.');
            return;
        }

        const users = JSON.parse(localStorage.getItem('amazonUsers') || '[]');
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            localStorage.setItem('currentUser', JSON.stringify({ name: user.name, email: user.email }));
            currentUser = { name: user.name, email: user.email };
            updateUI();
            authModal.style.display = 'none';
            alert(`Welcome back ${user.name}!`);
        } else {
            alert('Invalid email or password.');
        }
    });

    function loadUser() {
        const user = JSON.parse(localStorage.getItem('currentUser'));
        if (user) {
            currentUser = user;
            updateUI();
        }
    }

    function logoutUser() {
        localStorage.removeItem('currentUser');
        currentUser = null;
        updateUI();
        alert('Logged out successfully.');
    }

    function updateUI() {
        if (currentUser) {
            accountText.textContent = `Hello, ${currentUser.name}`;
            accountSubtext.textContent = 'Account & Lists';
        } else {
            accountText.textContent = 'Hello, Sign in';
            accountSubtext.textContent = 'Account & Lists';
        }
    }

    // Mobile menu toggle
    mobileMenuToggle.addEventListener('click', function() {
        navUl.classList.toggle('show');
    });

    // Product card clicks for details
    productCards.forEach(card => {
        card.addEventListener('click', function(e) {
            if (e.target.classList.contains('add-to-cart') || e.target.classList.contains('wishlist-btn')) return;
            showProductDetails(this);
        });
    });

    // Add to cart functionality
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (!currentUser) {
                alert('Please sign in to add items to cart.');
                authModal.style.display = 'block';
                return;
            }
            const productId = this.dataset.product;
            const productCard = this.closest('.product-card');
            const product = {
                id: productId,
                title: productCard.querySelector('h3').textContent,
                price: parseFloat(productCard.dataset.price),
                img: productCard.querySelector('img').src
            };
            addToCart(product);
        });
    });

    // Wishlist functionality
    wishlistButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (!currentUser) {
                alert('Please sign in to add to wishlist.');
                authModal.style.display = 'block';
                return;
            }
            const productId = this.dataset.product;
            if (wishlist.has(productId)) {
                wishlist.delete(productId);
                this.textContent = '🤍';
                this.classList.remove('active');
                alert('Removed from wishlist 💔');
            } else {
                wishlist.add(productId);
                this.textContent = '❤️';
                this.classList.add('active');
                animateWishlist(this);
                alert('Added to wishlist ❤️');
            }
        });
    });

    // Search functionality
    searchBtn.addEventListener('click', function() {
        const query = searchInput.value.trim().toLowerCase();
        const category = searchCategory.value;
        if (query) {
            searchProducts(query, category);
        } else {
            showAllProducts();
        }
    });

    // Allow search on Enter key
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchBtn.click();
        }
    });

    // Filter functionality
    function applyFilters() {
        const priceRange = priceFilter.value;
        const ratingRange = ratingFilter.value;
        const productCards = document.querySelectorAll('.product-card');

        productCards.forEach(card => {
            const price = parseFloat(card.dataset.price);
            const rating = parseInt(card.dataset.rating);
            let show = true;

            if (priceRange === 'under-50' && price >= 50) show = false;
            else if (priceRange === '50-100' && (price < 50 || price > 100)) show = false;
            else if (priceRange === 'over-100' && price <= 100) show = false;

            if (ratingRange === '4-plus' && rating < 4) show = false;
            else if (ratingRange === '3-plus' && rating < 3) show = false;

            card.style.display = show ? 'block' : 'none';
        });
    }

    priceFilter.addEventListener('change', applyFilters);
    ratingFilter.addEventListener('change', applyFilters);

    // Theme toggle
    themeToggle.addEventListener('click', function() {
        darkMode = !darkMode;
        document.body.classList.toggle('dark-mode');
        themeToggle.textContent = darkMode ? '☀️' : '🌙';
        localStorage.setItem('darkMode', darkMode);
    });

    // Cart click
    const cartElement = document.querySelector('.cart');
    cartElement.addEventListener('click', function() {
        if (!currentUser) {
            alert('Please sign in to view cart.');
            authModal.style.display = 'block';
            return;
        }
        showCart();
    });

    // Location selector (mock)
    const locationElement = document.querySelector('.location');
    locationElement.addEventListener('click', function() {
        alert('Location selector 📍');
    });

    // Language selector (mock)
    const languageElement = document.querySelector('.language');
    languageElement.addEventListener('click', function() {
        alert('Language selector 🌐');
    });

    // Account and returns (mock)
    const accountElement = document.querySelector('.account');
    accountElement.addEventListener('click', function() {
        alert('Account & Lists 👤');
    });

    const returnsElement = document.querySelector('.returns');
    returnsElement.addEventListener('click', function() {
        alert('Returns & Orders 📦');
    });

    // Cart click
    const cartElement = document.querySelector('.cart');
    cartElement.addEventListener('click', function() {
        if (!currentUser) {
            alert('Please sign in to view cart.');
            authModal.style.display = 'block';
            return;
        }
        alert(`Cart has ${cartItems} items 🛒`);
    });

    // Navigation links (mock)
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.textContent;
            alert(`Navigate to ${target} 🚀`);
            navUl.classList.remove('show');
        });
    });

    // Deal cards click
    const dealCards = document.querySelectorAll('.deal-card');
    dealCards.forEach(card => {
        card.addEventListener('click', function() {
            alert('Deal clicked 💰');
        });
    });

    // Category cards click
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = card.querySelector('p').textContent;
            alert(`Category: ${category} 📂`);
        });
    });

    // Animation functions
    function animateCart() {
        const cart = document.querySelector('.cart');
        cart.style.animation = 'bounce 0.5s';
        setTimeout(() => cart.style.animation = '', 500);
    }

    function animateWishlist(btn) {
        btn.style.animation = 'heartPulse 0.6s';
        setTimeout(() => btn.style.animation = '', 600);
    }

    // New functions
    function showProductDetails(card) {
        const img = card.querySelector('img').src;
        const title = card.querySelector('h3').textContent;
        const rating = card.querySelector('.rating').innerHTML;
        const price = card.querySelector('.price').textContent;
        const description = "This is a detailed description of the product. It includes features, specifications, and other relevant information that would help customers make an informed purchase decision.";

        document.getElementById('product-detail-img').src = img;
        document.getElementById('product-detail-title').textContent = title;
        document.getElementById('product-detail-rating').innerHTML = rating;
        document.getElementById('product-detail-price').textContent = price;
        document.getElementById('product-detail-description').textContent = description;

        productModal.style.display = 'block';
    }

    function addToCart(product) {
        const existing = cartItems.find(item => item.id === product.id);
        if (existing) {
            existing.quantity = (existing.quantity || 1) + 1;
        } else {
            product.quantity = 1;
            cartItems.push(product);
        }
        updateCartCount();
        animateCart();
        alert('Item added to cart! 🛒');
    }

    function updateCartCount() {
        const total = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);
        cartCount.textContent = total;
    }

    function showCart() {
        const cartItemsDiv = document.getElementById('cart-items');
        cartItemsDiv.innerHTML = '';

        if (cartItems.length === 0) {
            cartItemsDiv.innerHTML = '<p>Your cart is empty.</p>';
        } else {
            cartItems.forEach((item, index) => {
                const itemDiv = document.createElement('div');
                itemDiv.className = 'cart-item';
                itemDiv.innerHTML = `
                    <img src="${item.img}" alt="${item.title}">
                    <div class="cart-item-info">
                        <h4>${item.title}</h4>
                        <p>$${item.price} x ${item.quantity || 1}</p>
                    </div>
                    <button class="cart-item-remove" data-index="${index}">Remove</button>
                `;
                cartItemsDiv.appendChild(itemDiv);
            });

            // Add event listeners to remove buttons
            document.querySelectorAll('.cart-item-remove').forEach(btn => {
                btn.addEventListener('click', function() {
                    const index = this.dataset.index;
                    cartItems.splice(index, 1);
                    updateCartCount();
                    showCart();
                });
            });
        }

        const total = cartItems.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
        document.getElementById('cart-total').textContent = total.toFixed(2);

        // Checkout button
        document.getElementById('checkout-btn').onclick = function() {
            if (cartItems.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            alert(`Checkout successful! Total: $${total.toFixed(2)} 🎉`);
            cartItems = [];
            updateCartCount();
            cartModal.style.display = 'none';
        };

        cartModal.style.display = 'block';
    }

    function searchProducts(query, category) {
        const productCards = document.querySelectorAll('.product-card');
        let found = false;

        productCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const show = title.includes(query) && (category === 'All' || card.dataset.category === category);
            card.style.display = show ? 'block' : 'none';
            if (show) found = true;
        });

        if (!found) {
            alert(`No products found for "${query}" in ${category}. Showing all products.`);
            showAllProducts();
        }
    }

    function showAllProducts() {
        document.querySelectorAll('.product-card').forEach(card => {
            card.style.display = 'block';
        });
    }

    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes bounce {
            0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
            40% { transform: translateY(-10px); }
            60% { transform: translateY(-5px); }
        }
        @keyframes heartPulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.2); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(style);