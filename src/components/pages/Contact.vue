<template>
  <div class="contact-page">
    <!-- Hero Header -->
    <div class="contact-hero">
      <div class="hero-content">
        <h1 class="hero-title">Get in Touch</h1>
        <p class="hero-subtitle">We're here to help with any questions about our products or services</p>
      </div>
      <div class="hero-decoration">
        <div class="decoration-circle"></div>
        <div class="decoration-circle"></div>
        <div class="decoration-circle"></div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="contact-container">
      <!-- Contact Info Cards -->
      <div class="contact-info-section">
        <h2 class="section-title">Contact Information</h2>
        <p class="section-subtitle">Choose your preferred way to reach out</p>

        <div class="info-cards">
          <!-- Email Card -->
          <div class="info-card" @click="copyToClipboard('support@pitchperfect.com', 'Email')">
            <div class="card-icon email">
              <span>📧</span>
            </div>
            <h3 class="card-title">Email Us</h3>
            <p class="card-description">For general inquiries and support</p>
            <div class="contact-detail">
              <span class="detail-label">Primary:</span>
              <a href="mailto:support@pitchperfect.com" class="detail-value">support@pitchperfect.com</a>
            </div>
            <div class="contact-detail">
              <span class="detail-label">Sales:</span>
              <a href="mailto:sales@pitchperfect.com" class="detail-value">sales@pitchperfect.com</a>
            </div>
            <button class="action-button" @click.stop="copyToClipboard('support@pitchperfect.com', 'Email')">
              Copy Email
            </button>
          </div>

          <!-- Phone Card -->
          <div class="info-card" @click="copyToClipboard('+977 9800000000', 'Phone')">
            <div class="card-icon phone">
              <span>📱</span>
            </div>
            <h3 class="card-title">Call Us</h3>
            <p class="card-description">Available Sunday-Friday, 9AM-6PM </p>
            <div class="contact-detail">
              <span class="detail-label">Toll-Free:</span>
              <a href="tel:+977 9800000000" class="detail-value">+977 9800000000</a>
            </div>
            <div class="contact-detail">
              <span class="detail-label">International:</span>
              <a href="tel:+977 9825998116" class="detail-value">+977 9825998116</a>
            </div>
            <button class="action-button" @click.stop="copyToClipboard('+977 9800000000', 'Phone')">
              Copy Number
            </button>
          </div>

          <!-- Location Card -->
          <div class="info-card">
            <div class="card-icon location">
              <span>📍</span>
            </div>
            <h3 class="card-title">Visit Us</h3>
            <p class="card-description">Our headquarters and showroom</p>
            <div class="contact-detail">
              <span class="detail-label">Address:</span>
              <span class="detail-value">Kathmandu<br>Kalopul, Paneku Marg</span>
            </div>
            <div class="contact-detail">
              <span class="detail-label">Hours:</span>
              <span class="detail-value">Mon-Fri: 9AM-7PM<br>Sat-Sun: 10AM-5PM</span>
            </div>
            <button class="action-button" @click="openMap">
              Open in Maps
            </button>
          </div>

          <!-- Social Card -->
          <div class="info-card">
            <div class="card-icon social">
              <span>🌐</span>
            </div>
            <h3 class="card-title">Connect Socially</h3>
            <p class="card-description">Follow us for updates and community</p>
            <div class="social-links">
              <a href="https://twitter.com/pitchperfect" class="social-link twitter" target="_blank" rel="noopener">
                <span class="social-icon">𝕏</span>
                <span class="social-text">Twitter</span>
              </a>
              <a href="https://facebook.com/pitchperfect" class="social-link facebook" target="_blank" rel="noopener">
                <span class="social-icon">f</span>
                <span class="social-text">Facebook</span>
              </a>
              <a href="https://instagram.com/pitchperfect" class="social-link instagram" target="_blank" rel="noopener">
                <span class="social-icon">📸</span>
                <span class="social-text">Instagram</span>
              </a>
            </div>
            <button class="action-button" @click="viewAllSocial">
              View All Platforms
            </button>
          </div>
        </div>
      </div>

      <!-- FAQ Section -->
      <div class="faq-section">
        <h2 class="section-title">Frequently Asked Questions</h2>
        <p class="section-subtitle">Quick answers to common questions</p>

        <div class="faq-list">
          <div class="faq-item" v-for="(faq, index) in faqs" :key="index" @click="toggleFaq(index)">
            <div class="faq-question">
              <h3>{{ faq.question }}</h3>
              <span class="faq-toggle">{{ faq.open ? '−' : '+' }}</span>
            </div>
            <transition name="slide">
              <div v-if="faq.open" class="faq-answer">
                <p>{{ faq.answer }}</p>
              </div>
            </transition>
          </div>
        </div>
      </div>

      <!-- Contact Form Section -->
      <div class="contact-form-section">
        <h2 class="section-title">Send us a Message</h2>
        <p class="section-subtitle">Fill out the form below and we'll get back to you within 24 hours</p>

        <form @submit.prevent="submitContactForm" class="contact-form" novalidate>
          <div class="form-grid">
            <div class="form-group">
              <label for="name" class="form-label">Full Name <span class="required">*</span></label>
              <input
                type="text"
                id="name"
                v-model="contactForm.name"
                placeholder="Your full name"
                required
                class="form-input"
                :class="{ 'has-error': formErrors.name }"
              />
              <p v-if="formErrors.name" class="error-message">{{ formErrors.name }}</p>
            </div>

            <div class="form-group">
              <label for="email" class="form-label">Email Address <span class="required">*</span></label>
              <input
                type="email"
                id="email"
                v-model="contactForm.email"
                placeholder="you@example.com"
                required
                class="form-input"
                :class="{ 'has-error': formErrors.email }"
              />
              <p v-if="formErrors.email" class="error-message">{{ formErrors.email }}</p>
            </div>

            <div class="form-group full-width">
              <label for="subject" class="form-label">Subject <span class="required">*</span></label>
              <input
                type="text"
                id="subject"
                v-model="contactForm.subject"
                placeholder="What is this regarding?"
                required
                class="form-input"
                :class="{ 'has-error': formErrors.subject }"
              />
              <p v-if="formErrors.subject" class="error-message">{{ formErrors.subject }}</p>
            </div>

            <div class="form-group full-width">
              <label for="category" class="form-label">Category <span class="required">*</span></label>
              <select
                id="category"
                v-model="contactForm.category"
                required
                class="form-select"
                :class="{ 'has-error': formErrors.category }"
              >
                <option value="" disabled>Select a category</option>
                <option value="general">General Inquiry</option>
                <option value="sales">Sales Question</option>
                <option value="support">Technical Support</option>
                <option value="billing">Billing Issue</option>
                <option value="feedback">Product Feedback</option>
                <option value="other">Other</option>
              </select>
              <p v-if="formErrors.category" class="error-message">{{ formErrors.category }}</p>
            </div>

            <div class="form-group full-width">
              <label for="message" class="form-label">Message <span class="required">*</span></label>
              <textarea
                id="message"
                v-model="contactForm.message"
                placeholder="Please provide details about your inquiry..."
                rows="5"
                required
                class="form-textarea"
                :class="{ 'has-error': formErrors.message }"
              ></textarea>
              <p v-if="formErrors.message" class="error-message">{{ formErrors.message }}</p>
              <div class="character-count">
                {{ contactForm.message.length }}/500 characters
              </div>
            </div>
          </div>

          <div v-if="formSuccess" class="success-message" role="alert">
            <span class="success-icon">✅</span>
            <span>{{ formSuccess }}</span>
          </div>

          <div v-if="formError" class="error-message" role="alert">
            <span class="error-icon">⚠️</span>
            <span>{{ formError }}</span>
          </div>

          <button type="submit" :disabled="isSubmitting" class="submit-button">
            <span v-if="!isSubmitting">Send Message</span>
            <span v-else class="loading-text">
              <span class="spinner" aria-hidden="true"></span>
              Sending...
            </span>
          </button>
        </form>
      </div>

      <!-- Response Time Info -->
      <div class="response-info">
        <div class="info-item">
          <div class="info-icon">⏱️</div>
          <div class="info-content">
            <h3>Quick Response</h3>
            <p>We aim to respond to all inquiries within 24 hours during business days.</p>
          </div>
        </div>
        <div class="info-item">
          <div class="info-icon">🔒</div>
          <div class="info-content">
            <h3>Privacy Protected</h3>
            <p>Your contact information is secure and will never be shared with third parties.</p>
          </div>
        </div>
        <div class="info-item">
          <div class="info-icon">📞</div>
          <div class="info-content">
            <h3>Live Support</h3>
            <p>For urgent matters, call our support line for immediate assistance.</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Toast Notification -->
    <transition name="slide-up">
      <div v-if="toast.show" class="toast-notification" :class="toast.type">
        <span class="toast-icon">{{ toast.icon }}</span>
        <div class="toast-content">
          <p class="toast-title">{{ toast.title }}</p>
          <p class="toast-message">{{ toast.message }}</p>
        </div>
        <button class="toast-close" @click="toast.show = false">×</button>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'

// FAQ Data
const faqs = ref([
  {
    question: "What is your return policy?",
    answer: "We offer a 30-day return policy for all unused items in original packaging. Shipping fees may apply for returns.",
    open: false
  },
  {
    question: "How long does shipping take?",
    answer: "Standard shipping takes 3-5 business days. Express shipping is available for next-day delivery in most areas.",
    open: false
  },
  {
    question: "Do you ship internationally?",
    answer: "Yes, we ship to over 50 countries worldwide. International shipping typically takes 7-14 business days.",
    open: false
  },
  {
    question: "Can I track my order?",
    answer: "Yes, once your order ships, you'll receive a tracking number via email to monitor your delivery.",
    open: false
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards, PayPal, Apple Pay, Google Pay, and bank transfers for bulk orders.",
    open: false
  }
])

// Contact Form
const contactForm = reactive({
  name: '',
  email: '',
  subject: '',
  category: '',
  message: ''
})

const formErrors = reactive({})
const formSuccess = ref('')
const formError = ref('')
const isSubmitting = ref(false)

// Toast Notification
const toast = reactive({
  show: false,
  type: 'success',
  icon: '',
  title: '',
  message: ''
})

// Methods
const toggleFaq = (index) => {
  faqs.value[index].open = !faqs.value[index].open
}

const copyToClipboard = async (text, type) => {
  try {
    await navigator.clipboard.writeText(text)
    showToast('success', '📋', 'Copied!', `${type} copied to clipboard`)
  } catch (err) {
    showToast('error', '❌', 'Failed to copy', 'Please copy manually')
  }
}

const openMap = () => {
  const address = encodeURIComponent('123 Stadium Avenue, Sports City, SC 12345')
  window.open(`https://maps.google.com/?q=${address}`, '_blank')
}

const viewAllSocial = () => {
  showToast('info', '🌐', 'Social Media', 'Opening social media links in new tabs')
  window.open('https://twitter.com/pitchperfect', '_blank')
  setTimeout(() => window.open('https://facebook.com/pitchperfect', '_blank'), 100)
  setTimeout(() => window.open('https://instagram.com/pitchperfect', '_blank'), 200)
}

const validateForm = () => {
  formErrors.name = !contactForm.name.trim() ? 'Name is required' : ''
  formErrors.email = !contactForm.email.trim() ? 'Email is required' : 
                    !/^\S+@\S+\.\S+$/.test(contactForm.email) ? 'Invalid email format' : ''
  formErrors.subject = !contactForm.subject.trim() ? 'Subject is required' : ''
  formErrors.category = !contactForm.category ? 'Please select a category' : ''
  formErrors.message = !contactForm.message.trim() ? 'Message is required' : 
                      contactForm.message.length > 500 ? 'Message exceeds 500 characters' : ''

  return !Object.values(formErrors).some(error => error)
}

const submitContactForm = async () => {
  if (!validateForm()) {
    formError.value = 'Please fix the errors above'
    return
  }

  isSubmitting.value = true
  formError.value = ''
  formSuccess.value = ''

  // Simulate API call
  try {
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Mock success response
    formSuccess.value = 'Message sent successfully! We\'ll get back to you within 24 hours.'
    
    // Reset form
    Object.keys(contactForm).forEach(key => {
      contactForm[key] = ''
    })
    
    showToast('success', '✅', 'Message Sent!', 'We\'ve received your inquiry and will respond shortly.')
  } catch (error) {
    formError.value = 'Failed to send message. Please try again or contact us directly.'
    showToast('error', '❌', 'Sending Failed', 'Please try again or contact us directly.')
  } finally {
    isSubmitting.value = false
  }
}

const showToast = (type, icon, title, message) => {
  toast.type = type
  toast.icon = icon
  toast.title = title
  toast.message = message
  toast.show = true

  setTimeout(() => {
    toast.show = false
  }, 4000)
}

// Character count computed
const characterCount = computed(() => contactForm.message.length)
</script>

<style scoped>
/* ===== BASE STYLES ===== */
.contact-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  position: relative;
  overflow-x: hidden;
}

/* ===== HERO SECTION ===== */
.contact-hero {
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  color: #fff;
  padding: 4rem 2rem;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 800px;
  margin: 0 auto;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 800;
  margin: 0 0 1rem 0;
  background: linear-gradient(90deg, #42b983, #33a6ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: -0.5px;
}

.hero-subtitle {
  font-size: 1.25rem;
  color: #cbd5e1;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
}

.hero-decoration {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1;
}

.decoration-circle {
  position: absolute;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(66, 185, 131, 0.1), rgba(51, 166, 255, 0.1));
  filter: blur(20px);
  animation: float 15s ease-in-out infinite;
}

.decoration-circle:nth-child(1) {
  width: 200px;
  height: 200px;
  top: -100px;
  left: -100px;
  animation-delay: 0s;
}

.decoration-circle:nth-child(2) {
  width: 300px;
  height: 300px;
  bottom: -150px;
  right: -150px;
  animation-delay: -5s;
}

.decoration-circle:nth-child(3) {
  width: 150px;
  height: 150px;
  top: 50%;
  left: 80%;
  animation-delay: -10s;
}

@keyframes float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -30px) scale(1.1); }
  66% { transform: translate(-20px, 20px) scale(0.9); }
}

/* ===== CONTAINER ===== */
.contact-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 3rem 2rem;
  position: relative;
  z-index: 2;
}

/* ===== SECTION COMMON ===== */
.section-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 0.5rem 0;
  text-align: center;
}

.section-subtitle {
  font-size: 1.1rem;
  color: #64748b;
  text-align: center;
  margin-bottom: 3rem;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
}

/* ===== INFO CARDS ===== */
.info-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-bottom: 4rem;
}

.info-card {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  padding: 2rem;
  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 
    0 10px 40px rgba(15, 23, 42, 0.08),
    0 5px 20px rgba(15, 23, 42, 0.04),
    inset 0 1px 0 rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.info-card:hover {
  transform: translateY(-8px);
  box-shadow: 
    0 20px 60px rgba(15, 23, 42, 0.12),
    0 10px 30px rgba(15, 23, 42, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.95);
}

.info-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #42b983, #33a6ff);
  border-radius: 20px 20px 0 0;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.info-card:hover::before {
  opacity: 1;
}

.card-icon {
  width: 60px;
  height: 60px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  margin-bottom: 1.5rem;
  transition: all 0.3s ease;
}

.email { background: linear-gradient(135deg, rgba(66, 185, 131, 0.1), rgba(66, 185, 131, 0.2)); }
.phone { background: linear-gradient(135deg, rgba(51, 166, 255, 0.1), rgba(51, 166, 255, 0.2)); }
.location { background: linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(245, 158, 11, 0.2)); }
.social { background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(139, 92, 246, 0.2)); }

.info-card:hover .card-icon {
  transform: scale(1.1) rotate(5deg);
}

.card-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 0.5rem 0;
}

.card-description {
  font-size: 0.95rem;
  color: #64748b;
  margin: 0 0 1.5rem 0;
  line-height: 1.5;
}

.contact-detail {
  display: flex;
  margin-bottom: 0.75rem;
  align-items: flex-start;
}

.detail-label {
  font-weight: 600;
  color: #475569;
  min-width: 80px;
  font-size: 0.9rem;
}

.detail-value {
  color: #334155;
  line-height: 1.5;
  flex: 1;
  text-decoration: none;
  transition: color 0.2s ease;
}

.detail-value:hover {
  color: #3b82f6;
}

.action-button {
  width: 100%;
  padding: 0.875rem;
  border: none;
  border-radius: 12px;
  background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%);
  color: #475569;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 1.5rem;
}

.action-button:hover {
  background: linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%);
  color: #0f172a;
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

/* ===== SOCIAL LINKS ===== */
.social-links {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.social-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  border-radius: 10px;
  text-decoration: none;
  transition: all 0.3s ease;
  border: 1px solid rgba(0, 0, 0, 0.05);
}

.social-link:hover {
  transform: translateX(5px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.twitter { background: rgba(0, 0, 0, 0.02); color: #000; }
.facebook { background: rgba(24, 119, 242, 0.05); color: #1877f2; }
.instagram { background: linear-gradient(135deg, rgba(225, 48, 108, 0.05), rgba(255, 119, 0, 0.05)); color: #e1306c; }

.social-icon {
  font-size: 1.25rem;
  font-weight: 700;
}

.social-text {
  font-weight: 600;
  font-size: 0.95rem;
}

/* ===== FAQ SECTION ===== */
.faq-section {
  margin-bottom: 4rem;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  padding: 3rem;
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 
    0 10px 40px rgba(15, 23, 42, 0.08),
    0 5px 20px rgba(15, 23, 42, 0.04),
    inset 0 1px 0 rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
}

.faq-list {
  max-width: 800px;
  margin: 0 auto;
}

.faq-item {
  border-bottom: 1px solid rgba(226, 232, 240, 0.6);
  padding: 1.5rem 0;
  cursor: pointer;
  transition: all 0.3s ease;
}

.faq-item:hover {
  background: rgba(248, 250, 252, 0.5);
  border-radius: 10px;
  padding: 1.5rem;
  margin: 0 -1rem;
}

.faq-question {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.faq-question h3 {
  font-size: 1.1rem;
  font-weight: 600;
  color: #0f172a;
  margin: 0;
  flex: 1;
}

.faq-toggle {
  font-size: 1.5rem;
  font-weight: 300;
  color: #42b983;
  min-width: 30px;
  text-align: center;
  transition: transform 0.3s ease;
}

.faq-item:hover .faq-toggle {
  transform: scale(1.2);
}

.faq-answer {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(226, 232, 240, 0.3);
}

.faq-answer p {
  color: #64748b;
  line-height: 1.6;
  margin: 0;
}

/* Slide transition for FAQ */
.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
  max-height: 500px;
  overflow: hidden;
}

.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  max-height: 0;
  transform: translateY(-10px);
}

/* ===== CONTACT FORM SECTION ===== */
.contact-form-section {
  margin-bottom: 4rem;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  padding: 3rem;
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 
    0 10px 40px rgba(15, 23, 42, 0.08),
    0 5px 20px rgba(15, 23, 42, 0.04),
    inset 0 1px 0 rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
}

.contact-form {
  max-width: 800px;
  margin: 0 auto;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.form-group {
  position: relative;
}

.form-group.full-width {
  grid-column: 1 / -1;
}

.form-label {
  display: block;
  font-weight: 600;
  color: #334155;
  margin-bottom: 0.5rem;
  font-size: 0.95rem;
}

.required {
  color: #ef4444;
}

.form-input,
.form-select,
.form-textarea {
  width: 100%;
  padding: 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  font-size: 1rem;
  font-family: inherit;
  background: #f8fafc;
  color: #0f172a;
  transition: all 0.3s ease;
  box-sizing: border-box;
}

.form-input:focus,
.form-select:focus,
.form-textarea:focus {
  outline: none;
  border-color: #42b983;
  background: #fff;
  box-shadow: 0 0 0 3px rgba(66, 185, 131, 0.1);
  transform: translateY(-2px);
}

.form-input.has-error,
.form-select.has-error,
.form-textarea.has-error {
  border-color: #ef4444;
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
  animation: shake 0.5s ease-in-out;
}

.form-select {
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%2394a3b8' viewBox='0 0 16 16'%3E%3Cpath d='M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  padding-right: 3rem;
}

.form-textarea {
  resize: vertical;
  min-height: 120px;
}

.character-count {
  text-align: right;
  font-size: 0.875rem;
  color: #94a3b8;
  margin-top: 0.5rem;
}

/* Submit Button */
.submit-button {
  width: 100%;
  padding: 1.125rem 1.5rem;
  border: none;
  border-radius: 14px;
  background: linear-gradient(135deg, #42b983 0%, #33a6ff 100%);
  color: #fff;
  font-weight: 700;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  position: relative;
  overflow: hidden;
}

.submit-button::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.7s ease;
}

.submit-button:hover:not(:disabled)::before {
  left: 100%;
}

.submit-button:hover:not(:disabled) {
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(66, 185, 131, 0.3);
}

.submit-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none !important;
  box-shadow: none !important;
}

/* Loading Spinner */
.spinner {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-top-color: #fff;
  animation: spin 0.8s linear infinite;
  display: inline-block;
  margin-right: 0.5rem;
}

.loading-text {
  display: flex;
  align-items: center;
  justify-content: center;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* Messages */
.success-message,
.error-message {
  padding: 1rem 1.25rem;
  border-radius: 12px;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  animation: slideDown 0.3s ease-out;
}

.success-message {
  background: linear-gradient(135deg, rgba(66, 185, 131, 0.1) 0%, rgba(66, 185, 131, 0.05) 100%);
  color: #065f46;
  border: 1px solid rgba(66, 185, 131, 0.2);
}

.error-message {
  background: linear-gradient(135deg, rgba(239, 68, 68, 0.1) 0%, rgba(239, 68, 68, 0.05) 100%);
  color: #b91c1c;
  border: 1px solid rgba(239, 68, 68, 0.2);
}

.success-icon,
.error-icon {
  font-size: 1.25rem;
}

/* ===== RESPONSE INFO ===== */
.response-info {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-top: 4rem;
}

.info-item {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 16px;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 
    0 5px 20px rgba(15, 23, 42, 0.05),
    inset 0 1px 0 rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
}

.info-item:hover {
  transform: translateY(-4px);
  box-shadow: 
    0 10px 30px rgba(15, 23, 42, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.95);
}

.info-icon {
  font-size: 2rem;
  min-width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, rgba(66, 185, 131, 0.1), rgba(51, 166, 255, 0.1));
  border-radius: 12px;
}

.info-content h3 {
  font-size: 1.1rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 0.5rem 0;
}

.info-content p {
  font-size: 0.9rem;
  color: #64748b;
  margin: 0;
  line-height: 1.5;
}

/* ===== TOAST NOTIFICATION ===== */
.toast-notification {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  max-width: 400px;
  background: rgba(255, 255, 255, 0.98);
  border-radius: 16px;
  padding: 1.25rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  box-shadow: 
    0 20px 60px rgba(15, 23, 42, 0.15),
    0 10px 30px rgba(15, 23, 42, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(10px);
  z-index: 1000;
  animation: slideInRight 0.3s ease-out;
}

.toast-notification.success {
  border-left: 4px solid #42b983;
}

.toast-notification.error {
  border-left: 4px solid #ef4444;
}

.toast-notification.info {
  border-left: 4px solid #3b82f6;
}

.toast-icon {
  font-size: 1.5rem;
  min-width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.05);
  border-radius: 10px;
}

.toast-content {
  flex: 1;
}

.toast-title {
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 0.25rem 0;
  font-size: 1rem;
}

.toast-message {
  color: #64748b;
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.4;
}

.toast-close {
  background: none;
  border: none;
  font-size: 1.5rem;
  color: #94a3b8;
  cursor: pointer;
  padding: 0.25rem;
  border-radius: 6px;
  transition: all 0.2s ease;
  line-height: 1;
}

.toast-close:hover {
  color: #ef4444;
  background: rgba(239, 68, 68, 0.1);
}

/* Slide animations */
.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.slide-up-enter-from,
.slide-up-leave-to {
  opacity: 0;
  transform: translateY(20px);
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(100%);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* ===== RESPONSIVE DESIGN ===== */
@media (max-width: 768px) {
  .contact-hero {
    padding: 3rem 1.5rem;
  }
  
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-subtitle {
    font-size: 1.1rem;
  }
  
  .contact-container {
    padding: 2rem 1.5rem;
  }
  
  .section-title {
    font-size: 2rem;
  }
  
  .info-cards {
    grid-template-columns: 1fr;
  }
  
  .form-grid {
    grid-template-columns: 1fr;
  }
  
  .faq-section,
  .contact-form-section {
    padding: 2rem 1.5rem;
  }
  
  .response-info {
    grid-template-columns: 1fr;
  }
  
  .toast-notification {
    left: 1rem;
    right: 1rem;
    bottom: 1rem;
    max-width: none;
  }
}

@media (max-width: 480px) {
  .contact-hero {
    padding: 2rem 1rem;
  }
  
  .hero-title {
    font-size: 2rem;
  }
  
  .section-title {
    font-size: 1.75rem;
  }
  
  .card-icon {
    width: 50px;
    height: 50px;
    font-size: 1.5rem;
  }
  
  .info-item {
    flex-direction: column;
    text-align: center;
    padding: 1.25rem;
  }
}

/* ===== REDUCED MOTION ===== */
@media (prefers-reduced-motion: reduce) {
  .info-card,
  .form-input,
  .submit-button,
  .action-button,
  .social-link,
  .faq-item,
  .info-item {
    transition: none;
    animation: none;
  }
  
  .info-card:hover,
  .submit-button:hover:not(:disabled),
  .action-button:hover,
  .social-link:hover,
  .info-item:hover {
    transform: none;
  }
  
  .slide-enter-active,
  .slide-leave-active,
  .slide-up-enter-active,
  .slide-up-leave-active {
    transition: none;
  }
  
  .spinner {
    animation: none;
  }
  
  .decoration-circle {
    animation: none;
  }
}

/* ===== DARK MODE ===== */
@media (prefers-color-scheme: dark) {
  .contact-page {
    background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  }
  
  .contact-hero {
    background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
  }
  
  .hero-subtitle {
    color: #cbd5e1;
  }
  
  .info-card,
  .faq-section,
  .contact-form-section,
  .info-item {
    background: rgba(30, 41, 59, 0.95);
    border-color: rgba(255, 255, 255, 0.1);
    color: #f1f5f9;
  }
  
  .card-title,
  .faq-question h3,
  .info-content h3,
  .toast-title {
    color: #f1f5f9;
  }
  
  .card-description,
  .detail-value,
  .faq-answer p,
  .info-content p,
  .toast-message {
    color: #cbd5e1;
  }
  
  .form-input,
  .form-select,
  .form-textarea {
    background: rgba(15, 23, 42, 0.5);
    border-color: #334155;
    color: #f1f5f9;
  }
  
  .form-input:focus,
  .form-select:focus,
  .form-textarea:focus {
    background: rgba(15, 23, 42, 0.7);
  }
  
  .action-button {
    background: linear-gradient(135deg, rgba(15, 23, 42, 0.5) 0%, rgba(30, 41, 59, 0.3) 100%);
    color: #cbd5e1;
  }
  
  .action-button:hover {
    background: linear-gradient(135deg, rgba(30, 41, 59, 0.5) 0%, rgba(15, 23, 42, 0.7) 100%);
    color: #f1f5f9;
  }
  
  .social-link {
    background: rgba(255, 255, 255, 0.05);
    border-color: rgba(255, 255, 255, 0.1);
  }
  
  .toast-notification {
    background: rgba(30, 41, 59, 0.98);
    border-color: rgba(255, 255, 255, 0.1);
  }
  
  .toast-icon {
    background: rgba(255, 255, 255, 0.1);
  }
}
</style>