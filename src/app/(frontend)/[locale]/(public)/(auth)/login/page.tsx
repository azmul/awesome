import { Container, Flex } from '@chakra-ui/react'
import Login from '@/components/auth/Login'

export default function Page() {
  return (
    <Container>
      <Flex minH="100vh" align="center" justify="center">
        <Login />
      </Flex>
    </Container>
  )
}
