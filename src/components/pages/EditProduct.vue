<template>
  <div class="edit-page">
    <header class="page-header">
      <div class="header-inner">
        <button class="back-btn" @click="$router.push({ name: 'AdminDashboard' })">← Back</button>
        <div>
          <h1>Edit Product</h1>
          <p v-if="product">Editing: {{ product.name }}</p>
        </div>
        <div class="header-actions">
          <button class="btn-primary" @click="save" :disabled="saving">
            {{ saving ? 'Saving...' : '💾 Save Changes' }}
          </button>
        </div>
      </div>
    </header>

    <main class="page-main">
      <div v-if="!product" class="not-found">
        <p>Product not found.</p>
        <router-link :to="{ name: 'AdminDashboard' }" class="btn-primary">← Back to Dashboard</router-link>
      </div>

      <div v-else class="edit-grid">
        <!-- Left -->
        <div class="form-col">
          <div class="card">
            <h2>Basic Information</h2>
            <div class="form-group">
              <label>Product Name <span class="req">*</span></label>
              <input v-model="form.name" type="text" class="inp" :class="{ error: errors.name }" @input="errors.name = ''" />
              <span v-if="errors.name" class="err">{{ errors.name }}</span>
            </div>
            <div class="row2">
              <div class="form-group">
                <label>SKU</label>
                <input v-model="form.sku" type="text" class="inp" />
              </div>
              <div class="form-group">
                <label>Category <span class="req">*</span></label>
                <select v-model="form.category" class="inp" @change="form.categoryName = catNameMap[form.category] || form.category">
                  <option value="football">⚽ Football</option>
                  <option value="jersey">👕 Jersey</option>
                  <option value="shoes">👟 Shoes</option>
                  <option value="accessories">⚡ Accessories</option>
                  <option value="training">🏋️ Training</option>
                  <option value="gloves">🧤 Gloves</option>
                  <option value="flag">🏳️ Flag</option>
                  <option value="socks">🧦 Socks</option>
                  <option value="bag">🎒 Bag</option>
                </select>
              </div>
            </div>
            <div class="form-group">
              <label>Brand</label>
              <input v-model="form.brand" type="text" class="inp" />
            </div>
            <div class="form-group">
              <label>Description <span class="req">*</span></label>
              <textarea v-model="form.description" rows="4" class="inp" :class="{ error: errors.description }" @input="errors.description = ''"></textarea>
              <span v-if="errors.description" class="err">{{ errors.description }}</span>
            </div>
          </div>

          <div class="card">
            <h2>Pricing & Inventory</h2>
            <div class="row2">
              <div class="form-group">
                <label>Price (USD) <span class="req">*</span></label>
                <div class="price-wrap">
                  <span class="dollar">$</span>
                  <input v-model="form.price" type="number" step="0.01" min="0" class="inp pl" :class="{ error: errors.price }" @input="errors.price = ''" />
                </div>
                <span v-if="errors.price" class="err">{{ errors.price }}</span>
              </div>
              <div class="form-group">
                <label>Compare Price (USD)</label>
                <div class="price-wrap">
                  <span class="dollar">$</span>
                  <input v-model="form.comparePrice" type="number" step="0.01" min="0" class="inp pl" />
                </div>
              </div>
            </div>
            <div class="row2">
              <div class="form-group">
                <label>Stock <span class="req">*</span></label>
                <input v-model="form.stock" type="number" min="0" class="inp" :class="{ error: errors.stock }" @input="errors.stock = ''" />
                <span v-if="errors.stock" class="err">{{ errors.stock }}</span>
              </div>
              <div class="form-group">
                <label>Discount</label>
                <div class="discount-badge">{{ calculatedDiscount }}% off</div>
              </div>
            </div>
          </div>

          <div class="card">
            <h2>Image</h2>
            <div class="form-group">
              <label>Image URL</label>
              <input v-model="form.imageUrl" type="url" class="inp" placeholder="https://..." />
            </div>
            <div v-if="form.imageUrl" class="img-preview">
              <img :src="form.imageUrl" alt="Preview" @error="e => e.target.style.display='none'" />
            </div>
          </div>
        </div>

        <!-- Right -->
        <div class="options-col">
          <div class="card">
            <h2>Status</h2>
            <div class="status-list">
              <label v-for="opt in statusOptions" :key="opt.value" class="status-opt" :class="{ active: form.status === opt.value }">
                <input type="radio" v-model="form.status" :value="opt.value" style="display:none" />
                <span>{{ opt.icon }}</span>
                <div>
                  <strong>{{ opt.label }}</strong>
                  <small>{{ opt.desc }}</small>
                </div>
              </label>
            </div>
          </div>

          <div class="card">
            <h2>Options</h2>
            <div class="toggle-list">
              <div class="toggle-item" @click="form.isNew = !form.isNew">
                <div><strong>New Arrival</strong><small>Show NEW badge</small></div>
                <div class="toggle" :class="{ on: form.isNew }"></div>
              </div>
              <div class="toggle-item" @click="form.isBestSeller = !form.isBestSeller">
                <div><strong>Best Seller</strong><small>Show Best Seller badge</small></div>
                <div class="toggle" :class="{ on: form.isBestSeller }"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <div v-if="showSuccess" class="toast">✅ Product updated successfully!</div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route  = useRoute()
const router = useRouter()

const product     = ref(null)
const saving      = ref(false)
const showSuccess = ref(false)

const catNameMap = {
  football:'Football', jersey:'Jerseys', shoes:'Shoes', accessories:'Accessories',
  training:'Training', gloves:'Gloves', flag:'Flags', socks:'Socks', bag:'Bags'
}

const form = reactive({
  name: '', sku: '', category: '', categoryName: '', brand: '', description: '',
  price: '', comparePrice: '', stock: '', imageUrl: '', status: 'active',
  isNew: false, isBestSeller: false
})

const errors = reactive({ name: '', description: '', price: '', stock: '' })

const statusOptions = [
  { value: 'active',   icon: '✅', label: 'Active',   desc: 'Visible to customers' },
  { value: 'draft',    icon: '📝', label: 'Draft',    desc: 'Hidden from store' },
  { value: 'archived', icon: '📦', label: 'Archived', desc: 'Removed from store' }
]

const calculatedDiscount = computed(() => {
  const p = parseFloat(form.price), c = parseFloat(form.comparePrice)
  if (!p || !c || c <= p) return 0
  return Math.round(((c - p) / c) * 100)
})

const loadProduct = () => {
  const id = route.params.id
  // Check admin_products first, then products key
  const adminList = JSON.parse(localStorage.getItem('admin_products') || '[]')
  const allList   = JSON.parse(localStorage.getItem('products')       || '[]')
  const found = adminList.find(p => String(p.id) === String(id)) ||
                allList.find(p => String(p.id) === String(id))
  if (!found) return

  product.value = found
  form.name         = found.name        || ''
  form.sku          = found.sku         || ''
  form.category     = found.category    || ''
  form.categoryName = found.categoryName|| ''
  form.brand        = found.brand       || ''
  form.description  = found.description || ''
  form.price        = found.price       || ''
  form.comparePrice = found.comparePrice|| found.originalPrice || ''
  form.stock        = found.stock       || 0
  form.imageUrl     = found.image       || found.images?.[0] || ''
  form.status       = found.status      || 'active'
  form.isNew        = found.isNew       || false
  form.isBestSeller = found.isBestSeller|| false
}

const validate = () => {
  let ok = true
  if (!form.name.trim())  { errors.name = 'Required'; ok = false }
  if (!form.description.trim()) { errors.description = 'Required'; ok = false }
  if (!form.price || parseFloat(form.price) <= 0) { errors.price = 'Required'; ok = false }
  if (form.stock === '' || parseInt(form.stock) < 0) { errors.stock = 'Required'; ok = false }
  return ok
}

const save = async () => {
  if (!validate()) return
  saving.value = true
  try {
    await new Promise(r => setTimeout(r, 400))

    const updatedProduct = {
      ...product.value,
      name:         form.name.trim(),
      sku:          form.sku,
      category:     form.category,
      categoryName: catNameMap[form.category] || form.category,
      brand:        form.brand,
      description:  form.description.trim(),
      price:        parseFloat(form.price),
      comparePrice: parseFloat(form.comparePrice) || null,
      originalPrice:parseFloat(form.comparePrice) || null,
      discount:     calculatedDiscount.value,
      stock:        parseInt(form.stock),
      image:        form.imageUrl || product.value.image,
      images:       form.imageUrl ? [form.imageUrl] : product.value.images,
      status:       form.status,
      isNew:        form.isNew,
      isBestSeller: form.isBestSeller,
      updatedAt:    new Date().toISOString()
    }

    const id = String(product.value.id)

    // Update admin_products
    const adminList = JSON.parse(localStorage.getItem('admin_products') || '[]')
    const ai = adminList.findIndex(p => String(p.id) === id)
    if (ai > -1) adminList[ai] = updatedProduct
    else adminList.push(updatedProduct)
    localStorage.setItem('admin_products', JSON.stringify(adminList))

    // Update products key too
    const allList = JSON.parse(localStorage.getItem('products') || '[]')
    const pi = allList.findIndex(p => String(p.id) === id)
    if (pi > -1) allList[pi] = updatedProduct
    else allList.push(updatedProduct)
    localStorage.setItem('products', JSON.stringify(allList))

    // Notify same-tab components
    window.dispatchEvent(new CustomEvent('productsUpdated', { detail: updatedProduct }))

    showSuccess.value = true
    setTimeout(() => router.push({ name: 'AdminDashboard' }), 1500)
  } finally {
    saving.value = false
  }
}

onMounted(loadProduct)
</script>

<style scoped>
*{box-sizing:border-box}
.edit-page{min-height:100vh;background:#f8fafc;font-family:'Inter',sans-serif}
.page-header{background:linear-gradient(135deg,#0f172a,#1e293b);color:white;padding:1.25rem 2rem}
.header-inner{max-width:1300px;margin:0 auto;display:flex;align-items:center;gap:1.5rem;flex-wrap:wrap}
.back-btn{padding:.5rem 1rem;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:8px;color:white;cursor:pointer;font-weight:600}
.header-inner h1{margin:0;font-size:1.4rem;font-weight:800}
.header-inner p{margin:0;color:#94a3b8;font-size:.85rem}
.header-actions{margin-left:auto}
.btn-primary{padding:.65rem 1.25rem;background:linear-gradient(135deg,#10b981,#3b82f6);color:white;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:.9rem;text-decoration:none;display:inline-block}
.btn-primary:disabled{opacity:.6;cursor:not-allowed}
.page-main{padding:2rem;max-width:1300px;margin:0 auto}
.not-found{text-align:center;padding:4rem;background:white;border-radius:14px}
.edit-grid{display:grid;grid-template-columns:1fr 300px;gap:1.5rem}
.form-col,.options-col{display:flex;flex-direction:column;gap:1.5rem}
.card{background:white;border-radius:14px;padding:1.5rem;box-shadow:0 2px 12px rgba(0,0,0,.06);border:1px solid #e2e8f0}
.card h2{margin:0 0 1.25rem;font-size:1rem;font-weight:700;color:#0f172a}
.form-group{display:flex;flex-direction:column;gap:.35rem;margin-bottom:1rem}
.form-group:last-child{margin-bottom:0}
label{font-size:.85rem;font-weight:600;color:#334155}
.req{color:#ef4444}
.inp{padding:.7rem .9rem;border:2px solid #e2e8f0;border-radius:9px;font-family:inherit;font-size:.9rem;color:#0f172a;background:#f8fafc;outline:none;width:100%;transition:border-color .2s}
.inp:focus{border-color:#3b82f6;background:white}
.inp.error{border-color:#ef4444}
textarea.inp{resize:vertical}
select.inp{cursor:pointer}
.err{font-size:.78rem;color:#dc2626;font-weight:500}
.row2{display:grid;grid-template-columns:1fr 1fr;gap:1rem}
.price-wrap{position:relative;display:flex;align-items:center}
.dollar{position:absolute;left:.9rem;color:#64748b;font-weight:600;z-index:1}
.pl{padding-left:1.75rem}
.discount-badge{padding:.6rem 1rem;background:#d1fae5;color:#065f46;border-radius:8px;font-weight:800;font-size:1.1rem}
.img-preview{margin-top:.75rem;border-radius:10px;overflow:hidden;border:2px solid #e2e8f0;max-height:200px}
.img-preview img{width:100%;height:200px;object-fit:cover}
.status-list{display:flex;flex-direction:column;gap:.6rem}
.status-opt{display:flex;align-items:center;gap:.85rem;padding:.85rem 1rem;border:2px solid #e2e8f0;border-radius:10px;cursor:pointer;transition:all .2s}
.status-opt.active{border-color:#10b981;background:#f0fdf4}
.status-opt strong{display:block;color:#0f172a;font-size:.9rem}
.status-opt small{color:#64748b;font-size:.78rem}
.toggle-list{display:flex;flex-direction:column;gap:.6rem}
.toggle-item{display:flex;justify-content:space-between;align-items:center;padding:.85rem 1rem;background:#f8fafc;border-radius:10px;cursor:pointer}
.toggle-item strong{display:block;font-size:.9rem;color:#0f172a}
.toggle-item small{font-size:.78rem;color:#64748b}
.toggle{width:40px;height:22px;background:#cbd5e1;border-radius:11px;position:relative;transition:background .2s;flex-shrink:0}
.toggle::after{content:'';position:absolute;top:3px;left:3px;width:16px;height:16px;background:white;border-radius:50%;transition:transform .2s;box-shadow:0 1px 3px rgba(0,0,0,.2)}
.toggle.on{background:#10b981}
.toggle.on::after{transform:translateX(18px)}
.toast{position:fixed;bottom:2rem;right:2rem;background:#0f172a;color:white;padding:1rem 1.5rem;border-radius:12px;font-weight:600;border-left:4px solid #10b981;animation:slideIn .3s ease}
@keyframes slideIn{from{transform:translateX(100%);opacity:0}to{transform:translateX(0);opacity:1}}
@media(max-width:900px){.edit-grid{grid-template-columns:1fr}}
@media(max-width:600px){.row2{grid-template-columns:1fr}}
</style>