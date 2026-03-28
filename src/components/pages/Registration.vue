<template>
  <div class="reg-page">
    <div class="reg-card">
      <div class="card-header">
        <div class="logo">⚽</div>
        <h1>Create Account</h1>
        <p>Join PitchPerfect today</p>
      </div>

      <form @submit.prevent="handleRegister" class="reg-form">
        <div class="form-group">
          <label>Full Name <span class="req">*</span></label>
          <input v-model="form.name" type="text" placeholder="John Doe" class="inp" :class="{ error: errors.name }" @input="errors.name = ''" />
          <span v-if="errors.name" class="err">{{ errors.name }}</span>
        </div>

        <div class="form-group">
          <label>Email Address <span class="req">*</span></label>
          <input v-model="form.email" type="email" placeholder="you@example.com" class="inp" :class="{ error: errors.email }" @input="errors.email = ''" />
          <span v-if="errors.email" class="err">{{ errors.email }}</span>
        </div>

        <div class="form-group">
          <label>Password <span class="req">*</span></label>
          <div class="pass-wrap">
            <input v-model="form.password" :type="showPass ? 'text' : 'password'" placeholder="Min 6 characters" class="inp" :class="{ error: errors.password }" @input="errors.password = ''" />
            <button type="button" class="show-pass" @click="showPass = !showPass">{{ showPass ? '🙈' : '👁️' }}</button>
          </div>
          <span v-if="errors.password" class="err">{{ errors.password }}</span>
          <!-- Password strength indicator -->
          <div v-if="form.password" class="strength-bar">
            <div class="strength-fill" :class="strengthClass" :style="{ width: strengthWidth }"></div>
          </div>
          <small v-if="form.password" class="strength-label">{{ strengthLabel }}</small>
        </div>

        <div class="form-group">
          <label>Confirm Password <span class="req">*</span></label>
          <input v-model="form.confirmPassword" :type="showPass ? 'text' : 'password'" placeholder="Repeat password" class="inp" :class="{ error: errors.confirmPassword }" @input="errors.confirmPassword = ''" />
          <span v-if="errors.confirmPassword" class="err">{{ errors.confirmPassword }}</span>
        </div>

        <div v-if="errors.general" class="general-error">❌ {{ errors.general }}</div>

        <button type="submit" class="reg-btn" :disabled="loading">
          {{ loading ? 'Creating Account...' : '✅ Create Account' }}
        </button>
      </form>

      <div class="footer-links">
        <span>Already have an account?</span>
        <router-link :to="{ name: 'Login' }">Sign In →</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'

const router  = useRouter()
const showPass = ref(false)
const loading  = ref(false)

const form   = reactive({ name: '', email: '', password: '', confirmPassword: '' })
const errors = reactive({ name: '', email: '', password: '', confirmPassword: '', general: '' })

const passwordStrength = computed(() => {
  const p = form.password
  if (!p) return 0
  let score = 0
  if (p.length >= 6) score++
  if (p.length >= 10) score++
  if (/[A-Z]/.test(p)) score++
  if (/[0-9]/.test(p)) score++
  if (/[^A-Za-z0-9]/.test(p)) score++
  return score
})

const strengthClass = computed(() => ['', 'weak', 'fair', 'good', 'strong', 'very-strong'][passwordStrength.value])
const strengthWidth = computed(() => `${(passwordStrength.value / 5) * 100}%`)
const strengthLabel = computed(() => ['', 'Weak', 'Fair', 'Good', 'Strong', 'Very Strong'][passwordStrength.value])

const validate = () => {
  let ok = true
  if (!form.name.trim())   { errors.name = 'Name is required'; ok = false }
  if (!form.email)         { errors.email = 'Email is required'; ok = false }
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { errors.email = 'Invalid email format'; ok = false }
  if (form.password.length < 6) { errors.password = 'Password must be at least 6 characters'; ok = false }
  if (form.password !== form.confirmPassword) { errors.confirmPassword = 'Passwords do not match'; ok = false }
  return ok
}

const handleRegister = async () => {
  Object.keys(errors).forEach(k => errors[k] = '')
  if (!validate()) return

  loading.value = true
  try {
    await new Promise(r => setTimeout(r, 500))

    const users = JSON.parse(localStorage.getItem('registered_users') || '[]')
    if (users.find(u => u.email === form.email)) {
      errors.email = 'Email is already registered'
      return
    }

    const newUser = {
      id: `user_${Date.now()}`,
      name: form.name.trim(),
      email: form.email,
      password: form.password,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(form.name)}&background=3b82f6&color=fff&size=128`,
      registeredAt: new Date().toISOString()
    }

    users.push(newUser)
    localStorage.setItem('registered_users', JSON.stringify(users))

    router.push({ name: 'Login' })
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
*{box-sizing:border-box}
.reg-page{min-height:100vh;background:linear-gradient(135deg,#0f172a,#1e293b);display:grid;place-items:center;padding:2rem;font-family:'Inter',sans-serif}
.reg-card{background:white;border-radius:20px;padding:2.5rem;width:100%;max-width:420px;box-shadow:0 25px 60px rgba(0,0,0,.4)}
.card-header{text-align:center;margin-bottom:2rem}
.logo{font-size:3rem;margin-bottom:.75rem}
.card-header h1{margin:0 0 .35rem;font-size:1.75rem;font-weight:800;color:#0f172a}
.card-header p{margin:0;color:#64748b;font-size:.9rem}
.reg-form{display:flex;flex-direction:column;gap:1rem}
.form-group{display:flex;flex-direction:column;gap:.35rem}
label{font-size:.85rem;font-weight:600;color:#334155}
.req{color:#ef4444}
.inp{padding:.75rem 1rem;border:2px solid #e2e8f0;border-radius:10px;font-family:inherit;font-size:.9rem;color:#0f172a;background:#f8fafc;outline:none;width:100%;transition:border-color .2s}
.inp:focus{border-color:#3b82f6;background:white}
.inp.error{border-color:#ef4444}
.pass-wrap{position:relative}
.pass-wrap .inp{padding-right:3rem}
.show-pass{position:absolute;right:.75rem;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;font-size:1.1rem}
.err{font-size:.78rem;color:#dc2626;font-weight:500}
.strength-bar{height:5px;background:#e2e8f0;border-radius:3px;margin-top:.35rem;overflow:hidden}
.strength-fill{height:100%;border-radius:3px;transition:width .3s,background .3s}
.strength-fill.weak{background:#ef4444}
.strength-fill.fair{background:#f59e0b}
.strength-fill.good{background:#3b82f6}
.strength-fill.strong,.strength-fill.very-strong{background:#10b981}
.strength-label{font-size:.75rem;color:#64748b}
.general-error{padding:.75rem 1rem;background:#fee2e2;border:2px solid #fecaca;border-radius:9px;color:#991b1b;font-size:.875rem;font-weight:500;text-align:center}
.reg-btn{padding:.875rem;background:linear-gradient(135deg,#3b82f6,#8b5cf6);color:white;border:none;border-radius:10px;font-size:1rem;font-weight:700;cursor:pointer;font-family:inherit;transition:opacity .2s;margin-top:.25rem}
.reg-btn:disabled{opacity:.6;cursor:not-allowed}
.footer-links{display:flex;justify-content:center;align-items:center;gap:.5rem;margin-top:1.25rem;font-size:.875rem;color:#64748b}
.footer-links a{color:#3b82f6;font-weight:600;text-decoration:none}
</style>