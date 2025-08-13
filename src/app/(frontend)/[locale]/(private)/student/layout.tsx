'use client'
import { useState } from 'react'
import { Box, CloseButton, Portal, HStack, VStack, Link, Drawer, Text } from '@chakra-ui/react'
import { GiHamburgerMenu } from 'react-icons/gi'
import { ColorModeButton } from '@/components/ui/color-mode'
import { Logout } from '@/components/auth/Logout'

import {
  FaBell,
  FaDollarSign,
  FaFingerprint,
  FaKey,
  FaDatabase,
  FaUnlock,
  FaCog,
} from 'react-icons/fa'

interface IProps {
  children: React.ReactNode
}

const menuItems = [
  { label: 'Notifications', icon: <FaBell size={20} /> },
  { label: 'Billing', icon: <FaDollarSign size={20} /> },
  { label: 'Security', icon: <FaFingerprint size={20} /> },
  { label: 'SSH Keys', icon: <FaKey size={20} /> },
  { label: 'Databases', icon: <FaDatabase size={20} /> },
  { label: 'Authentication', icon: <FaUnlock size={20} /> },
  { label: 'Other Settings', icon: <FaCog size={20} /> },
]

export default function Layout({ children }: IProps) {
  const [open, setOpen] = useState(false)

  return (
    <Box minH="100vh" display="flex" flexDirection="column">
      {/* Header */}
      <HStack as="header" bg="primary" p={4} color="white" justify="space-between">
        <Drawer.Root
          open={open}
          onOpenChange={(details) => setOpen(details.open)}
          placement="start"
        >
          <Drawer.Trigger asChild>
            <Box
              cursor="pointer"
              as="button"
              color="white"
              display={{ base: 'inline-flex', xl: 'none' }}
            >
              <GiHamburgerMenu size={40} />
            </Box>
          </Drawer.Trigger>

          <Portal>
            <Drawer.Backdrop />
            <Drawer.Positioner>
              <Drawer.Content roundedStart="sm">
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
                      Student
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
        <HStack gap={8}>
          <Link color="whiteAlpha.900" href="#home">
            Home
          </Link>
          <Link color="whiteAlpha.900" href="#about">
            Student
          </Link>
          <Link color="whiteAlpha.900" href="#contact">
            Contact
          </Link>
          <ColorModeButton />
        </HStack>
      </HStack>

      {/* Main Layout */}
      <Box display="flex" flex="1">
        {/* Desktop Sidebar */}

        <Box
          pt="4"
          w="180px"
          borderRight="1px solid"
          borderColor="gray.200"
          display={{ base: 'none', xl: 'block' }}
        >
          <VStack justify="space-between" mb={4} h="calc(100vh - 80px)">
            <Box>
              {menuItems.map((item) => (
                <HStack
                  key={item.label}
                  p={4}
                  borderRadius="md"
                  _hover={{ bg: 'gray.200', _dark: { bg: 'gray.700' } }}
                  cursor="pointer"
                >
                  {item.icon}
                  <Text fontSize="sm">{item.label}</Text>
                </HStack>
              ))}
            </Box>
            <HStack
              borderRadius="md"
              _hover={{ bg: 'gray.200', _dark: { bg: 'gray.700' } }}
              cursor="pointer"
              mb="4"
            >
              <Logout />
            </HStack>
          </VStack>
        </Box>

        {/* Main Content */}
        <Box as="main" flex="1" p={4}>
          {children}
        </Box>
      </Box>
    </Box>
  )
}
