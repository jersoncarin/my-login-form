export interface User {
  id: string
  email: string
  name: string
  password: string
}

export interface AuthState {
  user: Omit<User, 'password'> | null
  isAuthenticated: boolean
}

const AUTH_STORAGE_KEY = 'auth_user'
const USERS_STORAGE_KEY = 'registered_users'

export const authUtils = {
  getRegisteredUsers(): User[] {
    if (typeof window === 'undefined') return []

    try {
      const stored = localStorage.getItem(USERS_STORAGE_KEY)
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  },

  saveRegisteredUser(user: User): void {
    if (typeof window === 'undefined') return

    const users = this.getRegisteredUsers()
    const existingIndex = users.findIndex((u) => u.email === user.email)

    if (existingIndex >= 0) {
      users[existingIndex] = user
    } else {
      users.push(user)
    }

    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users))
  },

  // Get current user from localStorage
  getCurrentUser(): Omit<User, 'password'> | null {
    if (typeof window === 'undefined') return null

    try {
      const stored = localStorage.getItem(AUTH_STORAGE_KEY)
      return stored ? JSON.parse(stored) : null
    } catch {
      return null
    }
  },

  // Save user to localStorage
  setUser(user: Omit<User, 'password'>): void {
    if (typeof window === 'undefined') return
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user))
  },

  // Remove user from localStorage
  clearUser(): void {
    if (typeof window === 'undefined') return
    localStorage.removeItem(AUTH_STORAGE_KEY)
  },

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return this.getCurrentUser() !== null
  },

  async login(
    email: string,
    password: string
  ): Promise<Omit<User, 'password'>> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Check registered users
    const registeredUsers = this.getRegisteredUsers()
    const user = registeredUsers.find(
      (u) => u.email === email && u.password === password
    )

    if (user) {
      const { password: _, ...userWithoutPassword } = user
      this.setUser(userWithoutPassword)
      return userWithoutPassword
    }

    throw new Error('Invalid email or password')
  },

  async signup(
    email: string,
    password: string,
    name: string
  ): Promise<Omit<User, 'password'>> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Check if user already exists
    const registeredUsers = this.getRegisteredUsers()
    if (registeredUsers.some((u) => u.email === email)) {
      throw new Error('User with this email already exists')
    }

    // Create new user
    const user: User = {
      id: Date.now().toString(),
      email,
      name,
      password,
    }

    // Save to registered users
    this.saveRegisteredUser(user)

    // Set as current user
    const { password: _, ...userWithoutPassword } = user
    this.setUser(userWithoutPassword)
    return userWithoutPassword
  },

  // Logout function
  logout(): void {
    this.clearUser()
  },
}
