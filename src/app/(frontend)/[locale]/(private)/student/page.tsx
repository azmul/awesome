import { Container } from '@chakra-ui/react'
import { Role } from '@/constant/auth'

import { authorizeUser } from '@/lib/roleGate'
import { TypedLocale } from 'payload'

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
  await authorizeUser(paramsPromise, [Role.Student])
  return (
    <Container>
      Student Dashboard
    </Container>
  )
}
