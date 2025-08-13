import { Box, Button, HStack } from '@chakra-ui/react'
import { RiArrowRightLine, RiMailLine } from 'react-icons/ri'
import { ColorModeButton } from '@/components/ui/color-mode'

export default function Page() {
  return (
    <>
      <HStack>
        <ColorModeButton />
        <Button
          bg="primary"
          variant="solid"
          _dark={{ color: 'whiteAlpha.900' }}
          _hover={{ transform: 'scale(1.1)' }}
        >
          <RiMailLine /> Email
        </Button>
        <Button
          variant="outline"
          data-state="open"
          _open={{
            animation: 'fade-in 300ms ease-out',
          }}
        >
          Call us <RiArrowRightLine />
        </Button>
        <Button bg="primary" variant="solid">
          Solid
        </Button>
        <Button variant="subtle">Subtle</Button>
        <Button variant="surface">Surface</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="plain">Plain</Button>
        <Box
          data-state="open"
          _open={{
            animation: 'fade-in 300ms ease-out',
          }}
        >
          This is open
        </Box>
        <Box
          data-state="closed"
          _closed={{
            animation: 'fadeOut 300ms ease-in',
          }}
        >
          This is closed
        </Box>
      </HStack>
    </>
  )
}
