import React from 'react';
import {
  Box,
  Card,
  Grid,
  Skeleton
} from '@mui/material';

const ProjectSkeleton = () => (
  <Grid container spacing={3}>
    {[...Array(6)].map((_, index) => (
      <Grid item xs={12} sm={6} lg={4} key={index}>
        <Card sx={{ height: 380, p: 2 }}>
          <Skeleton variant="rectangular" height={4} sx={{ mb: 2 }} />
          <Skeleton variant="text" sx={{ fontSize: '1.2rem', mb: 1 }} />
          <Skeleton variant="text" sx={{ fontSize: '0.9rem', mb: 2 }} />
          <Skeleton variant="rectangular" height={120} sx={{ mb: 2 }} />
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Skeleton variant="circular" width={40} height={40} />
            <Skeleton variant="circular" width={40} height={40} />
          </Box>
        </Card>
      </Grid>
    ))}
  </Grid>
);

export default ProjectSkeleton; 