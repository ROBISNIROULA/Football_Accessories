<template>
  <div class="dashboard">

    <!-- Sidebar -->
    <aside class="sidebar" :class="{ open: sidebarOpen }">
      <div class="sidebar-overlay" @click="sidebarOpen = false"></div>
      <div class="sidebar-inner">

        <div class="sidebar-brand">
          <div class="brand-mark">
            <span class="brand-ball">&#x26BD;</span>
          </div>
          <div class="brand-info">
            <span class="brand-name">PitchPerfect</span>
            <span class="brand-sub">Admin Console</span>
          </div>
          <button class="close-sidebar" @click="sidebarOpen = false">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        <div class="admin-card">
          <div class="admin-avatar">{{ adminName.charAt(0).toUpperCase() }}</div>
          <div class="admin-meta">
            <span class="admin-name">{{ adminName }}</span>
            <span class="admin-badge">{{ adminRole }}</span>
          </div>
        </div>

        <nav class="sidebar-nav">
          <span class="nav-label">Navigation</span>
          <router-link class="nav-link" :to="{ name: 'AdminDashboard' }">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
            <span>Overview</span>
          </router-link>
          <router-link class="nav-link" :to="{ name: 'AddProducts' }">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
            <span>Add Product</span>
          </router-link>
          <span class="nav-label" style="margin-top:.5rem">Account</span>
          <a class="nav-link logout" href="#" @click.prevent="logout">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            <span>Sign Out</span>
          </a>
        </nav>

        <div class="sidebar-foot">v1.0 &nbsp;&#183;&nbsp; PitchPerfect &copy; 2024</div>
      </div>
    </aside>

    <!-- Main -->
    <div class="main">

      <header class="topbar">
        <button class="hamburger" @click="sidebarOpen = true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="7" x2="21" y2="7"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="17" x2="21" y2="17"/></svg>
        </button>
        <div class="topbar-info">
          <h1 class="topbar-title">Dashboard</h1>
          <span class="topbar-crumb">Admin &rsaquo; Overview</span>
        </div>
        <router-link :to="{ name: 'AddProducts' }" class="cta-btn">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          New Product
        </router-link>
      </header>

      <div class="page-body">

        <!-- Welcome strip -->
        <div class="welcome-strip">
          <div class="welcome-left">
            <p class="welcome-eyebrow">Good to have you back</p>
            <h2 class="welcome-heading">{{ adminName }} <span class="wave">&#128075;</span></h2>
            <p class="welcome-sub">Your store at a glance &mdash; everything you need to manage PitchPerfect.</p>
          </div>
          <div class="welcome-right" aria-hidden="true">
            <span class="welcome-orb">&#x26BD;</span>
          </div>
        </div>

        <!-- Stats -->
        <div class="stats-row">
          <div class="kpi-card" v-for="s in statCards" :key="s.label" :style="{ '--c': s.color }">
            <div class="kpi-header">
              <span class="kpi-icon">{{ s.icon }}</span>
              <span class="kpi-tag" :class="{ rise: s.up }">{{ s.up ? '&#8593; Active' : 'Total' }}</span>
            </div>
            <div class="kpi-number">{{ s.value }}</div>
            <div class="kpi-label">{{ s.label }}</div>
            <div class="kpi-track"><div class="kpi-fill" :style="{ width: s.pct + '%' }"></div></div>
          </div>
        </div>

        <!-- Products panel -->
        <div class="data-panel">
          <div class="panel-bar">
            <div class="panel-title-row">
              <h2 class="panel-heading">Products</h2>
              <span class="pill">{{ adminProducts.length }}</span>
            </div>
            <div class="panel-controls">
              <div class="search-field">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                <input v-model="search" type="text" placeholder="Search&hellip;" />
              </div>
              <router-link :to="{ name: 'AddProducts' }" class="cta-btn sm">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                Add
              </router-link>
            </div>
          </div>

          <div v-if="filteredProducts.length === 0" class="blank-slate">
            <div class="blank-icon">&#x1F4E6;</div>
            <p class="blank-title">No products yet</p>
            <p class="blank-sub">Add your first product to get started.</p>
            <router-link :to="{ name: 'AddProducts' }" class="cta-btn">Add First Product</router-link>
          </div>

          <div v-else class="tbl-scroll">
            <table>
              <thead>
                <tr>
                  <th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="p in filteredProducts" :key="p.id">
                  <td>
                    <div class="prod-cell">
                      <img :src="p.image" :alt="p.name" class="prod-thumb" @error="imgFallback" />
                      <div class="prod-info">
                        <span class="prod-name">{{ p.name }}</span>
                        <span class="prod-sku">{{ p.sku || 'No SKU' }}</span>
                      </div>
                    </div>
                  </td>
                  <td><span class="tag-chip">{{ p.categoryName || p.category }}</span></td>
                  <td>
                    <span class="price-num">${{ Number(p.price).toFixed(2) }}</span>
                    <span v-if="p.discount" class="disc-tag">-{{ p.discount }}%</span>
                  </td>
                  <td><span class="stock-num" :class="{ low: p.stock < 10 }">{{ p.stock ?? '—' }}</span></td>
                  <td><span class="status-tag" :class="p.status || 'active'">{{ p.status || 'active' }}</span></td>
                  <td>
                    <div class="row-actions">
                      <router-link :to="{ name: 'EditProduct', params: { id: p.id } }" class="row-btn edit">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                        Edit
                      </router-link>
                      <router-link :to="{ name: 'DeleteProduct', params: { id: p.id } }" class="row-btn del">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
                        Delete
                      </router-link>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- ══ ORDERS PANEL ══ -->
        <div class="data-panel">
          <div class="panel-bar">
            <div class="panel-title-row">
              <h2 class="panel-heading">Recent Orders</h2>
              <span class="pill">{{ recentOrders.length }}</span>
            </div>
            <!-- Status filter tabs -->
            <div class="order-tabs">
              <button
                v-for="tab in orderTabs" :key="tab.value"
                class="o-tab"
                :class="{ active: orderFilter === tab.value }"
                @click="orderFilter = tab.value"
              >
                {{ tab.label }}
                <span class="o-tab-count">{{ tab.count }}</span>
              </button>
            </div>
          </div>

          <div v-if="filteredOrders.length === 0" class="blank-slate">
            <div class="blank-icon">&#x1F4CB;</div>
            <p class="blank-title">No orders found</p>
            <p class="blank-sub">{{ orderFilter === 'all' ? 'Orders will appear here once customers start purchasing.' : 'No orders with this status.' }}</p>
          </div>

          <div v-else class="tbl-scroll">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th><th>Date</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="o in filteredOrders" :key="o.id"
                  :class="{ 'row-dim': o.status === 'cancelled' }"
                >
                  <td><span class="order-id">#{{ o.id }}</span></td>
                  <td>
                    <div class="cust-cell">
                      <span class="cust-name">{{ o.shippingInfo?.fullName || '—' }}</span>
                      <span v-if="o.shippingInfo?.phone" class="cust-phone">{{ o.shippingInfo.phone }}</span>
                    </div>
                  </td>
                  <td>
                    <button class="items-btn" @click="openDetail(o)">
                      {{ o.items?.length || 0 }} item{{ (o.items?.length || 0) !== 1 ? 's' : '' }}
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                    </button>
                  </td>
                  <td><span class="price-num">${{ Number(o.totalAmount || 0).toFixed(2) }}</span></td>

                  <!-- Inline status cell — edit mode vs display mode -->
                  <td>
                    <div v-if="editingId === o.id" class="inline-edit">
                      <select
                        v-model="editingStatus"
                        class="status-sel"
                        :class="editingStatus"
                        @keydown.escape="cancelEdit"
                      >
                        <option value="pending">Pending</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                      <button class="ie-save" @click="saveStatus(o)" title="Save">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                      </button>
                      <button class="ie-cancel" @click="cancelEdit" title="Discard">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                      </button>
                    </div>
                    <span v-else class="status-tag" :class="o.status || 'pending'">{{ o.status || 'pending' }}</span>
                  </td>

                  <td class="date-str">{{ fmtDate(o.date) }}</td>

                  <td>
                    <div class="row-actions">
                      <button
                        v-if="editingId !== o.id"
                        class="row-btn edit"
                        :disabled="o.status === 'cancelled' || o.status === 'delivered'"
                        @click="startEdit(o)"
                        title="Edit status"
                      >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                        Edit
                      </button>
                      <button
                        v-if="canCancel(o)"
                        class="row-btn cancel-o"
                        @click="askCancel(o)"
                        title="Cancel this order"
                      >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
                        Cancel
                      </button>
                      <button class="row-btn view-o" @click="openDetail(o)" title="View details">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                        View
                      </button>
                      <!-- Delete button — only visible on cancelled orders -->
                      <button
                        v-if="o.status === 'cancelled'"
                        class="row-btn del-o"
                        @click="askDeleteOrder(o)"
                        title="Permanently delete this order"
                      >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div><!-- /page-body -->
    </div><!-- /main -->

    <!-- ════════════════════════════════
         ORDER DETAIL MODAL
    ════════════════════════════════ -->
    <transition name="mfade">
      <div v-if="detailOrder" class="modal-back" @click.self="detailOrder = null">
        <div class="order-modal">

          <div class="om-head">
            <div class="om-title-group">
              <h2 class="om-title">Order <span class="om-id">#{{ detailOrder.id }}</span></h2>
              <span class="status-tag" :class="detailOrder.status || 'pending'">{{ detailOrder.status || 'pending' }}</span>
            </div>
            <button class="om-close" @click="detailOrder = null">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>

          <div class="om-body">

            <!-- Customer info -->
            <section class="om-section">
              <h3 class="om-section-ttl">Customer</h3>
              <div class="info-grid">
                <div class="info-item" v-for="f in customerFields(detailOrder)" :key="f.label">
                  <span class="info-lbl">{{ f.label }}</span>
                  <span class="info-val">{{ f.value }}</span>
                </div>
              </div>
            </section>

            <!-- Items -->
            <section class="om-section">
              <h3 class="om-section-ttl">Items</h3>
              <div class="om-items">
                <div v-for="item in detailOrder.items" :key="item.id" class="om-item">
                  <img :src="item.image" :alt="item.name" class="om-item-img" @error="imgFallback" />
                  <div class="om-item-info">
                    <span class="om-item-name">{{ item.name }}</span>
                    <span class="om-item-cat">{{ item.categoryName || item.category || '—' }}</span>
                  </div>
                  <div class="om-item-right">
                    <span class="om-qty">x{{ item.quantity }}</span>
                    <span class="om-line-price">${{ (Number(item.price) * Number(item.quantity)).toFixed(2) }}</span>
                  </div>
                </div>
              </div>
              <div class="om-total-bar">
                <span>Order Total</span>
                <span class="om-total">${{ Number(detailOrder.totalAmount || 0).toFixed(2) }}</span>
              </div>
            </section>

            <!-- Status management -->
            <section class="om-section">
              <h3 class="om-section-ttl">Order Status</h3>

              <!-- Progress stepper -->
              <div class="stepper">
                <div
                  v-for="(step, i) in statusSteps" :key="step.val"
                  class="step"
                  :class="{
                    done:      stepDone(detailOrder.status, i),
                    current:   detailOrder.status === step.val,
                    cancelled: detailOrder.status === 'cancelled'
                  }"
                >
                  <div class="step-dot">
                    <svg v-if="stepDone(detailOrder.status, i)" width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  <span class="step-lbl">{{ step.label }}</span>
                  <div v-if="i < statusSteps.length - 1" class="step-line" :class="{ done: stepDone(detailOrder.status, i) }"></div>
                </div>
              </div>

              <!-- Change status form (locked if cancelled / delivered) -->
              <template v-if="detailOrder.status !== 'cancelled' && detailOrder.status !== 'delivered'">
                <div class="om-status-form">
                  <label class="form-lbl">Change status to</label>
                  <select v-model="modalStatus" class="status-sel" :class="modalStatus">
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
                <div class="om-action-row">
                  <button class="btn-save-status" @click="saveFromModal">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                    Save Status
                  </button>
                  <button v-if="canCancel(detailOrder)" class="btn-cancel-order" @click="askCancel(detailOrder); detailOrder = null">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
                    Cancel Order
                  </button>
                </div>
              </template>
              <div v-else class="final-notice" :class="detailOrder.status">
                <svg v-if="detailOrder.status === 'cancelled'" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
                <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                {{ detailOrder.status === 'cancelled' ? 'This order has been cancelled.' : 'Order delivered — no further changes allowed.' }}
              </div>
            </section>

          </div>
        </div>
      </div>
    </transition>

    <!-- ════════════════════════════════
         CANCEL CONFIRM MODAL
    ════════════════════════════════ -->
    <transition name="mfade">
      <div v-if="cancelTarget" class="modal-back" @click.self="cancelTarget = null">
        <div class="confirm-modal">
          <div class="confirm-icon">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
          </div>
          <h3>Cancel Order #{{ cancelTarget.id }}?</h3>
          <p>This will mark the order as <strong>cancelled</strong> and notify the customer. This action cannot be undone.</p>
          <div class="confirm-btns">
            <button class="conf-keep" @click="cancelTarget = null">Keep Order</button>
            <button class="conf-yes" @click="doCancel">Yes, Cancel It</button>
          </div>
        </div>
      </div>
    </transition>

    <!-- ════════════════════════════════
         DELETE ORDER CONFIRM MODAL
    ════════════════════════════════ -->
    <transition name="mfade">
      <div v-if="deleteOrderTarget" class="modal-back" @click.self="deleteOrderTarget = null">
        <div class="confirm-modal confirm-modal-delete">
          <div class="confirm-icon confirm-icon-delete">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
          </div>
          <h3>Delete Order #{{ deleteOrderTarget.id }}?</h3>
          <p>This will <strong>permanently remove</strong> this cancelled order from the admin panel. It cannot be recovered.</p>
          <div class="confirm-btns">
            <button class="conf-keep" @click="deleteOrderTarget = null">Keep Record</button>
            <button class="conf-del" @click="doDeleteOrder">Yes, Delete It</button>
          </div>
        </div>
      </div>
    </transition>

    <!-- ════════════
         TOAST
    ════════════ -->
    <transition name="tslide">
      <div v-if="toast.show" class="toast" :class="toast.type">
        <svg v-if="toast.type==='success'" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
        <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
        {{ toast.msg }}
      </div>
    </transition>

  </div>
</template>
<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router      = useRouter()
const sidebarOpen = ref(false)
const search      = ref('')
const adminName   = ref(localStorage.getItem('admin_name') || 'Admin')
const adminRole   = ref(
  (localStorage.getItem('admin_role') || 'general_admin')
    .replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase())
)

const adminProducts = ref([])
const recentOrders  = ref([])

// ── Order editing ──────────────────────────────────────────
const orderFilter  = ref('all')
const editingId    = ref(null)
const editingStatus = ref('')
const detailOrder  = ref(null)
const modalStatus  = ref('')
const cancelTarget      = ref(null)
const deleteOrderTarget = ref(null)

// ── Toast ──────────────────────────────────────────────────
const toast = ref({ show: false, msg: '', type: 'success' })
const showToast = (msg, type = 'success') => {
  toast.value = { show: true, msg, type }
  setTimeout(() => { toast.value.show = false }, 3000)
}

// ── Status helpers ─────────────────────────────────────────
const statusSteps = [
  { val: 'pending',    label: 'Pending'    },
  { val: 'processing', label: 'Processing' },
  { val: 'shipped',    label: 'Shipped'    },
  { val: 'delivered',  label: 'Delivered'  },
]
const statusOrder = statusSteps.map(s => s.val)
const stepDone = (current, stepIdx) => statusOrder.indexOf(current) > stepIdx

const canCancel = (o) => {
  const s = o.status || 'pending'
  return s !== 'cancelled' && s !== 'delivered'
}

// ── Stats ──────────────────────────────────────────────────
const stats = computed(() => ({
  total:  adminProducts.value.length,
  active: adminProducts.value.filter(p => (p.status || 'active') === 'active').length,
  draft:  adminProducts.value.filter(p => p.status === 'draft').length,
  orders: recentOrders.value.length,
}))
const statCards = computed(() => {
  const t = stats.value.total || 1
  return [
    { label: 'Total Products', value: stats.value.total,  icon: '\u{1F4E6}', color: '#2dd4bf', up: false, pct: 100 },
    { label: 'Active',         value: stats.value.active, icon: '\u2728',    color: '#34d399', up: true,  pct: Math.round((stats.value.active / t) * 100) },
    { label: 'Drafts',         value: stats.value.draft,  icon: '\u{1F4DD}', color: '#fbbf24', up: false, pct: Math.round((stats.value.draft  / t) * 100) },
    { label: 'Total Orders',   value: stats.value.orders, icon: '\u{1F6D2}', color: '#a78bfa', up: stats.value.orders > 0, pct: Math.min(stats.value.orders * 4, 100) },
  ]
})

// ── Order tabs ─────────────────────────────────────────────
const orderTabs = computed(() => [
  { value: 'all',        label: 'All',        count: recentOrders.value.length },
  { value: 'pending',    label: 'Pending',    count: recentOrders.value.filter(o => (o.status||'pending') === 'pending').length },
  { value: 'processing', label: 'Processing', count: recentOrders.value.filter(o => o.status === 'processing').length },
  { value: 'shipped',    label: 'Shipped',    count: recentOrders.value.filter(o => o.status === 'shipped').length },
  { value: 'delivered',  label: 'Delivered',  count: recentOrders.value.filter(o => o.status === 'delivered').length },
  { value: 'cancelled',  label: 'Cancelled',  count: recentOrders.value.filter(o => o.status === 'cancelled').length },
])
const filteredOrders = computed(() =>
  orderFilter.value === 'all'
    ? recentOrders.value
    : recentOrders.value.filter(o => (o.status || 'pending') === orderFilter.value)
)

// ── Products filter ────────────────────────────────────────
const filteredProducts = computed(() => {
  if (!search.value.trim()) return adminProducts.value
  const q = search.value.toLowerCase()
  return adminProducts.value.filter(p =>
    p.name?.toLowerCase().includes(q) ||
    p.category?.toLowerCase().includes(q) ||
    p.sku?.toLowerCase().includes(q)
  )
})

// ── Inline table edit ──────────────────────────────────────
const startEdit = (o) => { editingId.value = o.id; editingStatus.value = o.status || 'pending' }
const cancelEdit = () => { editingId.value = null; editingStatus.value = '' }
const saveStatus = (o) => {
  applyStatus(o.id, editingStatus.value)
  showToast(`Order #${o.id} → "${editingStatus.value}"`)
  cancelEdit()
}

// ── Detail modal ───────────────────────────────────────────
const openDetail = (o) => { detailOrder.value = { ...o, items: o.items ? [...o.items] : [] }; modalStatus.value = o.status || 'pending' }
const saveFromModal = () => {
  applyStatus(detailOrder.value.id, modalStatus.value)
  showToast(`Order #${detailOrder.value.id} → "${modalStatus.value}"`)
  detailOrder.value = null
}

// ── Cancel flow ────────────────────────────────────────────
const askCancel = (o) => { cancelTarget.value = o }
const doCancel = () => {
  if (!cancelTarget.value) return
  applyStatus(cancelTarget.value.id, 'cancelled')
  showToast(`Order #${cancelTarget.value.id} cancelled`, 'warn')
  cancelTarget.value = null
  detailOrder.value  = null
}

// ── Delete order (cancelled orders only) ──────────────────
const askDeleteOrder = (o) => { deleteOrderTarget.value = o }
const doDeleteOrder = () => {
  if (!deleteOrderTarget.value) return
  const id = deleteOrderTarget.value.id
  // Remove from localStorage
  const all = JSON.parse(localStorage.getItem('userOrders') || '[]')
  const updated = all.filter(o => String(o.id) !== String(id))
  localStorage.setItem('userOrders', JSON.stringify(updated))
  // Remove from reactive list immediately
  recentOrders.value = recentOrders.value.filter(o => String(o.id) !== String(id))
  showToast(`Order #${id} permanently deleted`, 'warn')
  deleteOrderTarget.value = null
  detailOrder.value = null
}

// ── Persist ────────────────────────────────────────────────
const applyStatus = (id, newStatus) => {
  const all = JSON.parse(localStorage.getItem('userOrders') || '[]')
  const idx = all.findIndex(o => String(o.id) === String(id))
  if (idx > -1) {
    all[idx].status = newStatus
    localStorage.setItem('userOrders', JSON.stringify(all))
  }
  const li = recentOrders.value.findIndex(o => String(o.id) === String(id))
  if (li > -1) recentOrders.value[li] = { ...recentOrders.value[li], status: newStatus }
}

// ── Customer field helper for modal ───────────────────────
const customerFields = (o) => [
  { label: 'Full Name', value: o.shippingInfo?.fullName  || '—' },
  { label: 'Phone',     value: o.shippingInfo?.phone     || '—' },
  { label: 'Email',     value: o.shippingInfo?.email     || '—' },
  { label: 'Address',   value: o.shippingInfo?.address   || '—' },
  { label: 'City',      value: o.shippingInfo?.city      || '—' },
  { label: 'Date',      value: fmtDate(o.date) },
]

// ── Loaders ────────────────────────────────────────────────
const loadData = () => {
  adminProducts.value = JSON.parse(localStorage.getItem('admin_products') || '[]')
  const all = JSON.parse(localStorage.getItem('userOrders') || '[]')
  recentOrders.value = [...all].reverse().slice(0, 50)
}
const fmtDate = d => d ? new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—'
const imgFallback = e => { e.target.src = 'https://ui-avatars.com/api/?name=P&size=44&background=1e2d40&color=4b6a8a' }
const logout = () => {
  ['admin_token','admin_email','admin_role','admin_name'].forEach(k => localStorage.removeItem(k))
  router.push({ name: 'AdminLogin' })
}

const onUpdate = () => loadData()
onMounted(() => { loadData(); window.addEventListener('productsUpdated', onUpdate); window.addEventListener('storage', onUpdate) })
onUnmounted(() => { window.removeEventListener('productsUpdated', onUpdate); window.removeEventListener('storage', onUpdate) })
</script>
<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cabinet+Grotesk:wght@700;800;900&family=Mulish:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

.dashboard {
  --bg:    #080e1a; --surf:  #0d1828; --surf2: #111f33; --surf3: #162540;
  --bd:    rgba(255,255,255,.06); --bd2: rgba(255,255,255,.03);
  --tx:    #cdd9ea; --tx2: #7a96b0; --tx3: #3d566e;
  --teal:  #2dd4bf; --green: #34d399; --amber: #fbbf24;
  --red:   #f87171; --violet: #a78bfa;
  --r: 12px; --r2: 8px;
  min-height: 100vh; display: flex;
  background: var(--bg); font-family: 'Mulish', sans-serif; color: var(--tx);
}

/* ── Sidebar ────────────────────────────────────────────── */
.sidebar { width: 252px; flex-shrink: 0; }
.sidebar-overlay { display: none; }
.sidebar-inner { width: 252px; height: 100vh; position: sticky; top: 0; background: var(--surf); border-right: 1px solid var(--bd); display: flex; flex-direction: column; overflow-y: auto; }
.sidebar-brand { display: flex; align-items: center; gap: .65rem; padding: 1.35rem 1.25rem 1.1rem; border-bottom: 1px solid var(--bd); }
.brand-mark { width: 38px; height: 38px; background: linear-gradient(135deg,#0d2740,#1a3f60); border: 1px solid var(--bd); border-radius: var(--r2); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.brand-ball { font-size: 1.2rem; }
.brand-name { display: block; font-family: 'Cabinet Grotesk', sans-serif; font-size: .95rem; font-weight: 900; color: #e8f0fa; letter-spacing: -.3px; }
.brand-sub { display: block; font-size: .68rem; color: var(--tx3); letter-spacing: .3px; text-transform: uppercase; }
.close-sidebar { display: none; margin-left: auto; background: none; border: none; color: var(--tx3); cursor: pointer; padding: .25rem; }
.admin-card { margin: 1rem .85rem .25rem; padding: .85rem 1rem; background: var(--surf2); border: 1px solid var(--bd); border-radius: var(--r); display: flex; align-items: center; gap: .75rem; }
.admin-avatar { width: 34px; height: 34px; background: linear-gradient(135deg,#164b72,#2a6a9e); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-family: 'Cabinet Grotesk', sans-serif; font-size: .9rem; font-weight: 900; color: #7ecff5; flex-shrink: 0; }
.admin-name { display: block; font-size: .82rem; font-weight: 700; color: var(--tx); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.admin-badge { display: inline-block; background: rgba(45,212,191,.1); color: var(--teal); border: 1px solid rgba(45,212,191,.2); padding: .1rem .5rem; border-radius: 20px; font-size: .65rem; font-weight: 700; text-transform: uppercase; letter-spacing: .4px; margin-top: .15rem; }
.sidebar-nav { flex: 1; padding: .75rem .85rem; display: flex; flex-direction: column; gap: .1rem; }
.nav-label { font-size: .62rem; font-weight: 800; text-transform: uppercase; letter-spacing: 1.2px; color: var(--tx3); padding: .65rem .5rem .2rem; }
.nav-link { display: flex; align-items: center; gap: .7rem; padding: .6rem .85rem; border-radius: var(--r2); color: var(--tx2); text-decoration: none; font-size: .82rem; font-weight: 600; transition: all .15s; border: 1px solid transparent; }
.nav-link:hover { color: var(--tx); background: var(--surf2); border-color: var(--bd); }
.nav-link.router-link-active, .nav-link.router-link-exact-active { color: var(--teal); background: rgba(45,212,191,.07); border-color: rgba(45,212,191,.15); }
.nav-link.logout { color: #f87171; }
.nav-link.logout:hover { background: rgba(248,113,113,.07); border-color: rgba(248,113,113,.15); color: #fca5a5; }
.sidebar-foot { padding: 1rem 1.25rem; font-size: .65rem; color: var(--tx3); border-top: 1px solid var(--bd); font-family: 'DM Mono', monospace; }

/* ── Main ───────────────────────────────────────────────── */
.main { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.topbar { display: flex; align-items: center; gap: 1rem; padding: .85rem 2rem; background: var(--surf); border-bottom: 1px solid var(--bd); position: sticky; top: 0; z-index: 40; }
.hamburger { display: none; background: none; border: 1px solid var(--bd); color: var(--tx2); border-radius: var(--r2); padding: .4rem; cursor: pointer; }
.topbar-title { font-family: 'Cabinet Grotesk', sans-serif; font-size: 1.1rem; font-weight: 900; color: #e8f0fa; letter-spacing: -.3px; line-height: 1.2; }
.topbar-crumb { font-size: .68rem; color: var(--tx3); letter-spacing: .2px; }
.topbar-info { display: flex; flex-direction: column; }
.cta-btn { display: inline-flex; align-items: center; gap: .4rem; padding: .55rem 1rem; background: linear-gradient(135deg,#0f6a5e,#1a4f7a); border: 1px solid rgba(45,212,191,.25); color: var(--teal); border-radius: var(--r2); font-size: .78rem; font-weight: 700; cursor: pointer; text-decoration: none; font-family: inherit; transition: all .18s; margin-left: auto; white-space: nowrap; }
.cta-btn:hover { background: linear-gradient(135deg,#147a6d,#1f5e90); border-color: rgba(45,212,191,.4); }
.cta-btn.sm { padding: .45rem .8rem; font-size: .74rem; margin-left: 0; }
.page-body { padding: 1.75rem 2rem; display: flex; flex-direction: column; gap: 1.5rem; }

/* Welcome */
.welcome-strip { background: linear-gradient(120deg,#0c1e38,#0d1f3c,#101b30); border: 1px solid rgba(45,212,191,.1); border-radius: var(--r); padding: 1.6rem 2rem; display: flex; align-items: center; justify-content: space-between; position: relative; overflow: hidden; }
.welcome-strip::after { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse at 80% 50%, rgba(45,212,191,.05) 0%, transparent 65%); pointer-events: none; }
.welcome-eyebrow { font-size: .72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: var(--teal); margin-bottom: .3rem; }
.welcome-heading { font-family: 'Cabinet Grotesk', sans-serif; font-size: 1.55rem; font-weight: 900; color: #e8f0fa; letter-spacing: -.5px; margin-bottom: .4rem; }
.wave { font-style: normal; }
.welcome-sub { font-size: .82rem; color: var(--tx2); line-height: 1.6; }
.welcome-orb { font-size: 5rem; opacity: .06; line-height: 1; user-select: none; }

/* KPI */
.stats-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; }
.kpi-card { background: var(--surf); border: 1px solid var(--bd); border-radius: var(--r); padding: 1.2rem 1.25rem; position: relative; overflow: hidden; transition: transform .2s, border-color .2s; }
.kpi-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: var(--c); opacity: .6; }
.kpi-card:hover { transform: translateY(-2px); border-color: rgba(255,255,255,.1); }
.kpi-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem; }
.kpi-icon { font-size: 1.3rem; line-height: 1; }
.kpi-tag { font-size: .62rem; font-weight: 800; text-transform: uppercase; letter-spacing: .5px; padding: .18rem .55rem; border-radius: 20px; background: rgba(255,255,255,.04); color: var(--tx3); border: 1px solid var(--bd); }
.kpi-tag.rise { background: rgba(52,211,153,.08); color: var(--green); border-color: rgba(52,211,153,.18); }
.kpi-number { font-family: 'DM Mono', monospace; font-size: 2.2rem; font-weight: 500; color: #e8f0fa; line-height: 1; margin-bottom: .3rem; letter-spacing: -1px; }
.kpi-label { font-size: .72rem; font-weight: 700; color: var(--tx2); text-transform: uppercase; letter-spacing: .5px; margin-bottom: .85rem; }
.kpi-track { height: 2px; background: var(--bd); border-radius: 1px; overflow: hidden; }
.kpi-fill { height: 100%; background: var(--c); border-radius: 1px; transition: width .8s cubic-bezier(.16,1,.3,1); }

/* Panel */
.data-panel { background: var(--surf); border: 1px solid var(--bd); border-radius: var(--r); overflow: hidden; }
.panel-bar { display: flex; align-items: center; justify-content: space-between; padding: 1rem 1.5rem; border-bottom: 1px solid var(--bd); flex-wrap: wrap; gap: .75rem; }
.panel-title-row { display: flex; align-items: center; gap: .7rem; }
.panel-heading { font-family: 'Cabinet Grotesk', sans-serif; font-size: .95rem; font-weight: 900; color: #e8f0fa; letter-spacing: -.2px; }
.pill { background: rgba(45,212,191,.08); color: var(--teal); border: 1px solid rgba(45,212,191,.18); padding: .15rem .6rem; border-radius: 20px; font-size: .68rem; font-weight: 800; font-family: 'DM Mono', monospace; }
.panel-controls { display: flex; align-items: center; gap: .65rem; }
.search-field { display: flex; align-items: center; gap: .5rem; padding: .5rem .85rem; background: var(--surf2); border: 1px solid var(--bd); border-radius: var(--r2); transition: border-color .15s; }
.search-field:focus-within { border-color: rgba(45,212,191,.3); }
.search-field svg { color: var(--tx3); flex-shrink: 0; }
.search-field input { background: none; border: none; outline: none; color: var(--tx); font-size: .8rem; font-family: inherit; width: 180px; }
.search-field input::placeholder { color: var(--tx3); }

/* ── Order filter tabs ── */
.order-tabs { display: flex; gap: .35rem; flex-wrap: wrap; }
.o-tab { display: inline-flex; align-items: center; gap: .4rem; padding: .38rem .75rem; background: var(--surf2); border: 1px solid var(--bd); border-radius: 20px; cursor: pointer; font-family: inherit; font-size: .72rem; font-weight: 700; color: var(--tx2); transition: all .15s; }
.o-tab:hover { color: var(--tx); }
.o-tab.active { background: rgba(45,212,191,.1); color: var(--teal); border-color: rgba(45,212,191,.25); }
.o-tab-count { background: rgba(255,255,255,.06); padding: .07rem .4rem; border-radius: 10px; font-size: .65rem; font-family: 'DM Mono', monospace; }
.o-tab.active .o-tab-count { background: rgba(45,212,191,.15); }

/* Table */
.blank-slate { padding: 3.5rem 2rem; text-align: center; display: flex; flex-direction: column; align-items: center; gap: .4rem; }
.blank-icon { font-size: 2.25rem; opacity: .3; margin-bottom: .5rem; }
.blank-title { font-family: 'Cabinet Grotesk', sans-serif; font-size: .95rem; font-weight: 800; color: var(--tx); }
.blank-sub { font-size: .8rem; color: var(--tx2); margin-bottom: .5rem; }
.tbl-scroll { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; }
thead tr { background: var(--surf2); }
th { padding: .7rem 1.25rem; text-align: left; font-size: .65rem; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; color: var(--tx3); border-bottom: 1px solid var(--bd); white-space: nowrap; }
td { padding: .9rem 1.25rem; border-bottom: 1px solid var(--bd2); font-size: .82rem; color: var(--tx); vertical-align: middle; }
tbody tr:last-child td { border-bottom: none; }
tbody tr { transition: background .12s; }
tbody tr:hover td { background: rgba(255,255,255,.015); }
.row-dim td { opacity: .5; }

/* Product cell */
.prod-cell { display: flex; align-items: center; gap: .85rem; }
.prod-thumb { width: 40px; height: 40px; border-radius: var(--r2); object-fit: cover; border: 1px solid var(--bd); background: var(--surf2); flex-shrink: 0; }
.prod-name { display: block; font-weight: 700; color: #cdd9ea; font-size: .82rem; max-width: 180px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.prod-sku { display: block; font-size: .68rem; color: var(--tx3); font-family: 'DM Mono', monospace; margin-top: .1rem; }
.tag-chip { background: rgba(99,102,241,.08); color: #a5b4fc; border: 1px solid rgba(99,102,241,.18); padding: .2rem .6rem; border-radius: 20px; font-size: .68rem; font-weight: 700; white-space: nowrap; }
.price-num { font-family: 'DM Mono', monospace; font-weight: 500; color: #e8f0fa; font-size: .85rem; }
.disc-tag { margin-left: .4rem; background: rgba(248,113,113,.08); color: #fca5a5; border: 1px solid rgba(248,113,113,.18); padding: .1rem .4rem; border-radius: 4px; font-size: .65rem; font-weight: 800; }
.stock-num { font-family: 'DM Mono', monospace; font-weight: 500; color: var(--tx); }
.stock-num.low { color: var(--red); }

/* Status tags */
.status-tag { display: inline-block; padding: .22rem .65rem; border-radius: 20px; font-size: .65rem; font-weight: 800; text-transform: capitalize; white-space: nowrap; letter-spacing: .3px; }
.status-tag.active    { background: rgba(52,211,153,.08);  color: #34d399; border: 1px solid rgba(52,211,153,.18); }
.status-tag.draft     { background: rgba(251,191,36,.08);  color: #fbbf24; border: 1px solid rgba(251,191,36,.18); }
.status-tag.archived  { background: rgba(100,116,139,.08); color: #94a3b8; border: 1px solid rgba(100,116,139,.18); }
.status-tag.pending   { background: rgba(251,191,36,.08);  color: #fbbf24; border: 1px solid rgba(251,191,36,.18); }
.status-tag.processing{ background: rgba(45,212,191,.08);  color: #2dd4bf; border: 1px solid rgba(45,212,191,.18); }
.status-tag.shipped   { background: rgba(167,139,250,.08); color: #a78bfa; border: 1px solid rgba(167,139,250,.18); }
.status-tag.delivered { background: rgba(52,211,153,.08);  color: #34d399; border: 1px solid rgba(52,211,153,.18); }
.status-tag.cancelled { background: rgba(248,113,113,.08); color: #f87171; border: 1px solid rgba(248,113,113,.18); }

/* Order-specific cells */
.cust-cell { display: flex; flex-direction: column; gap: .08rem; }
.cust-name { font-weight: 600; color: var(--tx); font-size: .82rem; }
.cust-phone { font-size: .68rem; color: var(--tx3); font-family: 'DM Mono', monospace; }
.items-btn { display: inline-flex; align-items: center; gap: .3rem; background: rgba(45,212,191,.06); color: var(--teal); border: 1px solid rgba(45,212,191,.15); padding: .2rem .6rem; border-radius: 20px; font-size: .72rem; font-weight: 700; cursor: pointer; font-family: inherit; transition: all .15s; }
.items-btn:hover { background: rgba(45,212,191,.13); }
.order-id { font-family: 'DM Mono', monospace; font-size: .8rem; font-weight: 500; color: var(--teal); }
.date-str { font-size: .75rem; color: var(--tx2); font-family: 'DM Mono', monospace; white-space: nowrap; }

/* ── Inline status edit ── */
.inline-edit { display: flex; align-items: center; gap: .35rem; }
.status-sel {
  padding: .28rem .55rem;
  background: var(--surf2); border: 1px solid var(--bd);
  border-radius: var(--r2); color: var(--tx);
  font-size: .75rem; font-weight: 700; font-family: inherit;
  outline: none; cursor: pointer; transition: border-color .15s;
}
.status-sel:focus { border-color: rgba(45,212,191,.35); }
.status-sel.pending    { border-color: rgba(251,191,36,.4);  color: #fbbf24; }
.status-sel.processing { border-color: rgba(45,212,191,.4);  color: #2dd4bf; }
.status-sel.shipped    { border-color: rgba(167,139,250,.4); color: #a78bfa; }
.status-sel.delivered  { border-color: rgba(52,211,153,.4);  color: #34d399; }
.status-sel.cancelled  { border-color: rgba(248,113,113,.4); color: #f87171; }
.ie-save, .ie-cancel { width: 24px; height: 24px; border: none; border-radius: 6px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all .15s; }
.ie-save   { background: rgba(52,211,153,.1);  color: #34d399; border: 1px solid rgba(52,211,153,.2); }
.ie-save:hover { background: rgba(52,211,153,.22); }
.ie-cancel { background: rgba(248,113,113,.07); color: #f87171; border: 1px solid rgba(248,113,113,.15); }
.ie-cancel:hover { background: rgba(248,113,113,.18); }

/* Row action buttons */
.row-actions { display: flex; gap: .4rem; flex-wrap: wrap; }
.row-btn { display: inline-flex; align-items: center; gap: .35rem; padding: .3rem .65rem; border: none; border-radius: var(--r2); font-size: .72rem; font-weight: 700; cursor: pointer; text-decoration: none; font-family: inherit; transition: all .15s; white-space: nowrap; }
.row-btn:disabled { opacity: .3; cursor: not-allowed; pointer-events: none; }
.row-btn.edit     { background: rgba(45,212,191,.07);  color: var(--teal); border: 1px solid rgba(45,212,191,.18); }
.row-btn.edit:hover:not(:disabled) { background: rgba(45,212,191,.15); }
.row-btn.del      { background: rgba(248,113,113,.07); color: var(--red);  border: 1px solid rgba(248,113,113,.18); }
.row-btn.del:hover { background: rgba(248,113,113,.15); }
.row-btn.cancel-o { background: rgba(248,113,113,.06); color: #fca5a5; border: 1px solid rgba(248,113,113,.18); }
.row-btn.cancel-o:hover { background: rgba(248,113,113,.15); }
.row-btn.view-o   { background: rgba(167,139,250,.07); color: #a78bfa; border: 1px solid rgba(167,139,250,.18); }
.row-btn.view-o:hover { background: rgba(167,139,250,.15); }
.row-btn.del-o {
  background: rgba(239,68,68,.07);
  color: #ef4444;
  border: 1px solid rgba(239,68,68,.22);
  font-weight: 800;
}
.row-btn.del-o:hover { background: rgba(239,68,68,.18); box-shadow: 0 0 0 1px rgba(239,68,68,.25); }

/* ════════════════════════════
   MODALS (shared backdrop)
════════════════════════════ */
.modal-back {
  position: fixed; inset: 0;
  background: rgba(2,6,23,.72);
  backdrop-filter: blur(8px);
  display: flex; align-items: center; justify-content: center;
  z-index: 200; padding: 1.25rem;
}
.mfade-enter-active { animation: mIn .26s cubic-bezier(.16,1,.3,1); }
.mfade-leave-active { animation: mIn .18s cubic-bezier(.4,0,1,1) reverse; }
@keyframes mIn { from { transform: scale(.93) translateY(14px); opacity: 0; } to { transform: scale(1) translateY(0); opacity: 1; } }

/* Order detail modal */
.order-modal { background: var(--surf); border: 1px solid var(--bd); border-radius: 16px; width: 100%; max-width: 660px; max-height: 88vh; overflow-y: auto; box-shadow: 0 40px 90px rgba(0,0,0,.4); }
.om-head { display: flex; align-items: center; justify-content: space-between; padding: 1.2rem 1.5rem; border-bottom: 1px solid var(--bd); position: sticky; top: 0; background: var(--surf); z-index: 2; }
.om-title-group { display: flex; align-items: center; gap: .75rem; }
.om-title { font-family: 'Cabinet Grotesk', sans-serif; font-size: 1rem; font-weight: 900; color: #e8f0fa; }
.om-id { color: var(--teal); font-family: 'DM Mono', monospace; font-size: .95rem; }
.om-close { width: 32px; height: 32px; background: var(--surf2); border: 1px solid var(--bd); border-radius: var(--r2); color: var(--tx3); cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all .15s; }
.om-close:hover { color: var(--tx); border-color: rgba(255,255,255,.14); }
.om-body { padding: 1.5rem; display: flex; flex-direction: column; gap: 1.5rem; }
.om-section {}
.om-section-ttl { font-size: .65rem; font-weight: 800; text-transform: uppercase; letter-spacing: .9px; color: var(--tx3); margin-bottom: .9rem; }
.info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: .6rem; }
.info-item { background: var(--surf2); border: 1px solid var(--bd); border-radius: var(--r2); padding: .7rem 1rem; }
.info-lbl { display: block; font-size: .63rem; font-weight: 800; text-transform: uppercase; letter-spacing: .6px; color: var(--tx3); margin-bottom: .2rem; }
.info-val { font-size: .8rem; font-weight: 600; color: var(--tx); word-break: break-all; }

/* Order items */
.om-items { display: flex; flex-direction: column; gap: .55rem; margin-bottom: .85rem; }
.om-item { display: flex; align-items: center; gap: .8rem; padding: .72rem; background: var(--surf2); border: 1px solid var(--bd); border-radius: var(--r2); }
.om-item-img { width: 44px; height: 44px; border-radius: 8px; object-fit: cover; border: 1px solid var(--bd); background: var(--surf3); flex-shrink: 0; }
.om-item-info { flex: 1; min-width: 0; }
.om-item-name { display: block; font-size: .8rem; font-weight: 700; color: var(--tx); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.om-item-cat { display: block; font-size: .67rem; color: var(--tx3); margin-top: .1rem; }
.om-item-right { display: flex; flex-direction: column; align-items: flex-end; gap: .12rem; flex-shrink: 0; }
.om-qty { font-size: .68rem; color: var(--tx3); font-family: 'DM Mono', monospace; }
.om-line-price { font-family: 'DM Mono', monospace; font-size: .85rem; font-weight: 500; color: #e8f0fa; }
.om-total-bar { display: flex; justify-content: space-between; align-items: center; padding: .8rem 1rem; background: rgba(45,212,191,.05); border: 1px solid rgba(45,212,191,.14); border-radius: var(--r2); font-size: .8rem; font-weight: 700; color: var(--tx2); }
.om-total { font-family: 'DM Mono', monospace; font-size: .95rem; font-weight: 500; color: var(--teal); }

/* Progress stepper */
.stepper { display: flex; align-items: flex-start; gap: 0; margin-bottom: 1.25rem; position: relative; }
.step { display: flex; flex-direction: column; align-items: center; flex: 1; position: relative; gap: .35rem; }
.step-dot { width: 22px; height: 22px; border-radius: 50%; border: 2px solid var(--bd); background: var(--surf2); display: flex; align-items: center; justify-content: center; z-index: 1; flex-shrink: 0; transition: all .2s; }
.step.done .step-dot    { background: var(--teal); border-color: var(--teal); color: #020617; }
.step.current .step-dot { border-color: var(--teal); box-shadow: 0 0 0 3px rgba(45,212,191,.18); }
.step.cancelled .step-dot { border-color: var(--red); background: rgba(248,113,113,.1); }
.step-lbl { font-size: .63rem; font-weight: 700; text-transform: uppercase; letter-spacing: .4px; color: var(--tx3); text-align: center; }
.step.done .step-lbl, .step.current .step-lbl { color: var(--teal); }
.step-line { position: absolute; top: 10px; left: 50%; right: -50%; height: 2px; background: var(--bd); z-index: 0; transition: background .3s; }
.step-line.done { background: var(--teal); }

/* Status form inside modal */
.om-status-form { display: flex; flex-direction: column; gap: .6rem; margin-bottom: .85rem; }
.form-lbl { font-size: .68rem; font-weight: 800; text-transform: uppercase; letter-spacing: .6px; color: var(--tx3); }
.om-action-row { display: flex; gap: .65rem; flex-wrap: wrap; }
.btn-save-status { display: inline-flex; align-items: center; gap: .4rem; padding: .62rem 1.1rem; background: linear-gradient(135deg,#0f6a5e,#1a4f7a); border: 1px solid rgba(45,212,191,.25); color: var(--teal); border-radius: var(--r2); font-size: .8rem; font-weight: 700; cursor: pointer; font-family: inherit; transition: all .18s; }
.btn-save-status:hover { background: linear-gradient(135deg,#147a6d,#1f5e90); }
.btn-cancel-order { display: inline-flex; align-items: center; gap: .4rem; padding: .62rem 1.1rem; background: rgba(248,113,113,.08); border: 1px solid rgba(248,113,113,.25); color: #fca5a5; border-radius: var(--r2); font-size: .8rem; font-weight: 700; cursor: pointer; font-family: inherit; transition: all .18s; }
.btn-cancel-order:hover { background: rgba(248,113,113,.18); }
.final-notice { display: flex; align-items: center; gap: .55rem; padding: .8rem 1rem; border-radius: var(--r2); font-size: .82rem; font-weight: 600; }
.final-notice.cancelled { background: rgba(248,113,113,.07); border: 1px solid rgba(248,113,113,.18); color: #fca5a5; }
.final-notice.delivered { background: rgba(52,211,153,.07); border: 1px solid rgba(52,211,153,.18); color: #34d399; }

/* ── Cancel confirm modal ── */
.confirm-modal { background: var(--surf); border: 1px solid rgba(248,113,113,.25); border-radius: 16px; padding: 2rem 1.75rem 1.5rem; width: 100%; max-width: 400px; text-align: center; box-shadow: 0 32px 80px rgba(0,0,0,.45); }
.confirm-icon { width: 52px; height: 52px; background: rgba(248,113,113,.1); border: 1px solid rgba(248,113,113,.2); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: var(--red); margin: 0 auto 1.1rem; }
.confirm-modal h3 { font-family: 'Cabinet Grotesk', sans-serif; font-size: 1rem; font-weight: 900; color: #e8f0fa; margin-bottom: .6rem; }
.confirm-modal p { font-size: .82rem; color: var(--tx2); line-height: 1.65; margin-bottom: 1.5rem; }
.confirm-modal strong { color: var(--red); }
.confirm-btns { display: flex; gap: .65rem; }
.conf-keep { flex: 1; padding: .7rem; background: var(--surf2); border: 1px solid var(--bd); border-radius: var(--r2); color: var(--tx2); font-size: .82rem; font-weight: 700; cursor: pointer; font-family: inherit; transition: all .15s; }
.conf-keep:hover { color: var(--tx); }
.conf-yes  { flex: 1; padding: .7rem; background: rgba(248,113,113,.1); border: 1px solid rgba(248,113,113,.3); color: #f87171; border-radius: var(--r2); font-size: .82rem; font-weight: 800; cursor: pointer; font-family: inherit; transition: all .18s; }
.conf-yes:hover { background: rgba(248,113,113,.22); }
.conf-del  { flex: 1; padding: .7rem; background: rgba(239,68,68,.12); border: 1px solid rgba(239,68,68,.35); color: #ef4444; border-radius: var(--r2); font-size: .82rem; font-weight: 800; cursor: pointer; font-family: inherit; transition: all .18s; }
.conf-del:hover { background: rgba(239,68,68,.25); }
.confirm-modal-delete { border-color: rgba(239,68,68,.3); }
.confirm-icon-delete  { background: rgba(239,68,68,.1); border-color: rgba(239,68,68,.25); color: #ef4444; }

/* ── Toast ── */
.toast { position: fixed; bottom: 2rem; right: 2rem; background: var(--surf); border-radius: var(--r2); padding: .85rem 1.25rem; display: flex; align-items: center; gap: .6rem; font-size: .82rem; font-weight: 700; box-shadow: 0 10px 32px rgba(0,0,0,.35); z-index: 400; }
.toast.success { border: 1px solid rgba(52,211,153,.25); border-left: 3px solid var(--green); color: #34d399; }
.toast.warn    { border: 1px solid rgba(248,113,113,.25); border-left: 3px solid var(--red);   color: #f87171; }
.tslide-enter-active { animation: tIn .3s cubic-bezier(.16,1,.3,1); }
.tslide-leave-active { animation: tIn .2s reverse ease-in; }
@keyframes tIn { from { transform: translateX(110%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }

/* ── Responsive ── */
@media (max-width: 1200px) { .stats-row { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 900px) {
  .sidebar { position: fixed; top: 0; left: 0; bottom: 0; transform: translateX(-100%); transition: transform .28s cubic-bezier(.4,0,.2,1); z-index: 200; }
  .sidebar.open { transform: translateX(0); }
  .sidebar.open .sidebar-overlay { display: block; position: fixed; inset: 0; background: rgba(0,0,0,.55); z-index: -1; }
  .close-sidebar { display: block; }
  .hamburger { display: flex; }
  .page-body { padding: 1.25rem; }
  .topbar { padding: .85rem 1.25rem; }
  .info-grid { grid-template-columns: 1fr; }
}
@media (max-width: 640px) {
  .stats-row { grid-template-columns: 1fr 1fr; }
  .welcome-orb { display: none; }
  .welcome-strip { padding: 1.25rem; }
  .panel-bar { flex-direction: column; align-items: flex-start; }
  .order-tabs { overflow-x: auto; width: 100%; padding-bottom: .2rem; scrollbar-width: none; }
  th, td { padding: .65rem .85rem; }
  .search-field input { width: 120px; }
  .page-body { gap: 1.25rem; }
}
</style>