/**
 * useToast - Composable for toast notifications
 */

import { ref } from 'vue'

export default function useToast() {
  const toast = ref({
    show: false,
    type: 'info', // 'success', 'error', 'warning', 'info'
    title: '',
    message: '',
    duration: 4000 // Default duration in ms
  })

  const queue = ref([])
  const isShowing = ref(false)

  /**
   * Show a toast notification
   * @param {string} type - success | error | warning | info
   * @param {string} title - Toast title
   * @param {string} message - Toast message
   * @param {number} duration - Duration in milliseconds
   */
  const showToast = (type, title, message, duration = 4000) => {
    const newToast = {
      type,
      title,
      message,
      duration
    }

    // If a toast is already showing, add to queue
    if (isShowing.value) {
      queue.value.push(newToast)
      return
    }

    // Show the toast immediately
    displayToast(newToast)
  }

  /**
   * Display a toast notification
   * @param {object} toastData 
   */
  const displayToast = (toastData) => {
    isShowing.value = true
    toast.value = {
      show: true,
      ...toastData
    }

    // Auto-hide after duration
    setTimeout(() => {
      hideToast()
    }, toastData.duration)
  }

  /**
   * Hide current toast
   */
  const hideToast = () => {
    toast.value.show = false
    isShowing.value = false

    // Show next toast in queue after a small delay
    setTimeout(() => {
      if (queue.value.length > 0) {
        const nextToast = queue.value.shift()
        displayToast(nextToast)
      }
    }, 300)
  }

  /**
   * Show success toast
   * @param {string} title 
   * @param {string} message 
   */
  const success = (title, message) => {
    showToast('success', title, message)
  }

  /**
   * Show error toast
   * @param {string} title 
   * @param {string} message 
   */
  const error = (title, message) => {
    showToast('error', title, message)
  }

  /**
   * Show warning toast
   * @param {string} title 
   * @param {string} message 
   */
  const warning = (title, message) => {
    showToast('warning', title, message)
  }

  /**
   * Show info toast
   * @param {string} title 
   * @param {string} message 
   */
  const info = (title, message) => {
    showToast('info', title, message)
  }

  /**
   * Show loading toast (doesn't auto-hide)
   * @param {string} title 
   * @param {string} message 
   */
  const loading = (title, message) => {
    const loadingToast = {
      type: 'info',
      title,
      message,
      duration: 0 // No auto-hide
    }

    if (isShowing.value) {
      queue.value.push(loadingToast)
      return
    }

    displayToast(loadingToast)
  }

  /**
   * Dismiss current toast manually
   */
  const dismiss = () => {
    hideToast()
  }

  /**
   * Clear all queued toasts
   */
  const clearQueue = () => {
    queue.value = []
  }

  return {
    toast,
    showToast,
    success,
    error,
    warning,
    info,
    loading,
    dismiss,
    clearQueue,
    hideToast
  }
}