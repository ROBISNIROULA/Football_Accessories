import { createStore } from 'vuex'

const store = createStore({
  state() {
    return {
      cart: [],
      user: null
    }
  },
  getters: {
    // Add these getters:
    isAuthenticated: (state) => !!state.user,
    currentUser: (state) => state.user,
    cartCount: (state) => state.cart.length
  },
  mutations: {
    addToCart(state, item) {
      state.cart.push(item)
    },
    setUser(state, user) {
      state.user = user
    },
    // Optional: Add logout mutation
    logout(state) {
      state.user = null
    }
  },
  actions: {
    // Optional: Add login/logout actions
    login({ commit }, userData) {
      commit('setUser', userData)
    },
    logout({ commit }) {
      commit('logout')
    }
  }
})

export default store