<template>
  <div class="login-page">
    <div class="login-card">
      <div class="card-header">
        <div class="logo">⚽</div>
        <h1>Welcome Back</h1>
        <p>Sign in to your PitchPerfect account</p>
      </div>

      <form @submit.prevent="handleLogin" class="login-form">
        <div class="form-group">
          <label>Email Address</label>
          <input v-model="form.email" type="email" placeholder="you@example.com" class="inp" :class="{ error: errors.email }" @input="errors.email = ''; errors.general = ''" />
          <span v-if="errors.email" class="err">{{ errors.email }}</span>
        </div>

        <div class="form-group">
          <label>Password</label>
          <div class="pass-wrap">
            <input v-model="form.password" :type="showPass ? 'text' : 'password'" placeholder="Enter password" class="inp" :class="{ error: errors.password }" @input="errors.password = ''; errors.general = ''" />
            <button type="button" class="show-pass" @click="showPass = !showPass">{{ showPass ? '🙈' : '👁️' }}</button>
          </div>
          <span v-if="errors.password" class="err">{{ errors.password }}</span>
        </div>

        <div class="remember-row">
          <label class="remember-label">
            <input type="checkbox" v-model="rememberMe" class="check" /> Remember me
          </label>
          <a href="#" class="forgot">Forgot password?</a>
        </div>

        <div v-if="errors.general" class="general-error">❌ {{ errors.general }}</div>

        <button type="submit" class="login-btn" :disabled="loading">
          {{ loading ? 'Signing in...' : '→ Sign In' }}
        </button>
      </form>

      <div class="footer-links">
        <span>Don't have an account?</span>
        <router-link :to="{ name: 'Registration' }">Create Account →</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useStore } from 'vuex'

const router = useRouter()
const route  = useRoute()
const store  = useStore()

const showPass  = ref(false)
const loading   = ref(false)
const rememberMe = ref(false)

const form   = reactive({ email: '', password: '' })
const errors = reactive({ email: '', password: '', general: '' })

// Demo users as fallback
const demoUsers = [
  { id: 'demo1', name: 'Demo User',  email: 'demo@example.com', password: 'demo123' },
  { id: 'demo2', name: 'Test User',  email: 'test@example.com', password: 'test123' }
]

const findUser = (email, password) => {
  // Check registered users
  const registered = JSON.parse(localStorage.getItem('registered_users') || '[]')
  const found = registered.find(u => u.email === email && u.password === password)
  if (found) return found
  // Check demo users
  return demoUsers.find(u => u.email === email && u.password === password) || null
}

const handleLogin = async () => {
  Object.keys(errors).forEach(k => errors[k] = '')

  if (!form.email)    { errors.email = 'Email is required'; return }
  if (!form.password) { errors.password = 'Password is required'; return }

  loading.value = true
  try {
    await new Promise(r => setTimeout(r, 500))

    const user = findUser(form.email, form.password)
    if (!user) { errors.general = 'Invalid email or password'; return }

    const token = `auth_${Date.now()}`
    const storage = rememberMe.value ? localStorage : sessionStorage

    storage.setItem('auth_token', token)
    storage.setItem('user', JSON.stringify(user))
    if (rememberMe.value) localStorage.setItem('saved_email', form.email)

    // Commit to Vuex store
    try { store.commit('setUser', user) } catch {}

    // Redirect to intended page or Home
    const redirect = route.query.redirect || '/home'
    router.push(redirect)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
*{box-sizing:border-box}
.login-page{min-height:100vh;background:linear-gradient(135deg,#0f172a,#1e293b);display:grid;place-items:center;padding:2rem;font-family:'Inter',sans-serif}
.login-card{background:white;border-radius:20px;padding:2.5rem;width:100%;max-width:420px;box-shadow:0 25px 60px rgba(0,0,0,.4)}
.card-header{text-align:center;margin-bottom:2rem}
.logo{font-size:3rem;margin-bottom:.75rem}
.card-header h1{margin:0 0 .35rem;font-size:1.75rem;font-weight:800;color:#0f172a}
.card-header p{margin:0;color:#64748b;font-size:.9rem}
.login-form{display:flex;flex-direction:column;gap:1.1rem}
.form-group{display:flex;flex-direction:column;gap:.35rem}
label{font-size:.85rem;font-weight:600;color:#334155}
.inp{padding:.75rem 1rem;border:2px solid #e2e8f0;border-radius:10px;font-family:inherit;font-size:.9rem;color:#0f172a;background:#f8fafc;outline:none;width:100%;transition:border-color .2s}
.inp:focus{border-color:#3b82f6;background:white}
.inp.error{border-color:#ef4444}
.pass-wrap{position:relative}
.pass-wrap .inp{padding-right:3rem}
.show-pass{position:absolute;right:.75rem;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;font-size:1.1rem}
.err{font-size:.78rem;color:#dc2626;font-weight:500}
.remember-row{display:flex;justify-content:space-between;align-items:center}
.remember-label{display:flex;align-items:center;gap:.4rem;font-size:.85rem;color:#475569;cursor:pointer}
.check{accent-color:#3b82f6}
.forgot{color:#3b82f6;font-size:.85rem;font-weight:600;text-decoration:none}
.general-error{padding:.75rem 1rem;background:#fee2e2;border:2px solid #fecaca;border-radius:9px;color:#991b1b;font-size:.875rem;font-weight:500;text-align:center}
.login-btn{padding:.875rem;background:linear-gradient(135deg,#3b82f6,#8b5cf6);color:white;border:none;border-radius:10px;font-size:1rem;font-weight:700;cursor:pointer;font-family:inherit;transition:opacity .2s;margin-top:.25rem}
.login-btn:disabled{opacity:.6;cursor:not-allowed}
.demo-box{margin-top:1.5rem;padding:1rem;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0;font-size:.82rem;color:#64748b}
.demo-box p{margin:.2rem 0}
.demo-box strong{color:#0f172a}
.footer-links{display:flex;justify-content:center;align-items:center;gap:.5rem;margin-top:1.25rem;font-size:.875rem;color:#64748b}
.footer-links a{color:#3b82f6;font-weight:600;text-decoration:none}
</style>