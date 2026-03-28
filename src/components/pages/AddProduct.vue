<template>
  <div class="add-product-page">

    <header class="page-header">
      <div class="header-inner">
        <button class="back-btn" @click="$router.push({ name: 'AdminDashboard' })">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"/></svg>
          Back
        </button>
        <div class="header-text">
          <h1>Add New Product</h1>
          <p>Fill in the details below to publish a product to your store</p>
        </div>
        <div class="header-actions">
          <button class="btn-draft" @click="saveDraft" :disabled="isSaving">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
            Save Draft
          </button>
          <button class="btn-publish" @click="publishProduct" :disabled="isSaving || !isFormValid">
            <span v-if="!isSaving">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="22 2 15 22 11 13 2 9 22 2"/></svg>
              Publish
            </span>
            <span v-else class="publishing">
              <span class="spinner-sm"></span>
              Publishing...
            </span>
          </button>
        </div>
      </div>
    </header>

    <main class="page-main">
      <div class="page-grid">

        <!-- Left column -->
        <div class="form-col">

          <!-- Basic Info -->
          <div class="card">
            <div class="card-head">
              <span class="card-icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
              </span>
              <h2>Basic Information</h2>
            </div>

            <div class="form-group" :class="{ 'is-error': errors.name }">
              <label>Product Name <span class="req">*</span></label>
              <input v-model="form.name" type="text" placeholder="e.g. Nike Mercurial Vapor 15 Elite" class="inp" @input="errors.name = ''" />
              <span v-if="errors.name" class="err-msg">{{ errors.name }}</span>
            </div>

            <div class="row2">
              <div class="form-group">
                <label>SKU</label>
                <div class="input-addon">
                  <input v-model="form.sku" type="text" placeholder="Auto or enter" class="inp" />
                  <button type="button" @click="generateSKU" class="addon-btn">Auto</button>
                </div>
              </div>
              <div class="form-group" :class="{ 'is-error': errors.category }">
                <label>Category <span class="req">*</span></label>
                <div class="select-wrap">
                  <select v-model="form.category" class="inp sel" @change="errors.category = ''">
                    <option value="">Select category</option>
                    <option value="football">Football</option>
                    <option value="jersey">Jersey</option>
                    <option value="shoes">Shoes</option>
                    <option value="accessories">Accessories</option>
                    <option value="training">Training</option>
                    <option value="gloves">Gloves</option>
                    <option value="flag">Flag</option>
                    <option value="socks">Socks</option>
                    <option value="bag">Bag</option>
                  </select>
                  <span class="sel-arrow">&#9662;</span>
                </div>
                <span v-if="errors.category" class="err-msg">{{ errors.category }}</span>
              </div>
            </div>

            <div class="form-group">
              <label>Brand</label>
              <input v-model="form.brand" type="text" placeholder="e.g. Nike, Adidas, Puma" class="inp" />
            </div>

            <div class="form-group" :class="{ 'is-error': errors.description }">
              <label>Description <span class="req">*</span></label>
              <textarea v-model="form.description" rows="4" placeholder="Describe the product in detail..." class="inp textarea" @input="errors.description = ''"></textarea>
              <span v-if="errors.description" class="err-msg">{{ errors.description }}</span>
            </div>
          </div>

          <!-- Pricing -->
          <div class="card">
            <div class="card-head">
              <span class="card-icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
              </span>
              <h2>Pricing &amp; Inventory</h2>
            </div>

            <div class="row2">
              <div class="form-group" :class="{ 'is-error': errors.price }">
                <label>Price (USD) <span class="req">*</span></label>
                <div class="price-field">
                  <span class="currency">$</span>
                  <input v-model="form.price" type="number" step="0.01" min="0" placeholder="0.00" class="inp price-inp" @input="errors.price = ''" />
                </div>
                <span v-if="errors.price" class="err-msg">{{ errors.price }}</span>
              </div>
              <div class="form-group">
                <label>Compare Price (USD)</label>
                <div class="price-field">
                  <span class="currency">$</span>
                  <input v-model="form.comparePrice" type="number" step="0.01" min="0" placeholder="0.00" class="inp price-inp" />
                </div>
                <span class="field-hint">Original price &mdash; shows discount</span>
              </div>
            </div>

            <div class="row2">
              <div class="form-group" :class="{ 'is-error': errors.stock }">
                <label>Stock Quantity <span class="req">*</span></label>
                <input v-model="form.stock" type="number" min="0" placeholder="0" class="inp" @input="errors.stock = ''" />
                <span v-if="errors.stock" class="err-msg">{{ errors.stock }}</span>
              </div>
              <div class="form-group">
                <label>Discount</label>
                <div class="discount-display" :class="{ active: calculatedDiscount > 0 }">
                  <span class="discount-num">{{ calculatedDiscount }}%</span>
                  <span class="discount-label">off</span>
                </div>
                <span class="field-hint">Auto-calculated</span>
              </div>
            </div>
          </div>

          <!-- Image Upload -->
          <div class="card">
            <div class="card-head">
              <span class="card-icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
              </span>
              <h2>Product Image</h2>
            </div>

            <!-- Drop zone -->
            <div
              class="drop-zone"
              :class="{ dragging: isDragging, 'has-image': previewUrl }"
              @dragenter.prevent="isDragging = true"
              @dragover.prevent="isDragging = true"
              @dragleave.prevent="isDragging = false"
              @drop.prevent="onDrop"
              @click="triggerFileInput"
            >
              <input
                ref="fileInputRef"
                type="file"
                accept="image/*"
                class="file-input-hidden"
                @change="onFileChange"
              />

              <template v-if="!previewUrl">
                <div class="drop-idle">
                  <div class="drop-icon-wrap">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                  </div>
                  <p class="drop-title">Drop image here or <span class="drop-link">browse</span></p>
                  <p class="drop-sub">PNG, JPG, WEBP &mdash; up to 5 MB</p>
                </div>
              </template>

              <template v-else>
                <div class="drop-preview">
                  <img :src="previewUrl" alt="Preview" class="preview-img" />
                  <div class="preview-overlay">
                    <button type="button" class="change-btn" @click.stop="triggerFileInput">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                      Change Image
                    </button>
                    <button type="button" class="remove-btn" @click.stop="removeImage">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
                      Remove
                    </button>
                  </div>
                </div>
              </template>
            </div>

            <div v-if="imageError" class="image-err">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              {{ imageError }}
            </div>

            <div v-if="uploadedFileName" class="file-meta">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
              {{ uploadedFileName }}
            </div>
          </div>

        </div>

        <!-- Right column -->
        <div class="options-col">

          <!-- Status -->
          <div class="card">
            <div class="card-head">
              <span class="card-icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              </span>
              <h2>Status</h2>
            </div>
            <div class="status-list">
              <label v-for="opt in statusOptions" :key="opt.value" class="status-opt" :class="{ chosen: form.status === opt.value }">
                <input type="radio" v-model="form.status" :value="opt.value" />
                <span class="status-dot" :class="opt.value"></span>
                <div class="status-text">
                  <strong>{{ opt.label }}</strong>
                  <small>{{ opt.desc }}</small>
                </div>
                <span v-if="form.status === opt.value" class="status-check">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                </span>
              </label>
            </div>
          </div>

          <!-- Options / Badges -->
          <div class="card">
            <div class="card-head">
              <span class="card-icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              </span>
              <h2>Badges &amp; Options</h2>
            </div>
            <div class="toggle-list">
              <div class="toggle-row" @click="form.isNew = !form.isNew">
                <div class="toggle-info">
                  <span class="toggle-title">New Arrival</span>
                  <span class="toggle-sub">Show NEW badge on card</span>
                </div>
                <div class="toggle-switch" :class="{ on: form.isNew }">
                  <div class="toggle-knob"></div>
                </div>
              </div>
              <div class="toggle-row" @click="form.isBestSeller = !form.isBestSeller">
                <div class="toggle-info">
                  <span class="toggle-title">Best Seller</span>
                  <span class="toggle-sub">Show Best Seller badge</span>
                </div>
                <div class="toggle-switch" :class="{ on: form.isBestSeller }">
                  <div class="toggle-knob"></div>
                </div>
              </div>
              <div class="toggle-row" @click="form.isFeatured = !form.isFeatured">
                <div class="toggle-info">
                  <span class="toggle-title">Featured</span>
                  <span class="toggle-sub">Show in featured section</span>
                </div>
                <div class="toggle-switch" :class="{ on: form.isFeatured }">
                  <div class="toggle-knob"></div>
                </div>
              </div>
            </div>
          </div>

          <!-- Preview -->
          <div class="card">
            <div class="card-head">
              <span class="card-icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              </span>
              <h2>Live Preview</h2>
            </div>
            <div class="preview-card">
              <div class="preview-thumb">
                <img v-if="previewUrl" :src="previewUrl" alt="Preview" />
                <div v-else class="preview-placeholder">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                </div>
              </div>
              <div class="preview-info">
                <span class="preview-cat">{{ categoryLabel }}</span>
                <p class="preview-name">{{ form.name || 'Product Name' }}</p>
                <div class="preview-pricing">
                  <span class="preview-price">${{ form.price || '0.00' }}</span>
                  <s v-if="form.comparePrice" class="preview-orig">${{ form.comparePrice }}</s>
                  <span v-if="calculatedDiscount > 0" class="preview-disc">-{{ calculatedDiscount }}%</span>
                </div>
                <div class="preview-badges">
                  <span v-if="form.isNew" class="pbadge new">New</span>
                  <span v-if="form.isBestSeller" class="pbadge best">Best Seller</span>
                  <span v-if="form.isFeatured" class="pbadge feat">Featured</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </main>

    <!-- Toast -->
    <transition name="toast-anim">
      <div v-if="showSuccess" class="toast">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
        Product published successfully!
      </div>
    </transition>

  </div>
</template>
<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const isSaving    = ref(false)
const showSuccess = ref(false)
const isDragging  = ref(false)
const previewUrl  = ref('')
const imageError  = ref('')
const uploadedFileName = ref('')
const fileInputRef = ref(null)

const form = reactive({
  name: '', sku: '', category: '', brand: '',
  description: '', price: '', comparePrice: '',
  stock: '', status: 'active',
  isNew: false, isBestSeller: false, isFeatured: false
})

const errors = reactive({ name: '', category: '', description: '', price: '', stock: '' })

const statusOptions = [
  { value: 'active',   label: 'Active',   desc: 'Visible to customers' },
  { value: 'draft',    label: 'Draft',    desc: 'Hidden from store' },
  { value: 'archived', label: 'Archived', desc: 'Removed from store' },
]

const categoryNameMap = {
  football: 'Football', jersey: 'Jerseys', shoes: 'Shoes',
  accessories: 'Accessories', training: 'Training',
  gloves: 'Gloves', flag: 'Flags', socks: 'Socks', bag: 'Bags'
}

const categoryLabel = computed(() => categoryNameMap[form.category] || 'Category')

const calculatedDiscount = computed(() => {
  const p = parseFloat(form.price)
  const c = parseFloat(form.comparePrice)
  if (!p || !c || c <= p) return 0
  return Math.round(((c - p) / c) * 100)
})

const isFormValid = computed(() =>
  form.name && form.category && form.description && form.price && form.stock
)

const generateSKU = () => {
  const prefix = form.category ? form.category.substring(0, 3).toUpperCase() : 'PRD'
  form.sku = `${prefix}-${Date.now().toString().slice(-6)}`
}

// ── Image handling ──
const MAX_SIZE = 5 * 1024 * 1024 // 5 MB

const processFile = (file) => {
  imageError.value = ''
  if (!file) return
  if (!file.type.startsWith('image/')) {
    imageError.value = 'Please select a valid image file (PNG, JPG, WEBP)'
    return
  }
  if (file.size > MAX_SIZE) {
    imageError.value = 'File is too large. Maximum size is 5 MB.'
    return
  }
  uploadedFileName.value = file.name
  const reader = new FileReader()
  reader.onload = (e) => { previewUrl.value = e.target.result }
  reader.readAsDataURL(file)
}

const triggerFileInput = () => fileInputRef.value?.click()

const onFileChange = (e) => {
  const file = e.target.files?.[0]
  processFile(file)
}

const onDrop = (e) => {
  isDragging.value = false
  const file = e.dataTransfer.files?.[0]
  processFile(file)
}

const removeImage = () => {
  previewUrl.value = ''
  uploadedFileName.value = ''
  imageError.value = ''
  if (fileInputRef.value) fileInputRef.value.value = ''
}

// ── Form logic ──
const validate = () => {
  let ok = true
  if (!form.name.trim())        { errors.name = 'Product name is required'; ok = false }
  if (!form.category)           { errors.category = 'Category is required'; ok = false }
  if (!form.description.trim()) { errors.description = 'Description is required'; ok = false }
  if (!form.price || parseFloat(form.price) <= 0) { errors.price = 'Valid price is required'; ok = false }
  if (form.stock === '' || parseInt(form.stock) < 0) { errors.stock = 'Stock quantity is required'; ok = false }
  return ok
}

const buildProduct = (status) => {
  const price   = parseFloat(form.price)
  const compare = parseFloat(form.comparePrice) || null
  const imgSrc  = previewUrl.value ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(form.name)}&size=400&background=164b72&color=7ecff5`
  return {
    id: Date.now(),
    name: form.name.trim(),
    sku: form.sku || `PRD-${Date.now().toString().slice(-6)}`,
    category: form.category,
    categoryName: categoryNameMap[form.category] || form.category,
    brand: form.brand,
    description: form.description.trim(),
    price, originalPrice: compare, comparePrice: compare,
    discount: calculatedDiscount.value,
    stock: parseInt(form.stock),
    image: imgSrc,
    images: [imgSrc],
    status,
    isNew: form.isNew,
    isBestSeller: form.isBestSeller,
    isFeatured: form.isFeatured,
    rating: 4.0, reviews: 0,
    inCart: false, inWishlist: false,
    isUserAdded: true, addedBy: 'admin',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
}

const persistProduct = (product) => {
  const adminList = JSON.parse(localStorage.getItem('admin_products') || '[]')
  adminList.push(product)
  localStorage.setItem('admin_products', JSON.stringify(adminList))

  const allList = JSON.parse(localStorage.getItem('products') || '[]')
  allList.push(product)
  localStorage.setItem('products', JSON.stringify(allList))

  window.dispatchEvent(new CustomEvent('productsUpdated', { detail: product }))
}

const publishProduct = async () => {
  if (!validate()) return
  isSaving.value = true
  try {
    await new Promise(r => setTimeout(r, 500))
    persistProduct(buildProduct('active'))
    showSuccess.value = true
    setTimeout(() => router.push({ name: 'AdminDashboard' }), 1500)
  } finally {
    isSaving.value = false
  }
}

const saveDraft = async () => {
  if (!form.name.trim()) { errors.name = 'Name required to save draft'; return }
  isSaving.value = true
  try {
    await new Promise(r => setTimeout(r, 400))
    persistProduct(buildProduct('draft'))
    alert('Draft saved!')
  } finally {
    isSaving.value = false
  }
}
</script>
<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cabinet+Grotesk:wght@700;800;900&family=Mulish:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

.add-product-page {
  --bg:      #080e1a;
  --surf:    #0d1828;
  --surf2:   #111f33;
  --surf3:   #162540;
  --bd:      rgba(255,255,255,.07);
  --bd2:     rgba(255,255,255,.04);
  --tx:      #cdd9ea;
  --tx2:     #7a96b0;
  --tx3:     #3d566e;
  --teal:    #2dd4bf;
  --green:   #34d399;
  --amber:   #fbbf24;
  --red:     #f87171;
  --r:       12px;
  --r2:      8px;
  min-height: 100vh;
  background: var(--bg);
  font-family: 'Mulish', sans-serif;
  color: var(--tx);
}

/* ── Header ── */
.page-header {
  background: var(--surf);
  border-bottom: 1px solid var(--bd);
  padding: 1rem 2rem;
  position: sticky;
  top: 0;
  z-index: 40;
}
.header-inner {
  max-width: 1300px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 1.25rem;
  flex-wrap: wrap;
}
.back-btn {
  display: inline-flex;
  align-items: center;
  gap: .4rem;
  padding: .5rem .9rem;
  background: var(--surf2);
  border: 1px solid var(--bd);
  border-radius: var(--r2);
  color: var(--tx2);
  font-size: .8rem;
  font-weight: 700;
  cursor: pointer;
  font-family: inherit;
  transition: all .15s;
  white-space: nowrap;
  flex-shrink: 0;
}
.back-btn:hover { color: var(--tx); border-color: rgba(255,255,255,.14); }
.header-text h1 {
  font-family: 'Cabinet Grotesk', sans-serif;
  font-size: 1.1rem;
  font-weight: 900;
  color: #e8f0fa;
  letter-spacing: -.3px;
  margin-bottom: .1rem;
}
.header-text p { font-size: .75rem; color: var(--tx3); }
.header-actions { margin-left: auto; display: flex; gap: .65rem; align-items: center; }

.btn-draft, .btn-publish {
  display: inline-flex;
  align-items: center;
  gap: .45rem;
  padding: .6rem 1.1rem;
  border: none;
  border-radius: var(--r2);
  font-size: .8rem;
  font-weight: 700;
  cursor: pointer;
  font-family: inherit;
  transition: all .18s;
  white-space: nowrap;
}
.btn-draft {
  background: var(--surf2);
  border: 1px solid var(--bd);
  color: var(--tx2);
}
.btn-draft:hover { color: var(--tx); border-color: rgba(255,255,255,.14); }
.btn-publish {
  background: linear-gradient(135deg, #0f6a5e, #1a4f7a);
  border: 1px solid rgba(45,212,191,.25);
  color: var(--teal);
  box-shadow: 0 2px 12px rgba(45,212,191,.12);
}
.btn-publish:hover:not(:disabled) {
  background: linear-gradient(135deg, #147a6d, #1f5e90);
  border-color: rgba(45,212,191,.4);
  box-shadow: 0 4px 20px rgba(45,212,191,.2);
}
.btn-publish:disabled, .btn-draft:disabled { opacity: .5; cursor: not-allowed; }
.publishing { display: flex; align-items: center; gap: .45rem; }
.spinner-sm {
  width: 13px; height: 13px;
  border: 2px solid rgba(45,212,191,.25);
  border-top-color: var(--teal);
  border-radius: 50%;
  animation: spin .6s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* ── Page layout ── */
.page-main {
  max-width: 1300px;
  margin: 0 auto;
  padding: 1.75rem 2rem;
}
.page-grid {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 1.5rem;
  align-items: start;
}
.form-col, .options-col { display: flex; flex-direction: column; gap: 1.25rem; }

/* ── Cards ── */
.card {
  background: var(--surf);
  border: 1px solid var(--bd);
  border-radius: var(--r);
  padding: 1.4rem;
}
.card-head {
  display: flex;
  align-items: center;
  gap: .65rem;
  margin-bottom: 1.25rem;
  padding-bottom: .9rem;
  border-bottom: 1px solid var(--bd2);
}
.card-icon {
  width: 28px; height: 28px;
  background: var(--surf2);
  border: 1px solid var(--bd);
  border-radius: 7px;
  display: flex; align-items: center; justify-content: center;
  color: var(--teal);
  flex-shrink: 0;
}
.card-head h2 {
  font-family: 'Cabinet Grotesk', sans-serif;
  font-size: .9rem;
  font-weight: 800;
  color: #e8f0fa;
  letter-spacing: -.2px;
}

/* ── Form elements ── */
.form-group {
  display: flex;
  flex-direction: column;
  gap: .35rem;
  margin-bottom: 1rem;
}
.form-group:last-child { margin-bottom: 0; }

label {
  font-size: .75rem;
  font-weight: 800;
  color: var(--tx2);
  text-transform: uppercase;
  letter-spacing: .6px;
}
.req { color: var(--red); }

.inp {
  padding: .72rem .95rem;
  background: var(--surf2);
  border: 1px solid var(--bd);
  border-radius: var(--r2);
  color: var(--tx);
  font-size: .85rem;
  font-family: inherit;
  outline: none;
  width: 100%;
  transition: border-color .2s, box-shadow .2s;
  -webkit-appearance: none;
  appearance: none;
}
.inp::placeholder { color: var(--tx3); }
.inp:focus {
  border-color: rgba(45,212,191,.35);
  box-shadow: 0 0 0 3px rgba(45,212,191,.07);
}
.is-error .inp { border-color: rgba(248,113,113,.4); }
.is-error .inp:focus { box-shadow: 0 0 0 3px rgba(248,113,113,.07); }
.textarea { resize: vertical; min-height: 100px; }

.err-msg { font-size: .72rem; color: var(--red); font-weight: 700; }
.field-hint { font-size: .72rem; color: var(--tx3); margin-top: .1rem; }

.row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }

.input-addon { display: flex; gap: .5rem; }
.addon-btn {
  padding: .72rem .9rem;
  background: var(--surf3);
  border: 1px solid var(--bd);
  border-radius: var(--r2);
  color: var(--teal);
  font-size: .75rem;
  font-weight: 800;
  cursor: pointer;
  font-family: inherit;
  white-space: nowrap;
  transition: all .15s;
}
.addon-btn:hover { background: rgba(45,212,191,.08); border-color: rgba(45,212,191,.25); }

.select-wrap { position: relative; }
.sel { padding-right: 2rem; cursor: pointer; }
.sel-arrow { position: absolute; right: .75rem; top: 50%; transform: translateY(-50%); color: var(--tx3); pointer-events: none; font-size: .75rem; }

.price-field { position: relative; display: flex; align-items: center; }
.currency { position: absolute; left: .9rem; color: var(--tx2); font-size: .85rem; font-family: 'DM Mono', monospace; pointer-events: none; }
.price-inp { padding-left: 1.8rem; font-family: 'DM Mono', monospace; }

.discount-display {
  display: flex;
  align-items: baseline;
  gap: .3rem;
  padding: .65rem .95rem;
  background: var(--surf2);
  border: 1px solid var(--bd);
  border-radius: var(--r2);
  min-height: 42px;
}
.discount-display.active { border-color: rgba(52,211,153,.25); background: rgba(52,211,153,.05); }
.discount-num { font-family: 'DM Mono', monospace; font-size: 1.1rem; font-weight: 500; color: var(--tx3); }
.discount-display.active .discount-num { color: var(--green); }
.discount-label { font-size: .72rem; color: var(--tx3); font-weight: 700; text-transform: uppercase; }

/* ── Image drop zone ── */
.drop-zone {
  border: 2px dashed var(--bd);
  border-radius: var(--r);
  background: var(--surf2);
  cursor: pointer;
  transition: all .2s;
  overflow: hidden;
  min-height: 180px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.drop-zone:hover, .drop-zone.dragging {
  border-color: rgba(45,212,191,.4);
  background: rgba(45,212,191,.04);
}
.drop-zone.has-image {
  border-style: solid;
  border-color: rgba(45,212,191,.25);
}
.file-input-hidden { display: none; }

.drop-idle {
  text-align: center;
  padding: 2.5rem 1.5rem;
  pointer-events: none;
}
.drop-icon-wrap {
  width: 56px; height: 56px;
  background: var(--surf3);
  border: 1px solid var(--bd);
  border-radius: 14px;
  display: flex; align-items: center; justify-content: center;
  margin: 0 auto 1rem;
  color: var(--tx3);
  transition: all .2s;
}
.drop-zone:hover .drop-icon-wrap, .drop-zone.dragging .drop-icon-wrap {
  border-color: rgba(45,212,191,.3);
  color: var(--teal);
  background: rgba(45,212,191,.07);
}
.drop-title { font-size: .875rem; font-weight: 600; color: var(--tx); margin-bottom: .35rem; }
.drop-link { color: var(--teal); }
.drop-sub { font-size: .72rem; color: var(--tx3); }

.drop-preview {
  position: relative;
  width: 100%;
  height: 220px;
}
.preview-img {
  width: 100%; height: 100%;
  object-fit: cover;
  display: block;
}
.preview-overlay {
  position: absolute; inset: 0;
  background: rgba(8,14,26,.65);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: .75rem;
  opacity: 0;
  transition: opacity .2s;
}
.drop-zone:hover .preview-overlay { opacity: 1; }

.change-btn, .remove-btn {
  display: inline-flex;
  align-items: center;
  gap: .4rem;
  padding: .55rem 1rem;
  border-radius: var(--r2);
  font-size: .78rem;
  font-weight: 700;
  cursor: pointer;
  font-family: inherit;
  transition: all .15s;
}
.change-btn { background: rgba(45,212,191,.15); border: 1px solid rgba(45,212,191,.3); color: var(--teal); }
.change-btn:hover { background: rgba(45,212,191,.25); }
.remove-btn { background: rgba(248,113,113,.1); border: 1px solid rgba(248,113,113,.25); color: var(--red); }
.remove-btn:hover { background: rgba(248,113,113,.2); }

.image-err {
  display: flex; align-items: center; gap: .5rem;
  margin-top: .6rem;
  font-size: .75rem; color: var(--red); font-weight: 700;
}
.file-meta {
  display: flex; align-items: center; gap: .45rem;
  margin-top: .6rem;
  font-size: .72rem; color: var(--green);
  font-family: 'DM Mono', monospace;
}

/* ── Status options ── */
.status-list { display: flex; flex-direction: column; gap: .5rem; }
.status-opt {
  display: flex; align-items: center; gap: .75rem;
  padding: .8rem 1rem;
  background: var(--surf2);
  border: 1px solid var(--bd);
  border-radius: var(--r2);
  cursor: pointer;
  transition: all .15s;
}
.status-opt input { display: none; }
.status-opt.chosen {
  border-color: rgba(45,212,191,.3);
  background: rgba(45,212,191,.05);
}
.status-dot {
  width: 9px; height: 9px; border-radius: 50%; flex-shrink: 0;
}
.status-dot.active   { background: var(--green); box-shadow: 0 0 6px rgba(52,211,153,.5); }
.status-dot.draft    { background: var(--amber); box-shadow: 0 0 6px rgba(251,191,36,.4); }
.status-dot.archived { background: var(--tx3); }
.status-text { flex: 1; }
.status-text strong { display: block; font-size: .82rem; font-weight: 700; color: var(--tx); }
.status-text small { font-size: .7rem; color: var(--tx3); }
.status-check {
  width: 18px; height: 18px;
  background: rgba(45,212,191,.15);
  border: 1px solid rgba(45,212,191,.3);
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  color: var(--teal);
  flex-shrink: 0;
}

/* ── Toggles ── */
.toggle-list { display: flex; flex-direction: column; gap: .5rem; }
.toggle-row {
  display: flex; justify-content: space-between; align-items: center;
  padding: .8rem 1rem;
  background: var(--surf2);
  border: 1px solid var(--bd);
  border-radius: var(--r2);
  cursor: pointer;
  user-select: none;
  transition: border-color .15s;
}
.toggle-row:hover { border-color: rgba(255,255,255,.12); }
.toggle-title { display: block; font-size: .82rem; font-weight: 700; color: var(--tx); }
.toggle-sub { font-size: .7rem; color: var(--tx3); }
.toggle-switch {
  width: 38px; height: 21px;
  background: var(--surf3);
  border: 1px solid var(--bd);
  border-radius: 11px;
  position: relative;
  transition: background .2s, border-color .2s;
  flex-shrink: 0;
}
.toggle-switch.on {
  background: rgba(45,212,191,.2);
  border-color: rgba(45,212,191,.4);
}
.toggle-knob {
  width: 15px; height: 15px;
  background: var(--tx3);
  border-radius: 50%;
  position: absolute;
  top: 2px; left: 2px;
  transition: transform .2s, background .2s;
  box-shadow: 0 1px 3px rgba(0,0,0,.3);
}
.toggle-switch.on .toggle-knob {
  transform: translateX(17px);
  background: var(--teal);
}

/* ── Live preview card ── */
.preview-card {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
  padding: .85rem;
  background: var(--surf2);
  border: 1px solid var(--bd);
  border-radius: var(--r2);
}
.preview-thumb {
  width: 68px; height: 68px;
  border-radius: var(--r2);
  overflow: hidden;
  background: var(--surf3);
  border: 1px solid var(--bd);
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.preview-thumb img { width: 100%; height: 100%; object-fit: cover; }
.preview-placeholder { color: var(--tx3); }
.preview-cat {
  display: inline-block;
  background: rgba(45,212,191,.08);
  color: var(--teal);
  border: 1px solid rgba(45,212,191,.18);
  padding: .12rem .55rem;
  border-radius: 20px;
  font-size: .65rem; font-weight: 800;
  text-transform: uppercase; letter-spacing: .4px;
  margin-bottom: .35rem;
}
.preview-name { font-size: .82rem; font-weight: 700; color: #e8f0fa; margin-bottom: .35rem; line-height: 1.3; }
.preview-pricing { display: flex; align-items: center; gap: .45rem; margin-bottom: .35rem; }
.preview-price { font-family: 'DM Mono', monospace; font-size: .9rem; font-weight: 500; color: #e8f0fa; }
.preview-orig { font-size: .75rem; color: var(--tx3); font-family: 'DM Mono', monospace; }
.preview-disc {
  font-size: .65rem; font-weight: 800;
  background: rgba(52,211,153,.1); color: var(--green);
  border: 1px solid rgba(52,211,153,.2);
  padding: .1rem .4rem; border-radius: 4px;
}
.preview-badges { display: flex; flex-wrap: wrap; gap: .3rem; }
.pbadge {
  font-size: .62rem; font-weight: 800;
  text-transform: uppercase; letter-spacing: .4px;
  padding: .1rem .45rem; border-radius: 4px;
}
.pbadge.new  { background: rgba(45,212,191,.1);  color: var(--teal);  border: 1px solid rgba(45,212,191,.2); }
.pbadge.best { background: rgba(251,191,36,.1);  color: var(--amber); border: 1px solid rgba(251,191,36,.2); }
.pbadge.feat { background: rgba(167,139,250,.1); color: #c4b5fd;      border: 1px solid rgba(167,139,250,.2); }

/* ── Toast ── */
.toast {
  position: fixed;
  bottom: 2rem; right: 2rem;
  background: var(--surf);
  border: 1px solid rgba(52,211,153,.3);
  border-left: 3px solid var(--green);
  color: var(--tx);
  padding: .9rem 1.25rem;
  border-radius: var(--r2);
  font-size: .85rem; font-weight: 700;
  display: flex; align-items: center; gap: .6rem;
  box-shadow: 0 8px 30px rgba(0,0,0,.4);
  z-index: 100;
  color: var(--green);
}
.toast-anim-enter-active { animation: toastIn .3s cubic-bezier(.16,1,.3,1); }
.toast-anim-leave-active { animation: toastIn .2s reverse ease-in; }
@keyframes toastIn { from { transform: translateX(120%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }

/* ── Responsive ── */
@media (max-width: 960px) {
  .page-grid { grid-template-columns: 1fr; }
  .options-col { order: -1; }
}
@media (max-width: 640px) {
  .row2 { grid-template-columns: 1fr; }
  .page-main { padding: 1.25rem; }
  .page-header { padding: .85rem 1rem; }
  .header-inner { gap: .75rem; }
  .header-text h1 { font-size: .95rem; }
  .header-actions { gap: .45rem; }
  .btn-draft { display: none; }
}
</style>