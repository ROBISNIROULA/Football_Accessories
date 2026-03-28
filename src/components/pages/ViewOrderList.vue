<template>
  <div class="orders-page">
    <header class="page-header">
      <div class="header-inner">
        <router-link :to="{ name: 'Home' }" class="back-btn">← Home</router-link>
        <h1>My Orders</h1>
        <router-link :to="{ name: 'Products' }" class="shop-more-btn">+ Shop More</router-link>
      </div>
    </header>

    <main class="orders-main">
      <!-- Stats -->
      <div class="stats-row">
        <div class="stat-card"><span class="stat-val">{{ stats.total }}</span><span class="stat-lbl">Total Orders</span></div>
        <div class="stat-card pending"><span class="stat-val">{{ stats.pending }}</span><span class="stat-lbl">Pending</span></div>
        <div class="stat-card delivered"><span class="stat-val">{{ stats.delivered }}</span><span class="stat-lbl">Delivered</span></div>
        <div class="stat-card cancelled"><span class="stat-val">{{ stats.cancelled }}</span><span class="stat-lbl">Cancelled</span></div>
      </div>

      <!-- Filters -->
      <div class="filters-bar">
        <div class="status-filters">
          <button v-for="f in statusFilters" :key="f.value" @click="selectedStatus = f.value" class="filter-btn" :class="{ active: selectedStatus === f.value }">
            {{ f.label }}
          </button>
        </div>
        <select v-model="sortOrder" class="sort-sel">
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>

      <!-- Empty -->
      <div v-if="filteredOrders.length === 0" class="empty-orders">
        <div class="empty-icon">📋</div>
        <h2>No orders found</h2>
        <p v-if="selectedStatus !== 'all'">No {{ selectedStatus }} orders.</p>
        <p v-else>You haven't placed any orders yet.</p>
        <router-link :to="{ name: 'Products' }" class="btn-primary">Start Shopping</router-link>
      </div>

      <!-- Order Cards -->
      <div v-else class="orders-list">
        <div v-for="order in filteredOrders" :key="order.id" class="order-card">
          <div class="order-head">
            <div>
              <span class="order-id">#{{ order.id }}</span>
              <span class="order-date">{{ fmtDate(order.date) }}</span>
            </div>
            <span class="status-badge" :class="order.status">{{ order.status }}</span>
          </div>

          <!-- Timeline -->
          <div class="timeline">
            <div v-for="(step, i) in orderTimeline" :key="step.status" class="timeline-step" :class="{ active: isStepDone(order.status, step.status) }">
              <div class="step-dot"></div>
              <span class="step-label">{{ step.label }}</span>
            </div>
          </div>

          <!-- Items preview -->
          <div class="order-items">
            <div v-for="item in (order.items || []).slice(0, 3)" :key="item.id" class="order-item">
              <img :src="item.image" :alt="item.name" class="item-thumb" @error="imgFallback" />
              <div class="item-info">
                <span class="item-name">{{ item.name }}</span>
                <span class="item-qty">Qty: {{ item.quantity }}</span>
              </div>
              <span class="item-price">${{ (item.price * item.quantity).toFixed(2) }}</span>
            </div>
            <p v-if="(order.items || []).length > 3" class="more-items">+{{ order.items.length - 3 }} more items</p>
          </div>

          <!-- Footer -->
          <div class="order-foot">
            <div class="order-total">
              <span>Total: </span>
              <strong>${{ Number(order.totalAmount || 0).toFixed(2) }}</strong>
            </div>
            <div class="order-actions">
              <button v-if="order.status === 'pending' || order.status === 'processing'" @click="cancelOrder(order)" class="action-btn cancel">Cancel</button>
              <button v-if="order.status === 'delivered'" @click="reorder(order)" class="action-btn reorder">Reorder</button>
              <button @click="viewDetails(order)" class="action-btn details">View Details</button>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- Detail Modal -->
    <div v-if="showModal && selectedOrder" class="modal-overlay" @click.self="showModal = false">
      <div class="modal">
        <div class="modal-head">
          <h2>Order #{{ selectedOrder.id }}</h2>
          <button @click="showModal = false" class="modal-close">✕</button>
        </div>
        <div class="modal-body">
          <div class="modal-section">
            <h3>Items</h3>
            <div v-for="item in selectedOrder.items" :key="item.id" class="modal-item">
              <img :src="item.image" :alt="item.name" class="modal-thumb" @error="imgFallback" />
              <span>{{ item.name }} × {{ item.quantity }}</span>
              <span>${{ (item.price * item.quantity).toFixed(2) }}</span>
            </div>
          </div>
          <div class="modal-section" v-if="selectedOrder.shippingInfo">
            <h3>Shipping To</h3>
            <p>{{ selectedOrder.shippingInfo.fullName }}</p>
            <p>{{ selectedOrder.shippingInfo.address }}, {{ selectedOrder.shippingInfo.city }}</p>
            <p>{{ selectedOrder.shippingInfo.email }}</p>
          </div>
          <div class="modal-totals">
            <div class="total-row"><span>Subtotal</span><span>${{ Number(selectedOrder.subtotal || 0).toFixed(2) }}</span></div>
            <div class="total-row"><span>Shipping</span><span>${{ Number(selectedOrder.shippingCost || 0).toFixed(2) }}</span></div>
            <div class="total-row"><span>Tax</span><span>${{ Number(selectedOrder.tax || 0).toFixed(2) }}</span></div>
            <div class="total-row total"><span>Total</span><strong>${{ Number(selectedOrder.totalAmount || 0).toFixed(2) }}</strong></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const orders = ref([])
const selectedStatus = ref('all')
const sortOrder = ref('newest')
const showModal = ref(false)
const selectedOrder = ref(null)

const statusFilters = [
  { value: 'all',       label: 'All Orders' },
  { value: 'pending',   label: 'Pending' },
  { value: 'processing',label: 'Processing' },
  { value: 'shipped',   label: 'Shipped' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'cancelled', label: 'Cancelled' }
]

const orderTimeline = [
  { status: 'pending',    label: 'Ordered' },
  { status: 'processing', label: 'Processing' },
  { status: 'shipped',    label: 'Shipped' },
  { status: 'delivered',  label: 'Delivered' }
]

const statusOrder = ['pending', 'processing', 'shipped', 'delivered']

const isStepDone = (orderStatus, stepStatus) => {
  if (orderStatus === 'cancelled') return false
  return statusOrder.indexOf(orderStatus) >= statusOrder.indexOf(stepStatus)
}

const stats = computed(() => ({
  total:     orders.value.length,
  pending:   orders.value.filter(o => o.status === 'pending').length,
  delivered: orders.value.filter(o => o.status === 'delivered').length,
  cancelled: orders.value.filter(o => o.status === 'cancelled').length
}))

const filteredOrders = computed(() => {
  let list = selectedStatus.value === 'all' ? [...orders.value] : orders.value.filter(o => o.status === selectedStatus.value)
  list.sort((a, b) => sortOrder.value === 'newest'
    ? new Date(b.date) - new Date(a.date)
    : new Date(a.date) - new Date(b.date)
  )
  return list
})

const loadOrders = () => {
  orders.value = JSON.parse(localStorage.getItem('userOrders') || '[]')
}

const saveOrders = () => {
  localStorage.setItem('userOrders', JSON.stringify(orders.value))
}

const cancelOrder = (order) => {
  if (!confirm(`Cancel order #${order.id}?`)) return
  order.status = 'cancelled'
  saveOrders()
}

const reorder = (order) => {
  const cart = JSON.parse(localStorage.getItem('cartItems') || '[]')
  ;(order.items || []).forEach(item => {
    const existing = cart.find(c => c.id === item.id)
    if (existing) existing.quantity += item.quantity
    else cart.push({ ...item })
  })
  localStorage.setItem('cartItems', JSON.stringify(cart))
  window.dispatchEvent(new Event('cartUpdated'))
  router.push({ name: 'Cart' })
}

const viewDetails = (order) => {
  selectedOrder.value = order
  showModal.value = true
}

const fmtDate = (d) => d ? new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—'

const imgFallback = (e) => { e.target.src = 'https://ui-avatars.com/api/?name=Product&size=48&background=e2e8f0&color=94a3b8' }

onMounted(loadOrders)
</script>

<style scoped>
*{box-sizing:border-box}
.orders-page{min-height:100vh;background:#f8fafc;font-family:'Inter',sans-serif}
.page-header{background:linear-gradient(135deg,#0f172a,#1e293b);color:white;padding:1.25rem 2rem}
.header-inner{max-width:1100px;margin:0 auto;display:flex;align-items:center;gap:1.5rem}
.back-btn{color:#94a3b8;text-decoration:none;font-weight:600;font-size:.9rem}
.page-header h1{margin:0;font-size:1.5rem;font-weight:800;flex:1}
.shop-more-btn{padding:.55rem 1.1rem;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:8px;color:white;text-decoration:none;font-weight:600;font-size:.85rem}
.orders-main{max-width:1100px;margin:2rem auto;padding:0 2rem}
.stats-row{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem;margin-bottom:1.5rem}
.stat-card{background:white;border-radius:12px;padding:1.1rem;text-align:center;border:1px solid #e2e8f0;border-left:4px solid #e2e8f0}
.stat-card.pending{border-left-color:#f59e0b}
.stat-card.delivered{border-left-color:#10b981}
.stat-card.cancelled{border-left-color:#ef4444}
.stat-val{display:block;font-size:1.75rem;font-weight:800;color:#0f172a}
.stat-lbl{font-size:.78rem;color:#64748b;font-weight:500}
.filters-bar{display:flex;justify-content:space-between;align-items:center;background:white;padding:1rem 1.25rem;border-radius:12px;border:1px solid #e2e8f0;margin-bottom:1.5rem;gap:1rem;flex-wrap:wrap}
.status-filters{display:flex;gap:.5rem;flex-wrap:wrap}
.filter-btn{padding:.45rem .9rem;border:2px solid #e2e8f0;border-radius:20px;background:white;color:#475569;font-weight:600;cursor:pointer;font-size:.8rem;font-family:inherit;transition:all .2s}
.filter-btn.active{background:#0f172a;border-color:#0f172a;color:white}
.sort-sel{padding:.5rem .9rem;border:2px solid #e2e8f0;border-radius:8px;background:white;color:#0f172a;font-weight:600;font-size:.85rem;cursor:pointer;font-family:inherit}
.empty-orders{text-align:center;background:white;border-radius:16px;padding:5rem 2rem;border:1px solid #e2e8f0}
.empty-icon{font-size:4rem;opacity:.3;display:block;margin-bottom:1rem}
.empty-orders h2{font-size:1.5rem;font-weight:800;color:#0f172a;margin:0 0 .5rem}
.empty-orders p{color:#64748b;margin:0 0 2rem}
.btn-primary{padding:.75rem 2rem;background:linear-gradient(135deg,#3b82f6,#8b5cf6);color:white;border:none;border-radius:10px;font-weight:700;cursor:pointer;text-decoration:none;display:inline-block;font-family:inherit;font-size:.9rem}
.orders-list{display:flex;flex-direction:column;gap:1.25rem}
.order-card{background:white;border-radius:14px;padding:1.5rem;border:1px solid #e2e8f0;box-shadow:0 2px 10px rgba(0,0,0,.05)}
.order-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem}
.order-id{font-size:1rem;font-weight:800;color:#0f172a;margin-right:.75rem}
.order-date{font-size:.8rem;color:#94a3b8}
.status-badge{padding:.35rem .85rem;border-radius:20px;font-size:.78rem;font-weight:700;text-transform:capitalize}
.status-badge.pending{background:#fef3c7;color:#92400e}
.status-badge.processing{background:#dbeafe;color:#1e40af}
.status-badge.shipped{background:#e0e7ff;color:#3730a3}
.status-badge.delivered{background:#d1fae5;color:#065f46}
.status-badge.cancelled{background:#fee2e2;color:#991b1b}
.timeline{display:flex;justify-content:space-between;padding:1rem 0;margin-bottom:1rem;border-top:1px solid #f1f5f9;border-bottom:1px solid #f1f5f9;position:relative}
.timeline::before{content:'';position:absolute;top:50%;left:0;right:0;height:2px;background:#e2e8f0;z-index:0}
.timeline-step{display:flex;flex-direction:column;align-items:center;gap:.35rem;position:relative;z-index:1}
.step-dot{width:12px;height:12px;border-radius:50%;background:#e2e8f0;border:2px solid #e2e8f0}
.timeline-step.active .step-dot{background:#10b981;border-color:#10b981}
.step-label{font-size:.72rem;color:#94a3b8;font-weight:500;white-space:nowrap}
.timeline-step.active .step-label{color:#10b981;font-weight:700}
.order-items{display:flex;flex-direction:column;gap:.6rem;margin-bottom:1rem}
.order-item{display:flex;align-items:center;gap:.75rem}
.item-thumb{width:44px;height:44px;border-radius:8px;object-fit:cover;border:1px solid #e2e8f0}
.item-info{flex:1}
.item-name{display:block;font-size:.875rem;font-weight:600;color:#0f172a}
.item-qty{font-size:.75rem;color:#94a3b8}
.item-price{font-weight:700;font-size:.875rem;color:#0f172a}
.more-items{font-size:.8rem;color:#64748b;margin:.25rem 0 0}
.order-foot{display:flex;justify-content:space-between;align-items:center;padding-top:1rem;border-top:2px solid #f1f5f9;flex-wrap:wrap;gap:.75rem}
.order-total{font-size:.95rem;color:#475569}
.order-total strong{color:#0f172a;font-size:1.1rem}
.order-actions{display:flex;gap:.5rem}
.action-btn{padding:.5rem 1rem;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:.8rem;font-family:inherit}
.action-btn.cancel{background:#fee2e2;color:#dc2626}
.action-btn.reorder{background:#dbeafe;color:#1d4ed8}
.action-btn.details{background:#f1f5f9;color:#475569}
.modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.6);backdrop-filter:blur(6px);display:grid;place-items:center;z-index:200;padding:1rem}
.modal{background:white;border-radius:18px;width:100%;max-width:600px;max-height:90vh;overflow-y:auto}
.modal-head{display:flex;justify-content:space-between;align-items:center;padding:1.25rem 1.5rem;border-bottom:2px solid #f1f5f9}
.modal-head h2{margin:0;font-size:1.15rem;font-weight:800;color:#0f172a}
.modal-close{background:none;border:none;font-size:1.25rem;cursor:pointer;color:#64748b}
.modal-body{padding:1.5rem;display:flex;flex-direction:column;gap:1.5rem}
.modal-section h3{margin:0 0 .75rem;font-size:.95rem;font-weight:700;color:#0f172a}
.modal-item{display:flex;align-items:center;gap:.75rem;padding:.5rem 0;border-bottom:1px solid #f1f5f9}
.modal-item:last-child{border-bottom:none}
.modal-thumb{width:40px;height:40px;border-radius:7px;object-fit:cover;border:1px solid #e2e8f0}
.modal-item span:nth-child(2){flex:1;font-size:.875rem;color:#0f172a}
.modal-item span:last-child{font-weight:700;color:#0f172a;font-size:.875rem}
.modal-section p{margin:.2rem 0;font-size:.875rem;color:#475569}
.modal-totals{border-top:2px solid #f1f5f9;padding-top:1rem;display:flex;flex-direction:column;gap:.5rem}
.total-row{display:flex;justify-content:space-between;font-size:.875rem;color:#475569}
.total-row.total{font-size:1.1rem;font-weight:800;color:#0f172a;padding-top:.5rem;border-top:2px solid #e2e8f0;margin-top:.25rem}
@media(max-width:600px){.stats-row{grid-template-columns:1fr 1fr}.header-inner{flex-wrap:wrap}.timeline-step .step-label{display:none}}
</style>