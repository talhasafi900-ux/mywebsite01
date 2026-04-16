        // User & Wishlist Setup
        let isAuthenticated = false;

        // Modal Controls
        function openAuthModal(e) {
            if(e) e.preventDefault();
            if(isAuthenticated) {
                openAccountView('profile');
            } else {
                document.getElementById('authModal').classList.add('active');
            }
        }
        function closeAuthModal() {
            document.getElementById('authModal').classList.remove('active');
        }
        function switchAuthTab(tab) {
            document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
            document.getElementById('tab-' + tab).classList.add('active');
            document.getElementById('form-' + tab).classList.add('active');
        }
        function handleAuth(e, type) {
            e.preventDefault();
            isAuthenticated = true;
            closeAuthModal();
            alert((type === 'login' ? 'Logged in' : 'Registered') + ' successfully!');
            openAccountView('profile');
        }
        function logout() {
            isAuthenticated = false;
            alert('Logged out safely.');
            goHome();
        }

        // Account Views
        function hideAllViews() {
            ['homeView', 'checkoutView', 'successView', 'accountView', 'aboutView', 'contactView'].forEach(id => {
                const el = document.getElementById(id);
                if(el) el.style.display = 'none';
            });
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function openShop() {
            goHome();
            setTimeout(() => {
                document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
            }, 100);
        }

        function openAbout() {
            hideAllViews();
            document.getElementById('aboutView').style.display = 'block';
        }

        function openContact() {
            hideAllViews();
            document.getElementById('contactView').style.display = 'block';
        }

        function openAccountView(tab = 'profile', e = null) {
            if(e) e.preventDefault();
            if(!isAuthenticated && tab !== 'wishlist') {
                openAuthModal();
                return;
            }
            
            hideAllViews();
            document.getElementById('accountView').style.display = 'block';
            
            switchAccountTab(tab);
        }

        function switchAccountTab(tabId) {
            document.querySelectorAll('.account-menu-item').forEach(m => m.classList.remove('active'));
            document.querySelectorAll('.account-section').forEach(s => s.classList.remove('active'));
            
            // Find appropriate menu item by reading text or id
            document.querySelectorAll('.account-menu-item').forEach(m => {
                if(m.innerText.toLowerCase().includes(tabId)) {
                    m.classList.add('active');
                }
            });
            if(tabId === 'wishlist') {
                document.getElementById('wishlistTabBtn').classList.add('active');
            }
            
            document.getElementById(tabId + '-tab').classList.add('active');

            if(tabId === 'orders') renderOrders();
            if(tabId === 'addresses') renderAddresses();
            if(tabId === 'wishlist') renderWishlistAccount();
        }

        function renderOrders() {
            const orders = [
                { id: "MALAK-54210", date: "April 10, 2026", total: "Rs 450,000", status: "pending", items: 1 },
                { id: "MALAK-09823", date: "April 02, 2026", total: "Rs 120,500", status: "shipped", items: 2 },
                { id: "MALAK-90124", date: "March 15, 2026", total: "Rs 38,000", status: "delivered", items: 1 }
            ];
            
            const html = orders.map(o => `
                <div class="order-card">
                    <div class="order-header">
                        <div>
                            <div style="font-weight: 700; color: var(--primary);">#${o.id}</div>
                            <div style="font-size: 0.9rem; color: var(--text-muted);">${o.date} | ${o.items} Item(s)</div>
                        </div>
                        <div style="text-align: right;">
                            <div style="margin-bottom: 0.5rem;"><span class="status-badge status-${o.status}">${o.status}</span></div>
                            <div style="font-weight: 700;">${o.total}</div>
                        </div>
                    </div>
                    <div style="display: flex; gap: 1rem; align-items: center;">
                        <button class="btn" style="padding: 0.4rem 1rem; font-size: 0.8rem; background: var(--surface); border: 1px solid var(--border);">View Details</button>
                        ${o.status === "delivered" ? `<a href="#" style="color: var(--primary); font-size: 0.9rem; text-decoration: none;">Write a Review</a>` : ''}
                    </div>
                </div>
            `).join('');
            document.getElementById('ordersList').innerHTML = html;
        }

        function renderAddresses() {
            const addrs = [
                { type: "Home", default: true, name: "Ali Khan", phone: "0300 1234567", text: "House 123, Street 4, Phase 2, DHA, Lahore, Punjab, 54000" },
                { type: "Office", default: false, name: "Ali Khan", phone: "0321 7654321", text: "Floor 3, Tech Tower, Gulberg III, Lahore, Punjab, 54600" }
            ];

            const html = addrs.map(a => `
                <div class="address-card">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                        <div style="font-weight: 700; font-size: 1.1rem; color: var(--text-light);">
                            <i class="${a.type==='Home' ? 'fa-solid fa-house' : 'fa-solid fa-building'}" style="margin-right: 0.5rem; color: var(--primary);"></i> ${a.type} 
                            ${a.default ? `<span style="font-size: 0.7rem; background: rgba(255, 69, 0, 0.2); padding: 0.2rem 0.5rem; border-radius: 4px; margin-left: 0.5rem; color: var(--primary);">Default</span>` : ''}
                        </div>
                        <div style="display: flex; gap: 1rem; font-size: 0.9rem;">
                            <a href="#" style="color: var(--text-muted); text-decoration: none;">Edit</a>
                            <a href="#" style="color: #ff5252; text-decoration: none;">Delete</a>
                        </div>
                    </div>
                    <div style="color: var(--text-muted); font-size: 0.95rem;">
                        <div style="margin-bottom: 0.3rem;"><strong>${a.name}</strong> (${a.phone})</div>
                        <div>${a.text}</div>
                    </div>
                </div>
            `).join('');
            document.getElementById('addressList').innerHTML = html;
        }

        // Toggle wishlist items properly
        function toggleWishlist(productId, btnElement) {
            const idx = wishlist.indexOf(productId);
            if(idx > -1) {
                wishlist.splice(idx, 1);
            } else {
                wishlist.push(productId);
            }
            updateWishlistBadge();
            
            // Re-render UI elements
            if(document.getElementById('accountView').style.display === 'block' && document.getElementById('wishlist-tab').classList.contains('active')) {
                renderWishlistAccount();
            }
            
            // In case we're on the shop screen, update the product grid
            if(document.getElementById('homeView').style.display === 'block') {
                renderProducts(); // Re-render to strictly synchronize heart icons
            }
        }
        
        function updateWishlistBadge() {
            const wBadge = document.getElementById('wishlistBadge');
            wBadge.innerText = wishlist.length;
            wBadge.style.display = wishlist.length > 0 ? 'inline-block' : 'none';
        }

        function renderWishlistAccount() {
            const grid = document.getElementById('wishlistGrid');
            const emptyMsg = document.getElementById('emptyWishlistMsg');

            if(wishlist.length === 0) {
                grid.innerHTML = '';
                emptyMsg.style.display = 'block';
                return;
            }

            emptyMsg.style.display = 'none';
            grid.innerHTML = wishlist.map(id => {
                const p = products.find(p => p.id === id);
                if(!p) return '';
                return `
                    <div class="product-card" style="box-shadow: none;">
                        <span class="wishlist-btn" onclick="toggleWishlist(${p.id}, this)">
                            <i class="fa-solid fa-heart" style="color: var(--primary);"></i>
                        </span>
                        <div class="product-img">
                            <img src="${p.img}" alt="${p.name}">
                        </div>
                        <div class="product-info">
                            <div class="product-cat">${p.brand} | ${p.cat}</div>
                            <h3 class="product-title">${p.name}</h3>
                            <div class="product-price">
                                <span>${formatPrice(p.price)}</span>
                            </div>
                            <button class="btn" style="width: 100%; margin-top: 1rem; font-size: 0.9rem; padding: 0.5rem;" onclick="addToCart(${p.id}, event)">Move to Cart</button>
                        </div>
                    </div>
                `;
            }).join('');
        }

        window.onclick = function(e) {
            if(e.target === document.getElementById('authModal')) {
                closeAuthModal();
            }
        }

        const products = [
            { id: 1, name: "iPhone 15 Pro Max", price: 450000, originalPrice: 480000, img: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=500&q=80", cat: "Smartphones", brand: "Apple", inStock: true, date: "2026-04-10", pop: 100 },
            { id: 2, name: "Samsung Galaxy S24 Ultra", price: 380000, originalPrice: 400000, img: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=500&q=80", cat: "Smartphones", brand: "Samsung", inStock: true, date: "2026-04-05", pop: 95 },
            { id: 3, name: "Google Pixel 8 Pro", price: 280000, originalPrice: 310000, img: "https://images.unsplash.com/photo-1598327105666-5b89351cb31b?auto=format&fit=crop&w=500&q=80", cat: "Smartphones", brand: "Google", inStock: false, date: "2026-03-20", pop: 85 },
            { id: 4, name: "OnePlus 12", price: 230000, originalPrice: 250000, img: "https://images.unsplash.com/photo-1541560052-5e137f229371?auto=format&fit=crop&w=500&q=80", cat: "Smartphones", brand: "OnePlus", inStock: true, date: "2026-04-12", pop: 90 },
            { id: 5, name: "Xiaomi 14 Pro", price: 210000, originalPrice: 240000, img: "https://images.unsplash.com/photo-1598327105666-5b89351cb31b?auto=format&fit=crop&w=500&q=80", cat: "Smartphones", brand: "Xiaomi", inStock: true, date: "2026-02-15", pop: 70 },
            { id: 6, name: "Sony Xperia 1 V", price: 300000, originalPrice: 330000, img: "https://images.unsplash.com/photo-1541560052-5e137f229371?auto=format&fit=crop&w=500&q=80", cat: "Smartphones", brand: "Sony", inStock: false, date: "2026-01-10", pop: 60 },
            { id: 7, name: "Apple AirPods Pro 2", price: 75000, originalPrice: 85000, img: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=500&q=80", cat: "Audio", brand: "Apple", inStock: true, date: "2026-03-30", pop: 110 },
            { id: 8, name: "Samsung Galaxy Buds 2 Pro", price: 45000, originalPrice: 55000, img: "https://images.unsplash.com/photo-1606220838315-056192d5e92b?auto=format&fit=crop&w=500&q=80", cat: "Audio", brand: "Samsung", inStock: true, date: "2026-02-28", pop: 80 },
            { id: 9, name: "Apple Watch Ultra 2", price: 240000, originalPrice: 260000, img: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=500&q=80", cat: "Wearables", brand: "Apple", inStock: true, date: "2026-04-01", pop: 105 },
            { id: 10, name: "Samsung Galaxy Watch 6", price: 95000, originalPrice: 110000, img: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=500&q=80", cat: "Wearables", brand: "Samsung", inStock: true, date: "2026-03-10", pop: 85 }
        ];

        let cart = []; // Array of { id: Number, qty: Number }
        let wishlist = [];
        let discountPercent = 0;
        const SHIPPING_FEE = 1500;

        function openCart(e) {
            if(e) e.preventDefault();
            document.getElementById('cartOverlay').classList.add('active');
            document.getElementById('cartDrawer').classList.add('active');
            renderCart();
        }

        function closeCart() {
            document.getElementById('cartOverlay').classList.remove('active');
            document.getElementById('cartDrawer').classList.remove('active');
        }

        function updateCartBadge() {
            const cb = document.getElementById('cartBadge');
            const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
            cb.innerText = totalQty;
            cb.style.display = totalQty > 0 ? 'inline-block' : 'none';
        }

        function addToCart(productId, event) {
            const existingItem = cart.find(item => item.id === productId);
            if (existingItem) {
                existingItem.qty += 1;
            } else {
                cart.push({ id: productId, qty: 1 });
            }
            
            updateCartBadge();
            
            const btn = event.target;
            const originalText = btn.innerText;
            btn.innerText = 'Added!';
            btn.style.background = '#4CAF50';
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.background = 'var(--primary)';
                openCart(); // Auto open drawer to inform user
            }, 1000);
        }

        function updateCartQty(productId, delta) {
            const item = cart.find(i => i.id === productId);
            if(item) {
                item.qty += delta;
                if(item.qty <= 0) {
                    removeFromCart(productId);
                } else {
                    updateCartBadge();
                    renderCart();
                }
            }
        }

        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            updateCartBadge();
            renderCart();
        }

        function applyPromo() {
            const val = document.getElementById('promoInput').value.trim().toUpperCase();
            // Simple mockup promo code
            if(val === 'MALAK10') {
                discountPercent = 10;
                alert('10% Discount Applied!');
            } else {
                discountPercent = 0;
                alert('Invalid Promo Code');
            }
            renderCart();
        }

        function renderCart() {
            const container = document.getElementById('cartItemsList');
            if(cart.length === 0) {
                container.innerHTML = '<div style="text-align: center; color: var(--text-muted); margin-top: 2rem;">Your cart is empty.</div>';
                document.getElementById('cartSubtotal').innerText = 'Rs 0';
                document.getElementById('cartShipping').innerText = 'Rs 0';
                document.getElementById('cartTotal').innerText = 'Rs 0';
                document.getElementById('discountRow').style.display = 'none';
                return;
            }

            let subtotal = 0;
            container.innerHTML = cart.map(cartItem => {
                const product = products.find(p => p.id === cartItem.id);
                const lineTotal = product.price * cartItem.qty;
                subtotal += lineTotal;

                return `
                    <div class="cart-item">
                        <img src="${product.img}" alt="${product.name}" class="cart-item-img">
                        <div class="cart-item-details">
                            <div class="cart-item-title">${product.name}</div>
                            <div class="cart-item-variant">${product.cat} | ${product.brand}</div>
                            <div class="cart-item-price">${formatPrice(product.price)}</div>
                            <div class="cart-item-actions">
                                <div class="qty-controls">
                                    <button class="qty-btn" onclick="updateCartQty(${product.id}, -1)">-</button>
                                    <input type="text" class="qty-input" value="${cartItem.qty}" readonly>
                                    <button class="qty-btn" onclick="updateCartQty(${product.id}, 1)">+</button>
                                </div>
                                <button class="remove-btn" onclick="removeFromCart(${product.id})">Remove</button>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');

            document.getElementById('cartSubtotal').innerText = formatPrice(subtotal);
            
            let shipping = SHIPPING_FEE;
            document.getElementById('cartShipping').innerText = formatPrice(shipping);

            let discount = 0;
            if(discountPercent > 0) {
                discount = (subtotal * discountPercent) / 100;
                document.getElementById('discountRow').style.display = 'flex';
                document.getElementById('cartDiscount').innerText = '- ' + formatPrice(discount);
            } else {
                document.getElementById('discountRow').style.display = 'none';
            }

            const total = subtotal + shipping - discount;
            document.getElementById('cartTotal').innerText = formatPrice(total);
        }

        // Hero Slider Logic
        const slides = document.querySelectorAll('.slide');
        let currentSlide = 0;

        function nextSlide() {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }

        setInterval(nextSlide, 5000);

        // Countdown Timer Logic
        const targetDate = new Date();
        targetDate.setDate(targetDate.getDate() + 3); // Offer ends in 3 days
        
        function updateCountdown() {
            const now = new Date().getTime();
            const distance = targetDate - now;

            if (distance < 0) return;

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            document.getElementById('cd-days').innerText = days.toString().padStart(2, '0');
            document.getElementById('cd-hours').innerText = hours.toString().padStart(2, '0');
            document.getElementById('cd-mins').innerText = minutes.toString().padStart(2, '0');
            document.getElementById('cd-secs').innerText = seconds.toString().padStart(2, '0');
        }

        setInterval(updateCountdown, 1000);
        updateCountdown();

        function formatPrice(price) {
            return new Intl.NumberFormat('en-PK', { style: 'currency', currency: 'PKR', maximumFractionDigits: 0 }).format(price);
        }

        let currentPage = 1;
        const itemsPerPage = 6;
        let filteredProducts = [...products];

        function renderProducts() {
            const grid = document.getElementById('productGrid');
            const start = 0;
            const end = currentPage * itemsPerPage;
            const productsToRender = filteredProducts.slice(start, end);

            document.getElementById('productCount').innerText = filteredProducts.length;

            let htmlString = productsToRender.map(product => {
                const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
                const isWished = wishlist.includes(product.id);
                const stockLabel = product.inStock ? '' : '<div style="position:absolute; top: 50%; left: 50%; transform:translate(-50%, -50%); background:rgba(0,0,0,0.8); padding:0.5rem 1rem; color:#fff; border-radius:4px; font-weight:bold; z-index:15;">Out of Stock</div>';

                return `
                <div class="product-card" style="opacity: ${product.inStock ? '1' : '0.6'}">
                    ${stockLabel}
                    <div class="discount-badge">-${discount}% OFF</div>
                    <div class="wishlist-toggle ${isWished ? 'active' : ''}" onclick="toggleWishlist(${product.id}, this)">
                        <i class="${isWished ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                    </div>
                    <img src="${product.img}" alt="${product.name}" class="product-img">
                    <div class="product-info">
                        <div style="font-size:0.8rem; color:var(--primary); margin-bottom:0.3rem">${product.cat}</div>
                        <h3 class="product-title" title="${product.name}">${product.name}</h3>
                        <div class="price-container">
                            <span class="product-price">${formatPrice(product.price)}</span>
                            <span class="product-original-price">${formatPrice(product.originalPrice)}</span>
                        </div>
                        <button class="btn" onclick="addToCart(${product.id}, event)" style="width: 100%; font-size: 1.2rem; padding: 0.5rem; ${!product.inStock ? 'pointer-events: none; background: #555;' : ''}">${product.inStock ? 'Add to Cart' : 'Sold Out'}</button>
                    </div>
                </div>
                `;
            }).join('');
            
            if (productsToRender.length === 0) {
            	htmlString = '<div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--text-muted);">No products match your filters.</div>';
            }

            grid.innerHTML = htmlString;

            // Hide load more button if all shown
            const loadMoreSection = document.getElementById('loadMoreSection');
            if(loadMoreSection) {
            	loadMoreSection.style.display = (end >= filteredProducts.length) ? 'none' : 'block';
            }
        }

        document.getElementById('loadMoreBtn').addEventListener('click', () => {
            currentPage++;
            renderProducts();
        });

        function applyFiltersAndSort() {
            // Get filter values
            const query = document.getElementById('searchInput').value.toLowerCase();
            const selectedCats = Array.from(document.querySelectorAll('.filter-cat:checked')).map(cb => cb.value);
            const selectedBrands = Array.from(document.querySelectorAll('.filter-brand:checked')).map(cb => cb.value);
            const inStockOnly = document.getElementById('inStockToggle').checked;
            
            // Filter
            filteredProducts = products.filter(p => {
                if(query && !p.name.toLowerCase().includes(query) && !p.brand.toLowerCase().includes(query)) return false;
                if(selectedCats.length > 0 && !selectedCats.includes(p.cat)) return false;
                if(selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false;
                if(inStockOnly && !p.inStock) return false;
                return true;
            });

            // Sort
            const sortVal = document.getElementById('sortSelect').value;
            if(sortVal === 'price-asc') {
                filteredProducts.sort((a,b) => a.price - b.price);
            } else if(sortVal === 'price-desc') {
                filteredProducts.sort((a,b) => b.price - a.price);
            } else if(sortVal === 'popular') {
                filteredProducts.sort((a,b) => b.pop - a.pop);
            } else {
                // newest
                filteredProducts.sort((a,b) => new Date(b.date) - new Date(a.date));
            }

            currentPage = 1;
            renderProducts();
        }

        // Live Search Logic
        const searchInput = document.getElementById('searchInput');
        const searchSuggestions = document.getElementById('searchSuggestions');

        searchInput.addEventListener('input', (e) => {
            const val = e.target.value.toLowerCase().trim();
            if(val.length < 2) {
                searchSuggestions.classList.remove('active');
                return;
            }
            
            const matches = products.filter(p => p.name.toLowerCase().includes(val) || p.brand.toLowerCase().includes(val)).slice(0, 5);
            
            if(matches.length > 0) {
                searchSuggestions.innerHTML = matches.map(m => `
                    <div class="suggestion-item" onclick="executeSearch('${m.name}')">
                        <img src="${m.img}" alt="${m.name}" class="suggestion-img">
                        <div>
                            <div style="font-size: 0.9rem; font-weight: 600;">${m.name}</div>
                            <div style="font-size: 0.8rem; color: var(--primary);">${formatPrice(m.price)}</div>
                        </div>
                    </div>
                `).join('');
                searchSuggestions.classList.add('active');
            } else {
                searchSuggestions.innerHTML = '<div style="padding: 1rem; color: var(--text-muted); text-align: center;">No products found</div>';
                searchSuggestions.classList.add('active');
            }
        });

        searchInput.addEventListener('keyup', (e) => {
            if(e.key === 'Enter') {
                executeSearch(searchInput.value);
            }
        });

        function executeSearch(query) {
            searchInput.value = query;
            searchSuggestions.classList.remove('active');
            openShop();
            applyFiltersAndSort();
        }

        // Hide suggestions when clicking outside
        document.addEventListener('click', (e) => {
            if(!e.target.closest('.search-container')) {
                const sugg = document.getElementById('searchSuggestions');
                if(sugg) sugg.classList.remove('active');
            }
        });

        // Initialize setup
        document.querySelectorAll('input[type="checkbox"], select').forEach(el => {
            el.addEventListener('change', applyFiltersAndSort);
        });

        applyFiltersAndSort();

        // -------------------------
        // CHECKOUT & NAVIGATION LOGIC
        // -------------------------
        function startCheckout() {
            if (cart.length === 0) {
                alert("Your cart is empty. Please add items before checking out.");
                return;
            }
            closeCart();
            hideAllViews();
            document.getElementById('checkoutView').style.display = 'block';
            renderCheckoutSidebar();
        }

        function goHome(clearCartAfterSuccess = false) {
            if(clearCartAfterSuccess) {
                cart = [];
                discountPercent = 0;
                document.getElementById('promoInput').value = '';
                updateCartBadge();
            }
            hideAllViews();
            document.getElementById('homeView').style.display = 'block';
        }

        function renderCheckoutSidebar() {
            let subtotal = 0;
            const coItems = document.getElementById('checkoutItemsList');
            coItems.innerHTML = cart.map(cartItem => {
                const product = products.find(p => p.id === cartItem.id);
                const lineTotal = product.price * cartItem.qty;
                subtotal += lineTotal;
                return `
                    <div class="checkout-item">
                        <span style="flex-grow: 1; padding-right: 1rem;">${cartItem.qty}x ${product.name}</span>
                        <span style="font-weight: 700;">${formatPrice(lineTotal)}</span>
                    </div>
                `;
            }).join('');

            document.getElementById('coSubtotal').innerText = formatPrice(subtotal);
            document.getElementById('coShipping').innerText = formatPrice(SHIPPING_FEE);
            
            let discount = 0;
            if(discountPercent > 0) {
                discount = (subtotal * discountPercent) / 100;
                document.getElementById('coDiscountRow').style.display = 'flex';
                document.getElementById('coDiscount').innerText = '- ' + formatPrice(discount);
            } else {
                document.getElementById('coDiscountRow').style.display = 'none';
            }

            const total = subtotal + SHIPPING_FEE - discount;
            document.getElementById('coTotal').innerText = formatPrice(total);
        }

        function togglePaymentDetails() {
            const val = document.querySelector('input[name="payment"]:checked').value;
            const cardBox = document.getElementById('cardDetails');
            const mobileBox = document.getElementById('mobileWalletDetails');
            
            cardBox.style.display = (val === 'card') ? 'block' : 'none';
            mobileBox.style.display = (val === 'mobile') ? 'block' : 'none';
        }

        /* Prevent default submit and show success screen */
        function handleCheckout(e) {
            e.preventDefault();
            hideAllViews();
            document.getElementById('successView').style.display = 'block';
            
            // Generate dummy order ID 
            const randId = Math.floor(Math.random() * 900000) + 100000;
            document.getElementById('orderNumberSpan').innerText = '#MALAK-' + randId;
            
            // clear form silently
            document.getElementById('checkoutForm').reset();
            togglePaymentDetails(); // sets form back tracking original UI state based on checked radio
        }

        // -------------------------
        // MOBILE MENU (RESPONSIVE)
        // -------------------------
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const mobileMenu = document.getElementById('mobileMenu');
        const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
        const mobileMenuCloseBtn = document.getElementById('mobileMenuCloseBtn');
        const mobileMenuContent = document.getElementById('mobileMenuContent');

        const navbar = document.querySelector('.navbar');
        const navActions = document.querySelector('.nav-actions');
        const navLinks = document.querySelector('.nav-links');
        const searchContainer = document.querySelector('.search-container');

        function openMobileMenu() {
            if(!mobileMenu || !mobileMenuContent) return;
            if(navLinks && !mobileMenuContent.contains(navLinks)) mobileMenuContent.appendChild(navLinks);
            if(searchContainer && !mobileMenuContent.contains(searchContainer)) mobileMenuContent.insertBefore(searchContainer, mobileMenuContent.firstChild);

            mobileMenu.classList.add('active');
            if(mobileMenuOverlay) mobileMenuOverlay.classList.add('active');
            document.body.classList.add('mobile-menu-open');
            mobileMenu.setAttribute('aria-hidden', 'false');
        }

        function closeMobileMenu() {
            if(mobileMenu) {
                mobileMenu.classList.remove('active');
                mobileMenu.setAttribute('aria-hidden', 'true');
            }
            if(mobileMenuOverlay) mobileMenuOverlay.classList.remove('active');
            document.body.classList.remove('mobile-menu-open');

            const sugg = document.getElementById('searchSuggestions');
            if(sugg) sugg.classList.remove('active');

            if(navbar && navActions) {
                if(searchContainer && !navbar.contains(searchContainer)) navbar.insertBefore(searchContainer, navActions);
                if(navLinks && !navbar.contains(navLinks)) navbar.insertBefore(navLinks, navActions);
            }
        }

        function toggleMobileMenu() {
            if(mobileMenu && mobileMenu.classList.contains('active')) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        }

        if(mobileMenuBtn) {
            mobileMenuBtn.addEventListener('click', (e) => {
                e.preventDefault();
                toggleMobileMenu();
            });
        }

        if(mobileMenuCloseBtn) {
            mobileMenuCloseBtn.addEventListener('click', (e) => {
                e.preventDefault();
                closeMobileMenu();
            });
        }

        if(mobileMenuOverlay) {
            mobileMenuOverlay.addEventListener('click', closeMobileMenu);
        }

        if(mobileMenu) {
            mobileMenu.addEventListener('click', (e) => {
                if(e.target.closest('a')) closeMobileMenu();
            });
        }

        document.addEventListener('keydown', (e) => {
            if(e.key === 'Escape' && mobileMenu && mobileMenu.classList.contains('active')) {
                closeMobileMenu();
            }
        });

        const mobileMq = window.matchMedia('(max-width: 900px)');
        const syncMobileMenuForViewport = () => {
            if(!mobileMq.matches) {
                closeMobileMenu();
            }
        };
        if(mobileMq.addEventListener) mobileMq.addEventListener('change', syncMobileMenuForViewport);
        else mobileMq.addListener(syncMobileMenuForViewport);
