<template>
  <div class="cart-page">
    <header class="page-header">
      <div class="header-inner">
        <router-link :to="{ name: 'Products' }" class="back-btn">← Continue Shopping</router-link>
        <h1>Shopping Cart <span v-if="cartItems.length > 0" class="count">({{ totalItems }})</span></h1>
      </div>
    </header>

    <main class="cart-main">
      <!-- Empty Cart -->
      <div v-if="cartItems.length === 0" class="empty-cart">
        <div class="empty-icon">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything yet.</p>
        <router-link :to="{ name: 'Products' }" class="btn-primary">Start Shopping</router-link>
      </div>

      <!-- Cart with items -->
      <div v-else class="cart-content">
        <!-- Items -->
        <div class="cart-items">
          <!-- Free shipping progress -->
          <div class="shipping-progress">
            <div class="progress-info">
              <span v-if="subtotal >= 50">🎉 You have free shipping!</span>
              <span v-else>Add ${{ (50 - subtotal).toFixed(2) }} more for free shipping</span>
            </div>
            <div class="progress-bar">
              <div class="progress-fill" :style="{ width: Math.min((subtotal / 50) * 100, 100) + '%' }"></div>
            </div>
          </div>

          <div v-for="item in cartItems" :key="item.id" class="cart-item">
            <img :src="item.image" :alt="item.name" class="item-img" @error="imgFallback" />
            <div class="item-info">
              <h3 class="item-name">{{ item.name }}</h3>
              <span class="item-cat">{{ item.categoryName || 'Football Gear' }}</span>
            </div>
            <div class="qty-ctrl">
              <button @click="decreaseQty(item)" class="qty-btn">−</button>
              <span class="qty-val">{{ item.quantity }}</span>
              <button @click="increaseQty(item)" class="qty-btn">+</button>
            </div>
            <div class="item-price">
              <span class="line-total">${{ (item.price * item.quantity).toFixed(2) }}</span>
              <span class="unit-price">${{ item.price.toFixed(2) }} each</span>
            </div>
            <button @click="removeItem(item)" class="remove-btn" title="Remove">🗑️</button>
          </div>

          <button @click="clearCart" class="clear-cart-btn">🗑️ Clear Cart</button>
        </div>

        <!-- Order Summary -->
        <div class="order-summary">
          <h2>Order Summary</h2>

          <div class="summary-row"><span>Subtotal ({{ totalItems }} items)</span><span>${{ subtotal.toFixed(2) }}</span></div>
          <!-- Shipping is selected at checkout — show a friendly note instead -->
          <div class="summary-row shipping-note-row">
            <span>Shipping</span>
            <span class="shipping-note">
              {{ subtotal >= 50 ? 'FREE 🎉' : 'Calculated at checkout' }}
            </span>
          </div>
          <div class="summary-row"><span>Tax (8%)</span><span>${{ tax.toFixed(2) }}</span></div>
          <div v-if="discount > 0" class="summary-row discount-row"><span>Discount (10%)</span><span>-${{ discount.toFixed(2) }}</span></div>

          <div class="summary-total">
            <span>Estimated Total</span>
            <span>${{ estimatedTotal.toFixed(2) }}</span>
          </div>
          <p class="total-note">Shipping cost will be added at checkout</p>

          <!-- Promo code -->
          <div class="promo-section">
            <div class="promo-input">
              <input v-model="promoCode" type="text" placeholder="Promo code" class="promo-inp" />
              <button @click="applyPromo" class="promo-btn">Apply</button>
            </div>
            <p v-if="promoMsg" class="promo-msg" :class="{ success: promoApplied }">{{ promoMsg }}</p>
          </div>

          <router-link :to="{ name: 'Checkout' }" class="checkout-btn">
            Proceed to Checkout →
          </router-link>

          <div class="secure-badges">
            <span>🔒 Secure Checkout</span>
            <span>💳 All Cards Accepted</span>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const cartItems = ref([])
const promoCode = ref('')
const promoMsg  = ref('')
const promoApplied = ref(false)

const loadCart = () => {
  cartItems.value = JSON.parse(localStorage.getItem('cartItems') || '[]')
}

const saveCart = () => {
  localStorage.setItem('cartItems', JSON.stringify(cartItems.value))
  window.dispatchEvent(new Event('cartUpdated'))
}

const totalItems     = computed(() => cartItems.value.reduce((s, i) => s + i.quantity, 0))
const subtotal       = computed(() => cartItems.value.reduce((s, i) => s + i.price * i.quantity, 0))
const tax            = computed(() => subtotal.value * 0.08)
const discount       = computed(() => promoApplied.value ? subtotal.value * 0.10 : 0)
// No shipping here — chosen at checkout. Show subtotal + tax + discount only.
const estimatedTotal = computed(() => subtotal.value + tax.value - discount.value)

const increaseQty = (item) => { item.quantity++; saveCart() }
const decreaseQty = (item) => { if (item.quantity > 1) { item.quantity--; saveCart() } else removeItem(item) }

const removeItem = (item) => {
  cartItems.value = cartItems.value.filter(c => c.id !== item.id)
  saveCart()
}

const clearCart = () => {
  if (confirm('Clear all items from cart?')) {
    cartItems.value = []
    saveCart()
  }
}

const applyPromo = () => {
  const valid = ['PITCH10', 'FOOTBALL10', 'SAVE10']
  if (valid.includes(promoCode.value.toUpperCase())) {
    promoApplied.value = true
    promoMsg.value = '✅ Promo code applied! 10% discount added.'
    localStorage.setItem('appliedPromo', promoCode.value)
  } else {
    promoApplied.value = false
    promoMsg.value = '❌ Invalid promo code.'
  }
}

const imgFallback = (e) => { e.target.src = 'https://ui-avatars.com/api/?name=Product&size=80&background=e2e8f0&color=94a3b8' }

onMounted(() => {
  loadCart()
  const saved = localStorage.getItem('appliedPromo')
  if (saved) { promoCode.value = saved; promoApplied.value = true }
})
</script>

<style scoped>
*{box-sizing:border-box}
.cart-page{min-height:100vh;background:#f8fafc;font-family:'Inter',sans-serif}
.page-header{background:linear-gradient(135deg,#0f172a,#1e293b);color:white;padding:1.25rem 2rem}
.header-inner{max-width:1200px;margin:0 auto;display:flex;align-items:center;gap:1.5rem;flex-wrap:wrap}
.back-btn{color:#94a3b8;text-decoration:none;font-weight:600;font-size:.9rem}
.page-header h1{margin:0;font-size:1.5rem;font-weight:800;color:white}
.count{font-size:1rem;font-weight:600;color:#10b981}
.cart-main{max-width:1200px;margin:2rem auto;padding:0 2rem}
.empty-cart{text-align:center;padding:6rem 2rem;background:white;border-radius:16px;border:1px solid #e2e8f0}
.empty-icon{font-size:5rem;margin-bottom:1.5rem;opacity:.3;display:block}
.empty-cart h2{font-size:1.75rem;font-weight:800;color:#0f172a;margin:0 0 .5rem}
.empty-cart p{color:#64748b;margin:0 0 2rem}
.btn-primary{padding:.875rem 2rem;background:linear-gradient(135deg,#3b82f6,#8b5cf6);color:white;border:none;border-radius:12px;font-weight:700;font-size:1rem;cursor:pointer;text-decoration:none;display:inline-block;font-family:inherit}
.cart-content{display:grid;grid-template-columns:1fr 360px;gap:2rem;align-items:start}
.cart-items{display:flex;flex-direction:column;gap:1.25rem}
.shipping-progress{background:white;border-radius:12px;padding:1.1rem 1.25rem;border:1px solid #e2e8f0}
.progress-info{font-size:.875rem;font-weight:600;color:#0f172a;margin-bottom:.5rem}
.progress-bar{height:8px;background:#e2e8f0;border-radius:4px;overflow:hidden}
.progress-fill{height:100%;background:linear-gradient(135deg,#10b981,#3b82f6);border-radius:4px;transition:width .4s}
.cart-item{display:flex;align-items:center;gap:1.1rem;background:white;border-radius:14px;padding:1.1rem 1.25rem;border:1px solid #e2e8f0;box-shadow:0 2px 8px rgba(0,0,0,.04)}
.item-img{width:72px;height:72px;border-radius:10px;object-fit:cover;flex-shrink:0;border:1px solid #e2e8f0}
.item-info{flex:1}
.item-name{margin:0 0 .25rem;font-size:.95rem;font-weight:700;color:#0f172a}
.item-cat{font-size:.78rem;color:#64748b;background:#f1f5f9;padding:.15rem .5rem;border-radius:5px}
.qty-ctrl{display:flex;align-items:center;background:#f8fafc;border:2px solid #e2e8f0;border-radius:9px;overflow:hidden}
.qty-btn{width:32px;height:34px;border:none;background:none;font-size:1.1rem;cursor:pointer;color:#475569;display:flex;align-items:center;justify-content:center}
.qty-val{min-width:36px;text-align:center;font-weight:800;font-size:.95rem;color:#0f172a}
.item-price{text-align:right}
.line-total{display:block;font-size:1.1rem;font-weight:800;color:#0f172a}
.unit-price{font-size:.75rem;color:#94a3b8}
.remove-btn{background:none;border:none;font-size:1.25rem;cursor:pointer;padding:.25rem;color:#ef4444;opacity:.7;transition:opacity .2s}
.remove-btn:hover{opacity:1}
.clear-cart-btn{align-self:flex-start;padding:.6rem 1.25rem;background:#fee2e2;border:2px solid #fecaca;border-radius:8px;color:#dc2626;font-weight:700;cursor:pointer;font-size:.85rem;font-family:inherit}
.order-summary{background:white;border-radius:16px;padding:1.5rem;border:1px solid #e2e8f0;box-shadow:0 4px 20px rgba(0,0,0,.06);position:sticky;top:2rem}
.order-summary h2{margin:0 0 1.25rem;font-size:1.15rem;font-weight:800;color:#0f172a}
.summary-row{display:flex;justify-content:space-between;align-items:center;padding:.6rem 0;font-size:.9rem;color:#475569;border-bottom:1px solid #f1f5f9}
.shipping-note{font-size:.82rem;font-weight:600;color:#64748b;font-style:italic}
.shipping-note-row .shipping-note{color:#10b981}
.discount-row{color:#10b981;font-weight:600}
.summary-total{display:flex;justify-content:space-between;align-items:center;padding:1rem 0 0;font-size:1.2rem;font-weight:800;color:#0f172a;margin-top:.25rem}
.total-note{font-size:.73rem;color:#94a3b8;margin:.25rem 0 0;text-align:right;font-style:italic}
.promo-section{margin:1.25rem 0}
.promo-input{display:flex;gap:.5rem}
.promo-inp{flex:1;padding:.65rem .9rem;border:2px solid #e2e8f0;border-radius:9px;font-family:inherit;font-size:.875rem;outline:none}
.promo-inp:focus{border-color:#3b82f6}
.promo-btn{padding:.65rem 1rem;background:#f1f5f9;border:2px solid #e2e8f0;border-radius:9px;font-weight:700;cursor:pointer;font-family:inherit;font-size:.875rem}
.promo-msg{font-size:.8rem;margin:.4rem 0 0;color:#dc2626}
.promo-msg.success{color:#10b981}
.checkout-btn{display:block;width:100%;padding:1rem;background:linear-gradient(135deg,#10b981,#3b82f6);color:white;border:none;border-radius:12px;font-weight:800;font-size:1rem;cursor:pointer;text-align:center;text-decoration:none;margin-top:1.25rem;font-family:inherit;transition:opacity .2s}
.checkout-btn:hover{opacity:.9}
.secure-badges{display:flex;justify-content:center;gap:1.5rem;margin-top:1rem;flex-wrap:wrap}
.secure-badges span{font-size:.78rem;color:#64748b;font-weight:600}
@media(max-width:900px){.cart-content{grid-template-columns:1fr}}
@media(max-width:600px){.cart-item{flex-wrap:wrap}.cart-main{padding:0 1rem}}
</style>