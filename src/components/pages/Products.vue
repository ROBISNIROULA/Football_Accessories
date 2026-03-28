<template>
  <div class="products-page">
    <!-- Navbar -->
    <header class="navbar">
      <div class="nav-inner">
        <router-link to="/home" class="brand">⚽ PitchPerfect</router-link>
        <div class="search-wrap">
          <input v-model="searchQuery" type="text" placeholder="Search products..." class="search-inp" @input="currentPage = 1" />
          <span class="search-icon">🔍</span>
        </div>
        <div class="nav-icons">
          <router-link to="/cart" class="nav-icon">
            🛒 <span v-if="cartCount > 0" class="badge">{{ cartCount }}</span>
          </router-link>
          <router-link to="/orders" class="nav-icon">📋</router-link>
        </div>
      </div>
    </header>

    <div class="content">
      <!-- Sidebar Filters -->
      <aside class="sidebar">
        <div class="filter-card">
          <h3>Filters</h3>
          <div class="filter-group">
            <label class="filter-label">Price up to</label>
            <input v-model="maxPrice" type="range" min="0" max="500" step="10" class="slider" @input="currentPage = 1" />
            <div class="price-range"><span>$0</span><span>${{ maxPrice }}</span></div>
          </div>
          <div class="filter-group">
            <label class="filter-label">Min Rating</label>
            <div class="rating-btns">
              <button v-for="r in [4,3,2,1]" :key="r" @click="toggleRating(r)" class="rating-btn" :class="{ active: minRating === r }">
                {{ '★'.repeat(r) }}{{ '☆'.repeat(5-r) }} +
              </button>
            </div>
          </div>
          <button @click="clearFilters" class="clear-btn">Clear All</button>
        </div>
      </aside>

      <!-- Main -->
      <main class="main-area">
        <!-- Category tabs -->
        <div class="categories">
          <button v-for="cat in categories" :key="cat.id" @click="selectCat(cat.id)" class="cat-btn" :class="{ active: selectedCat === cat.id }">
            {{ cat.icon }} {{ cat.name }}
            <span v-if="cat.count > 0" class="cat-count">{{ cat.count }}</span>
          </button>
        </div>

        <!-- Products header -->
        <div class="products-head">
          <h2>{{ catLabel }} <span class="result-count">({{ filtered.length }})</span></h2>
          <select v-model="sortBy" @change="currentPage = 1" class="sort-sel">
            <option value="featured">Featured</option>
            <option value="newest">Newest</option>
            <option value="price-low">Price: Low → High</option>
            <option value="price-high">Price: High → Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        <!-- Grid -->
        <div v-if="paginated.length > 0" class="grid">
          <div v-for="product in paginated" :key="product.id" class="product-card">
            <div class="card-img" @click="quickView(product)">
              <img :src="product.image" :alt="product.name" @error="imgFallback" />
              <div class="badges">
                <span v-if="product.isNew" class="badge-new">NEW</span>
                <span v-if="product.isBestSeller" class="badge-hot">🔥</span>
                <span v-if="product.discount" class="badge-disc">-{{ product.discount }}%</span>
              </div>
              <button class="quick-view-btn" @click.stop="quickView(product)">Quick View</button>
            </div>
            <div class="card-body">
              <span class="cat-tag">{{ product.categoryName }}</span>
              <h4 class="prod-name">{{ product.name }}</h4>
              <div class="rating">
                <span>{{ '★'.repeat(Math.floor(product.rating || 0)) }}{{ '☆'.repeat(5 - Math.floor(product.rating || 0)) }}</span>
                <span class="rating-val">{{ (product.rating || 0).toFixed(1) }}</span>
                <span class="reviews">({{ product.reviews }})</span>
              </div>
              <div class="price-row">
                <span class="price">${{ product.price.toFixed(2) }}</span>
                <span v-if="product.originalPrice" class="orig-price">${{ product.originalPrice.toFixed(2) }}</span>
              </div>
              <div class="card-actions">
                <button class="cart-btn" @click="addToCart(product)" :disabled="product.inCart">
                  {{ product.inCart ? '✓ Added' : '🛒 Add to Cart' }}
                </button>
                <button class="wish-btn" @click="toggleWishlist(product)" :class="{ active: product.inWishlist }">
                  {{ product.inWishlist ? '❤️' : '🤍' }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div v-else class="no-results">
          <template v-if="allProducts.length === 0">
            <p>🏪 No products available yet</p>
            <small>The admin hasn't added any products yet. Check back soon!</small>
          </template>
          <template v-else>
            <p>😕 No products match your filters</p>
            <button @click="clearFilters" class="clear-btn">Reset Filters</button>
          </template>
        </div>

        <!-- Pagination -->
        <div v-if="totalPages > 1" class="pagination">
          <button @click="currentPage--" :disabled="currentPage === 1" class="page-btn">← Prev</button>
          <button v-for="n in totalPages" :key="n" @click="currentPage = n" class="page-num" :class="{ active: currentPage === n }">{{ n }}</button>
          <button @click="currentPage++" :disabled="currentPage === totalPages" class="page-btn">Next →</button>
        </div>
      </main>
    </div>

    <!-- Quick View Modal -->
    <div v-if="showModal" class="modal-overlay" @click.self="showModal = false">
      <div class="modal" v-if="modalProduct">
        <button class="modal-close" @click="showModal = false">✕</button>
        <div class="modal-body">
          <img :src="modalProduct.image" :alt="modalProduct.name" class="modal-img" @error="imgFallback" />
          <div class="modal-info">
            <span class="cat-tag">{{ modalProduct.categoryName }}</span>
            <h2>{{ modalProduct.name }}</h2>
            <div class="rating">
              <span>{{ '★'.repeat(Math.floor(modalProduct.rating || 0)) }}</span>
              <span class="rating-val">{{ (modalProduct.rating || 0).toFixed(1) }}</span>
              <span class="reviews">({{ modalProduct.reviews }} reviews)</span>
            </div>
            <p class="modal-desc">{{ modalProduct.description }}</p>
            <div class="price-row">
              <span class="price">${{ modalProduct.price.toFixed(2) }}</span>
              <span v-if="modalProduct.originalPrice" class="orig-price">${{ modalProduct.originalPrice.toFixed(2) }}</span>
            </div>
            <div class="modal-actions">
              <div class="qty-ctrl">
                <button @click="qty > 1 && qty--">−</button>
                <span>{{ qty }}</span>
                <button @click="qty++">+</button>
              </div>
              <button class="cart-btn" @click="addToCartQty(modalProduct)">🛒 Add to Cart</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Cart Toast -->
    <div v-if="toastVisible" class="toast">
      ✅ {{ toastMsg }}
      <router-link to="/cart" class="toast-link">View Cart →</router-link>
    </div>

    <!-- ════════════════════════════════════════════
         FOOTER
    ════════════════════════════════════════════ -->
    <footer class="site-footer">

      <!-- Floating orb decorations -->
      <div class="footer-orb footer-orb-1"></div>
      <div class="footer-orb footer-orb-2"></div>
      <div class="footer-orb footer-orb-3"></div>

      <!-- Hero banner -->
      <div class="footer-hero">
        <div class="fh-eyebrow">
          <span class="fh-dot"></span> New arrivals every week
          <span class="fh-dot"></span>
        </div>
        <h2 class="fh-headline">
          <span class="fh-line1">Gear Up.</span>
          <span class="fh-line2">Show Up.</span>
          <span class="fh-line3">Win.</span>
        </h2>
        <p class="fh-sub">The pitch doesn't wait — neither should you. Every product, built for players who mean it.</p>
        <router-link :to="{ name: 'Cart' }" class="fh-cta">
          <span>Shop the Collection</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </router-link>
      </div>

      <!-- Scrolling ticker -->
      <div class="ticker-wrap" aria-hidden="true">
        <div class="ticker-track">
          <span class="ticker-item">⚽ FREE SHIPPING OVER $50</span>
          <span class="ticker-sep">✦</span>
          <span class="ticker-item">🔥 PRO GEAR, PLAYER PRICES</span>
          <span class="ticker-sep">✦</span>
          <span class="ticker-item">⚡ FAST DELIVERY WORLDWIDE</span>
          <span class="ticker-sep">✦</span>
          <span class="ticker-item">🏆 TRUSTED BY 10,000+ PLAYERS</span>
          <span class="ticker-sep">✦</span>
          <span class="ticker-item">🎽 NEW JERSEYS JUST DROPPED</span>
          <span class="ticker-sep">✦</span>
          <span class="ticker-item">⚽ FREE SHIPPING OVER $50</span>
          <span class="ticker-sep">✦</span>
          <span class="ticker-item">🔥 PRO GEAR, PLAYER PRICES</span>
          <span class="ticker-sep">✦</span>
          <span class="ticker-item">⚡ FAST DELIVERY WORLDWIDE</span>
          <span class="ticker-sep">✦</span>
          <span class="ticker-item">🏆 TRUSTED BY 10,000+ PLAYERS</span>
          <span class="ticker-sep">✦</span>
          <span class="ticker-item">🎽 NEW JERSEYS JUST DROPPED</span>
          <span class="ticker-sep">✦</span>
        </div>
      </div>

      <!-- Perks strip -->
      <div class="perks-strip">
        <div class="perk">
          <div class="perk-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12H3l9-9 9 9h-2v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"/></svg>
          </div>
          <div class="perk-text">
            <strong>Free Shipping</strong>
            <span>On orders over $50</span>
          </div>
        </div>
        <div class="perk-divider"></div>
        <div class="perk">
          <div class="perk-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <div class="perk-text">
            <strong>100% Authentic</strong>
            <span>Every product verified</span>
          </div>
        </div>
        <div class="perk-divider"></div>
        <div class="perk">
          <div class="perk-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
          </div>
          <div class="perk-text">
            <strong>Easy Returns</strong>
            <span>30-day hassle-free</span>
          </div>
        </div>
        <div class="perk-divider"></div>
        <div class="perk">
          <div class="perk-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
          </div>
          <div class="perk-text">
            <strong>Secure Payment</strong>
            <span>Encrypted checkout</span>
          </div>
        </div>
      </div>

      <!-- Category quick links -->
      <div class="footer-cats">
        <p class="footer-cats-label">Browse by category</p>
        <div class="cats-row">
          <button
            v-for="cat in footerCategories" :key="cat.slug"
            class="cat-pill"
            @click="setCategory(cat.slug)"
          >
            <span class="cat-pill-emoji">{{ cat.emoji }}</span>
            {{ cat.name }}
          </button>
        </div>
      </div>

      <!-- Promo cards -->
      <div class="promo-cards">
        <div class="promo-card promo-card-1">
          <div class="pc-badge">Limited Drop</div>
          <h3 class="pc-title">Match-Day<br>Jerseys</h3>
          <p class="pc-body">Wear your colours on the pitch. Authentic cut, breathable tech fabric.</p>
          <button class="pc-btn" @click="setCategory('jersey')">Shop Jerseys →</button>
          <div class="pc-deco">🎽</div>
        </div>
        <div class="promo-card promo-card-2">
          <div class="pc-badge">Best Seller</div>
          <h3 class="pc-title">Pro Training<br>Balls</h3>
          <p class="pc-body">FIFA-approved. Tournament-grade. Built to last ten thousand kicks.</p>
          <button class="pc-btn" @click="setCategory('football')">Shop Balls →</button>
          <div class="pc-deco">⚽</div>
        </div>
        <div class="promo-card promo-card-3">
          <div class="pc-badge">New Season</div>
          <h3 class="pc-title">Speed<br>Boots</h3>
          <p class="pc-body">Light enough to fly. Grippy enough to cut. Every yard, yours.</p>
          <button class="pc-btn" @click="setCategory('shoes')">Shop Boots →</button>
          <div class="pc-deco">👟</div>
        </div>
      </div>

      <!-- Bottom bar -->
      <div class="footer-bottom">
        <div class="fb-brand">
          <span class="fb-ball">⚽</span>
          <span class="fb-name">PitchPerfect</span>
        </div>
        <p class="fb-copy">&copy; 2026 PitchPerfect. All rights reserved.</p>
        <p class="fb-tagline">"Built for the beautiful game."</p>
      </div>

    </footer>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const catNameMap = { football:'Football', jersey:'Jerseys', shoes:'Shoes', accessories:'Accessories', training:'Training', gloves:'Gloves', flag:'Flags', socks:'Socks', bag:'Bags' }

const allProducts = ref([])
const cartCount   = ref(0)
const selectedCat = ref('all')
const searchQuery = ref('')
const maxPrice    = ref(500)
const minRating   = ref(0)
const sortBy      = ref('featured')
const currentPage = ref(1)
const perPage     = 12

const showModal    = ref(false)
const modalProduct = ref(null)
const qty          = ref(1)
const toastVisible = ref(false)
const toastMsg     = ref('')

const loadProducts = () => {
  const fromAdmin    = JSON.parse(localStorage.getItem('admin_products') || '[]')
  const fromProducts = JSON.parse(localStorage.getItem('products')       || '[]')
  const map = new Map()
  ;[...fromProducts, ...fromAdmin].forEach(p => map.set(String(p.id), p))
  allProducts.value = [...map.values()]
    .filter(p => (p.status || 'active') === 'active')
    .map(p => ({
      ...p,
      categoryName:  p.categoryName  || catNameMap[p.category] || p.category,
      rating:        p.rating        ?? 4.0,
      reviews:       p.reviews       ?? 0,
      originalPrice: p.originalPrice ?? p.comparePrice ?? null,
      discount:      p.discount      ?? 0,
      isNew:         p.isNew         ?? false,
      isBestSeller:  p.isBestSeller  ?? false,
      inCart:        false,
      inWishlist:    false
    }))
  updateCartStatus()
  updateCartCount()
}

const updateCartStatus = () => {
  const cart = JSON.parse(localStorage.getItem('cartItems') || '[]')
  allProducts.value.forEach(p => { p.inCart = cart.some(c => c.id === p.id) })
}

const updateCartCount = () => {
  const cart = JSON.parse(localStorage.getItem('cartItems') || '[]')
  cartCount.value = cart.reduce((s, c) => s + c.quantity, 0)
}

const categories = computed(() => {
  const list = [
    { id: 'all',         name: 'All',         icon: '🏆' },
    { id: 'football',    name: 'Football',    icon: '⚽' },
    { id: 'jersey',      name: 'Jerseys',     icon: '👕' },
    { id: 'shoes',       name: 'Shoes',       icon: '👟' },
    { id: 'accessories', name: 'Accessories', icon: '⚡' },
    { id: 'training',    name: 'Training',    icon: '🏋️' },
    { id: 'gloves',      name: 'Gloves',      icon: '🧤' },
    { id: 'flag',        name: 'Flags',       icon: '🏳️' }
  ]
  return list.map(c => ({
    ...c,
    count: c.id === 'all' ? allProducts.value.length : allProducts.value.filter(p => p.category === c.id).length
  }))
})

const catLabel = computed(() => categories.value.find(c => c.id === selectedCat.value)?.name || 'All')

const filtered = computed(() => {
  let list = [...allProducts.value]
  if (selectedCat.value !== 'all') list = list.filter(p => p.category === selectedCat.value)
  list = list.filter(p => p.price <= maxPrice.value)
  if (minRating.value > 0) list = list.filter(p => p.rating >= minRating.value)
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter(p => p.name.toLowerCase().includes(q) || p.description?.toLowerCase().includes(q))
  }
  switch (sortBy.value) {
    case 'price-low':  list.sort((a, b) => a.price - b.price); break
    case 'price-high': list.sort((a, b) => b.price - a.price); break
    case 'rating':     list.sort((a, b) => b.rating - a.rating); break
    case 'newest':     list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break
    default:           list.sort((a, b) => ((b.isBestSeller ? 2 : 0) + (b.isNew ? 1 : 0)) - ((a.isBestSeller ? 2 : 0) + (a.isNew ? 1 : 0)))
  }
  return list
})

const totalPages = computed(() => Math.ceil(filtered.value.length / perPage))
const paginated  = computed(() => filtered.value.slice((currentPage.value - 1) * perPage, currentPage.value * perPage))

const selectCat = (id) => { selectedCat.value = id; currentPage.value = 1 }
const toggleRating = (r) => { minRating.value = minRating.value === r ? 0 : r; currentPage.value = 1 }
const clearFilters = () => { selectedCat.value = 'all'; searchQuery.value = ''; maxPrice.value = 500; minRating.value = 0; sortBy.value = 'featured'; currentPage.value = 1 }

// ── Footer helpers ──────────────────────────────────────────
const footerCategories = [
  { slug: 'all',          name: 'All Gear',    emoji: '\u{1F3EA}' },
  { slug: 'football',     name: 'Balls',       emoji: '\u26BD' },
  { slug: 'jersey',       name: 'Jerseys',     emoji: '\u{1F45A}' },
  { slug: 'shoes',        name: 'Boots',       emoji: '\u{1F45F}' },
  { slug: 'accessories',  name: 'Accessories', emoji: '\u{1F9E2}' },
  { slug: 'training',     name: 'Training',    emoji: '\u{1F3CB}' },
  { slug: 'gloves',       name: 'Gloves',      emoji: '\u{1F9E4}' },
  { slug: 'bag',          name: 'Bags',        emoji: '\u{1F392}' },
  { slug: 'socks',        name: 'Socks',       emoji: '\u{1F9E6}' },
]
const setCategory = (slug) => {
  selectedCat.value = slug
  currentPage.value = 1
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const addToCart = (product) => {
  const cart = JSON.parse(localStorage.getItem('cartItems') || '[]')
  const existing = cart.find(c => c.id === product.id)
  if (existing) existing.quantity++
  else cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, categoryName: product.categoryName, quantity: 1 })
  localStorage.setItem('cartItems', JSON.stringify(cart))
  product.inCart = true
  updateCartCount()
  window.dispatchEvent(new Event('cartUpdated'))
  showToast(`${product.name} added to cart!`)
}

const addToCartQty = (product) => {
  for (let i = 0; i < qty.value; i++) addToCart(product)
  showModal.value = false
}

const toggleWishlist = (product) => {
  product.inWishlist = !product.inWishlist
  const wl = JSON.parse(localStorage.getItem('wishlist') || '[]')
  if (product.inWishlist) wl.push({ id: product.id, name: product.name, price: product.price, image: product.image, categoryName: product.categoryName, comparePrice: product.originalPrice })
  else { const idx = wl.findIndex(w => w.id === product.id); if (idx > -1) wl.splice(idx, 1) }
  localStorage.setItem('wishlist', JSON.stringify(wl))
  window.dispatchEvent(new CustomEvent('wishlistUpdated'))
}

const quickView = (product) => { modalProduct.value = product; qty.value = 1; showModal.value = true }

const showToast = (msg) => {
  toastMsg.value = msg; toastVisible.value = true
  setTimeout(() => { toastVisible.value = false }, 3000)
}

const imgFallback = (e) => { e.target.src = 'https://ui-avatars.com/api/?name=Product&size=400&background=e2e8f0&color=94a3b8' }

const onProductsUpdated = () => loadProducts()
const onCartUpdated     = () => { updateCartStatus(); updateCartCount() }

onMounted(() => {
  loadProducts()
  window.addEventListener('productsUpdated', onProductsUpdated)
  window.addEventListener('storage', onProductsUpdated)
  window.addEventListener('cartUpdated', onCartUpdated)
})

onUnmounted(() => {
  window.removeEventListener('productsUpdated', onProductsUpdated)
  window.removeEventListener('storage', onProductsUpdated)
  window.removeEventListener('cartUpdated', onCartUpdated)
})
</script>
<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cabinet+Grotesk:wght@700;800;900&family=Mulish:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

/* ── Design tokens ── */
.products-page {
  --bg:     #f0f4f8;
  --surf:   #ffffff;
  --surf2:  #f7f9fc;
  --dark:   #040d1a;
  --dark2:  #0b1a30;
  --dark3:  #152642;
  --tx:     #0b1a30;
  --tx2:    #435772;
  --tx3:    #8fa3ba;
  --bd:     #dde5ef;
  --teal:   #0d9488;
  --teal2:  #14b8a6;
  --green:  #10b981;
  --amber:  #f59e0b;
  --red:    #f43f5e;
  --indigo: #4f46e5;
  --r:      16px;
  --r2:     10px;
  min-height: 100vh;
  background: var(--bg);
  font-family: 'Mulish', sans-serif;
  color: var(--tx);
}

/* ════════════════════════════
   NAVBAR
════════════════════════════ */
.navbar {
  background: var(--dark);
  padding: .85rem 2rem;
  position: sticky; top: 0; z-index: 50;
  border-bottom: 1px solid rgba(255,255,255,.05);
  box-shadow: 0 4px 24px rgba(0,0,0,.25);
}
.nav-inner {
  max-width: 1440px; margin: 0 auto;
  display: flex; align-items: center; gap: 1rem; flex-wrap: wrap;
}
.brand {
  color: #10b981;
  font-family: 'Cabinet Grotesk', sans-serif;
  font-size: 1.1rem; font-weight: 900;
  text-decoration: none; letter-spacing: -.2px;
  flex-shrink: 0;
}
.search-wrap {
  flex: 1; max-width: 500px; margin: 0 .75rem;
  position: relative; display: flex; align-items: center;
}
.search-inp {
  width: 100%;
  padding: .65rem 2.75rem .65rem 1.25rem;
  background: rgba(255,255,255,.07);
  border: 1.5px solid rgba(255,255,255,.1);
  border-radius: 25px;
  color: white; font-size: .875rem; font-family: inherit;
  outline: none; transition: all .2s;
}
.search-inp::placeholder { color: #4b6a8a; }
.search-inp:focus {
  border-color: var(--teal2);
  background: rgba(255,255,255,.11);
  box-shadow: 0 0 0 3px rgba(20,184,166,.12);
}
.search-icon {
  position: absolute; right: 1rem;
  color: #4b6a8a; font-size: .95rem; pointer-events: none;
}
.nav-icons { display: flex; gap: .45rem; align-items: center; margin-left: auto; }
.nav-icon {
  position: relative;
  width: 40px; height: 40px;
  background: rgba(255,255,255,.05);
  border: 1px solid rgba(255,255,255,.09);
  border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  color: #94a3b8; text-decoration: none; font-size: 1.1rem;
  transition: all .15s;
}
.nav-icon:hover { background: rgba(255,255,255,.1); color: white; }
.badge {
  position: absolute; top: -5px; right: -5px;
  min-width: 17px; height: 17px;
  background: var(--green); color: white;
  border: 2px solid var(--dark);
  border-radius: 9px; font-size: .6rem; font-weight: 800;
  display: flex; align-items: center; justify-content: center;
  padding: 0 .2rem;
}

/* ════════════════════════════
   LAYOUT
════════════════════════════ */
.content {
  max-width: 1440px; margin: 0 auto;
  padding: 1.75rem 1.75rem;
  display: grid;
  grid-template-columns: 250px 1fr;
  gap: 1.5rem;
  align-items: start;
}

/* ════════════════════════════
   SIDEBAR / FILTERS
════════════════════════════ */
.sidebar { position: sticky; top: 76px; }
.filter-card {
  background: var(--surf);
  border: 1px solid var(--bd);
  border-radius: var(--r);
  padding: 1.35rem;
  box-shadow: 0 2px 14px rgba(0,0,0,.05);
}
.filter-card h3 {
  font-family: 'Cabinet Grotesk', sans-serif;
  font-size: .95rem; font-weight: 900; color: var(--tx);
  margin-bottom: 1.25rem; padding-bottom: .9rem;
  border-bottom: 1px solid var(--bd);
}
.filter-group {
  margin-bottom: 1.25rem; padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--bd);
}
.filter-group:last-of-type { margin-bottom: 0; padding-bottom: 0; border-bottom: none; }
.filter-label {
  display: block;
  font-size: .65rem; font-weight: 800;
  text-transform: uppercase; letter-spacing: .9px;
  color: var(--tx3); margin-bottom: .75rem;
}

/* Range slider */
.slider {
  width: 100%; height: 4px;
  background: var(--bd); border-radius: 2px;
  outline: none; -webkit-appearance: none;
  cursor: pointer; accent-color: var(--teal);
  margin-bottom: .45rem;
}
.price-range {
  display: flex; justify-content: space-between;
  font-size: .75rem; font-weight: 700;
  color: var(--tx2); font-family: 'DM Mono', monospace;
}

/* Rating buttons */
.rating-btns { display: flex; flex-direction: column; gap: .4rem; }
.rating-btn {
  padding: .6rem .85rem;
  background: var(--surf2); border: 1.5px solid var(--bd);
  border-radius: var(--r2);
  cursor: pointer; font-size: .8rem; font-weight: 600;
  text-align: left; font-family: inherit; color: var(--tx2);
  transition: all .15s;
}
.rating-btn:hover { border-color: var(--amber); }
.rating-btn.active {
  border-color: var(--amber);
  background: rgba(245,158,11,.07);
  color: var(--tx);
}

/* Clear button */
.clear-btn {
  width: 100%; margin-top: 1.1rem;
  padding: .72rem;
  background: var(--dark2);
  color: white; border: none;
  border-radius: var(--r2);
  font-weight: 800; cursor: pointer;
  font-size: .82rem; font-family: inherit;
  transition: all .2s;
  letter-spacing: .2px;
}
.clear-btn:hover { background: var(--teal); box-shadow: 0 4px 14px rgba(13,148,136,.3); }

/* ════════════════════════════
   MAIN AREA
════════════════════════════ */
.main-area { display: flex; flex-direction: column; gap: 1.25rem; }

/* Category pills */
.categories {
  display: flex; gap: .6rem;
  overflow-x: auto; padding-bottom: .2rem;
  scrollbar-width: none;
}
.categories::-webkit-scrollbar { display: none; }
.cat-btn {
  display: inline-flex; align-items: center; gap: .4rem;
  padding: .6rem 1.1rem;
  background: var(--surf); border: 1.5px solid var(--bd);
  border-radius: 25px;
  cursor: pointer; font-weight: 700; color: var(--tx2);
  white-space: nowrap; font-size: .8rem;
  transition: all .18s; font-family: inherit;
}
.cat-btn:hover { border-color: var(--teal2); color: var(--teal); }
.cat-btn.active {
  background: var(--dark2); border-color: transparent;
  color: white;
  box-shadow: 0 4px 16px rgba(11,26,48,.25);
}
.cat-count {
  background: rgba(255,255,255,.18); padding: .08rem .45rem;
  border-radius: 12px; font-size: .65rem; font-weight: 800;
}
.cat-btn:not(.active) .cat-count { background: var(--bd); color: var(--tx2); }

/* Products header bar */
.products-head {
  display: flex; justify-content: space-between; align-items: center;
  background: var(--surf);
  padding: .9rem 1.25rem;
  border-radius: var(--r); border: 1px solid var(--bd);
  box-shadow: 0 1px 6px rgba(0,0,0,.04);
}
.products-head h2 {
  font-family: 'Cabinet Grotesk', sans-serif;
  font-size: 1rem; font-weight: 900; color: var(--tx);
}
.result-count {
  font-size: .8rem; font-weight: 500; color: var(--tx3);
  margin-left: .4rem;
}
.sort-sel {
  padding: .5rem .9rem;
  background: var(--surf2); border: 1.5px solid var(--bd);
  border-radius: var(--r2); color: var(--tx);
  font-weight: 700; font-size: .8rem;
  cursor: pointer; font-family: inherit; outline: none;
  transition: border-color .15s;
}
.sort-sel:focus { border-color: var(--teal2); }

/* ════════════════════════════
   PRODUCT GRID
════════════════════════════ */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 1.25rem;
}

.product-card {
  background: var(--surf);
  border: 1px solid var(--bd);
  border-radius: var(--r);
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0,0,0,.05);
  transition: transform .25s cubic-bezier(.25,.46,.45,.94),
              box-shadow .25s,
              border-color .25s;
}
.product-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 18px 50px rgba(0,0,0,.12);
  border-color: rgba(13,148,136,.3);
}

/* Card image area */
.card-img {
  position: relative; height: 210px; overflow: hidden;
  background: var(--surf2); cursor: pointer;
}
.card-img img {
  width: 100%; height: 100%; object-fit: cover;
  transition: transform .45s cubic-bezier(.25,.46,.45,.94);
}
.product-card:hover .card-img img { transform: scale(1.08); }

/* Badges */
.badges {
  position: absolute; top: .75rem; left: .75rem;
  display: flex; flex-direction: column; gap: .3rem;
}
.badge-new {
  background: var(--green); color: white;
  padding: .22rem .65rem; border-radius: 6px;
  font-size: .65rem; font-weight: 800; text-transform: uppercase; letter-spacing: .3px;
}
.badge-hot { font-size: 1.05rem; line-height: 1; }
.badge-disc {
  background: var(--red); color: white;
  padding: .22rem .65rem; border-radius: 6px;
  font-size: .65rem; font-weight: 800;
}

/* Quick view overlay */
.quick-view-btn {
  position: absolute; bottom: -46px; left: 0; right: 0;
  background: linear-gradient(to right, var(--dark2), var(--dark3));
  color: white; border: none;
  padding: .8rem; font-size: .78rem; font-weight: 800;
  cursor: pointer; transition: bottom .28s cubic-bezier(.25,.46,.45,.94);
  font-family: inherit; letter-spacing: .3px;
}
.product-card:hover .quick-view-btn { bottom: 0; }
.quick-view-btn:hover { background: linear-gradient(to right, var(--teal), #0f766e); }

/* Card body */
.card-body { padding: 1.1rem; }
.cat-tag {
  display: inline-block;
  background: rgba(13,148,136,.08); color: var(--teal);
  border: 1px solid rgba(13,148,136,.18);
  padding: .15rem .55rem; border-radius: 20px;
  font-size: .65rem; font-weight: 800;
  text-transform: uppercase; letter-spacing: .4px;
}
.prod-name {
  margin: .55rem 0 .4rem;
  font-family: 'Cabinet Grotesk', sans-serif;
  font-size: .9rem; font-weight: 800; color: var(--tx);
  line-height: 1.3;
  display: -webkit-box; -webkit-line-clamp: 2;
  -webkit-box-orient: vertical; overflow: hidden;
}

/* Stars */
.rating { display: flex; align-items: center; gap: .35rem; margin-bottom: .65rem; }
.rating span:first-child { color: var(--amber); font-size: .88rem; letter-spacing: 1px; }
.rating-val { font-size: .78rem; font-weight: 800; color: var(--tx); font-family: 'DM Mono', monospace; }
.reviews { font-size: .72rem; color: var(--tx3); }

/* Prices */
.price-row { display: flex; align-items: center; gap: .5rem; margin-bottom: .85rem; }
.price { font-family: 'DM Mono', monospace; font-size: 1.15rem; font-weight: 500; color: var(--tx); }
.orig-price { font-size: .82rem; color: var(--tx3); text-decoration: line-through; font-family: 'DM Mono', monospace; }

/* Card actions */
.card-actions { display: flex; gap: .5rem; }
.cart-btn {
  flex: 1; display: inline-flex; align-items: center; justify-content: center;
  padding: .68rem .85rem;
  background: linear-gradient(135deg, var(--dark2), var(--dark3));
  color: white; border: none; border-radius: var(--r2);
  font-size: .8rem; font-weight: 800; cursor: pointer;
  font-family: inherit; letter-spacing: .15px;
  transition: all .2s;
}
.cart-btn:hover:not(:disabled) {
  background: linear-gradient(135deg, var(--teal), #0b7a70);
  box-shadow: 0 5px 18px rgba(13,148,136,.3);
  transform: translateY(-1px);
}
.cart-btn:disabled {
  background: linear-gradient(135deg, #059669, #065f46);
  cursor: default; transform: none; box-shadow: none;
}
.wish-btn {
  width: 42px; height: 42px;
  background: var(--surf2); border: 1.5px solid var(--bd);
  border-radius: var(--r2); cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  font-size: 1.1rem; transition: all .18s; flex-shrink: 0;
}
.wish-btn:hover { border-color: #fda4af; background: #fff1f2; }
.wish-btn.active { background: #fff1f2; border-color: #fda4af; }

/* ════════════════════════════
   EMPTY STATE
════════════════════════════ */
.no-results {
  background: var(--surf);
  border: 2px dashed var(--bd);
  border-radius: var(--r);
  padding: 4.5rem 2rem; text-align: center;
}
.no-results p { font-size: 1.15rem; color: var(--tx2); margin-bottom: .5rem; font-weight: 600; }
.no-results small { color: var(--tx3); font-size: .85rem; display: block; margin-bottom: 1.25rem; }

/* ════════════════════════════
   PAGINATION
════════════════════════════ */
.pagination {
  display: flex; justify-content: center;
  align-items: center; gap: .4rem; padding: .5rem 0 1rem;
}
.page-btn {
  padding: .55rem 1rem;
  background: var(--surf); border: 1.5px solid var(--bd);
  border-radius: var(--r2); cursor: pointer;
  font-weight: 700; font-size: .8rem; color: var(--tx2);
  font-family: inherit; transition: all .15s;
}
.page-btn:hover:not(:disabled) { border-color: var(--teal2); color: var(--teal); }
.page-btn:disabled { opacity: .4; cursor: default; }
.page-num {
  width: 38px; height: 38px;
  background: var(--surf); border: 1.5px solid var(--bd);
  border-radius: var(--r2); cursor: pointer;
  font-weight: 700; font-size: .82rem; color: var(--tx2);
  font-family: inherit; transition: all .15s;
  display: flex; align-items: center; justify-content: center;
}
.page-num:hover { border-color: var(--teal2); color: var(--teal); }
.page-num.active {
  background: var(--dark2); border-color: transparent; color: white;
  box-shadow: 0 3px 10px rgba(11,26,48,.2);
}

/* ════════════════════════════
   QUICK VIEW MODAL
════════════════════════════ */
.modal-overlay {
  position: fixed; inset: 0;
  background: rgba(4,13,26,.7);
  backdrop-filter: blur(8px);
  display: grid; place-items: center;
  z-index: 200; padding: 1.25rem;
}
.modal {
  background: var(--surf);
  border-radius: 20px;
  width: 100%; max-width: 820px;
  max-height: 90vh; overflow-y: auto;
  position: relative;
  border: 1px solid var(--bd);
  box-shadow: 0 40px 100px rgba(0,0,0,.3);
  animation: modalIn .28s cubic-bezier(.16,1,.3,1);
}
@keyframes modalIn { from { transform: scale(.93) translateY(16px); opacity: 0; } to { transform: scale(1) translateY(0); opacity: 1; } }

.modal-close {
  position: absolute; top: 1rem; right: 1rem;
  width: 36px; height: 36px;
  background: var(--surf2); border: 1.5px solid var(--bd);
  border-radius: 10px; cursor: pointer; z-index: 10;
  display: flex; align-items: center; justify-content: center;
  font-size: 1rem; color: var(--tx2); transition: all .15s;
}
.modal-close:hover { color: var(--tx); border-color: var(--tx3); }

.modal-body { display: grid; grid-template-columns: 1fr 1fr; gap: 0; }
.modal-img { width: 100%; height: 360px; object-fit: cover; border-radius: 20px 0 0 20px; display: block; }
.modal-info {
  padding: 2rem 2rem 2rem 1.75rem;
  display: flex; flex-direction: column; gap: .8rem;
}
.modal-info h2 {
  font-family: 'Cabinet Grotesk', sans-serif;
  font-size: 1.35rem; font-weight: 900;
  color: var(--tx); letter-spacing: -.3px; line-height: 1.2;
}
.modal-desc { font-size: .85rem; color: var(--tx2); line-height: 1.72; }
.modal-actions { display: flex; gap: .75rem; margin-top: .25rem; }

.qty-ctrl {
  display: flex; align-items: center;
  background: var(--surf2); border: 1.5px solid var(--bd);
  border-radius: var(--r2); overflow: hidden; flex-shrink: 0;
}
.qty-ctrl button {
  width: 38px; height: 42px; border: none; background: none;
  font-size: 1.15rem; cursor: pointer; color: var(--tx2);
  display: flex; align-items: center; justify-content: center;
  transition: all .15s; font-family: inherit;
}
.qty-ctrl button:hover { background: var(--bd); color: var(--tx); }
.qty-ctrl span {
  min-width: 40px; text-align: center;
  font-family: 'DM Mono', monospace;
  font-weight: 500; font-size: 1rem; color: var(--tx);
  border-left: 1px solid var(--bd); border-right: 1px solid var(--bd);
  line-height: 42px;
}

/* ════════════════════════════
   TOAST
════════════════════════════ */
.toast {
  position: fixed; bottom: 2rem; right: 2rem;
  background: var(--dark2);
  border: 1px solid rgba(16,185,129,.25);
  border-left: 3px solid var(--green);
  color: #e2e8f0;
  padding: .9rem 1.25rem;
  border-radius: var(--r2);
  display: flex; align-items: center; gap: .65rem;
  font-size: .85rem; font-weight: 700;
  box-shadow: 0 10px 35px rgba(0,0,0,.28);
  z-index: 300;
  animation: slideIn .3s cubic-bezier(.16,1,.3,1);
}
.toast-link { color: var(--green); font-weight: 800; text-decoration: none; white-space: nowrap; }
.toast-link:hover { text-decoration: underline; }
@keyframes slideIn { from { transform: translateX(120%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }

/* ════════════════════════════
   RESPONSIVE
════════════════════════════ */
@media (max-width: 1024px) {
  .content { padding: 1.25rem; grid-template-columns: 220px 1fr; }
}
@media (max-width: 900px) {
  .content { grid-template-columns: 1fr; }
  .sidebar { position: static; }
  .filter-card { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
  .filter-card h3 { grid-column: 1 / -1; }
  .clear-btn { grid-column: 1 / -1; margin-top: 0; }
}
@media (max-width: 640px) {
  .content { padding: 1rem; }
  .grid { grid-template-columns: 1fr 1fr; gap: 1rem; }
  .card-img { height: 175px; }
  .modal-body { grid-template-columns: 1fr; }
  .modal-img { height: 230px; border-radius: 20px 20px 0 0; }
  .modal-info { padding: 1.25rem; }
  .filter-card { grid-template-columns: 1fr; }
  .navbar { padding: .75rem 1rem; }
}
@media (max-width: 380px) {
  .grid { grid-template-columns: 1fr; }
}


/* ════════════════════════════════════════════════════════════
   FOOTER
════════════════════════════════════════════════════════════ */
.site-footer {
  position: relative;
  overflow: hidden;
  background: var(--dark);
  margin-top: 4rem;
}

/* Floating glow orbs */
.footer-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  pointer-events: none;
  opacity: .18;
}
.footer-orb-1 { width: 500px; height: 500px; background: var(--teal);  top: -120px; left: -100px; }
.footer-orb-2 { width: 400px; height: 400px; background: var(--indigo); top: 50px;  right: -80px; }
.footer-orb-3 { width: 300px; height: 300px; background: var(--green);  bottom: -60px; left: 40%; }

/* ── Hero banner ── */
.footer-hero {
  position: relative; z-index: 1;
  text-align: center;
  padding: 5rem 2rem 3.5rem;
  background: linear-gradient(180deg, rgba(13,148,136,.08) 0%, transparent 100%);
  border-bottom: 1px solid rgba(255,255,255,.05);
}
.fh-eyebrow {
  display: inline-flex; align-items: center; gap: .65rem;
  font-size: .7rem; font-weight: 800;
  text-transform: uppercase; letter-spacing: 2px;
  color: var(--teal2);
  background: rgba(20,184,166,.08);
  border: 1px solid rgba(20,184,166,.2);
  padding: .38rem 1rem; border-radius: 20px;
  margin-bottom: 2rem;
}
.fh-dot {
  width: 5px; height: 5px;
  background: var(--teal2); border-radius: 50%;
  animation: pulse 2s ease-in-out infinite;
}
@keyframes pulse { 0%,100% { opacity:1; transform:scale(1); } 50% { opacity:.4; transform:scale(.6); } }

.fh-headline {
  font-family: 'Cabinet Grotesk', sans-serif;
  line-height: .95; letter-spacing: -3px;
  margin-bottom: 1.5rem;
}
.fh-line1, .fh-line2, .fh-line3 {
  display: block;
  font-size: clamp(3.5rem, 10vw, 8rem);
  font-weight: 900;
}
.fh-line1 { color: #e2e8f0; }
.fh-line2 { color: var(--teal2); }
.fh-line3 {
  -webkit-text-stroke: 2px rgba(255,255,255,.15);
  color: transparent;
  font-style: italic;
}

.fh-sub {
  font-size: 1.05rem; color: #7a96b0;
  max-width: 520px; margin: 0 auto 2.5rem;
  line-height: 1.7; font-weight: 500;
}

.fh-cta {
  display: inline-flex; align-items: center; gap: .65rem;
  padding: 1rem 2.25rem;
  background: linear-gradient(135deg, var(--teal), #0891b2);
  color: white; text-decoration: none;
  border-radius: 50px; font-weight: 800; font-size: 1rem;
  letter-spacing: .2px;
  box-shadow: 0 8px 32px rgba(13,148,136,.4);
  transition: all .25s cubic-bezier(.16,1,.3,1);
}
.fh-cta:hover {
  transform: translateY(-3px) scale(1.02);
  box-shadow: 0 14px 40px rgba(13,148,136,.55);
}

/* ── Ticker ── */
.ticker-wrap {
  overflow: hidden;
  background: rgba(255,255,255,.03);
  border-top: 1px solid rgba(255,255,255,.05);
  border-bottom: 1px solid rgba(255,255,255,.05);
  padding: .85rem 0;
  position: relative; z-index: 1;
}
.ticker-track {
  display: flex; gap: 0;
  width: max-content;
  animation: ticker 28s linear infinite;
}
.ticker-track:hover { animation-play-state: paused; }
@keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }

.ticker-item {
  font-size: .72rem; font-weight: 800;
  text-transform: uppercase; letter-spacing: 1.5px;
  color: #94a3b8; padding: 0 1.5rem;
  white-space: nowrap;
}
.ticker-sep {
  color: var(--teal); font-size: .6rem;
  padding: 0 .5rem; opacity: .5;
  display: flex; align-items: center;
}

/* ── Perks strip ── */
.perks-strip {
  display: flex; align-items: center; justify-content: center;
  gap: 0;
  padding: 2.25rem 3rem;
  border-bottom: 1px solid rgba(255,255,255,.05);
  flex-wrap: wrap;
  position: relative; z-index: 1;
}
.perk {
  display: flex; align-items: center; gap: .85rem;
  padding: .75rem 2.5rem;
  flex: 1; min-width: 180px;
}
.perk-divider {
  width: 1px; height: 48px;
  background: rgba(255,255,255,.07);
  flex-shrink: 0;
}
.perk-icon {
  width: 44px; height: 44px; flex-shrink: 0;
  background: rgba(13,148,136,.1);
  border: 1px solid rgba(13,148,136,.2);
  border-radius: 12px;
  display: flex; align-items: center; justify-content: center;
  color: var(--teal2);
  transition: all .2s;
}
.perk:hover .perk-icon {
  background: rgba(13,148,136,.2);
  transform: scale(1.05);
}
.perk-text { display: flex; flex-direction: column; gap: .15rem; }
.perk-text strong {
  font-size: .88rem; font-weight: 800;
  color: #e2e8f0; letter-spacing: -.1px;
}
.perk-text span { font-size: .75rem; color: #64748b; font-weight: 500; }

/* ── Category pills ── */
.footer-cats {
  padding: 2.5rem 3rem;
  border-bottom: 1px solid rgba(255,255,255,.05);
  text-align: center;
  position: relative; z-index: 1;
}
.footer-cats-label {
  font-size: .65rem; font-weight: 800;
  text-transform: uppercase; letter-spacing: 2px;
  color: #3d566e; margin-bottom: 1.25rem;
}
.cats-row {
  display: flex; flex-wrap: wrap;
  gap: .65rem; justify-content: center;
}
.cat-pill {
  display: inline-flex; align-items: center; gap: .45rem;
  padding: .55rem 1.15rem;
  background: rgba(255,255,255,.04);
  border: 1px solid rgba(255,255,255,.08);
  border-radius: 25px;
  color: #94a3b8; font-size: .8rem; font-weight: 700;
  cursor: pointer; font-family: inherit;
  transition: all .18s;
  letter-spacing: .1px;
}
.cat-pill:hover {
  background: rgba(13,148,136,.1);
  border-color: rgba(13,148,136,.3);
  color: var(--teal2);
  transform: translateY(-1px);
}
.cat-pill-emoji { font-size: .9rem; }

/* ── Promo cards ── */
.promo-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
  padding: 2.5rem 3rem;
  border-bottom: 1px solid rgba(255,255,255,.05);
  position: relative; z-index: 1;
}

.promo-card {
  position: relative;
  border-radius: 20px;
  padding: 2rem 1.75rem 2rem;
  overflow: hidden;
  cursor: pointer;
  transition: transform .25s cubic-bezier(.16,1,.3,1);
  min-height: 220px;
  display: flex; flex-direction: column; gap: .6rem;
}
.promo-card:hover { transform: translateY(-4px); }

.promo-card-1 {
  background: linear-gradient(135deg, #0c1e38 0%, #0d2e50 100%);
  border: 1px solid rgba(99,102,241,.2);
}
.promo-card-2 {
  background: linear-gradient(135deg, #051a12 0%, #0a2e1e 100%);
  border: 1px solid rgba(16,185,129,.2);
}
.promo-card-3 {
  background: linear-gradient(135deg, #1a0c2e 0%, #2e0d50 100%);
  border: 1px solid rgba(167,139,250,.2);
}

.promo-card-1::after { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse at 80% 20%, rgba(99,102,241,.12) 0%, transparent 60%); pointer-events: none; }
.promo-card-2::after { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse at 80% 20%, rgba(16,185,129,.12) 0%, transparent 60%); pointer-events: none; }
.promo-card-3::after { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse at 80% 20%, rgba(167,139,250,.12) 0%, transparent 60%); pointer-events: none; }

.pc-badge {
  display: inline-block;
  font-size: .62rem; font-weight: 900;
  text-transform: uppercase; letter-spacing: 1px;
  padding: .22rem .65rem; border-radius: 20px;
  width: fit-content;
}
.promo-card-1 .pc-badge { background: rgba(99,102,241,.15); color: #a5b4fc; border: 1px solid rgba(99,102,241,.25); }
.promo-card-2 .pc-badge { background: rgba(16,185,129,.15); color: #6ee7b7; border: 1px solid rgba(16,185,129,.25); }
.promo-card-3 .pc-badge { background: rgba(167,139,250,.15); color: #c4b5fd; border: 1px solid rgba(167,139,250,.25); }

.pc-title {
  font-family: 'Cabinet Grotesk', sans-serif;
  font-size: 1.6rem; font-weight: 900;
  color: #e2e8f0; line-height: 1.1;
  letter-spacing: -.5px;
  position: relative; z-index: 1;
}

.pc-body {
  font-size: .8rem; color: #64748b;
  line-height: 1.65; font-weight: 500;
  position: relative; z-index: 1;
  flex: 1;
}

.pc-btn {
  display: inline-flex; align-items: center;
  padding: .6rem 1.1rem;
  border-radius: 9px; border: none;
  font-size: .8rem; font-weight: 800;
  cursor: pointer; font-family: inherit;
  letter-spacing: .2px;
  width: fit-content;
  transition: all .18s;
  position: relative; z-index: 1;
}
.promo-card-1 .pc-btn { background: rgba(99,102,241,.15); color: #a5b4fc; border: 1px solid rgba(99,102,241,.25); }
.promo-card-1 .pc-btn:hover { background: rgba(99,102,241,.28); }
.promo-card-2 .pc-btn { background: rgba(16,185,129,.15); color: #6ee7b7; border: 1px solid rgba(16,185,129,.25); }
.promo-card-2 .pc-btn:hover { background: rgba(16,185,129,.28); }
.promo-card-3 .pc-btn { background: rgba(167,139,250,.15); color: #c4b5fd; border: 1px solid rgba(167,139,250,.25); }
.promo-card-3 .pc-btn:hover { background: rgba(167,139,250,.28); }

.pc-deco {
  position: absolute; bottom: 1.25rem; right: 1.5rem;
  font-size: 4.5rem; line-height: 1;
  opacity: .1; pointer-events: none;
  filter: grayscale(1);
  transition: all .3s;
  z-index: 0;
}
.promo-card:hover .pc-deco { opacity: .18; transform: scale(1.1) rotate(-5deg); filter: none; }

/* ── Bottom bar ── */
.footer-bottom {
  display: flex; align-items: center; justify-content: space-between;
  padding: 1.5rem 3rem;
  flex-wrap: wrap; gap: .75rem;
  position: relative; z-index: 1;
}
.fb-brand {
  display: flex; align-items: center; gap: .55rem;
}
.fb-ball { font-size: 1.25rem; }
.fb-name {
  font-family: 'Cabinet Grotesk', sans-serif;
  font-size: 1rem; font-weight: 900;
  color: #e2e8f0; letter-spacing: -.2px;
}
.fb-copy { font-size: .72rem; color: #3d566e; font-weight: 600; }
.fb-tagline {
  font-size: .72rem; color: #2d4156;
  font-style: italic; font-weight: 600;
}

/* ── Footer responsive ── */
@media (max-width: 900px) {
  .promo-cards { grid-template-columns: 1fr; padding: 1.75rem 1.25rem; }
  .perks-strip { padding: 1.5rem 1.25rem; gap: .5rem; }
  .perk { padding: .75rem 1rem; }
  .perk-divider { display: none; }
  .footer-cats { padding: 1.75rem 1.25rem; }
  .footer-hero { padding: 3.5rem 1.5rem 2.5rem; }
  .footer-bottom { padding: 1.25rem 1.5rem; flex-direction: column; text-align: center; }
}
@media (max-width: 640px) {
  .fh-line1, .fh-line2, .fh-line3 { font-size: clamp(2.5rem, 14vw, 4rem); letter-spacing: -2px; }
  .promo-cards { padding: 1.25rem 1rem; }
}

</style>