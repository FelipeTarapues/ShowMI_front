export type StoredUser = {
  id: string
  username: string
  email: string
  passwordHash: string
  createdAt: string
}

export type AuthSession = {
  userId: string
  username: string
  email: string
}

export type RegisterInput = {
  username: string
  email: string
  password: string
}

export type LoginInput = {
  email: string
  password: string
}
