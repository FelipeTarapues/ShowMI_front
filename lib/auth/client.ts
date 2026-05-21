import type { AuthSession, LoginInput, RegisterInput, StoredUser } from './types'

const USERS_KEY = 'showmi_users'
const SESSION_KEY = 'showmi_session'

function isBrowser() {
  return typeof window !== 'undefined'
}

export async function hashPassword(password: string): Promise<string> {
  const data = new TextEncoder().encode(`${password}:showmi_v1`)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

function getUsers(): StoredUser[] {
  if (!isBrowser()) return []
  try {
    const raw = localStorage.getItem(USERS_KEY)
    return raw ? (JSON.parse(raw) as StoredUser[]) : []
  } catch {
    return []
  }
}

function saveUsers(users: StoredUser[]) {
  if (!isBrowser()) return
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function getSession(): AuthSession | null {
  if (!isBrowser()) return null
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    return raw ? (JSON.parse(raw) as AuthSession) : null
  } catch {
    return null
  }
}

export function setSession(session: AuthSession | null) {
  if (!isBrowser()) return
  if (session) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  } else {
    localStorage.removeItem(SESSION_KEY)
  }
}

function normalizeEmail(email: string) {
  return email.trim().toLowerCase()
}

function normalizeUsername(username: string) {
  return username.trim()
}

export async function registerUser(
  input: RegisterInput
): Promise<{ session: AuthSession } | { error: string }> {
  const username = normalizeUsername(input.username)
  const email = normalizeEmail(input.email)
  const password = input.password

  if (username.length < 3) {
    return { error: 'El usuario debe tener al menos 3 caracteres.' }
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: 'Ingresa un correo electrónico válido.' }
  }
  if (password.length < 6) {
    return { error: 'La contraseña debe tener al menos 6 caracteres.' }
  }

  const users = getUsers()
  if (users.some((u) => u.email === email)) {
    return { error: 'Ya existe una cuenta con ese correo.' }
  }
  if (users.some((u) => u.username.toLowerCase() === username.toLowerCase())) {
    return { error: 'Ese nombre de usuario ya está en uso.' }
  }

  const passwordHash = await hashPassword(password)
  const newUser: StoredUser = {
    id: crypto.randomUUID(),
    username,
    email,
    passwordHash,
    createdAt: new Date().toISOString(),
  }

  saveUsers([...users, newUser])

  const session: AuthSession = {
    userId: newUser.id,
    username: newUser.username,
    email: newUser.email,
  }
  setSession(session)

  return { session }
}

export async function loginUser(
  input: LoginInput
): Promise<{ session: AuthSession } | { error: string }> {
  const email = normalizeEmail(input.email)
  const password = input.password

  if (!email || !password) {
    return { error: 'Completa correo y contraseña.' }
  }

  const users = getUsers()
  const user = users.find((u) => u.email === email)

  if (!user) {
    return { error: 'No hay cuenta con ese correo. Puedes registrarte gratis.' }
  }

  const passwordHash = await hashPassword(password)
  if (user.passwordHash !== passwordHash) {
    return { error: 'Contraseña incorrecta.' }
  }

  const session: AuthSession = {
    userId: user.id,
    username: user.username,
    email: user.email,
  }
  setSession(session)

  return { session }
}

export function logoutUser() {
  setSession(null)
}
