'use client'

import React, { createContext, useCallback, use, useEffect, useState } from 'react'

import type { User } from '@/payload-types'
import type { AuthContext, Create, ForgotPassword, Login, Logout, ResetPassword } from './types'

import { rest } from './rest'

const Context = createContext({} as AuthContext)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<null | User>()

  const createCustomer = useCallback<Create>(async (args) => {
    const user = await rest(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/customers`, args)
    setUser(user as User)
    return user as User
  }, [])

  const createStudent = useCallback<Create>(async (args) => {
    const user = await rest(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/students`, args)
    setUser(user as User)
    return user as User
  }, [])

  const createCoach = useCallback<Create>(async (args) => {
    const user = await rest(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/coaches`, args)
    setUser(user as User)
    return user as User
  }, [])

  const loginCustomer = useCallback<Login>(async (args) => {
    const user = await rest(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/customers/login`, args)
    setUser(user as User)
    return user as User
  }, [])

  const loginStudent = useCallback<Login>(async (args) => {
    const user = await rest(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/students/login`, args)
    setUser(user as User)
    return user as User
  }, [])

  const loginCoach = useCallback<Login>(async (args) => {
    const user = await rest(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/coaches/login`, args)
    setUser(user as User)
    return user as User
  }, [])

  const logoutCustomer = useCallback<Logout>(async () => {
    await rest(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/customers/logout`)
    setUser(null)
    return
  }, [])

  const logoutStudent = useCallback<Logout>(async () => {
    await rest(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/students/logout`)
    setUser(null)
    return
  }, [])

  const logoutCoach = useCallback<Logout>(async () => {
    await rest(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/coaches/logout`)
    setUser(null)
    return
  }, [])

  const forgotPasswordCustomer = useCallback<ForgotPassword>(async (args) => {
    const user = await rest(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/api/customers/forgot-password`,
      args,
    )
    setUser(user as User)
    return user as User
  }, [])

  const forgotPasswordStudent = useCallback<ForgotPassword>(async (args) => {
    const user = await rest(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/api/students/forgot-password`,
      args,
    )
    setUser(user as User)
    return user as User
  }, [])

  const forgotPasswordCoach = useCallback<ForgotPassword>(async (args) => {
    const user = await rest(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/api/coaches/forgot-password`,
      args,
    )
    setUser(user as User)
    return user as User
  }, [])

  const resetPasswordCustomer = useCallback<ResetPassword>(async (args) => {
    const user = await rest(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/api/customers/reset-password`,
      args,
    )
    setUser(user as User)
    return user as User
  }, [])

  const resetPasswordStudent = useCallback<ResetPassword>(async (args) => {
    const user = await rest(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/api/students/reset-password`,
      args,
    )
    setUser(user as User)
    return user as User
  }, [])

  const resetPasswordCoach = useCallback<ResetPassword>(async (args) => {
    const user = await rest(
      `${process.env.NEXT_PUBLIC_SERVER_URL}/api/coaches/reset-password`,
      args,
    )
    setUser(user as User)
    return user as User
  }, [])

  // On mount, get user and set
  useEffect(() => {
    const fetchMeCustomer = async () => {
      const user = await rest(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/api/customers/me`,
        {},
        {
          method: 'GET',
        },
      )
      setUser(user)
    }

    void fetchMeCustomer()
  }, [])

  // On mount, get user and set
  useEffect(() => {
    const fetchMeStudent = async () => {
      const user = await rest(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/api/students/me`,
        {},
        {
          method: 'GET',
        },
      )
      setUser(user)
    }

    void fetchMeStudent()
  }, [])

  // On mount, get user and set
  useEffect(() => {
    const fetchMeCoach = async () => {
      const user = await rest(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/api/coaches/me`,
        {},
        {
          method: 'GET',
        },
      )
      setUser(user)
    }

    void fetchMeCoach()
  }, [])

  return (
    <Context
      value={{
        createCustomer,
        createStudent,
        createCoach,
        forgotPasswordCustomer,
        forgotPasswordStudent,
        forgotPasswordCoach,
        loginCustomer,
        loginStudent,
        loginCoach,
        logoutCustomer,
        logoutStudent,
        logoutCoach,
        resetPasswordCustomer,
        resetPasswordStudent,
        resetPasswordCoach,
        setUser,
        user,
      }}
    >
      {children}
    </Context>
  )
}

type UseAuth<T = User> = () => AuthContext

export const useAuth: UseAuth = () => use(Context)
