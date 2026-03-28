<template>
  <div class="homepage">

    <!-- Navbar -->
    <nav class="navbar">
      <div class="nav-inner">
        <div class="brand">
          <span class="brand-ball">&#x26BD;</span>
          <span class="brand-name">PitchPerfect</span>
        </div>

        <div class="nav-links">
          <router-link :to="{ name: 'Products' }" class="nav-link">Shop</router-link>
          <router-link :to="{ name: 'Contact' }" class="nav-link">Contact</router-link>
        </div>

        <div class="nav-actions">
          <!-- Orders -->
          <router-link :to="{ name: 'ViewOrderList' }" class="icon-btn" title="My Orders">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
          </router-link>

          <!-- Wishlist -->
          <button class="icon-btn wishlist-btn" title="Wishlist" @click="wishlistOpen = true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" :stroke="wishlistCount > 0 ? '#f43f5e' : 'currentColor'" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                :fill="wishlistCount > 0 ? '#f43f5e' : 'none'" />
            </svg>
            <span v-if="wishlistCount > 0" class="nav-badge rose">{{ wishlistCount }}</span>
          </button>

          <!-- Cart -->
          <router-link :to="{ name: 'Cart' }" class="icon-btn" title="Cart">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            <span v-if="cartCount > 0" class="nav-badge teal">{{ cartCount }}</span>
          </router-link>

          <!-- User avatar + dropdown -->
          <div class="user-menu" @click="userMenuOpen = !userMenuOpen">
            <div class="avatar">{{ userInitial }}</div>
            <div v-if="userMenuOpen" class="dropdown" @click.stop>
              <div class="dropdown-head">
                <div class="dd-avatar">{{ userInitial }}</div>
                <div>
                  <strong>{{ userName }}</strong>
                  <small>{{ userEmail }}</small>
                </div>
              </div>
              <router-link :to="{ name: 'ViewOrderList' }" class="dd-item" @click="userMenuOpen = false">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                My Orders
              </router-link>
              <router-link :to="{ name: 'Cart' }" class="dd-item" @click="userMenuOpen = false">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                My Cart
              </router-link>
              <button class="dd-item danger" @click.stop="logout">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>

    <!-- ── Wishlist Drawer ── -->
    <transition name="drawer">
      <div v-if="wishlistOpen" class="drawer-backdrop" @click.self="wishlistOpen = false">
        <div class="wishlist-drawer">
          <div class="drawer-head">
            <div class="drawer-title-wrap">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#f43f5e" stroke="#f43f5e" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              <h2>Wishlist</h2>
              <span class="drawer-count">{{ wishlistItems.length }}</span>
            </div>
            <button class="drawer-close" @click="wishlistOpen = false">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>

          <!-- Empty -->
          <div v-if="wishlistItems.length === 0" class="drawer-empty">
            <div class="empty-heart">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </div>
            <p class="empty-title">Your wishlist is empty</p>
            <p class="empty-sub">Browse the store and heart products you love.</p>
            <router-link :to="{ name: 'Products' }" class="shop-btn" @click="wishlistOpen = false">Browse Products</router-link>
          </div>

          <!-- Items -->
          <div v-else class="drawer-items">
            <div v-for="item in wishlistItems" :key="item.id" class="wishlist-item">
              <img :src="item.image" :alt="item.name" class="item-img" @error="imgFallback" />
              <div class="item-info">
                <p class="item-name">{{ item.name }}</p>
                <span class="item-cat">{{ item.categoryName || item.category }}</span>
                <p class="item-price">${{ Number(item.price).toFixed(2) }}
                  <s v-if="item.comparePrice" class="item-orig">${{ Number(item.comparePrice).toFixed(2) }}</s>
                </p>
              </div>
              <div class="item-actions">
                <button class="cart-add-btn" @click="addToCart(item)" title="Add to Cart">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                </button>
                <button class="remove-btn" @click="removeFromWishlist(item.id)" title="Remove">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
                </button>
              </div>
            </div>
          </div>

          <div v-if="wishlistItems.length > 0" class="drawer-foot">
            <router-link :to="{ name: 'Products' }" class="shop-btn outline" @click="wishlistOpen = false">Continue Shopping</router-link>
            <router-link :to="{ name: 'Cart' }" class="shop-btn" @click="wishlistOpen = false">Go to Cart</router-link>
          </div>
        </div>
      </div>
    </transition>

    <!-- Hero -->
    <section class="hero">
      <div class="hero-inner">
        <div class="hero-content">
          <div class="hero-badge">&#x1F3C6; Premium Football Store</div>
          <h1>Everything for the <span class="accent">Beautiful Game</span></h1>
          <p>Shop professional football gear, jerseys, boots, and accessories. Quality gear for players at every level.</p>
          <div class="hero-actions">
            <router-link :to="{ name: 'Products' }" class="btn-primary">Shop Now
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </router-link>
            <router-link :to="{ name: 'Contact' }" class="btn-outline">Contact Us</router-link>
          </div>
          <div class="hero-stats">
            <div class="stat"><strong>500+</strong><span>Products</span></div>
            <div class="stat-div"></div>
            <div class="stat"><strong>10k+</strong><span>Customers</span></div>
            <div class="stat-div"></div>
            <div class="stat"><strong>&#x2B50; 4.9</strong><span>Rating</span></div>
          </div>
        </div>
        <div class="hero-visual" aria-hidden="true">&#x26BD;</div>
      </div>
    </section>

    <!-- Features -->
    <section class="features">
      <div class="features-grid">
        <div class="feat-card" v-for="f in features" :key="f.title">
          <span class="feat-icon">{{ f.icon }}</span>
          <h3>{{ f.title }}</h3>
          <p>{{ f.desc }}</p>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-section">
      <div class="cta-inner">
        <h2>Ready to Level Up Your Game?</h2>
        <p>Browse our full collection of premium football gear</p>
        <router-link :to="{ name: 'Products' }" class="btn-primary">Browse All Products
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </router-link>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="footer-inner">
        <div class="footer-brand">&#x26BD; PitchPerfect</div>
        <div class="footer-links">
          <router-link :to="{ name: 'Products' }">Shop</router-link>
          <router-link :to="{ name: 'Contact' }">Contact</router-link>
          <router-link :to="{ name: 'Cart' }">Cart</router-link>
          <router-link :to="{ name: 'ViewOrderList' }">Orders</router-link>
        </div>
      </div>
      <p class="copy">&#169; 2024 PitchPerfect. All rights reserved.</p>
    </footer>

    <div v-if="userMenuOpen" class="overlay" @click="userMenuOpen = false"></div>
  </div>
</template>
<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useStore } from 'vuex'

const router = useRouter()
const store  = useStore()

const userMenuOpen = ref(false)
const wishlistOpen = ref(false)
const cartCount    = ref(0)
const wishlistItems = ref([])

const features = [
  { icon: '\u{1F69A}', title: 'Free Shipping',  desc: 'Free delivery on orders over $50 anywhere in Nepal' },
  { icon: '\u2705',    title: 'Authentic Gear',  desc: 'All products are 100% genuine and verified' },
  { icon: '\u21A9\uFE0F', title: '30-Day Returns', desc: 'Not satisfied? Return hassle-free within 30 days' },
  { icon: '\u{1F4AC}', title: '24/7 Support',    desc: 'Our team is available around the clock to help you' },
]

const userName = computed(() => {
  const user = store.state.user || JSON.parse(localStorage.getItem('user') || '{}')
  return user.name || 'User'
})
const userEmail = computed(() => {
  const user = store.state.user || JSON.parse(localStorage.getItem('user') || '{}')
  return user.email || ''
})
const userInitial  = computed(() => userName.value.charAt(0).toUpperCase())
const wishlistCount = computed(() => wishlistItems.value.length)

const loadWishlist = () => {
  wishlistItems.value = JSON.parse(localStorage.getItem('wishlist') || '[]')
}

const updateCartCount = () => {
  const cart = JSON.parse(localStorage.getItem('cartItems') || '[]')
  cartCount.value = cart.reduce((s, i) => s + i.quantity, 0)
}

const removeFromWishlist = (id) => {
  wishlistItems.value = wishlistItems.value.filter(p => p.id !== id)
  localStorage.setItem('wishlist', JSON.stringify(wishlistItems.value))
  window.dispatchEvent(new CustomEvent('wishlistUpdated'))
}

const addToCart = (item) => {
  const cart = JSON.parse(localStorage.getItem('cartItems') || '[]')
  const existing = cart.find(c => c.id === item.id)
  if (existing) {
    existing.quantity += 1
  } else {
    cart.push({ ...item, quantity: 1, inCart: true })
  }
  localStorage.setItem('cartItems', JSON.stringify(cart))
  updateCartCount()
  window.dispatchEvent(new CustomEvent('cartUpdated'))
  removeFromWishlist(item.id)
}

const imgFallback = (e) => {
  e.target.src = 'https://ui-avatars.com/api/?name=P&size=80&background=1e293b&color=64748b'
}

const logout = () => {
  localStorage.removeItem('auth_token')
  localStorage.removeItem('user')
  sessionStorage.removeItem('auth_token')
  sessionStorage.removeItem('user')
  try { store.commit('clearUser') } catch {}
  router.push({ name: 'Landing' })
}

const onCartUpdated    = () => updateCartCount()
const onWishlistUpdated = () => loadWishlist()

onMounted(() => {
  updateCartCount()
  loadWishlist()
  window.addEventListener('cartUpdated', onCartUpdated)
  window.addEventListener('wishlistUpdated', onWishlistUpdated)
})
onUnmounted(() => {
  window.removeEventListener('cartUpdated', onCartUpdated)
  window.removeEventListener('wishlistUpdated', onWishlistUpdated)
})
</script>
<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=DM+Sans:wght@400;500;600&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

.homepage {
  min-height: 100vh;
  font-family: 'DM Sans', sans-serif;
  color: #0f172a;
  background: #f8fafc;
}

/* ══════════════════════════════
   NAVBAR
══════════════════════════════ */
.navbar {
  background: linear-gradient(135deg, #020617, #0f172a);
  padding: .85rem 2rem;
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid rgba(255,255,255,.05);
}
.nav-inner {
  max-width: 1300px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 1.5rem;
}
.brand { display: flex; align-items: center; gap: .5rem; }
.brand-ball { font-size: 1.2rem; }
.brand-name {
  font-family: 'Syne', sans-serif;
  font-size: 1.1rem;
  font-weight: 800;
  color: #10b981;
  letter-spacing: -.2px;
}
.nav-links { display: flex; gap: 1.5rem; margin-left: 1rem; }
.nav-link {
  color: #64748b;
  text-decoration: none;
  font-size: .875rem;
  font-weight: 600;
  transition: color .15s;
}
.nav-link:hover, .nav-link.router-link-active { color: white; }

.nav-actions { margin-left: auto; display: flex; align-items: center; gap: .35rem; }

.icon-btn {
  position: relative;
  width: 38px; height: 38px;
  background: rgba(255,255,255,.04);
  border: 1px solid rgba(255,255,255,.07);
  border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  color: #94a3b8;
  text-decoration: none;
  cursor: pointer;
  transition: all .15s;
  font-family: inherit;
}
.icon-btn:hover { background: rgba(255,255,255,.09); color: white; border-color: rgba(255,255,255,.14); }

.wishlist-btn.icon-btn:hover {
  border-color: rgba(244,63,94,.3);
  background: rgba(244,63,94,.08);
  color: #f43f5e;
}

.nav-badge {
  position: absolute;
  top: -5px; right: -5px;
  min-width: 17px; height: 17px;
  border-radius: 9px;
  display: flex; align-items: center; justify-content: center;
  font-size: .6rem; font-weight: 800;
  padding: 0 .25rem;
  border: 1.5px solid #020617;
}
.nav-badge.teal  { background: #10b981; color: white; }
.nav-badge.rose  { background: #f43f5e; color: white; }

/* User menu */
.user-menu { position: relative; cursor: pointer; margin-left: .25rem; }
.avatar {
  width: 36px; height: 36px;
  background: linear-gradient(135deg, #10b981, #3b82f6);
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-family: 'Syne', sans-serif;
  font-size: .9rem; font-weight: 800;
  color: white;
  border: 2px solid rgba(255,255,255,.1);
  transition: border-color .15s;
}
.user-menu:hover .avatar { border-color: rgba(255,255,255,.25); }

.dropdown {
  position: absolute;
  top: calc(100% + .65rem); right: 0;
  background: white;
  border-radius: 14px;
  box-shadow: 0 16px 48px rgba(0,0,0,.18);
  border: 1px solid #e2e8f0;
  min-width: 210px;
  overflow: hidden;
  z-index: 200;
}
.dropdown-head {
  display: flex; align-items: center; gap: .75rem;
  padding: 1rem 1rem .85rem;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
}
.dd-avatar {
  width: 34px; height: 34px;
  background: linear-gradient(135deg, #10b981, #3b82f6);
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-family: 'Syne', sans-serif;
  font-weight: 800; font-size: .85rem; color: white;
  flex-shrink: 0;
}
.dropdown-head strong { display: block; font-size: .875rem; color: #0f172a; font-weight: 700; }
.dropdown-head small  { font-size: .75rem; color: #64748b; }
.dd-item {
  display: flex; align-items: center; gap: .65rem;
  padding: .72rem 1rem;
  color: #374151;
  text-decoration: none;
  font-size: .85rem; font-weight: 600;
  border: none; background: none; width: 100%;
  text-align: left; cursor: pointer;
  transition: background .15s;
  font-family: inherit;
}
.dd-item:hover { background: #f8fafc; }
.dd-item.danger { color: #dc2626; }
.dd-item.danger:hover { background: #fef2f2; }

/* ══════════════════════════════
   WISHLIST DRAWER
══════════════════════════════ */
.drawer-backdrop {
  position: fixed; inset: 0;
  background: rgba(2,6,23,.55);
  z-index: 300;
  display: flex; justify-content: flex-end;
  backdrop-filter: blur(4px);
}
.wishlist-drawer {
  width: 420px;
  max-width: 95vw;
  height: 100vh;
  background: #0d1828;
  border-left: 1px solid rgba(255,255,255,.07);
  display: flex; flex-direction: column;
  overflow: hidden;
}

.drawer-head {
  display: flex; align-items: center; justify-content: space-between;
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid rgba(255,255,255,.07);
  background: #111f33;
  flex-shrink: 0;
}
.drawer-title-wrap { display: flex; align-items: center; gap: .6rem; }
.drawer-title-wrap h2 {
  font-family: 'Syne', sans-serif;
  font-size: 1rem; font-weight: 800;
  color: #e8f0fa; letter-spacing: -.2px;
}
.drawer-count {
  background: rgba(244,63,94,.15);
  color: #fb7185;
  border: 1px solid rgba(244,63,94,.25);
  padding: .12rem .55rem;
  border-radius: 20px;
  font-size: .7rem; font-weight: 800;
  font-family: 'DM Mono', monospace;
}
.drawer-close {
  width: 32px; height: 32px;
  background: rgba(255,255,255,.04);
  border: 1px solid rgba(255,255,255,.07);
  border-radius: 8px;
  color: #64748b;
  cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: all .15s;
}
.drawer-close:hover { color: #e8f0fa; border-color: rgba(255,255,255,.15); }

/* Empty state */
.drawer-empty {
  flex: 1;
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  padding: 2.5rem;
  text-align: center;
  gap: .5rem;
}
.empty-heart { color: rgba(244,63,94,.2); margin-bottom: .5rem; }
.empty-title {
  font-family: 'Syne', sans-serif;
  font-size: .95rem; font-weight: 800;
  color: #e8f0fa;
}
.empty-sub { font-size: .82rem; color: #4b6a8a; margin-bottom: .75rem; }

/* Items list */
.drawer-items {
  flex: 1;
  overflow-y: auto;
  padding: .75rem 1rem;
  display: flex; flex-direction: column; gap: .6rem;
}
.drawer-items::-webkit-scrollbar { width: 4px; }
.drawer-items::-webkit-scrollbar-track { background: transparent; }
.drawer-items::-webkit-scrollbar-thumb { background: rgba(255,255,255,.07); border-radius: 2px; }

.wishlist-item {
  display: flex; align-items: center; gap: .9rem;
  padding: .85rem;
  background: #111f33;
  border: 1px solid rgba(255,255,255,.06);
  border-radius: 10px;
  transition: border-color .15s;
}
.wishlist-item:hover { border-color: rgba(244,63,94,.2); }
.item-img {
  width: 58px; height: 58px;
  border-radius: 8px;
  object-fit: cover;
  background: #162540;
  border: 1px solid rgba(255,255,255,.06);
  flex-shrink: 0;
}
.item-info { flex: 1; min-width: 0; }
.item-name {
  font-size: .82rem; font-weight: 700;
  color: #cdd9ea;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  margin-bottom: .2rem;
}
.item-cat {
  display: inline-block;
  background: rgba(99,102,241,.1);
  color: #a5b4fc;
  border: 1px solid rgba(99,102,241,.2);
  padding: .08rem .45rem;
  border-radius: 20px;
  font-size: .62rem; font-weight: 700;
  text-transform: uppercase; letter-spacing: .3px;
  margin-bottom: .3rem;
}
.item-price {
  font-size: .85rem; font-weight: 700;
  color: #e8f0fa;
  font-family: 'DM Mono', monospace;
}
.item-orig { font-size: .75rem; color: #4b6a8a; margin-left: .35rem; font-weight: 400; }

.item-actions { display: flex; flex-direction: column; gap: .35rem; }
.cart-add-btn, .remove-btn {
  width: 30px; height: 30px;
  border: none; border-radius: 8px;
  cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: all .15s;
  flex-shrink: 0;
}
.cart-add-btn {
  background: rgba(16,185,129,.1);
  border: 1px solid rgba(16,185,129,.2);
  color: #34d399;
}
.cart-add-btn:hover { background: rgba(16,185,129,.2); }
.remove-btn {
  background: rgba(244,63,94,.07);
  border: 1px solid rgba(244,63,94,.15);
  color: #fb7185;
}
.remove-btn:hover { background: rgba(244,63,94,.15); }

/* Drawer footer */
.drawer-foot {
  display: flex; gap: .65rem;
  padding: 1rem 1.25rem;
  border-top: 1px solid rgba(255,255,255,.07);
  background: #111f33;
  flex-shrink: 0;
}
.shop-btn {
  flex: 1;
  display: inline-flex; align-items: center; justify-content: center;
  padding: .65rem 1rem;
  border-radius: 10px;
  font-size: .8rem; font-weight: 700;
  text-decoration: none; cursor: pointer; font-family: inherit;
  transition: all .18s;
  border: none;
  background: linear-gradient(135deg, #0f6a5e, #1a4f7a);
  border: 1px solid rgba(45,212,191,.25);
  color: #2dd4bf;
}
.shop-btn:hover { background: linear-gradient(135deg, #147a6d, #1f5e90); }
.shop-btn.outline {
  background: rgba(255,255,255,.04);
  border: 1px solid rgba(255,255,255,.1);
  color: #7a96b0;
}
.shop-btn.outline:hover { background: rgba(255,255,255,.08); color: #cdd9ea; }

/* Drawer animation */
.drawer-enter-active { animation: slideIn .28s cubic-bezier(.16,1,.3,1); }
.drawer-leave-active { animation: slideIn .2s cubic-bezier(.4,0,1,1) reverse; }
@keyframes slideIn {
  from { transform: translateX(100%); opacity: .5; }
  to   { transform: translateX(0);    opacity: 1; }
}

/* ══════════════════════════════
   HERO
══════════════════════════════ */
.hero {
  background: linear-gradient(145deg, #020617, #0f172a, #0d1f3c);
  color: white;
  padding: 5.5rem 2rem 4rem;
  position: relative;
  overflow: hidden;
}
.hero::before {
  content: '';
  position: absolute; inset: 0;
  background: radial-gradient(ellipse at 70% 50%, rgba(16,185,129,.06) 0%, transparent 60%);
  pointer-events: none;
}
.hero-inner {
  max-width: 1300px;
  margin: 0 auto;
  display: flex; align-items: center; gap: 3rem;
  position: relative; z-index: 1;
}
.hero-content { flex: 1; }
.hero-badge {
  display: inline-block;
  background: rgba(16,185,129,.1);
  color: #10b981;
  border: 1px solid rgba(16,185,129,.2);
  padding: .4rem 1rem;
  border-radius: 25px;
  font-size: .8rem; font-weight: 700;
  margin-bottom: 1.5rem;
  letter-spacing: .2px;
}
.hero-content h1 {
  font-family: 'Syne', sans-serif;
  font-size: 3rem; font-weight: 900;
  line-height: 1.1; letter-spacing: -1px;
  margin-bottom: 1.1rem;
}
.accent {
  background: linear-gradient(135deg, #10b981, #3b82f6);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  background-clip: text;
}
.hero-content p {
  color: #64748b;
  font-size: 1rem; line-height: 1.75;
  margin-bottom: 2rem;
  max-width: 500px;
}
.hero-actions { display: flex; gap: .85rem; flex-wrap: wrap; margin-bottom: 2.5rem; }
.btn-primary {
  display: inline-flex; align-items: center; gap: .5rem;
  padding: .85rem 1.75rem;
  background: linear-gradient(135deg, #10b981, #3b82f6);
  color: white; border: none; border-radius: 12px;
  font-weight: 700; font-size: .95rem;
  cursor: pointer; text-decoration: none;
  transition: all .2s;
  box-shadow: 0 4px 20px rgba(16,185,129,.25);
}
.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(16,185,129,.35); }
.btn-outline {
  display: inline-flex; align-items: center;
  padding: .85rem 1.75rem;
  background: rgba(255,255,255,.05);
  color: #94a3b8;
  border: 1px solid rgba(255,255,255,.12);
  border-radius: 12px;
  font-weight: 600; font-size: .95rem;
  cursor: pointer; text-decoration: none;
  transition: all .2s;
}
.btn-outline:hover { background: rgba(255,255,255,.09); color: white; }
.hero-stats { display: flex; align-items: center; gap: 1.25rem; flex-wrap: wrap; }
.stat { display: flex; flex-direction: column; gap: .15rem; }
.stat strong { font-family: 'Syne', sans-serif; font-size: 1.4rem; font-weight: 800; color: #10b981; }
.stat span { font-size: .72rem; color: #475569; text-transform: uppercase; letter-spacing: .6px; }
.stat-div { width: 1px; height: 30px; background: rgba(255,255,255,.08); }
.hero-visual {
  font-size: 10rem; opacity: .06; flex-shrink: 0; line-height: 1;
  animation: spin 30s linear infinite;
  user-select: none;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* ── Features ── */
.features { background: white; padding: 4rem 2rem; }
.features-grid {
  max-width: 1300px; margin: 0 auto;
  display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
}
.feat-card {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 1.75rem;
  text-align: center;
  transition: all .2s;
}
.feat-card:hover { border-color: #10b981; transform: translateY(-3px); box-shadow: 0 8px 24px rgba(0,0,0,.07); }
.feat-icon { font-size: 2.25rem; display: block; margin-bottom: .9rem; }
.feat-card h3 { font-family: 'Syne', sans-serif; font-size: .95rem; font-weight: 800; color: #0f172a; margin-bottom: .4rem; }
.feat-card p  { font-size: .82rem; color: #64748b; line-height: 1.65; }

/* ── CTA ── */
.cta-section {
  background: linear-gradient(145deg, #020617, #0f172a);
  color: white;
  text-align: center;
  padding: 5rem 2rem;
}
.cta-inner { max-width: 600px; margin: 0 auto; }
.cta-section h2 {
  font-family: 'Syne', sans-serif;
  font-size: 2.25rem; font-weight: 900;
  letter-spacing: -1px; margin-bottom: .75rem;
}
.cta-section p { color: #64748b; font-size: .95rem; margin-bottom: 2rem; }

/* ── Footer ── */
.footer {
  background: #020617;
  color: white;
  padding: 2rem;
  border-top: 1px solid rgba(255,255,255,.05);
}
.footer-inner {
  max-width: 1300px; margin: 0 auto;
  display: flex; justify-content: space-between; align-items: center;
  flex-wrap: wrap; gap: 1rem; margin-bottom: 1.25rem;
}
.footer-brand { font-family: 'Syne', sans-serif; font-weight: 800; color: #10b981; font-size: .95rem; }
.footer-links { display: flex; gap: 1.5rem; }
.footer-links a { color: #475569; text-decoration: none; font-size: .85rem; transition: color .15s; }
.footer-links a:hover { color: white; }
.copy { text-align: center; color: #334155; font-size: .75rem; }

.overlay { position: fixed; inset: 0; z-index: 99; }

/* ── Responsive ── */
@media (max-width: 768px) {
  .hero-inner { flex-direction: column; text-align: center; padding-bottom: 1rem; }
  .hero-visual { display: none; }
  .hero-content h1 { font-size: 2rem; }
  .hero-content p { margin-left: auto; margin-right: auto; }
  .hero-actions { justify-content: center; }
  .hero-stats { justify-content: center; }
  .footer-inner { flex-direction: column; text-align: center; }
  .wishlist-drawer { width: 100vw; }
  .nav-links { display: none; }
}
@media (max-width: 480px) {
  .navbar { padding: .75rem 1rem; }
  .hero { padding: 3.5rem 1.25rem 3rem; }
}
</style>