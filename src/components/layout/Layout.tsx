'use client'
import { useState } from 'react'
import { Box, Button, CloseButton, Portal, HStack, VStack, Link, Drawer } from '@chakra-ui/react'

interface IProps {
  children: React.ReactNode
}

export default function Layout({ children }: IProps) {
  const [open, setOpen] = useState(false)

  return (
    <Box minH="100vh" display="flex" flexDirection="column">
      {/* Header */}
      <HStack as="header" bg="teal.500" p={4} color="white" justify="space-between">
        <Drawer.Root open={open} onOpenChange={(details) => setOpen(details.open)}>
          <Drawer.Trigger asChild>
            <Button variant="ghost" color="white" display={{ base: 'inline-flex', md: 'none' }}>
              {/* Replace with your icon library */}≡
            </Button>
          </Drawer.Trigger>

          <Portal>
            <Drawer.Backdrop />
            <Drawer.Positioner>
              <Drawer.Content>
                <Drawer.Header>
                  <Drawer.Title>Menu</Drawer.Title>
                  <Drawer.CloseTrigger asChild>
                    <CloseButton size="sm" />
                  </Drawer.CloseTrigger>
                </Drawer.Header>

                <Drawer.Body>
                  <VStack align="start" gap={4}>
                    <Link href="#home" onClick={() => setOpen(false)}>
                      Home
                    </Link>
                    <Link href="#about" onClick={() => setOpen(false)}>
                      About
                    </Link>
                    <Link href="#contact" onClick={() => setOpen(false)}>
                      Contact
                    </Link>
                  </VStack>
                </Drawer.Body>
              </Drawer.Content>
            </Drawer.Positioner>
          </Portal>
        </Drawer.Root>

        <Box fontWeight="bold">My Website</Box>

        {/* Desktop Navigation */}
        <HStack gap={8} display={{ base: 'none', md: 'flex' }}>
          <Link href="#home">Home</Link>
          <Link href="#about">About</Link>
          <Link href="#contact">Contact</Link>
        </HStack>
      </HStack>

      {/* Main Layout */}
      <Box display="flex" flex="1">
        {/* Desktop Sidebar */}
        <Box
          as="nav"
          width={{ base: 0, md: 200 }}
          bg="gray.100"
          display={{ base: 'none', md: 'block' }}
          p={4}
        >
          <VStack align="start" gap={4}>
            <Link href="#home">Home</Link>
            <Link href="#about">About</Link>
            <Link href="#contact">Contact</Link>
          </VStack>
        </Box>

        {/* Main Content */}
        <Box as="main" flex="1" p={4}>
          {children}
        </Box>
      </Box>

      {/* Footer */}
      <Box as="footer" bg="gray.200" p={4} textAlign="center">
        © {new Date().getFullYear()} My Website
      </Box>
    </Box>
  )
}
