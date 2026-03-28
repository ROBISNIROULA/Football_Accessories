<template>
  <header class="top-navbar">
    <div class="brand-logo" @click="goLanding" role="button" tabindex="0">
      <span class="logo-icon">🏟️</span>
      <h2 class="brand-name">PitchPerfect</h2>
    </div>

    <nav class="main-nav">
      <a href="#" class="nav-link active">Landing</a>
      <!-- <a href="#" class="nav-link">Shop</a>
      <a href="#" class="nav-link">Blog</a> -->
      <!-- <a href="#" class="nav-link">Contact</a> -->
    </nav>

    <!-- <div class="nav-actions">
      <div class="search-container" @submit.prevent>
        <span class="search-icon">🔍</span>
        <input
          v-model="searchQuery"
          @keyup.enter="submitSearch"
          type="text"
          placeholder="Search products, e.g. 'boots'..."
          aria-label="Search"
        />
      </div>
            </div> -->

            <div v-if="!isAuthenticated" class="auth-actions">
        <button class="btn-link" @click="goHome">Home</button>
        
      </div>

      <!-- <div class="action-item cart-container" @click="goCart" title="View cart">
        <span class="icon">🛒</span>
        <span class="badge" v-if="cartCount > 0">{{ cartCount }}</span>
      </div> -->

            <div v-if="!isAuthenticated" class="auth-actions">
        <button class="btn-link" @click="goContact">Contact</button>
        
      </div>
      <!-- Auth area: show login/signup when not authenticated, avatar when authenticated -->
      <div v-if="!isAuthenticated" class="auth-actions">
        <button class="btn-link" @click="goLogin">Login</button>
        <button class="btn-primary small" @click="goSignUp">Sign Up</button>
      </div>

      <div v-else class="action-item user-profile" title="Account">
        <div class="avatar" @click="goProfile">{{ initials }}</div>
      </div>
   
  </header>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';

const store = useStore();
const router = useRouter();

const searchQuery = ref('');

// These getters are expected to exist in your Vuex store. If your store uses different names,
// update the getter accessors accordingly.
const cartCount = computed(() => {
  try {
    return store.getters.cartCount ?? 0;
  } catch {
    return 0;
  }
});

const isAuthenticated = computed(() => {
  try {
    return store.getters.isAuthenticated ?? false;
  } catch {
    return false;
  }
});

const user = computed(() => {
  try {
    return store.getters.currentUser ?? { name: '' };
  } catch {
    return { name: '' };
  }
});

const initials = computed(() => {
  const name = user.value.name || '';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
});
const handleHomeClick = () => {
  if (!isAuthenticated.value) {
    router.push({ name: 'Login' }).catch(() => {
      window.location.href = '/login'
    })
  } else {
    router.push({ name: 'Home' }).catch(() => {
      window.location.href = '/'
    })
  }
}

const goHome = () => {
  if (!isAuthenticated.value) {
    router.push({ name: 'Login' })
  } else {
    router.push({ name: 'Home' })
  }
}
const goContact = () => {
  if (router && router.push) {
    router.push({ name: 'Contact' });
  } else {
    window.location.href = '/contact';
  }
};
const goLogin = () => {
  if (router && router.push) {
    router.push({ name: 'Login' });
  } else {
    window.location.href = '/login';
  }
};

const goSignUp = () => {
  if (router && router.push) {
    router.push({ name: 'Registration' });
  } else {
    window.location.href = '/registration';
  }
};


const submitSearch = () => {
  // Hook into your route/search implementation. For now we'll navigate to /search?q=...
  const q = searchQuery.value.trim();
  if (!q) return;
  if (router && router.push) {
    router.push({ name: 'Search', query: { q } }).catch(() => (window.location.href = `/search?q=${encodeURIComponent(q)}`));
  } else {
    window.location.href = `/search?q=${encodeURIComponent(q)}`;
  }
};
</script>

<style scoped>
.top-navbar {
  height: 72px;
  background-color: #ffffff;
  border-bottom: 1px solid #eaeaea;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 28px;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.03);
}

/* Brand */
.brand-logo {
  display: flex;
  align-items: center;
  cursor: pointer;
}
.logo-icon {
  font-size: 1.6rem;
  margin-right: 8px;
}
.brand-name {
  font-size: 1.3rem;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0;
}

/* Main navigation */
.main-nav {
  display: flex;
  gap: 26px;
  align-items: center;
}
.nav-link {
  text-decoration: none;
  color: #555;
  font-weight: 500;
  padding: 6px 0;
  transition: 0.15s;
}
.nav-link:hover,
.nav-link.active {
  color: #42b983;
  border-bottom: 2px solid #42b983;
}

/* Actions */
.nav-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

/* Search */
.search-container {
  display: flex;
  align-items: center;
  background: #f5f5f5;
  padding: 6px 12px;
  border-radius: 20px;
  width: 220px;
}
.search-container input {
  border: none;
  background: transparent;
  outline: none;
  margin-left: 8px;
  width: 100%;
  color: #333;
  font-size: 0.95rem;
}

/* Cart */
.cart-container {
  position: relative;
  font-size: 1.25rem;
  cursor: pointer;
}
.badge {
  position: absolute;
  top: -8px;
  right: -8px;
  background: #e74c3c;
  color: white;
  font-size: 0.65rem;
  font-weight: 700;
  height: 18px;
  min-width: 18px;
  padding: 0 4px;
  border-radius: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Auth buttons */
.auth-actions {
  display: flex;
  gap: 8px;
  align-items: center;
}
.btn-link {
  background: transparent;
  border: none;
  color: #333;
  cursor: pointer;
  font-weight: 600;
}
.btn-primary {
  background-color: #42b983;
  color: white;
  border: none;
  padding: 8px 14px;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.15s;
  font-weight: 600;
}
.btn-primary.small {
  padding: 6px 12px;
  font-size: 0.9rem;
}
.btn-primary.small:hover {
  background-color: #37986f;
}

/* Avatar */
.avatar {
  width: 36px;
  height: 36px;
  background-color: #1a1a1a;
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
}

/* Responsive tweaks */
@media (max-width: 900px) {
  .main-nav {
    display: none;
  }
  .search-container {
    width: 140px;
  }
}
</style>