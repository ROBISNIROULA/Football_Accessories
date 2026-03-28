export default function useAuth() {
  console.log('useAuth composable loaded')
  
  const login = async (credentials, rememberMe = false) => {
    console.log('Login attempt from useAuth:', credentials.email)
    
    // Check registered users first
    const registeredUsers = JSON.parse(localStorage.getItem('registered_users') || '[]')
    const user = registeredUsers.find(u => u.email === credentials.email && u.password === credentials.password)
    
    if (user) {
      console.log('Registered user found, logging in:', user.email)
      return {
        success: true,
        data: {
          id: user.id,
          name: user.name,
          email: user.email,
          avatar: user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=42b983&color=fff`
        },
        token: 'auth-token-' + user.id,
        message: 'Login successful'
      }
    }
    
    // Mock API call for demo users
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          data: {
            id: 'user_' + Date.now(),
            name: 'Demo User',
            email: credentials.email,
            avatar: 'https://ui-avatars.com/api/?name=Demo+User&background=42b983&color=fff'
          },
          token: 'mock-token-' + Date.now(),
          message: 'Login successful'
        })
      }, 500)
    })
  }

  const register = async (userData) => {
    console.log('Registration attempt from useAuth:', userData.email)
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          data: {
            id: 'user_' + Date.now(),
            name: userData.name,
            email: userData.email,
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.name)}&background=42b983&color=fff`
          },
          token: 'mock-token-' + Date.now(),
          message: 'Registration successful'
        })
      }, 500)
    })
  }

  return {
    login,
    register
  }
}