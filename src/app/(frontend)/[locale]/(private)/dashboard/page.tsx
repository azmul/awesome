import { Container, Flex } from '@chakra-ui/react'
import { headers as getHeaders } from 'next/headers.js'
import { redirect } from '@/i18n/routing'
import { getPayload, TypedLocale } from 'payload'
import { Logout } from '@/components/auth/Logout'
import { ColorModeButton } from '@/components/ui/color-mode'

import config from '@/payload.config'

type Args = {
  searchParams: Promise<{
    q?: string
    page?: string
  }>
  params: Promise<{
    slug?: string
    locale: TypedLocale
  }>
}

export default async function Page({ params: paramsPromise }: Args) {
  const { locale = 'en' } = await paramsPromise

  const headers = await getHeaders()
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers })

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

  return (
    <Container>
      <Flex minH="100vh" align="center" justify="center">
        <ColorModeButton />
        <Logout />
      </Flex>
    </Container>
  )
}
