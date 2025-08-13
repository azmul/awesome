import { Button, ButtonGroup, EmptyState, VStack, Flex, Container } from '@chakra-ui/react'
import { FaQuestion } from 'react-icons/fa'
import { Link } from '@/i18n/routing'

export default function UnauthorizedPage() {
  return (
    <Container>
      <Flex minH="100vh" align="center" justify="center">
        <EmptyState.Root>
          <EmptyState.Content>
            <EmptyState.Indicator>
              <FaQuestion />
            </EmptyState.Indicator>
            <VStack textAlign="center">
              <EmptyState.Title>401 - Unauthorized</EmptyState.Title>
              <EmptyState.Description>
                You are not authorized to access this page.
              </EmptyState.Description>
            </VStack>
            <ButtonGroup>
              <Button>
                <Link href="/login">Login</Link>
              </Button>
              <Button variant="outline">
                <Link href="/">Go to home</Link>
              </Button>
            </ButtonGroup>
          </EmptyState.Content>
        </EmptyState.Root>
      </Flex>
    </Container>
  )
}
