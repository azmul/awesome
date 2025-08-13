import { Container, Flex } from '@chakra-ui/react'
import Register from '@/components/auth/Register'

export default function Page() {
  return (
    <Container>
      <Flex minH="100vh" align="center" justify="center">
        <Register />
      </Flex>
    </Container>
  )
}
