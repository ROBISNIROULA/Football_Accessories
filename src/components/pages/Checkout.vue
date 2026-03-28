<template>
  <div class="checkout-page">
    <header class="page-header">
      <div class="header-inner">
        <router-link :to="{ name: 'Cart' }" class="back-btn">← Back to Cart</router-link>
        <h1>Checkout</h1>
      </div>
      <!-- Progress Steps -->
      <div class="steps">
        <div v-for="(step, i) in steps" :key="step" class="step" :class="{ active: currentStep >= i + 1, done: currentStep > i + 1 }">
          <div class="step-circle">{{ currentStep > i + 1 ? '✓' : i + 1 }}</div>
          <span class="step-label">{{ step }}</span>
        </div>
      </div>
    </header>

    <main class="checkout-main">
      <!-- Order placed success -->
      <div v-if="orderPlaced" class="success-screen">
        <div class="success-icon">🎉</div>
        <h2>Order Placed Successfully!</h2>
        <p>Order <strong>#{{ placedOrderId }}</strong> has been confirmed.</p>
        <p class="success-sub">You'll receive a confirmation email shortly.</p>
        <div class="success-actions">
          <router-link :to="{ name: 'ViewOrderList' }" class="btn-primary">View My Orders</router-link>
          <router-link :to="{ name: 'Products' }" class="btn-outline">Continue Shopping</router-link>
        </div>
      </div>

      <div v-else class="checkout-grid">
        <!-- Left: Forms -->
        <div class="forms-col">
          <!-- Step 1: Shipping Info -->
          <div v-if="currentStep === 1" class="form-card">
            <h2>Shipping Information</h2>
            <div class="form-grid">
              <div class="form-group full">
                <label>Full Name <span class="req">*</span></label>
                <input v-model="shipping.fullName" type="text" class="inp" :class="{ error: shippingErrors.fullName }" @input="shippingErrors.fullName = ''" placeholder="John Doe" />
                <span v-if="shippingErrors.fullName" class="err">{{ shippingErrors.fullName }}</span>
              </div>
              <div class="form-group">
                <label>Email <span class="req">*</span></label>
                <input v-model="shipping.email" type="email" class="inp" :class="{ error: shippingErrors.email }" @input="shippingErrors.email = ''" placeholder="you@example.com" />
                <span v-if="shippingErrors.email" class="err">{{ shippingErrors.email }}</span>
              </div>
              <div class="form-group">
                <label>Phone</label>
                <input v-model="shipping.phone" type="tel" class="inp" placeholder="+977 98XXXXXXXX" />
              </div>
              <div class="form-group full">
                <label>Address <span class="req">*</span></label>
                <input v-model="shipping.address" type="text" class="inp" :class="{ error: shippingErrors.address }" @input="shippingErrors.address = ''" placeholder="Street address" />
                <span v-if="shippingErrors.address" class="err">{{ shippingErrors.address }}</span>
              </div>
              <div class="form-group">
                <label>City <span class="req">*</span></label>
                <input v-model="shipping.city" type="text" class="inp" :class="{ error: shippingErrors.city }" @input="shippingErrors.city = ''" placeholder="Kathmandu" />
                <span v-if="shippingErrors.city" class="err">{{ shippingErrors.city }}</span>
              </div>
              <div class="form-group">
                <label>Province</label>
                <input v-model="shipping.province" type="text" class="inp" placeholder="Bagmati Province" />
              </div>
            </div>
            <button @click="nextStep" class="btn-primary full-width">Continue to Shipping Method →</button>
          </div>

          <!-- Step 2: Shipping Method -->
          <div v-if="currentStep === 2" class="form-card">
            <h2>Shipping Method</h2>
            <div class="shipping-options">
              <label v-for="opt in shippingOptions" :key="opt.id" class="shipping-opt" :class="{ active: selectedShipping === opt.id }">
                <input type="radio" v-model="selectedShipping" :value="opt.id" style="display:none" />
                <div class="opt-info">
                  <strong>{{ opt.name }}</strong>
                  <small>{{ opt.desc }}</small>
                </div>
                <span class="opt-price">{{ opt.price === 0 ? 'FREE' : '$' + opt.price.toFixed(2) }}</span>
              </label>
            </div>
            <div class="step-actions">
              <button @click="currentStep = 1" class="btn-outline">← Back</button>
              <button @click="nextStep" class="btn-primary">Continue to Payment →</button>
            </div>
          </div>

          <!-- Step 3: Payment -->
          <div v-if="currentStep === 3" class="form-card">
            <h2>Payment</h2>
            <div class="payment-options">
              <label v-for="opt in paymentOptions" :key="opt.id" class="payment-opt" :class="{ active: selectedPayment === opt.id }">
                <input type="radio" v-model="selectedPayment" :value="opt.id" style="display:none" />
                <span>{{ opt.icon }}</span>
                <span>{{ opt.name }}</span>
              </label>
            </div>
            <!-- Card fields (shown for card payment) -->
            <div v-if="selectedPayment === 'card'" class="card-fields">
              <div class="form-group">
                <label>Card Number</label>
                <input v-model="cardDetails.number" type="text" class="inp" placeholder="1234 5678 9012 3456" maxlength="19" />
              </div>
              <div class="row2">
                <div class="form-group">
                  <label>Expiry</label>
                  <input v-model="cardDetails.expiry" type="text" class="inp" placeholder="MM/YY" maxlength="5" />
                </div>
                <div class="form-group">
                  <label>CVV</label>
                  <input v-model="cardDetails.cvv" type="password" class="inp" placeholder="•••" maxlength="4" />
                </div>
              </div>
            </div>
            <div class="step-actions">
              <button @click="currentStep = 2" class="btn-outline">← Back</button>
              <button @click="placeOrder" class="btn-primary" :disabled="placingOrder">
                {{ placingOrder ? 'Placing Order...' : '✅ Place Order' }}
              </button>
            </div>
          </div>
        </div>

        <!-- Right: Order Summary -->
        <div class="summary-col">
          <div class="summary-card">
            <h2>Order Summary</h2>
            <div class="summary-items">
              <div v-for="item in cartItems" :key="item.id" class="summary-item">
                <img :src="item.image" :alt="item.name" class="summary-img" @error="imgFallback" />
                <div class="summary-item-info">
                  <span class="summary-name">{{ item.name }}</span>
                  <span class="summary-qty">Qty: {{ item.quantity }}</span>
                </div>
                <span class="summary-price">${{ (item.price * item.quantity).toFixed(2) }}</span>
              </div>
            </div>
            <div class="summary-rows">
              <div class="summary-row"><span>Subtotal</span><span>${{ subtotal.toFixed(2) }}</span></div>
              <div class="summary-row"><span>Shipping</span><span>{{ selectedShippingCost === 0 ? 'FREE' : '$' + selectedShippingCost.toFixed(2) }}</span></div>
              <div class="summary-row"><span>Tax (8%)</span><span>${{ tax.toFixed(2) }}</span></div>
              <div class="summary-total"><span>Total</span><span>${{ total.toFixed(2) }}</span></div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const currentStep  = ref(1)
const orderPlaced  = ref(false)
const placingOrder = ref(false)
const placedOrderId = ref('')
const cartItems    = ref([])
const selectedShipping = ref('standard')
const selectedPayment  = ref('card')

const steps = ['Shipping Info', 'Shipping Method', 'Payment']

const shippingOptions = [
  { id: 'standard',  name: 'Standard Shipping', desc: '5-7 business days',  price: 0 },
  { id: 'express',   name: 'Express Shipping',   desc: '2-3 business days',  price: 9.99 },
  { id: 'overnight', name: 'Overnight Shipping', desc: 'Next business day',   price: 19.99 }
]

const paymentOptions = [
  { id: 'card',   icon: '💳', name: 'Credit / Debit Card' },
  { id: 'esewa',  icon: '🟢', name: 'eSewa' },
  { id: 'khalti', icon: '🟣', name: 'Khalti' },
  { id: 'cod',    icon: '💵', name: 'Cash on Delivery' }
]

const shipping = reactive({ fullName: '', email: '', phone: '', address: '', city: '', province: '' })
const shippingErrors = reactive({ fullName: '', email: '', address: '', city: '' })

const cardDetails = reactive({ number: '', expiry: '', cvv: '' })

const subtotal = computed(() => cartItems.value.reduce((s, i) => s + i.price * i.quantity, 0))
const selectedShippingCost = computed(() => shippingOptions.find(o => o.id === selectedShipping.value)?.price || 0)
const tax   = computed(() => subtotal.value * 0.08)
const total = computed(() => subtotal.value + selectedShippingCost.value + tax.value)

const validateShipping = () => {
  let ok = true
  if (!shipping.fullName.trim()) { shippingErrors.fullName = 'Required'; ok = false }
  if (!shipping.email)           { shippingErrors.email = 'Required'; ok = false }
  if (!shipping.address.trim())  { shippingErrors.address = 'Required'; ok = false }
  if (!shipping.city.trim())     { shippingErrors.city = 'Required'; ok = false }
  return ok
}

const nextStep = () => {
  if (currentStep.value === 1 && !validateShipping()) return
  if (currentStep.value < 3) currentStep.value++
}

const placeOrder = async () => {
  placingOrder.value = true
  try {
    await new Promise(r => setTimeout(r, 800))

    const orderId = `ORD-${Date.now()}`
    const order = {
      id: orderId,
      items: cartItems.value,
      shippingInfo: { ...shipping },
      shippingMethod: selectedShipping.value,
      paymentMethod: selectedPayment.value,
      subtotal: subtotal.value,
      shippingCost: selectedShippingCost.value,
      tax: tax.value,
      totalAmount: total.value,
      status: 'pending',
      date: new Date().toISOString()
    }

    // Save order to localStorage
    const orders = JSON.parse(localStorage.getItem('userOrders') || '[]')
    orders.push(order)
    localStorage.setItem('userOrders', JSON.stringify(orders))

    // Clear cart and promo
    localStorage.removeItem('cartItems')
    localStorage.removeItem('appliedPromo')
    window.dispatchEvent(new Event('cartUpdated'))

    placedOrderId.value = orderId
    orderPlaced.value = true
    currentStep.value = 4
  } finally {
    placingOrder.value = false
  }
}

const imgFallback = (e) => { e.target.src = 'https://ui-avatars.com/api/?name=Product&size=64&background=e2e8f0&color=94a3b8' }

onMounted(() => {
  cartItems.value = JSON.parse(localStorage.getItem('cartItems') || '[]')
  if (cartItems.value.length === 0 && !orderPlaced.value) router.push({ name: 'Cart' })

  // Pre-fill from saved shipping info
  const saved = JSON.parse(localStorage.getItem('shippingInfo') || '{}')
  if (saved.fullName) Object.assign(shipping, saved)
})
</script>

<style scoped>
*{box-sizing:border-box}
.checkout-page{min-height:100vh;background:#f8fafc;font-family:'Inter',sans-serif}
.page-header{background:linear-gradient(135deg,#0f172a,#1e293b);color:white;padding:1.25rem 2rem 0}
.header-inner{max-width:1200px;margin:0 auto;display:flex;align-items:center;gap:1.5rem}
.back-btn{color:#94a3b8;text-decoration:none;font-weight:600;font-size:.9rem}
.page-header h1{margin:0;font-size:1.5rem;font-weight:800}
.steps{max-width:1200px;margin:1.5rem auto 0;display:flex;padding-bottom:1.5rem;gap:0}
.step{flex:1;display:flex;align-items:center;flex-direction:column;position:relative}
.step::after{content:'';position:absolute;top:18px;left:calc(50% + 20px);right:calc(-50% + 20px);height:2px;background:rgba(255,255,255,.2);z-index:0}
.step:last-child::after{display:none}
.step-circle{width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.1);border:2px solid rgba(255,255,255,.3);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:.85rem;color:rgba(255,255,255,.5);position:relative;z-index:1}
.step.active .step-circle{background:#10b981;border-color:#10b981;color:white}
.step.done .step-circle{background:#3b82f6;border-color:#3b82f6;color:white}
.step-label{font-size:.75rem;color:rgba(255,255,255,.5);margin-top:.4rem;font-weight:600;text-align:center}
.step.active .step-label,.step.done .step-label{color:white}
.checkout-main{max-width:1200px;margin:2rem auto;padding:0 2rem}
.success-screen{text-align:center;background:white;border-radius:20px;padding:5rem 3rem;border:1px solid #e2e8f0}
.success-icon{font-size:5rem;margin-bottom:1.5rem;display:block}
.success-screen h2{font-size:2rem;font-weight:800;color:#0f172a;margin:0 0 .75rem}
.success-screen p{color:#64748b;margin:0 0 .5rem;font-size:1rem}
.success-sub{font-size:.875rem}
.success-actions{display:flex;gap:1rem;justify-content:center;margin-top:2rem;flex-wrap:wrap}
.checkout-grid{display:grid;grid-template-columns:1fr 360px;gap:2rem;align-items:start}
.forms-col{display:flex;flex-direction:column;gap:1.5rem}
.form-card{background:white;border-radius:16px;padding:1.75rem;box-shadow:0 4px 20px rgba(0,0,0,.06);border:1px solid #e2e8f0}
.form-card h2{margin:0 0 1.5rem;font-size:1.15rem;font-weight:800;color:#0f172a}
.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:1.1rem;margin-bottom:1.5rem}
.form-group{display:flex;flex-direction:column;gap:.35rem}
.form-group.full{grid-column:1/-1}
label{font-size:.85rem;font-weight:600;color:#334155}
.req{color:#ef4444}
.inp{padding:.72rem 1rem;border:2px solid #e2e8f0;border-radius:9px;font-family:inherit;font-size:.9rem;color:#0f172a;background:#f8fafc;outline:none;width:100%;transition:border-color .2s}
.inp:focus{border-color:#3b82f6;background:white}
.inp.error{border-color:#ef4444}
.err{font-size:.78rem;color:#dc2626;font-weight:500}
.shipping-options{display:flex;flex-direction:column;gap:.75rem;margin-bottom:1.5rem}
.shipping-opt{display:flex;justify-content:space-between;align-items:center;padding:1rem 1.1rem;border:2px solid #e2e8f0;border-radius:12px;cursor:pointer;transition:all .2s}
.shipping-opt.active{border-color:#10b981;background:#f0fdf4}
.opt-info strong{display:block;color:#0f172a;font-size:.9rem}
.opt-info small{color:#64748b;font-size:.78rem}
.opt-price{font-weight:800;color:#10b981;font-size:.95rem}
.payment-options{display:grid;grid-template-columns:1fr 1fr;gap:.75rem;margin-bottom:1.25rem}
.payment-opt{display:flex;align-items:center;gap:.75rem;padding:.875rem 1rem;border:2px solid #e2e8f0;border-radius:12px;cursor:pointer;transition:all .2s;font-size:.9rem;font-weight:600;color:#0f172a}
.payment-opt.active{border-color:#3b82f6;background:#eff6ff}
.card-fields{margin-bottom:1.25rem;display:flex;flex-direction:column;gap:.875rem}
.row2{display:grid;grid-template-columns:1fr 1fr;gap:1rem}
.step-actions{display:flex;gap:1rem;justify-content:flex-end;margin-top:1.25rem}
.btn-primary{padding:.75rem 1.5rem;background:linear-gradient(135deg,#10b981,#3b82f6);color:white;border:none;border-radius:10px;font-weight:700;font-size:.9rem;cursor:pointer;text-decoration:none;display:inline-block;font-family:inherit;text-align:center}
.btn-primary.full-width{width:100%;padding:.875rem;font-size:1rem}
.btn-primary:disabled{opacity:.6;cursor:not-allowed}
.btn-outline{padding:.75rem 1.5rem;background:white;color:#475569;border:2px solid #e2e8f0;border-radius:10px;font-weight:700;font-size:.9rem;cursor:pointer;font-family:inherit;text-decoration:none;display:inline-block}
.summary-card{background:white;border-radius:16px;padding:1.5rem;box-shadow:0 4px 20px rgba(0,0,0,.06);border:1px solid #e2e8f0;position:sticky;top:2rem}
.summary-card h2{margin:0 0 1.25rem;font-size:1.1rem;font-weight:800;color:#0f172a}
.summary-items{display:flex;flex-direction:column;gap:.75rem;margin-bottom:1.25rem;max-height:300px;overflow-y:auto}
.summary-item{display:flex;align-items:center;gap:.75rem}
.summary-img{width:48px;height:48px;border-radius:8px;object-fit:cover;border:1px solid #e2e8f0}
.summary-item-info{flex:1}
.summary-name{display:block;font-weight:600;font-size:.875rem;color:#0f172a}
.summary-qty{font-size:.78rem;color:#64748b}
.summary-price{font-weight:700;font-size:.9rem;color:#0f172a}
.summary-rows{border-top:2px solid #f1f5f9;padding-top:1rem;display:flex;flex-direction:column;gap:.5rem}
.summary-row{display:flex;justify-content:space-between;font-size:.875rem;color:#475569}
.summary-total{display:flex;justify-content:space-between;font-size:1.1rem;font-weight:800;color:#0f172a;padding-top:.75rem;border-top:2px solid #e2e8f0;margin-top:.25rem}
@media(max-width:900px){.checkout-grid{grid-template-columns:1fr}.summary-col{order:-1}}
@media(max-width:600px){.form-grid{grid-template-columns:1fr}.payment-options{grid-template-columns:1fr}.step-actions{flex-direction:column}}
</style>