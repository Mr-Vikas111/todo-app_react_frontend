import { Box, Flex, useColorModeValue,Text, Stack, Button } from '@chakra-ui/react'
import React from 'react'
import { ThemeToggler } from '../Theme/ThemeToggler'
import { useAuth } from '../../hooks/useAuth'
import { Outlet } from 'react-router-dom'

export const NavBar = () => {
  const {logout} = useAuth();
  return (
   <>
   <Box minHeight="100vh">
    <Flex
     as="nav"
     alignItems="center"
     justifyContent="space-between"
     wrap="wrap"
     p={2}
     bg={useColorModeValue("green.300","green.600")}
     color="white">

      <Text as ="h2" fontSize={24} fontWeight="bold">TodoList</Text>

    <Stack direction="row" align="center" spacing={4}>
      <ThemeToggler size="lg"/>
      <Button onClick={logout}> Logout </Button>
    </Stack>

    </Flex>
    <Outlet/>

   </Box>
   </>
  )
}
