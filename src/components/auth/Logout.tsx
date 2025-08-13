'use client'

import { useRouter } from '@/i18n/routing'
import { Button } from '@chakra-ui/react'
import React, { Fragment, useState } from 'react'
import {
  FaSignOutAlt
} from 'react-icons/fa'


import { useAuth } from '@/lib/Auth'
import { Role } from '@/constant/auth'

export const Logout: React.FC = () => {
  const { logoutStudent, logoutCoach, user } = useAuth()
  const [success, setSuccess] = useState('')
  const router = useRouter()

  const performLogout = async () => {
    try {
      if (user?.role === Role.Student) {
        await logoutStudent()
        router.push(`/login?role=${Role.Student}`)
      }
      if (user?.role === Role.Coach) {
        await logoutCoach()
        router.push(`/login?role=${Role.Coach}`)
      }
      setSuccess('Logged out successfully.')
    } catch (_) {}
  }

  return (
    <Fragment>
      {!success && (
        <Button variant="outline" onClick={performLogout}>
          <FaSignOutAlt /> Logout
        </Button>
      )}
    </Fragment>
  )
}
