import { createRouter, createWebHistory } from 'vue-router'
import Landing from '@/components/Landing.vue'
import Login from '@/components/pages/Login.vue'
import Registration from '@/components/pages/Registration.vue'
import Contact from '@/components/pages/Contact.vue'
import Homepage from '@/components/pages/Homepage.vue'
import ProductsPage from '@/components/pages/Products.vue'
import Cart from '@/components/pages/Cart.vue'
import Checkout from '@/components/pages/Checkout.vue'
import ViewOrderList from '@/components/pages/ViewOrderList.vue'
import AdminLogin from '@/components/pages/AdminLogin.vue'
import AdminRegister from '@/components/pages/AdminRegister.vue'
import AdminDashboard from '@/components/pages/AdminDashboard.vue'
import AddProduct from '@/components/pages/AddProduct.vue'
import EditProduct from '@/components/pages/EditProduct.vue'
import DeleteProduct from '@/components/pages/DeleteProduct.vue'

const routes = [
  // ── Public / Guest ──────────────────────────────────────────────────────────
  {
    path: '/',
    name: 'Landing',
    component: Landing,
    meta: { guestOnly: true }
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { guestOnly: true }
  },
  {
    path: '/register',
    name: 'Registration',
    component: Registration,
    meta: { guestOnly: true }
  },
  {
    path: '/contact',
    name: 'Contact',
    component: Contact
  },

  // ── User Protected ──────────────────────────────────────────────────────────
  {
    path: '/home',
    name: 'Home',
    component: Homepage,
    meta: { requiresAuth: true }
  },
  {
    path: '/products',
    name: 'Products',
    component: ProductsPage,
    meta: { requiresAuth: true }
  },
  {
    path: '/cart',
    name: 'Cart',
    component: Cart,
    meta: { requiresAuth: true }
  },
  {
    path: '/checkout',
    name: 'Checkout',
    component: Checkout,
    meta: { requiresAuth: true }
  },
  {
    path: '/orders',
    name: 'ViewOrderList',
    component: ViewOrderList,
    meta: { requiresAuth: true }
  },

  // ── Admin Auth (no guestOnly — user token must not block admin pages) ────────
  {
    path: '/admin/login',
    name: 'AdminLogin',
    component: AdminLogin
  },
  {
    path: '/admin/register',
    name: 'AdminRegister',
    component: AdminRegister
  },

  // ── Admin Protected (uses admin_token, not auth_token) ──────────────────────
  {
    path: '/admin/dashboard',
    name: 'AdminDashboard',
    component: AdminDashboard,
    meta: { requiresAdminAuth: true }
  },
  {
    path: '/admin/add-product',
    name: 'AddProducts',
    component: AddProduct,
    meta: { requiresAdminAuth: true }
  },
  {
    path: '/admin/edit-product/:id',
    name: 'EditProduct',
    component: EditProduct,
    meta: { requiresAdminAuth: true }
  },
  {
    path: '/admin/delete-product/:id',
    name: 'DeleteProduct',
    component: DeleteProduct,
    meta: { requiresAdminAuth: true }
  },

  // ── Catch-all ───────────────────────────────────────────────────────────────
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const userToken  = localStorage.getItem('auth_token') || sessionStorage.getItem('auth_token')
  const adminToken = localStorage.getItem('admin_token')

  // Admin-protected route → need admin_token
  if (to.meta.requiresAdminAuth && !adminToken) {
    return next({ name: 'AdminLogin', query: { redirect: to.fullPath } })
  }

  // User-protected route → need auth_token
  if (to.meta.requiresAuth && !userToken) {
    return next({ name: 'Login', query: { redirect: to.fullPath } })
  }

  // Guest-only (user pages) → redirect logged-in users to home
  if (to.meta.guestOnly && userToken) {
    return next({ name: 'Home' })
  }

  next()
})

export default router