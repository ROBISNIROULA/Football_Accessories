<template>
  <footer class="shop-footer">
    <div class="footer-content">
      <div class="col">
        <h3>PitchPerfect</h3>
        <p>Premium football gear for professionals and enthusiasts.</p>
      </div>
      <div class="col">
        <h4>Shop</h4>
        <ul>
          <li><a href="#">New Arrivals</a></li>
          <li><a href="#">Best Sellers</a></li>
          <li><a href="#">Team Orders</a></li>
        </ul>
      </div>
      <div class="col">
        <h4>Support</h4>
        <ul>
          <li><a href="#">Sizing Guide</a></li>
          <li><a href="#">Returns</a></li>
          <li><a href="#">Contact Us</a></li>
        </ul>
      </div>
    </div>
    <div class="copyright">
      &copy; {{ year }} PitchPerfect Football Shop.
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear();
</script>

<style scoped>
.shop-footer {
  background-color: #f4f4f4;
  padding: 40px 20px 20px;
  margin-top: auto;
  border-top: 1px solid #eaeaea;
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  max-width: 1000px;
  margin: 0 auto;
}

h3 { color: #42b983; margin-bottom: 10px; }
h4 { margin-bottom: 10px; color: #333; }
p { color: #666; font-size: 0.9rem; }

ul { list-style: none; padding: 0; }
li { margin-bottom: 8px; }
a { text-decoration: none; color: #666; font-size: 0.9rem; transition: 0.2s; }
a:hover { color: #42b983; }

copyright {
  text-align: center;
  margin-top: 40px;
  font-size: 0.8rem;
  color: #999;
}
</style>