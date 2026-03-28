<template>
  <div class="page">
    <div class="left-panel">
      <div class="panel-content">
        <div class="brand">
          <span class="brand-icon">⚽</span>
          <span class="brand-name">PitchPerfect</span>
        </div>
        <div class="panel-text">
          <h2>Join the<br /><span class="accent">Admin Team.</span></h2>
          <p>Create your admin account to start managing the PitchPerfect store.</p>
        </div>
        <div class="panel-steps">
          <div class="step" v-for="(s, i) in steps" :key="i">
            <div class="step-num">{{ i + 1 }}</div>
            <div>
              <div class="step-title">{{ s.title }}</div>
              <div class="step-desc">{{ s.desc }}</div>
            </div>
          </div>
        </div>
      </div>
      <div class="panel-bg">
        <div class="orb orb-1"></div>
        <div class="orb orb-2"></div>
        <div class="orb orb-3"></div>
      </div>
    </div>

    <div class="right-panel">
      <div class="form-wrap">
        <div class="form-header">
          <h1>Create Account</h1>
          <p>Fill in your details to register as an admin</p>
        </div>

        <form @submit.prevent="handleRegister" class="form" novalidate>

          <div class="row-2">
            <div class="field" :class="{ 'has-error': errors.name }">
              <label>Full Name <span class="req">*</span></label>
              <div class="input-wrap">
                <span class="input-icon">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                </span>
                <input v-model="form.name" type="text" placeholder="John Doe" class="inp" @input="errors.name = ''" />
              </div>
              <span v-if="errors.name" class="field-error">{{ errors.name }}</span>
            </div>
            <div class="field" :class="{ 'has-error': errors.email }">
              <label>Email <span class="req">*</span></label>
              <div class="input-wrap">
                <span class="input-icon">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </span>
                <input v-model="form.email" type="email" placeholder="admin@example.com" class="inp" @input="errors.email = ''" />
              </div>
              <span v-if="errors.email" class="field-error">{{ errors.email }}</span>
            </div>
          </div>

          <div class="field" :class="{ 'has-error': errors.adminType }">
            <label>Admin Role <span class="req">*</span></label>
            <div class="input-wrap">
              <span class="input-icon">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              </span>
              <select v-model="form.adminType" class="inp sel" @change="errors.adminType = ''">
                <option value="">Select role</option>
                <option value="super_admin">Super Admin</option>
                <option value="general_admin">General Admin</option>
              </select>
              <span class="sel-arrow">▾</span>
            </div>
            <span v-if="errors.adminType" class="field-error">{{ errors.adminType }}</span>
          </div>

          <div class="field" :class="{ 'has-error': errors.securityCode }">
            <label>Security Code <span class="req">*</span></label>
            <div class="input-wrap">
              <span class="input-icon">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              </span>
              <input v-model="form.securityCode" type="password" placeholder="Enter security code" class="inp" @input="errors.securityCode = ''" />
            </div>
            <span v-if="errors.securityCode" class="field-error">{{ errors.securityCode }}</span>
          </div>

          <div class="row-2">
            <div class="field" :class="{ 'has-error': errors.password }">
              <label>Password <span class="req">*</span></label>
              <div class="input-wrap">
                <span class="input-icon">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                </span>
                <input v-model="form.password" :type="showPass ? 'text' : 'password'" placeholder="Min 6 chars" class="inp" @input="errors.password = ''" />
                <button type="button" class="eye-btn" @click="showPass = !showPass" tabindex="-1">
                  <svg v-if="!showPass" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="1" y1="1" x2="23" y2="23"/><path d="M9.9 4.24A9 9 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><path d="M6.53 6.53A10 10 0 0 0 1 12s4 8 11 8a9.7 9.7 0 0 0 5.47-1.53"/></svg>
                </button>
              </div>
              <div v-if="form.password" class="strength-bar">
                <div class="strength-track"><div class="strength-fill" :style="{ width: strengthPct + '%' }" :class="strengthClass"></div></div>
                <span class="strength-label" :class="strengthClass">{{ strengthLabel }}</span>
              </div>
              <span v-if="errors.password" class="field-error">{{ errors.password }}</span>
            </div>

            <div class="field" :class="{ 'has-error': errors.confirmPassword }">
              <label>Confirm Password <span class="req">*</span></label>
              <div class="input-wrap">
                <span class="input-icon">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                </span>
                <input v-model="form.confirmPassword" :type="showConfirm ? 'text' : 'password'" placeholder="Repeat password" class="inp" @input="errors.confirmPassword = ''" />
                <button type="button" class="eye-btn" @click="showConfirm = !showConfirm" tabindex="-1">
                  <svg v-if="!showConfirm" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="1" y1="1" x2="23" y2="23"/><path d="M9.9 4.24A9 9 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><path d="M6.53 6.53A10 10 0 0 0 1 12s4 8 11 8a9.7 9.7 0 0 0 5.47-1.53"/></svg>
                </button>
              </div>
              <span v-if="errors.confirmPassword" class="field-error">{{ errors.confirmPassword }}</span>
            </div>
          </div>

          <div v-if="errors.general" class="alert-error">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            {{ errors.general }}
          </div>
          <div v-if="success" class="alert-success">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
            Account created! Redirecting to login...
          </div>

          <button type="submit" class="submit-btn" :disabled="loading || success">
            <span v-if="!loading && !success" class="btn-inner">
              Create Account
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </span>
            <span v-else-if="loading" class="btn-loading"><span class="spinner"></span> Creating...</span>
            <span v-else class="btn-inner">Done!</span>
          </button>
        </form>

        <div class="form-footer">
          <router-link :to="{ name: 'AdminLogin' }" class="footer-link">Already have an account? Login</router-link>
          <router-link :to="{ name: 'Landing' }" class="footer-link muted">Back to Site</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'

const router      = useRouter()
const loading     = ref(false)
const success     = ref(false)
const showPass    = ref(false)
const showConfirm = ref(false)

const steps = [
  { title: 'Fill in your details',      desc: 'Enter your name, email and choose your role.' },
  { title: 'Verify with security code', desc: 'Use your assigned admin security code.' },
  { title: 'Access the dashboard',      desc: 'Manage products, orders, and customers.' },
]

const form = reactive({ name: '', email: '', adminType: '', securityCode: '', password: '', confirmPassword: '' })
const errors = reactive({ name: '', email: '', adminType: '', securityCode: '', password: '', confirmPassword: '', general: '' })

const VALID_CODES = { super_admin: '4866', general_admin: '4580' }

const strengthPct = computed(() => {
  const p = form.password
  if (!p) return 0
  let s = 0
  if (p.length >= 6)  s += 25
  if (p.length >= 10) s += 25
  if (/[A-Z]/.test(p)) s += 25
  if (/[0-9!@#$%^&*]/.test(p)) s += 25
  return s
})
const strengthClass = computed(() => {
  const s = strengthPct.value
  if (s <= 25) return 'weak'
  if (s <= 50) return 'fair'
  if (s <= 75) return 'good'
  return 'strong'
})
const strengthLabel = computed(() => ({ weak: 'Weak', fair: 'Fair', good: 'Good', strong: 'Strong' }[strengthClass.value]))

const handleRegister = async () => {
  Object.keys(errors).forEach(k => errors[k] = '')
  if (!form.name.trim())   { errors.name = 'Name is required'; return }
  if (!form.email)         { errors.email = 'Email is required'; return }
  if (!form.adminType)     { errors.adminType = 'Select an admin role'; return }
  if (!form.securityCode)  { errors.securityCode = 'Security code is required'; return }
  if (VALID_CODES[form.adminType] !== form.securityCode) { errors.securityCode = 'Invalid security code for selected role'; return }
  if (form.password.length < 6) { errors.password = 'Password must be at least 6 characters'; return }
  if (form.password !== form.confirmPassword) { errors.confirmPassword = 'Passwords do not match'; return }

  const existing = JSON.parse(localStorage.getItem('admin_users') || '[]')
  if (existing.find(u => u.email === form.email)) { errors.email = 'Email already registered'; return }

  loading.value = true
  try {
    await new Promise(r => setTimeout(r, 700))
    const newAdmin = { id: `admin_${Date.now()}`, name: form.name.trim(), email: form.email, password: form.password, role: form.adminType, createdAt: new Date().toISOString() }
    existing.push(newAdmin)
    localStorage.setItem('admin_users', JSON.stringify(existing))
    const creds = JSON.parse(localStorage.getItem('admin_credentials') || '[]')
    creds.push({ email: form.email, password: form.password, role: form.adminType, name: form.name.trim() })
    localStorage.setItem('admin_credentials', JSON.stringify(creds))
    success.value = true
    setTimeout(() => router.push({ name: 'AdminLogin' }), 1500)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.page{min-height:100vh;display:grid;grid-template-columns:1fr 1.4fr;font-family:'DM Sans',sans-serif}
.left-panel{background:linear-gradient(145deg,#020617 0%,#0f172a 60%,#0d2137 100%);position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center}
.panel-content{position:relative;z-index:2;padding:3rem;max-width:400px;width:100%}
.brand{display:flex;align-items:center;gap:.75rem;margin-bottom:3.5rem}
.brand-icon{font-size:1.75rem}
.brand-name{font-family:'Syne',sans-serif;font-size:1.3rem;font-weight:800;color:white}
.panel-text h2{font-family:'Syne',sans-serif;font-size:2.5rem;font-weight:800;color:white;line-height:1.15;letter-spacing:-1px;margin-bottom:1rem}
.accent{background:linear-gradient(135deg,#10b981,#3b82f6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.panel-text p{color:#475569;font-size:.9rem;line-height:1.75;margin-bottom:2.5rem}
.panel-steps{display:flex;flex-direction:column;gap:1.25rem}
.step{display:flex;align-items:flex-start;gap:1rem}
.step-num{width:28px;height:28px;background:linear-gradient(135deg,#10b981,#3b82f6);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:.75rem;font-weight:800;color:white;flex-shrink:0;margin-top:2px}
.step-title{font-size:.875rem;font-weight:600;color:#94a3b8;margin-bottom:.15rem}
.step-desc{font-size:.8rem;color:#475569;line-height:1.5}
.panel-bg{position:absolute;inset:0;pointer-events:none}
.orb{position:absolute;border-radius:50%;filter:blur(60px);opacity:.1}
.orb-1{width:320px;height:320px;background:#10b981;top:-80px;right:-80px;animation:drift 9s ease-in-out infinite}
.orb-2{width:220px;height:220px;background:#3b82f6;bottom:-60px;left:-40px;animation:drift 11s ease-in-out infinite reverse}
.orb-3{width:120px;height:120px;background:#f59e0b;top:55%;left:35%;animation:drift 7s ease-in-out infinite}
@keyframes drift{0%,100%{transform:translate(0,0)}50%{transform:translate(12px,-18px)}}
.left-panel::before{content:'';position:absolute;inset:0;z-index:1;background-image:repeating-linear-gradient(0deg,rgba(255,255,255,.02) 0px,rgba(255,255,255,.02) 1px,transparent 1px,transparent 60px),repeating-linear-gradient(90deg,rgba(255,255,255,.02) 0px,rgba(255,255,255,.02) 1px,transparent 1px,transparent 60px)}
.right-panel{background:#f8fafc;display:flex;align-items:center;justify-content:center;padding:2.5rem 2rem;overflow-y:auto}
.form-wrap{width:100%;max-width:520px}
.form-header{margin-bottom:2rem}
.form-header h1{font-family:'Syne',sans-serif;font-size:2rem;font-weight:800;color:#0f172a;letter-spacing:-.5px;margin-bottom:.4rem}
.form-header p{color:#64748b;font-size:.9rem}
.form{display:flex;flex-direction:column;gap:1.1rem}
.row-2{display:grid;grid-template-columns:1fr 1fr;gap:1rem}
.field{display:flex;flex-direction:column;gap:.35rem}
label{font-size:.78rem;font-weight:700;color:#334155;text-transform:uppercase;letter-spacing:.5px}
.req{color:#ef4444}
.input-wrap{position:relative;display:flex;align-items:center}
.input-icon{position:absolute;left:.85rem;color:#94a3b8;display:flex;align-items:center;pointer-events:none;transition:color .2s}
.inp{width:100%;padding:.8rem 1rem .8rem 2.5rem;background:white;border:2px solid #e2e8f0;border-radius:11px;font-family:inherit;font-size:.875rem;color:#0f172a;outline:none;transition:border-color .2s,box-shadow .2s;appearance:none;-webkit-appearance:none}
.inp::placeholder{color:#cbd5e1}
.inp:focus{border-color:#10b981;box-shadow:0 0 0 3px rgba(16,185,129,.08)}
.input-wrap:focus-within .input-icon{color:#10b981}
.has-error .inp{border-color:#ef4444}
.has-error .inp:focus{box-shadow:0 0 0 3px rgba(239,68,68,.08)}
.sel{padding-right:2.5rem;cursor:pointer}
.sel-arrow{position:absolute;right:.85rem;color:#94a3b8;pointer-events:none;font-size:.8rem}
.eye-btn{position:absolute;right:.75rem;background:none;border:none;color:#94a3b8;cursor:pointer;display:flex;align-items:center;padding:.2rem;transition:color .2s}
.eye-btn:hover{color:#475569}
.strength-bar{display:flex;align-items:center;gap:.5rem;margin-top:.35rem}
.strength-track{flex:1;height:4px;background:#e2e8f0;border-radius:2px;overflow:hidden}
.strength-fill{height:100%;border-radius:2px;transition:width .3s,background .3s}
.strength-fill.weak{background:#ef4444}.strength-fill.fair{background:#f59e0b}.strength-fill.good{background:#3b82f6}.strength-fill.strong{background:#10b981}
.strength-label{font-size:.72rem;font-weight:700;min-width:40px;text-align:right}
.strength-label.weak{color:#ef4444}.strength-label.fair{color:#f59e0b}.strength-label.good{color:#3b82f6}.strength-label.strong{color:#10b981}
.field-error{font-size:.77rem;color:#dc2626;font-weight:600}
.alert-error,.alert-success{display:flex;align-items:center;gap:.6rem;padding:.8rem 1rem;border-radius:10px;font-size:.875rem;font-weight:600}
.alert-error{background:#fef2f2;border:1.5px solid #fecaca;color:#dc2626}
.alert-success{background:#f0fdf4;border:1.5px solid #bbf7d0;color:#15803d}
.submit-btn{margin-top:.4rem;padding:.9rem;background:linear-gradient(135deg,#0f172a,#1e3a5f);color:white;border:none;border-radius:12px;font-size:1rem;font-weight:700;cursor:pointer;font-family:inherit;transition:all .25s;box-shadow:0 4px 15px rgba(15,23,42,.2)}
.submit-btn:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 8px 25px rgba(15,23,42,.28)}
.submit-btn:disabled{opacity:.6;cursor:not-allowed;transform:none}
.btn-inner{display:flex;align-items:center;justify-content:center;gap:.6rem}
.btn-inner svg{transition:transform .2s}
.submit-btn:hover:not(:disabled) .btn-inner svg{transform:translateX(4px)}
.btn-loading{display:flex;align-items:center;justify-content:center;gap:.6rem}
.spinner{width:16px;height:16px;border:2px solid rgba(255,255,255,.3);border-top-color:white;border-radius:50%;animation:spin .6s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.form-footer{display:flex;justify-content:space-between;align-items:center;margin-top:1.5rem;padding-top:1.5rem;border-top:1.5px solid #e2e8f0}
.footer-link{color:#10b981;text-decoration:none;font-size:.85rem;font-weight:600;transition:color .2s}
.footer-link:hover{color:#059669}
.footer-link.muted{color:#94a3b8}
.footer-link.muted:hover{color:#475569}
@media(max-width:900px){.row-2{grid-template-columns:1fr}}
@media(max-width:768px){.page{grid-template-columns:1fr}.left-panel{display:none}.right-panel{background:linear-gradient(145deg,#020617,#0f172a);padding:2rem 1.5rem;align-items:flex-start;padding-top:3rem}.form-header h1{color:white}.form-header p{color:#475569}.inp{background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.1);color:white}.inp::placeholder{color:#475569}.inp:focus{border-color:#10b981;background:rgba(255,255,255,.08)}label{color:#64748b}.form-footer{border-color:rgba(255,255,255,.07)}}
</style>