import React from 'react';
import {
  Box,
  Typography,
  Container,
  Paper,
  Skeleton,
} from "@mui/material";

const EmployeePageSkeleton = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Paper elevation={3} sx={{ p: 3 }}>
        <Box sx={{ mb: 4 }}>
          <Skeleton variant="text" width={300} height={48} sx={{ mb: 1 }} />
          <Skeleton variant="text" width={200} height={24} />
        </Box>

        <Box sx={{ display: 'grid', gap: 3 }}>
          {/* Stats Cards Skeleton */}
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 3 }}>
            {[...Array(3)].map((_, index) => (
              <Paper key={index} elevation={2} sx={{ p: 2 }}>
                <Skeleton variant="text" width="60%" height={32} sx={{ mb: 1 }} />
                <Skeleton variant="text" width="40%" height={24} />
              </Paper>
            ))}
          </Box>

          {/* Profile Card Skeleton */}
          <Paper elevation={2} sx={{ p: 2 }}>
            <Skeleton variant="text" width={150} height={32} sx={{ mb: 2 }} />
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Skeleton variant="text" width="40%" height={24} />
              <Skeleton variant="text" width="30%" height={24} />
            </Box>
          </Paper>
        </Box>
      </Paper>
    </Container>
  );
};

export default EmployeePageSkeleton; 