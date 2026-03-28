<template>
  <div class="landing" @click="closeAdminMenu">

    <!-- Admin Access -->
    <div class="admin-access" @click.stop>
      <button class="admin-toggle" @click="adminMenuOpen = !adminMenuOpen">
        <span class="lock-icon">🔒</span> Admin
        <span class="chevron">{{ adminMenuOpen ? '▲' : '▼' }}</span>
      </button>
      <div v-if="adminMenuOpen" class="admin-dropdown">
        <router-link :to="{ name: 'AdminLogin' }" class="admin-link">
          <span>🔐</span> Admin Login
        </router-link>
        <router-link :to="{ name: 'AdminRegister' }" class="admin-link">
          <span>📝</span> Admin Register
        </router-link>
        <router-link :to="{ name: 'Contact' }" class="admin-link">
          <span>❓</span> Help
        </router-link>
      </div>
    </div>

    <!-- ══ HERO ══ -->
    <section class="hero">
      <div class="hero-bg">
        <div class="hex hex-1"></div>
        <div class="hex hex-2"></div>
        <div class="hex hex-3"></div>
        <div class="field-lines"></div>
      </div>
      <div class="hero-inner">
        <div class="hero-left">
          <span class="hero-eyebrow">⚽ Nepal's #1 Football Store</span>
          <h1 class="hero-title">
            Play Like a<br />
            <span class="title-accent">Pro.</span>
          </h1>
          <p class="hero-sub">
            Premium football gear — boots, jerseys, gloves &amp; more.
            Everything for the beautiful game, delivered to your door.
          </p>
          <div class="hero-cta">
            <button class="cta-primary" @click="goToShop">
              Shop Now
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
            <router-link :to="{ name: 'Login' }" class="cta-ghost">Sign In</router-link>
          </div>
          <div class="hero-stats">
            <div class="stat">
              <span class="stat-num">500+</span>
              <span class="stat-label">Products</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat">
              <span class="stat-num">10k+</span>
              <span class="stat-label">Players</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat">
              <span class="stat-num">4.9★</span>
              <span class="stat-label">Rating</span>
            </div>
          </div>
        </div>
        <div class="hero-right">
          <div class="ball-wrap">
            <div class="ball-glow"></div>
            <div class="ball">⚽</div>
            <div class="ball-ring ring-1"></div>
            <div class="ball-ring ring-2"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- ══ FEATURES STRIP ══ -->
    <div class="features-strip">
      <div class="feature-item" v-for="f in features" :key="f.text">
        <span class="feature-icon">{{ f.icon }}</span>
        <span class="feature-text">{{ f.text }}</span>
      </div>
    </div>

    <!-- ══ CATEGORIES ══ -->
    <section class="categories-section">
      <div class="section-label">Browse</div>
      <h2 class="section-title">Shop by Category</h2>
      <div class="categories-grid">
        <div
          v-for="cat in categories"
          :key="cat.id"
          class="cat-card"
          :style="{ '--cat-color': cat.color }"
          @click="goToShop"
        >
          <div class="cat-bg"></div>
          <span class="cat-emoji">{{ cat.icon }}</span>
          <h3 class="cat-name">{{ cat.name }}</h3>
          <span class="cat-count">{{ cat.count }} items</span>
          <span class="cat-arrow">→</span>
        </div>
      </div>
    </section>

    <!-- ══ TRENDING PRODUCTS ══ -->
    <section class="trending-section">
      <div class="trending-header">
        <div>
          <div class="section-label">Hot Right Now</div>
          <h2 class="section-title">Trending Products</h2>
        </div>
        <button class="view-all-btn" @click="goToShop">View All →</button>
      </div>

      <div v-if="trendingProducts.length > 0" class="trending-grid">
        <div
          v-for="product in trendingProducts"
          :key="product.id"
          class="product-card"
        >
          <div class="product-img-wrap">
            <img :src="product.image" :alt="product.name" @error="imgFallback" />
            <div class="product-overlay">
              <button class="overlay-btn" @click="addToCart(product)">Add to Cart</button>
            </div>
            <span v-if="product.isBestSeller" class="badge-fire">🔥 Hot</span>
            <span v-if="product.isNew" class="badge-new">New</span>
            <span v-if="product.discount" class="badge-discount">-{{ product.discount }}%</span>
          </div>
          <div class="product-info">
            <span class="product-cat">{{ product.categoryName || product.category }}</span>
            <h4 class="product-name">{{ product.name }}</h4>
            <div class="product-price-row">
              <span class="product-price">${{ Number(product.price).toFixed(2) }}</span>
              <span v-if="product.originalPrice" class="product-orig">${{ Number(product.originalPrice).toFixed(2) }}</span>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="empty-state">
        <div class="empty-icon">🏪</div>
        <h3>No products yet</h3>
        <p>Products will appear here once the admin adds them.</p>
      </div>
    </section>

    <!-- ══ WHY US ══ -->
    <section class="why-section">
      <div class="why-inner">
        <div class="why-text">
          <div class="section-label">Why PitchPerfect</div>
          <h2 class="section-title light">Gear Up.<br/>Play Better.</h2>
          <p class="why-desc">We source only the finest football equipment from top brands worldwide. From amateur to professional — we've got your game covered.</p>
          <button class="cta-primary" @click="goToShop">Explore Collection →</button>
        </div>
        <div class="why-cards">
          <div class="why-card" v-for="w in whyUs" :key="w.title">
            <span class="why-icon">{{ w.icon }}</span>
            <h4>{{ w.title }}</h4>
            <p>{{ w.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ══ FOOTER ══ -->
    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-brand">
          <span class="footer-logo">⚽ PitchPerfect</span>
          <p>Nepal's premium football gear store.<br/>Kathmandu, Bagmati Province</p>
        </div>
        <div class="footer-links-col">
          <h5>Shop</h5>
          <a @click.prevent="goToShop" href="#">All Products</a>
          <a @click.prevent="goToShop" href="#">New Arrivals</a>
          <a @click.prevent="goToShop" href="#">Best Sellers</a>
        </div>
        <div class="footer-links-col">
          <h5>Account</h5>
          <router-link :to="{ name: 'Login' }">Sign In</router-link>
          <router-link :to="{ name: 'Registration' }">Register</router-link>
          <router-link :to="{ name: 'Contact' }">Contact Us</router-link>
        </div>
        <div class="footer-links-col">
          <h5>Contact</h5>
          <span>support@pitchperfect.com</span>
          <span>+977 9800000000</span>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 PitchPerfect. All rights reserved.</span>
      </div>
    </footer>

  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const adminMenuOpen = ref(false)
const allStoreProducts = ref([])

const features = [
  { icon: '🚚', text: 'Free Shipping over $50' },
  { icon: '✅', text: '100% Authentic Gear' },
  { icon: '↩️', text: '30-Day Easy Returns' },
  { icon: '💬', text: '24/7 Support' },
  { icon: '🔒', text: 'Secure Checkout' },
]

const whyUs = [
  { icon: '🏆', title: 'Pro Quality', desc: 'Sourced from top global brands used by professional clubs.' },
  { icon: '⚡', title: 'Fast Delivery', desc: 'Same-day dispatch on orders placed before 2pm.' },
  { icon: '💰', title: 'Best Prices', desc: 'Competitive pricing with regular discounts and offers.' },
  { icon: '🛡️', title: 'Guaranteed', desc: 'All products come with a full authenticity guarantee.' },
]

const trendingProducts = computed(() => {
  const best = allStoreProducts.value.filter(p => p.isBestSeller || p.isFeatured)
  const rest = allStoreProducts.value.filter(p => !p.isBestSeller && !p.isFeatured)
  return [...best, ...rest].slice(0, 4)
})

const loadProducts = () => {
  const fromAdmin    = JSON.parse(localStorage.getItem('admin_products') || '[]')
  const fromProducts = JSON.parse(localStorage.getItem('products')       || '[]')
  const map = new Map()
  ;[...fromProducts, ...fromAdmin].forEach(p => map.set(String(p.id), p))
  allStoreProducts.value = [...map.values()].filter(p => (p.status || 'active') === 'active')
}

const categories = computed(() => [
  { id: 'football',    name: 'Footballs',    icon: '⚽', color: '#10b981', count: allStoreProducts.value.filter(p => p.category === 'football').length },
  { id: 'shoes',       name: 'Boots',        icon: '👟', color: '#3b82f6', count: allStoreProducts.value.filter(p => p.category === 'shoes').length },
  { id: 'jersey',      name: 'Jerseys',      icon: '👕', color: '#f59e0b', count: allStoreProducts.value.filter(p => p.category === 'jersey').length },
  { id: 'gloves',      name: 'Gloves',       icon: '🧤', color: '#8b5cf6', count: allStoreProducts.value.filter(p => p.category === 'gloves').length },
  { id: 'accessories', name: 'Accessories',  icon: '⚡', color: '#ef4444', count: allStoreProducts.value.filter(p => p.category === 'accessories').length },
  { id: 'training',    name: 'Training',     icon: '🏋️', color: '#06b6d4', count: allStoreProducts.value.filter(p => p.category === 'training').length },
])

const goToShop = () => {
  const token = localStorage.getItem('auth_token') || sessionStorage.getItem('auth_token')
  router.push(token ? { name: 'Products' } : { name: 'Login' })
}

const addToCart = (product) => {
  const token = localStorage.getItem('auth_token') || sessionStorage.getItem('auth_token')
  if (!token) { router.push({ name: 'Login' }); return }
  const cart = JSON.parse(localStorage.getItem('cartItems') || '[]')
  const existing = cart.find(c => c.id === product.id)
  if (existing) existing.quantity++
  else cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, quantity: 1 })
  localStorage.setItem('cartItems', JSON.stringify(cart))
  window.dispatchEvent(new Event('cartUpdated'))
  alert(`${product.name} added to cart!`)
}

const closeAdminMenu = () => { adminMenuOpen.value = false }
const imgFallback = (e) => { e.target.src = 'https://ui-avatars.com/api/?name=Product&size=400&background=1e293b&color=fff' }
const onProductsUpdated = () => loadProducts()

onMounted(() => {
  loadProducts()
  window.addEventListener('productsUpdated', onProductsUpdated)
  window.addEventListener('storage', onProductsUpdated)
})
onUnmounted(() => {
  window.removeEventListener('productsUpdated', onProductsUpdated)
  window.removeEventListener('storage', onProductsUpdated)
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=DM+Sans:wght@400;500;600&display=swap');

/* ── RESET & BASE ── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

.landing {
  font-family: 'DM Sans', sans-serif;
  background: #f0f4f8;
  color: #0f172a;
  overflow-x: hidden;
}

/* ── ADMIN ACCESS ── */
.admin-access {
  position: fixed;
  top: 1.25rem;
  right: 1.25rem;
  z-index: 500;
}
.admin-toggle {
  display: flex;
  align-items: center;
  gap: .45rem;
  padding: .5rem 1rem;
  background: rgba(15, 23, 42, 0.85);
  backdrop-filter: blur(12px);
  color: #94a3b8;
  border: 1px solid rgba(255,255,255,.1);
  border-radius: 30px;
  font-size: .8rem;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
  transition: all .2s;
}
.admin-toggle:hover { color: white; border-color: rgba(255,255,255,.25); }
.chevron { font-size: .6rem; }
.admin-dropdown {
  position: absolute;
  top: calc(100% + .6rem);
  right: 0;
  background: white;
  border-radius: 14px;
  box-shadow: 0 20px 60px rgba(0,0,0,.15), 0 4px 15px rgba(0,0,0,.08);
  border: 1px solid #e2e8f0;
  overflow: hidden;
  min-width: 190px;
  animation: dropIn .2s ease;
}
@keyframes dropIn {
  from { opacity: 0; transform: translateY(-8px); }
  to   { opacity: 1; transform: translateY(0); }
}
.admin-link {
  display: flex;
  align-items: center;
  gap: .75rem;
  padding: .85rem 1.1rem;
  color: #334155;
  text-decoration: none;
  font-size: .875rem;
  font-weight: 500;
  transition: background .15s;
  border-bottom: 1px solid #f1f5f9;
}
.admin-link:last-child { border-bottom: none; }
.admin-link:hover { background: #f8fafc; color: #0f172a; }

/* ── HERO ── */
.hero {
  position: relative;
  min-height: 100vh;
  background: linear-gradient(135deg, #020617 0%, #0f172a 50%, #1e293b 100%);
  overflow: hidden;
  display: flex;
  align-items: center;
}

/* Background decoration */
.hero-bg { position: absolute; inset: 0; pointer-events: none; }
.hex {
  position: absolute;
  border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
  opacity: .04;
}
.hex-1 {
  width: 600px; height: 600px;
  background: #10b981;
  top: -150px; right: -100px;
  animation: float 8s ease-in-out infinite;
}
.hex-2 {
  width: 400px; height: 400px;
  background: #3b82f6;
  bottom: -100px; left: -80px;
  animation: float 10s ease-in-out infinite reverse;
}
.hex-3 {
  width: 200px; height: 200px;
  background: #f59e0b;
  top: 40%; left: 40%;
  animation: float 6s ease-in-out infinite;
}
.field-lines {
  position: absolute;
  inset: 0;
  background-image:
    repeating-linear-gradient(
      90deg,
      rgba(255,255,255,.015) 0px,
      rgba(255,255,255,.015) 1px,
      transparent 1px,
      transparent 80px
    ),
    repeating-linear-gradient(
      0deg,
      rgba(255,255,255,.015) 0px,
      rgba(255,255,255,.015) 1px,
      transparent 1px,
      transparent 80px
    );
}
@keyframes float {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(5deg); }
}

.hero-inner {
  position: relative;
  z-index: 1;
  max-width: 1280px;
  margin: 0 auto;
  padding: 6rem 2.5rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  width: 100%;
}

.hero-eyebrow {
  display: inline-block;
  background: rgba(16, 185, 129, .15);
  color: #34d399;
  border: 1px solid rgba(16,185,129,.3);
  padding: .4rem 1rem;
  border-radius: 30px;
  font-size: .8rem;
  font-weight: 600;
  letter-spacing: .5px;
  text-transform: uppercase;
  margin-bottom: 1.5rem;
}

.hero-title {
  font-family: 'Syne', sans-serif;
  font-size: clamp(3.5rem, 7vw, 6rem);
  font-weight: 900;
  color: white;
  line-height: 1.0;
  margin-bottom: 1.5rem;
  letter-spacing: -2px;
}
.title-accent {
  background: linear-gradient(135deg, #10b981, #3b82f6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-sub {
  color: #94a3b8;
  font-size: 1.1rem;
  line-height: 1.75;
  margin-bottom: 2.5rem;
  max-width: 480px;
}

.hero-cta {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 3rem;
}

.cta-primary {
  display: inline-flex;
  align-items: center;
  gap: .6rem;
  padding: .9rem 2rem;
  background: linear-gradient(135deg, #10b981, #059669);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  font-family: inherit;
  text-decoration: none;
  transition: all .25s;
  box-shadow: 0 4px 20px rgba(16,185,129,.35);
}
.cta-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(16,185,129,.45);
}
.cta-primary svg { transition: transform .2s; }
.cta-primary:hover svg { transform: translateX(4px); }

.cta-ghost {
  display: inline-flex;
  align-items: center;
  padding: .9rem 2rem;
  background: transparent;
  color: #94a3b8;
  border: 1.5px solid rgba(255,255,255,.15);
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
  text-decoration: none;
  transition: all .25s;
}
.cta-ghost:hover { color: white; border-color: rgba(255,255,255,.4); background: rgba(255,255,255,.05); }

.hero-stats {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}
.stat { display: flex; flex-direction: column; gap: .15rem; }
.stat-num { font-family: 'Syne', sans-serif; font-size: 1.5rem; font-weight: 800; color: white; }
.stat-label { font-size: .75rem; color: #64748b; text-transform: uppercase; letter-spacing: .5px; }
.stat-divider { width: 1px; height: 36px; background: rgba(255,255,255,.1); }

/* Ball */
.hero-right {
  display: flex;
  justify-content: center;
  align-items: center;
}
.ball-wrap {
  position: relative;
  width: 320px;
  height: 320px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.ball-glow {
  position: absolute;
  width: 200px; height: 200px;
  background: radial-gradient(circle, rgba(16,185,129,.3) 0%, transparent 70%);
  border-radius: 50%;
  animation: pulse 3s ease-in-out infinite;
}
.ball {
  font-size: 7rem;
  animation: spin 12s linear infinite;
  filter: drop-shadow(0 20px 40px rgba(0,0,0,.5));
  position: relative;
  z-index: 2;
}
@keyframes spin {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}
@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: .6; }
  50% { transform: scale(1.2); opacity: 1; }
}
.ball-ring {
  position: absolute;
  border-radius: 50%;
  border: 1px solid rgba(16,185,129,.2);
  animation: expand 3s ease-out infinite;
}
.ring-1 { width: 220px; height: 220px; animation-delay: 0s; }
.ring-2 { width: 280px; height: 280px; animation-delay: .8s; }
@keyframes expand {
  0% { transform: scale(.9); opacity: .5; }
  100% { transform: scale(1.1); opacity: 0; }
}

/* ── FEATURES STRIP ── */
.features-strip {
  background: #0f172a;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0;
  overflow: hidden;
}
.feature-item {
  display: flex;
  align-items: center;
  gap: .6rem;
  padding: 1rem 2rem;
  border-right: 1px solid rgba(255,255,255,.07);
  white-space: nowrap;
}
.feature-item:last-child { border-right: none; }
.feature-icon { font-size: 1.1rem; }
.feature-text { font-size: .85rem; font-weight: 600; color: #94a3b8; }

/* ── SECTION LABELS ── */
.section-label {
  display: inline-block;
  font-size: .75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: #10b981;
  margin-bottom: .5rem;
}
.section-title {
  font-family: 'Syne', sans-serif;
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -1px;
  line-height: 1.15;
  margin-bottom: 2.5rem;
}
.section-title.light { color: white; }

/* ── CATEGORIES ── */
.categories-section {
  max-width: 1280px;
  margin: 0 auto;
  padding: 6rem 2.5rem;
}
.categories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 1rem;
}
.cat-card {
  position: relative;
  background: white;
  border-radius: 20px;
  padding: 2rem 1.25rem 1.5rem;
  text-align: center;
  cursor: pointer;
  overflow: hidden;
  border: 2px solid #e2e8f0;
  transition: all .3s cubic-bezier(.34,1.56,.64,1);
  box-shadow: 0 2px 12px rgba(0,0,0,.05);
}
.cat-bg {
  position: absolute;
  inset: 0;
  background: var(--cat-color);
  opacity: 0;
  transition: opacity .3s;
}
.cat-card:hover {
  transform: translateY(-6px) scale(1.02);
  border-color: var(--cat-color);
  box-shadow: 0 16px 40px rgba(0,0,0,.12);
}
.cat-card:hover .cat-bg { opacity: .06; }
.cat-card:hover .cat-name { color: var(--cat-color); }
.cat-card:hover .cat-arrow { opacity: 1; transform: translateX(0); }
.cat-emoji { font-size: 2.75rem; display: block; margin-bottom: .75rem; position: relative; z-index: 1; }
.cat-name { font-family: 'Syne', sans-serif; font-size: 1rem; font-weight: 700; color: #0f172a; margin: 0 0 .3rem; transition: color .2s; position: relative; z-index: 1; }
.cat-count { font-size: .78rem; color: #94a3b8; font-weight: 500; position: relative; z-index: 1; }
.cat-arrow {
  display: block;
  font-size: .9rem;
  color: var(--cat-color);
  margin-top: .5rem;
  opacity: 0;
  transform: translateX(-6px);
  transition: all .2s;
  position: relative;
  z-index: 1;
}

/* ── TRENDING ── */
.trending-section {
  background: white;
  padding: 6rem 2.5rem;
}
.trending-header {
  max-width: 1280px;
  margin: 0 auto 2.5rem;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
}
.view-all-btn {
  padding: .6rem 1.4rem;
  background: transparent;
  border: 2px solid #0f172a;
  border-radius: 30px;
  font-size: .85rem;
  font-weight: 700;
  color: #0f172a;
  cursor: pointer;
  font-family: inherit;
  transition: all .2s;
}
.view-all-btn:hover { background: #0f172a; color: white; }

.trending-grid {
  max-width: 1280px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 1.5rem;
}
.product-card {
  background: #f8fafc;
  border-radius: 18px;
  overflow: hidden;
  border: 1.5px solid #e2e8f0;
  transition: all .3s cubic-bezier(.34,1.56,.64,1);
}
.product-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 50px rgba(0,0,0,.1);
  border-color: #cbd5e1;
}
.product-img-wrap {
  position: relative;
  height: 210px;
  overflow: hidden;
  background: #f1f5f9;
}
.product-img-wrap img {
  width: 100%; height: 100%;
  object-fit: cover;
  transition: transform .5s;
}
.product-card:hover .product-img-wrap img { transform: scale(1.08); }
.product-overlay {
  position: absolute;
  inset: 0;
  background: rgba(15,23,42,.6);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity .25s;
}
.product-card:hover .product-overlay { opacity: 1; }
.overlay-btn {
  padding: .7rem 1.5rem;
  background: white;
  color: #0f172a;
  border: none;
  border-radius: 30px;
  font-size: .875rem;
  font-weight: 700;
  cursor: pointer;
  font-family: inherit;
  transform: translateY(8px);
  transition: transform .25s;
}
.product-card:hover .overlay-btn { transform: translateY(0); }
.badge-fire, .badge-new, .badge-discount {
  position: absolute;
  top: .75rem;
  padding: .25rem .65rem;
  border-radius: 20px;
  font-size: .72rem;
  font-weight: 800;
}
.badge-fire { left: .75rem; background: #fef3c7; color: #92400e; }
.badge-new  { left: .75rem; background: #d1fae5; color: #065f46; }
.badge-discount { right: .75rem; background: #fee2e2; color: #991b1b; }
.product-info { padding: 1.1rem 1.25rem 1.25rem; }
.product-cat {
  font-size: .72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .5px;
  color: #10b981;
}
.product-name {
  font-family: 'Syne', sans-serif;
  font-size: .975rem;
  font-weight: 700;
  color: #0f172a;
  margin: .4rem 0 .65rem;
  line-height: 1.35;
}
.product-price-row { display: flex; align-items: center; gap: .6rem; }
.product-price { font-size: 1.2rem; font-weight: 800; color: #0f172a; }
.product-orig { font-size: .85rem; color: #94a3b8; text-decoration: line-through; }

/* Empty state */
.empty-state {
  max-width: 1280px;
  margin: 0 auto;
  text-align: center;
  padding: 5rem 2rem;
  background: #f8fafc;
  border-radius: 20px;
  border: 2px dashed #e2e8f0;
}
.empty-icon { font-size: 3.5rem; display: block; margin-bottom: 1rem; opacity: .4; }
.empty-state h3 { font-family: 'Syne', sans-serif; font-size: 1.4rem; font-weight: 700; color: #0f172a; margin-bottom: .5rem; }
.empty-state p { color: #94a3b8; font-size: .9rem; }

/* ── WHY US ── */
.why-section {
  background: linear-gradient(135deg, #020617, #0f172a);
  padding: 6rem 2.5rem;
}
.why-inner {
  max-width: 1280px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5rem;
  align-items: center;
}
.why-desc {
  color: #64748b;
  line-height: 1.8;
  margin-bottom: 2rem;
  font-size: .95rem;
}
.why-cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
}
.why-card {
  background: rgba(255,255,255,.04);
  border: 1px solid rgba(255,255,255,.08);
  border-radius: 16px;
  padding: 1.5rem;
  transition: background .25s;
}
.why-card:hover { background: rgba(255,255,255,.07); }
.why-icon { font-size: 1.75rem; display: block; margin-bottom: .75rem; }
.why-card h4 { font-family: 'Syne', sans-serif; font-size: .95rem; font-weight: 700; color: white; margin-bottom: .4rem; }
.why-card p { font-size: .82rem; color: #64748b; line-height: 1.6; }

/* ── FOOTER ── */
.site-footer {
  background: #020617;
  padding: 4rem 2.5rem 2rem;
}
.footer-inner {
  max-width: 1280px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 3rem;
  padding-bottom: 3rem;
  border-bottom: 1px solid rgba(255,255,255,.07);
}
.footer-logo {
  font-family: 'Syne', sans-serif;
  font-size: 1.3rem;
  font-weight: 800;
  color: white;
  display: block;
  margin-bottom: .75rem;
}
.footer-brand p {
  color: #475569;
  font-size: .85rem;
  line-height: 1.7;
}
.footer-links-col h5 {
  font-size: .75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: #475569;
  margin-bottom: 1rem;
}
.footer-links-col a, .footer-links-col span {
  display: block;
  color: #64748b;
  text-decoration: none;
  font-size: .875rem;
  margin-bottom: .6rem;
  cursor: pointer;
  transition: color .2s;
}
.footer-links-col a:hover { color: #10b981; }
.footer-bottom {
  max-width: 1280px;
  margin: 1.5rem auto 0;
  text-align: center;
  color: #334155;
  font-size: .8rem;
}

/* ── RESPONSIVE ── */
@media (max-width: 1024px) {
  .hero-inner { grid-template-columns: 1fr; gap: 2rem; text-align: center; padding: 5rem 2rem; }
  .hero-sub { max-width: 100%; }
  .hero-cta { justify-content: center; }
  .hero-stats { justify-content: center; }
  .hero-right { display: none; }
  .why-inner { grid-template-columns: 1fr; }
  .footer-inner { grid-template-columns: 1fr 1fr; gap: 2rem; }
}
@media (max-width: 768px) {
  .hero-title { letter-spacing: -1px; }
  .categories-section, .trending-section, .why-section { padding: 4rem 1.5rem; }
  .trending-header { flex-direction: column; align-items: flex-start; gap: 1rem; }
  .why-cards { grid-template-columns: 1fr; }
  .footer-inner { grid-template-columns: 1fr; gap: 1.5rem; }
  .features-strip { justify-content: flex-start; overflow-x: auto; padding: 0 1rem; flex-wrap: nowrap; }
  .feature-item { flex-shrink: 0; }
}
@media (max-width: 480px) {
  .hero-inner { padding: 4rem 1.25rem; }
  .hero-cta { flex-direction: column; }
  .cta-primary, .cta-ghost { text-align: center; justify-content: center; }
  .trending-grid { grid-template-columns: 1fr 1fr; gap: 1rem; }
  .product-img-wrap { height: 150px; }
  .categories-grid { grid-template-columns: repeat(3, 1fr); }
}
</style>