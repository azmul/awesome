import type { User } from '@/payload-types'

export type ResetPassword = (args: {
  password: string
  passwordConfirm: string
  token: string
}) => Promise<User>

export type ForgotPassword = (args: { email: string }) => Promise<User>

export type Create = (args: {
  email?: string
  username: string
  password: string
  phone: string
}) => Promise<User>

export type Login = (args: { username: string; password: string }) => Promise<User>

export type Logout = () => Promise<void>

export interface AuthContext {
  createCustomer: Create
  createStudent: Create
  createCoach: Create
  forgotPasswordCustomer: ForgotPassword
  forgotPasswordStudent: ForgotPassword
  forgotPasswordCoach: ForgotPassword
  loginCustomer: Login
  loginStudent: Login
  loginCoach: Login
  logoutCustomer: Logout
  logoutStudent: Logout
  logoutCoach: Logout
  resetPasswordCustomer: ResetPassword
  resetPasswordStudent: ResetPassword
  resetPasswordCoach: ResetPassword
  setUser: (user: null | User) => void
  user?: null | User
}
