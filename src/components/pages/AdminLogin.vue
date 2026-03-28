<template>
  <div class="page">
    <!-- Left panel -->
    <div class="left-panel">
      <div class="panel-content">
        <div class="brand">
          <span class="brand-icon">⚽</span>
          <span class="brand-name">PitchPerfect</span>
        </div>
        <div class="panel-text">
          <h2>Welcome back,<br /><span class="accent">Admin.</span></h2>
          <p>Manage your store, products, and orders from one powerful dashboard.</p>
        </div>
        <div class="panel-features">
          <div class="feat" v-for="f in features" :key="f">
            <span class="feat-dot"></span>{{ f }}
          </div>
        </div>
        <div class="panel-footer">
          <div class="orb orb-1"></div>
          <div class="orb orb-2"></div>
          <div class="orb orb-3"></div>
        </div>
      </div>
    </div>

    <!-- Right panel -->
    <div class="right-panel">
      <div class="form-wrap">
        <div class="form-header">
          <h1>Admin Login</h1>
          <p>Sign in to access the control panel</p>
        </div>

        <form @submit.prevent="handleLogin" class="form" novalidate>

          <!-- Email -->
          <div class="field" :class="{ 'has-error': errors.email, 'is-filled': form.email }">
            <label>Email Address</label>
            <div class="input-wrap">
              <span class="input-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              </span>
              <input
                v-model="form.email"
                type="email"
                placeholder="admin@example.com"
                class="inp"
                @input="errors.email = ''; errors.general = ''"
              />
            </div>
            <span v-if="errors.email" class="field-error">{{ errors.email }}</span>
          </div>

          <!-- Password -->
          <div class="field" :class="{ 'has-error': errors.password, 'is-filled': form.password }">
            <label>Password</label>
            <div class="input-wrap">
              <span class="input-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              </span>
              <input
                v-model="form.password"
                :type="showPass ? 'text' : 'password'"
                placeholder="Enter your password"
                class="inp"
                @input="errors.password = ''; errors.general = ''"
              />
              <button type="button" class="eye-btn" @click="showPass = !showPass" tabindex="-1">
                <svg v-if="!showPass" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
              </button>
            </div>
            <span v-if="errors.password" class="field-error">{{ errors.password }}</span>
          </div>

          <!-- Security Code -->
          <div class="field" :class="{ 'has-error': errors.securityCode, 'is-filled': form.securityCode }">
            <label>Security Code</label>
            <div class="input-wrap">
              <span class="input-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              </span>
              <input
                v-model="form.securityCode"
                type="password"
                placeholder="Enter security code"
                class="inp"
                @input="errors.securityCode = ''; errors.general = ''"
              />
            </div>
            <span v-if="errors.securityCode" class="field-error">{{ errors.securityCode }}</span>
          </div>

          <!-- General error -->
          <div v-if="errors.general" class="alert-error">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            {{ errors.general }}
          </div>

          <button type="submit" class="submit-btn" :disabled="loading">
            <span v-if="!loading" class="btn-inner">
              Sign In
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </span>
            <span v-else class="btn-loading">
              <span class="spinner"></span> Signing in...
            </span>
          </button>
        </form>

        <div class="form-footer">
          <router-link :to="{ name: 'AdminRegister' }" class="footer-link">
            Create Admin Account →
          </router-link>
          <router-link :to="{ name: 'Landing' }" class="footer-link muted">
            ← Back to Site
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route  = useRoute()
const showPass = ref(false)
const loading  = ref(false)

const features = [
  'Manage products & inventory',
  'View and process orders',
  'Customer management',
  'Sales analytics & reports',
]

const form   = reactive({ email: '', password: '', securityCode: '' })
const errors = reactive({ email: '', password: '', securityCode: '', general: '' })

const VALID_CODES = { '4866': 'super_admin', '4580': 'general_admin' }

const handleLogin = async () => {
  Object.keys(errors).forEach(k => errors[k] = '')

  if (!form.email)        { errors.email = 'Email is required'; return }
  if (!form.password)     { errors.password = 'Password is required'; return }
  if (!form.securityCode) { errors.securityCode = 'Security code is required'; return }

  const role = VALID_CODES[form.securityCode]
  if (!role) { errors.securityCode = 'Invalid security code'; return }

  loading.value = true
  try {
    await new Promise(r => setTimeout(r, 600))

    const adminUsers = JSON.parse(localStorage.getItem('admin_users') || '[]')
    const adminCreds = JSON.parse(localStorage.getItem('admin_credentials') || '[]')

    const matchUser = adminUsers.find(u => u.email === form.email && u.password === form.password)
    const matchCred = adminCreds.find(c => c.email === form.email && c.password === form.password)

    if (!matchUser && !matchCred) {
      errors.general = 'Invalid email or password'
      return
    }

    const adminData = matchUser || matchCred

    localStorage.setItem('admin_token', `admin_${Date.now()}`)
    localStorage.setItem('admin_email', adminData.email)
    localStorage.setItem('admin_role',  adminData.role || role)
    localStorage.setItem('admin_name',  adminData.name || 'Admin')

    const redirect = route.query.redirect || '/admin/dashboard'
    router.push(redirect)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

.page {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr 1fr;
  font-family: 'DM Sans', sans-serif;
}

/* ── LEFT PANEL ── */
.left-panel {
  background: linear-gradient(145deg, #020617 0%, #0f172a 60%, #0d2137 100%);
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.panel-content {
  position: relative;
  z-index: 2;
  padding: 3rem;
  max-width: 420px;
  width: 100%;
}

.brand {
  display: flex;
  align-items: center;
  gap: .75rem;
  margin-bottom: 4rem;
}
.brand-icon { font-size: 1.75rem; }
.brand-name {
  font-family: 'Syne', sans-serif;
  font-size: 1.3rem;
  font-weight: 800;
  color: white;
}

.panel-text h2 {
  font-family: 'Syne', sans-serif;
  font-size: 2.75rem;
  font-weight: 800;
  color: white;
  line-height: 1.15;
  margin-bottom: 1.1rem;
  letter-spacing: -1px;
}
.accent {
  background: linear-gradient(135deg, #10b981, #3b82f6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.panel-text p {
  color: #475569;
  font-size: .95rem;
  line-height: 1.75;
  margin-bottom: 2.5rem;
}

.panel-features { display: flex; flex-direction: column; gap: .8rem; }
.feat {
  display: flex;
  align-items: center;
  gap: .75rem;
  color: #64748b;
  font-size: .875rem;
  font-weight: 500;
}
.feat-dot {
  width: 7px; height: 7px;
  border-radius: 50%;
  background: linear-gradient(135deg, #10b981, #3b82f6);
  flex-shrink: 0;
}

/* Floating orbs */
.panel-footer { position: absolute; inset: 0; pointer-events: none; }
.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(60px);
  opacity: .12;
}
.orb-1 { width: 350px; height: 350px; background: #10b981; top: -100px; right: -100px; animation: drift 8s ease-in-out infinite; }
.orb-2 { width: 250px; height: 250px; background: #3b82f6; bottom: -80px; left: -60px; animation: drift 10s ease-in-out infinite reverse; }
.orb-3 { width: 150px; height: 150px; background: #f59e0b; top: 50%; left: 30%; animation: drift 6s ease-in-out infinite; }

@keyframes drift {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(15px, -20px); }
}

/* Grid texture overlay */
.left-panel::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
  background-image:
    repeating-linear-gradient(0deg, rgba(255,255,255,.02) 0px, rgba(255,255,255,.02) 1px, transparent 1px, transparent 60px),
    repeating-linear-gradient(90deg, rgba(255,255,255,.02) 0px, rgba(255,255,255,.02) 1px, transparent 1px, transparent 60px);
}

/* ── RIGHT PANEL ── */
.right-panel {
  background: #f8fafc;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.form-wrap {
  width: 100%;
  max-width: 420px;
}

.form-header { margin-bottom: 2.5rem; }
.form-header h1 {
  font-family: 'Syne', sans-serif;
  font-size: 2rem;
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -.5px;
  margin-bottom: .4rem;
}
.form-header p { color: #64748b; font-size: .9rem; }

/* ── FORM ── */
.form { display: flex; flex-direction: column; gap: 1.25rem; }

.field { display: flex; flex-direction: column; gap: .4rem; }

label {
  font-size: .8rem;
  font-weight: 700;
  color: #334155;
  text-transform: uppercase;
  letter-spacing: .5px;
}

.input-wrap {
  position: relative;
  display: flex;
  align-items: center;
}
.input-icon {
  position: absolute;
  left: .9rem;
  color: #94a3b8;
  display: flex;
  align-items: center;
  pointer-events: none;
  transition: color .2s;
}
.inp {
  width: 100%;
  padding: .85rem 1rem .85rem 2.7rem;
  background: white;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  font-family: inherit;
  font-size: .9rem;
  color: #0f172a;
  outline: none;
  transition: border-color .2s, box-shadow .2s;
}
.inp::placeholder { color: #cbd5e1; }
.inp:focus {
  border-color: #10b981;
  box-shadow: 0 0 0 4px rgba(16,185,129,.08);
}
.inp:focus ~ .input-icon,
.input-wrap:focus-within .input-icon { color: #10b981; }
.has-error .inp { border-color: #ef4444; }
.has-error .inp:focus { box-shadow: 0 0 0 4px rgba(239,68,68,.08); }

.eye-btn {
  position: absolute;
  right: .9rem;
  background: none;
  border: none;
  color: #94a3b8;
  cursor: pointer;
  display: flex;
  align-items: center;
  padding: .25rem;
  transition: color .2s;
}
.eye-btn:hover { color: #475569; }

.field-error { font-size: .78rem; color: #dc2626; font-weight: 600; }

.alert-error {
  display: flex;
  align-items: center;
  gap: .6rem;
  padding: .85rem 1rem;
  background: #fef2f2;
  border: 1.5px solid #fecaca;
  border-radius: 10px;
  color: #dc2626;
  font-size: .875rem;
  font-weight: 600;
}

.submit-btn {
  margin-top: .5rem;
  padding: .95rem;
  background: linear-gradient(135deg, #0f172a, #1e3a5f);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  font-family: inherit;
  transition: all .25s;
  box-shadow: 0 4px 15px rgba(15,23,42,.25);
}
.submit-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(15,23,42,.3);
}
.submit-btn:disabled { opacity: .6; cursor: not-allowed; transform: none; }

.btn-inner {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: .6rem;
}
.btn-inner svg { transition: transform .2s; }
.submit-btn:hover:not(:disabled) .btn-inner svg { transform: translateX(4px); }

.btn-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: .6rem;
}
.spinner {
  width: 16px; height: 16px;
  border: 2px solid rgba(255,255,255,.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin .6s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

.form-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1.75rem;
  padding-top: 1.5rem;
  border-top: 1.5px solid #e2e8f0;
}
.footer-link {
  color: #10b981;
  text-decoration: none;
  font-size: .85rem;
  font-weight: 600;
  transition: color .2s;
}
.footer-link:hover { color: #059669; }
.footer-link.muted { color: #94a3b8; }
.footer-link.muted:hover { color: #475569; }

/* ── RESPONSIVE ── */
@media (max-width: 768px) {
  .page { grid-template-columns: 1fr; }
  .left-panel { display: none; }
  .right-panel { background: linear-gradient(145deg, #020617, #0f172a); padding: 2rem 1.5rem; }
  .form-header h1 { color: white; }
  .form-header p { color: #475569; }
  .inp { background: rgba(255,255,255,.06); border-color: rgba(255,255,255,.1); color: white; }
  .inp::placeholder { color: #475569; }
  .inp:focus { border-color: #10b981; background: rgba(255,255,255,.08); }
  label { color: #64748b; }
  .form-footer { border-color: rgba(255,255,255,.07); }
}
</style>