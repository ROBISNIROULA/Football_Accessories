/**
 * useLocalStorage - Composable for handling localStorage operations
 */

export default function useLocalStorage() {
  /**
   * Set item in localStorage
   * @param {string} key 
   * @param {any} value 
   */
  const setItem = (key, value) => {
    try {
      const serializedValue = JSON.stringify(value)
      localStorage.setItem(key, serializedValue)
      return { success: true, data: value }
    } catch (error) {
      console.error('LocalStorage setItem error:', error)
      return { success: false, error: 'Failed to save to localStorage' }
    }
  }

  /**
   * Get item from localStorage
   * @param {string} key 
   * @returns {any}
   */
  const getItem = (key) => {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : null
    } catch (error) {
      console.error('LocalStorage getItem error:', error)
      return null
    }
  }

  /**
   * Remove item from localStorage
   * @param {string} key 
   */
  const removeItem = (key) => {
    try {
      localStorage.removeItem(key)
      return { success: true }
    } catch (error) {
      console.error('LocalStorage removeItem error:', error)
      return { success: false, error: 'Failed to remove from localStorage' }
    }
  }

  /**
   * Clear all items from localStorage
   */
  const clear = () => {
    try {
      localStorage.clear()
      return { success: true }
    } catch (error) {
      console.error('LocalStorage clear error:', error)
      return { success: false, error: 'Failed to clear localStorage' }
    }
  }

  /**
   * Store user authentication data
   * @param {object} userData 
   */
  const storeUserData = (userData) => {
    const result = setItem('user', {
      id: userData.id,
      name: userData.name,
      email: userData.email,
      avatar: userData.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.name)}&background=42b983&color=fff`,
      isAuthenticated: true,
      lastLogin: new Date().toISOString()
    })
    
    if (result.success) {
      // Also store token separately for quick access
      if (userData.token) {
        setItem('auth_token', userData.token)
      }
    }
    
    return result
  }

  /**
   * Get user data from localStorage
   */
  const getUserData = () => {
    return getItem('user')
  }

  /**
   * Get authentication token
   */
  const getAuthToken = () => {
    return getItem('auth_token')
  }

  /**
   * Check if user is authenticated
   */
  const isAuthenticated = () => {
    const user = getUserData()
    const token = getAuthToken()
    return !!(user && token && user.isAuthenticated)
  }

  /**
   * Clear user authentication data
   */
  const clearUserData = () => {
    removeItem('user')
    removeItem('auth_token')
    return { success: true }
  }

  /**
   * Store registration data temporarily
   * @param {object} registrationData 
   */
  const storeRegistrationData = (registrationData) => {
    return setItem('registration_data', {
      ...registrationData,
      timestamp: new Date().toISOString()
    })
  }

  /**
   * Get stored registration data
   */
  const getRegistrationData = () => {
    return getItem('registration_data')
  }

  /**
   * Clear registration data
   */
  const clearRegistrationData = () => {
    return removeItem('registration_data')
  }

  /**
   * Store login attempt data for analytics/security
   * @param {object} loginData 
   */
  const storeLoginAttempt = (loginData) => {
    const attempts = getItem('login_attempts') || []
    attempts.push({
      email: loginData.email,
      timestamp: new Date().toISOString(),
      success: loginData.success || false,
      ip: loginData.ip || 'unknown'
    })
    
    // Keep only last 10 attempts
    const recentAttempts = attempts.slice(-10)
    return setItem('login_attempts', recentAttempts)
  }

  /**
   * Get login attempts history
   */
  const getLoginAttempts = () => {
    return getItem('login_attempts') || []
  }

  return {
    // Basic operations
    setItem,
    getItem,
    removeItem,
    clear,
    
    // User authentication operations
    storeUserData,
    getUserData,
    getAuthToken,
    isAuthenticated,
    clearUserData,
    
    // Registration operations
    storeRegistrationData,
    getRegistrationData,
    clearRegistrationData,
    
    // Login operations
    storeLoginAttempt,
    getLoginAttempts
  }
}