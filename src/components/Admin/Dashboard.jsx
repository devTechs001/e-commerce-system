import React from 'react';
import { Box, Container, Heading, SimpleGrid, Outlet } from '@chakra-ui/react';

const AdminDashboard = () => {
  return (
    <Box as="main" py={6}>
      <Container maxW="container.xl">
        <Heading mb={6}>Admin Dashboard</Heading>
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
          {/* Admin dashboard content */}
        </SimpleGrid>
        {/* Outlet renders nested routes */}
        <Box mt={6}>
          <Outlet />
        </Box>
      </Container>
    </Box>
  );
};

export default AdminDashboard;