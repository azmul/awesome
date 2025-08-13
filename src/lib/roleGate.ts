import { headers as getHeaders } from 'next/headers.js'
import { redirect } from '@/i18n/routing'
import { getPayload, TypedLocale } from 'payload'
import config from '@/payload.config'

type ParamsPromise = Promise<{ locale: TypedLocale } | any> // adjust shape if needed

export async function authorizeUser(
  paramsPromise: ParamsPromise,
  ALLOWED_ROLES: string[]
) {
  const { locale = 'en' } = await paramsPromise

  const headers = await getHeaders()
  const payload = await getPayload({ config })
  const { user }: any = await payload.auth({ headers })

  if (!user) {
    redirect({
      href: {
        pathname: '/login',
        query: {
          error: 'You must be logged in to access your dashboard.',
          redirect: 'dashboard',
        },
      },
      locale,
    })
  }

  if (!ALLOWED_ROLES.includes(user.role)) {
    redirect({
      href: {
        pathname: '/unauthorized',
        query: {
          error: 'You do not have permission to access this page.',
        },
      },
      locale,
    })
  }

  return user
}
