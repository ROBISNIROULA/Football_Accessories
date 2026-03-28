<template>
  <div class="delete-page">
    <header class="page-header">
      <div class="header-inner">
        <button class="back-btn" @click="$router.push({ name: 'AdminDashboard' })">← Back</button>
        <div>
          <h1>Delete Product</h1>
          <p>This action cannot be undone</p>
        </div>
      </div>
    </header>

    <main class="page-main">
      <div v-if="!product" class="not-found">
        <p>Product not found.</p>
        <router-link :to="{ name: 'AdminDashboard' }" class="btn-secondary">← Back to Dashboard</router-link>
      </div>

      <div v-else class="delete-card">
        <!-- Product preview -->
        <div class="product-preview">
          <img :src="product.image" :alt="product.name" class="prod-img" @error="imgFallback" />
          <div class="prod-info">
            <span class="cat-tag">{{ product.categoryName || product.category }}</span>
            <h2>{{ product.name }}</h2>
            <p>{{ product.description }}</p>
            <div class="prod-meta">
              <span class="price">${{ Number(product.price).toFixed(2) }}</span>
              <span class="stock">Stock: {{ product.stock }}</span>
              <span class="badge" :class="product.status || 'active'">{{ product.status || 'active' }}</span>
            </div>
          </div>
        </div>

        <!-- Warning -->
        <div class="warning-box">
          <span class="warn-icon">⚠️</span>
          <div>
            <strong>Warning: Permanent Deletion</strong>
            <p>This product will be permanently removed from your store and cannot be recovered. Any pending orders with this product will not be affected.</p>
          </div>
        </div>

        <!-- Confirmation input -->
        <div class="confirm-section">
          <label>Type <strong>DELETE</strong> to confirm:</label>
          <input v-model="confirmText" type="text" placeholder="DELETE" class="confirm-inp" :class="{ ready: confirmText === 'DELETE' }" />
        </div>

        <!-- Actions -->
        <div class="actions">
          <button class="btn-secondary" @click="$router.push({ name: 'AdminDashboard' })">Cancel</button>
          <button class="btn-archive" @click="archive">📦 Archive Instead</button>
          <button class="btn-delete" @click="deleteProduct" :disabled="confirmText !== 'DELETE' || deleting">
            {{ deleting ? 'Deleting...' : '🗑️ Delete Permanently' }}
          </button>
        </div>
      </div>
    </main>

    <div v-if="showSuccess" class="toast">✅ Product deleted successfully!</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route  = useRoute()
const router = useRouter()

const product     = ref(null)
const confirmText = ref('')
const deleting    = ref(false)
const showSuccess = ref(false)

const loadProduct = () => {
  const id = String(route.params.id)
  const adminList = JSON.parse(localStorage.getItem('admin_products') || '[]')
  const allList   = JSON.parse(localStorage.getItem('products')       || '[]')
  product.value = adminList.find(p => String(p.id) === id) ||
                  allList.find(p => String(p.id) === id) ||
                  null
}

// Remove product from both storage keys and notify components
const removeFromStorage = (id) => {
  const adminList = JSON.parse(localStorage.getItem('admin_products') || '[]')
  localStorage.setItem('admin_products', JSON.stringify(adminList.filter(p => String(p.id) !== id)))

  const allList = JSON.parse(localStorage.getItem('products') || '[]')
  localStorage.setItem('products', JSON.stringify(allList.filter(p => String(p.id) !== id)))

  window.dispatchEvent(new CustomEvent('productsUpdated'))
}

const deleteProduct = async () => {
  if (confirmText.value !== 'DELETE') return
  deleting.value = true
  try {
    await new Promise(r => setTimeout(r, 400))
    removeFromStorage(String(product.value.id))
    showSuccess.value = true
    setTimeout(() => router.push({ name: 'AdminDashboard' }), 1500)
  } finally {
    deleting.value = false
  }
}

const archive = () => {
  const id = String(product.value.id)

  const adminList = JSON.parse(localStorage.getItem('admin_products') || '[]')
  const ai = adminList.findIndex(p => String(p.id) === id)
  if (ai > -1) { adminList[ai].status = 'archived'; localStorage.setItem('admin_products', JSON.stringify(adminList)) }

  const allList = JSON.parse(localStorage.getItem('products') || '[]')
  const pi = allList.findIndex(p => String(p.id) === id)
  if (pi > -1) { allList[pi].status = 'archived'; localStorage.setItem('products', JSON.stringify(allList)) }

  window.dispatchEvent(new CustomEvent('productsUpdated'))
  router.push({ name: 'AdminDashboard' })
}

const imgFallback = (e) => { e.target.src = 'https://ui-avatars.com/api/?name=Product&size=120&background=e2e8f0&color=94a3b8' }

onMounted(loadProduct)
</script>

<style scoped>
*{box-sizing:border-box}
.delete-page{min-height:100vh;background:#f8fafc;font-family:'Inter',sans-serif}
.page-header{background:linear-gradient(135deg,#7f1d1d,#991b1b);color:white;padding:1.25rem 2rem}
.header-inner{max-width:900px;margin:0 auto;display:flex;align-items:center;gap:1.5rem}
.back-btn{padding:.5rem 1rem;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:8px;color:white;cursor:pointer;font-weight:600}
.header-inner h1{margin:0;font-size:1.4rem;font-weight:800}
.header-inner p{margin:0;color:#fca5a5;font-size:.85rem}
.page-main{padding:2rem;max-width:900px;margin:0 auto}
.not-found{text-align:center;padding:4rem;background:white;border-radius:14px}
.delete-card{background:white;border-radius:16px;padding:2rem;box-shadow:0 4px 20px rgba(0,0,0,.08);border:1px solid #e2e8f0;display:flex;flex-direction:column;gap:1.75rem}
.product-preview{display:flex;gap:1.5rem;padding:1.25rem;background:#f8fafc;border-radius:12px;border:1px solid #e2e8f0}
.prod-img{width:120px;height:120px;border-radius:10px;object-fit:cover;flex-shrink:0}
.prod-info{flex:1}
.cat-tag{background:#dbeafe;color:#1d4ed8;padding:.2rem .6rem;border-radius:20px;font-size:.75rem;font-weight:700}
.prod-info h2{margin:.5rem 0 .35rem;font-size:1.2rem;font-weight:700;color:#0f172a}
.prod-info p{margin:0 0 .75rem;color:#64748b;font-size:.875rem;line-height:1.5}
.prod-meta{display:flex;align-items:center;gap:.75rem;flex-wrap:wrap}
.price{font-size:1.2rem;font-weight:800;color:#0f172a}
.stock{font-size:.85rem;color:#64748b;background:#f1f5f9;padding:.25rem .6rem;border-radius:6px}
.badge{padding:.25rem .65rem;border-radius:20px;font-size:.75rem;font-weight:700;text-transform:capitalize}
.badge.active{background:#d1fae5;color:#065f46}
.badge.draft{background:#fef3c7;color:#92400e}
.badge.archived{background:#f1f5f9;color:#475569}
.warning-box{display:flex;gap:1rem;padding:1.25rem;background:#fff5f5;border:2px solid #fecaca;border-radius:12px;color:#7f1d1d}
.warn-icon{font-size:1.75rem;flex-shrink:0}
.warning-box strong{display:block;margin-bottom:.35rem;font-size:.95rem}
.warning-box p{margin:0;font-size:.875rem;color:#991b1b;line-height:1.5}
.confirm-section{display:flex;flex-direction:column;gap:.5rem}
.confirm-section label{font-size:.9rem;font-weight:600;color:#374151}
.confirm-inp{padding:.75rem 1rem;border:2px solid #e2e8f0;border-radius:9px;font-size:1rem;font-family:inherit;outline:none;width:100%;max-width:300px;transition:border-color .2s;background:#f8fafc}
.confirm-inp.ready{border-color:#10b981;background:#f0fdf4}
.actions{display:flex;gap:1rem;flex-wrap:wrap;padding-top:.5rem;border-top:2px solid #f1f5f9}
.btn-secondary{padding:.75rem 1.5rem;background:#f1f5f9;border:2px solid #e2e8f0;border-radius:9px;color:#475569;font-weight:700;cursor:pointer;font-size:.9rem;text-decoration:none;display:inline-block}
.btn-archive{padding:.75rem 1.5rem;background:#fef3c7;border:2px solid #fcd34d;border-radius:9px;color:#92400e;font-weight:700;cursor:pointer;font-size:.9rem;font-family:inherit}
.btn-delete{padding:.75rem 1.75rem;background:linear-gradient(135deg,#dc2626,#991b1b);color:white;border:none;border-radius:9px;font-weight:700;cursor:pointer;font-size:.9rem;font-family:inherit}
.btn-delete:disabled{opacity:.45;cursor:not-allowed}
.toast{position:fixed;bottom:2rem;right:2rem;background:#0f172a;color:white;padding:1rem 1.5rem;border-radius:12px;font-weight:600;border-left:4px solid #10b981;animation:slideIn .3s ease}
@keyframes slideIn{from{transform:translateX(100%);opacity:0}to{transform:translateX(0);opacity:1}}
@media(max-width:600px){.product-preview{flex-direction:column}.prod-img{width:100%;height:200px}.actions{flex-direction:column}}
</style>