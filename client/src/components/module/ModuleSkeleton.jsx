import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Grid,
  Skeleton,
  Stack,
  Paper,
  Typography,
  IconButton,
  LinearProgress,
  alpha,
  useTheme
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  Task as TaskIcon,
  DirectionsRun as SprintIcon,
  TrendingUp as TrendingUpIcon,
} from '@mui/icons-material';

const ModuleSkeleton = () => {
  const theme = useTheme();
  
  return (
    <Stack spacing={3}>
      {[...Array(10)].map((_, index) => (
        <Card
          key={index}
          sx={{
            borderRadius: 4,
            overflow: "hidden",
            boxShadow: `0 8px 32px ${alpha(theme.palette.primary.main, 0.1)}`,
            border: `1px solid ${alpha(theme.palette.primary.main, 0.08)}`,
            background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)} 0%, ${alpha(theme.palette.secondary.main, 0.1)} 100%)`,
          }}
        >
          {/* Module Header */}
          <Paper
            elevation={0}
            sx={{
              background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.15)} 0%, ${alpha(theme.palette.secondary.main, 0.15)} 100%)`,
              borderBottom: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
            }}
          >
            <Box sx={{ p: 3 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
                <IconButton
                  sx={{
                    color: theme.palette.primary.main,
                    bgcolor: alpha(theme.palette.primary.main, 0.1),
                  }}
                >
                  <ExpandMoreIcon />
                </IconButton>
                
                <Box sx={{ flexGrow: 1 }}>
                  <Skeleton variant="text" width="60%" height={40} sx={{ mb: 0.5 }} />
                  <Skeleton variant="text" width="40%" height={24} />
                </Box>
              </Box>

              {/* Module Stats */}
              <Grid container spacing={3}>
                <Grid item xs={12} sm={4}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <TaskIcon sx={{ fontSize: 20 }} />
                    <Skeleton variant="text" width="30%" height={24} />
                  </Box>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <SprintIcon sx={{ fontSize: 20 }} />
                    <Skeleton variant="text" width="30%" height={24} />
                  </Box>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <TrendingUpIcon sx={{ fontSize: 20 }} />
                    <Box sx={{ flexGrow: 1 }}>
                      <LinearProgress variant="indeterminate" sx={{ height: 8, borderRadius: 4 }} />
                    </Box>
                  </Box>
                </Grid>
              </Grid>
            </Box>
          </Paper>

          {/* Module Content */}
          <CardContent sx={{ p: 3 }}>
            <Grid container spacing={2}>
              {[...Array(4)].map((_, taskIndex) => (
                <Grid item xs={12} lg={6} key={taskIndex}>
                  <Card
                    variant="outlined"
                    sx={{
                      p: 2,
                      borderRadius: 3,
                      border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                    }}
                  >
                    <Skeleton variant="text" width="80%" height={32} sx={{ mb: 2 }} />
                    <Skeleton variant="text" width="100%" height={60} sx={{ mb: 2 }} />
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <Skeleton variant="circular" width={40} height={40} />
                      <Skeleton variant="text" width="30%" height={24} />
                    </Box>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card>
      ))}
    </Stack>
  );
};

export default ModuleSkeleton; 