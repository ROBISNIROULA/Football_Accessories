<template>
  <div id="app">
    <main class="page-content" :class="{ 'no-padding': noPadding }">
      <router-view />
    </main>

    <Footer v-if="showFooter" />
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import Footer from './components/layouts/Footer.vue';

const route = useRoute();

// Hide footer on admin pages and auth pages
const hideFooterOn = [
  'Login', 'Registration',
  'AdminLogin', 'AdminRegister', 'AdminDashboard',
  'AddProducts', 'EditProduct', 'DeleteProduct', 'Products',
];

const showFooter = computed(() => !hideFooterOn.includes(route.name));

// All pages manage their own padding internally
const noPaddingOn = [
  'Landing', 'Home',
  'Login', 'Registration',
  'Products', 'Cart', 'Checkout', 'ViewOrderList', 'Contact',
  'AdminLogin', 'AdminRegister', 'AdminDashboard',
  'AddProducts', 'EditProduct', 'DeleteProduct',
];

const noPadding = computed(() => noPaddingOn.includes(route.name));
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
  background: #f9f9f9;
  color: #333;
  line-height: 1.6;
}

#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.page-content {
  flex: 1;
  width: 100%;
  padding: 20px;
}

.page-content.no-padding {
  padding: 0;
}

@media (max-width: 768px) {
  .page-content {
    padding: 15px;
  }
  .page-content.no-padding {
    padding: 0;
  }
}
</style>