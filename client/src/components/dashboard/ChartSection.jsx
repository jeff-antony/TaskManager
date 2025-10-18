import React, { memo, useMemo, useCallback, useState } from 'react';
import PropTypes from 'prop-types';
import { 
  Box, 
  Typography, 
  Avatar,
  Card,
  CardContent,
  IconButton,
  Fade,
  Zoom,
  Tooltip,
  CircularProgress,
  Grid,
  useTheme,
  alpha
} from "@mui/material";
import { Bar, Doughnut } from 'react-chartjs-2';
import {
  Timeline as TimelineIcon,
  DonutLarge as DonutIcon,
  BarChart as BarChartIcon,
} from "@mui/icons-material";

const ChartSection = memo(({ priorityStats = [], isLoading = false }) => {
  const theme = useTheme();
  const [chartType, setChartType] = useState('bar');

  // Memoize colors array
  const colors = useMemo(() => ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'], []);
  
  // Memoize chart data
  const chartData = useMemo(() => {
    const validStats = Array.isArray(priorityStats) ? priorityStats : [];
    
    const labels = validStats.map(stat => stat.PriorityName || 'Unknown');
    const data = validStats.map(stat => parseInt(stat.TaskCount) || 0);

    return {
      labels,
      datasets: [
        {
          label: 'Tasks by Priority',
          data,
          backgroundColor: colors.map(color => alpha(color, 0.8)),
          borderColor: colors,
          borderWidth: 2,
          borderRadius: 8,
          borderSkipped: false,
        },
      ],
    };
  }, [priorityStats, colors]);

  // Memoize chart options
  const chartOptions = useMemo(() => ({
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: chartType === 'doughnut',
        position: 'right',
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 14,
            weight: '600'
          },
          color: '#333'
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0,0,0,0.9)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: theme.palette.primary.main,
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: true,
        titleFont: {
          size: 14,
          weight: 'bold'
        },
        bodyFont: {
          size: 13
        },
        callbacks: {
          label: function(context) {
            const value = context.raw || 0;
            const total = context.dataset.data.reduce((a, b) => a + (b || 0), 0);
            const percentage = total > 0 ? ((value * 100) / total).toFixed(1) : 0;
            return `${context.label}: ${value} tasks (${percentage}%)`;
          }
        }
      }
    },
    scales: chartType === 'bar' ? {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            weight: '600',
            size: 12
          },
          color: '#333'
        }
      },
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0,0,0,0.08)',
        },
        ticks: {
          stepSize: 1,
          font: {
            weight: '600',
            size: 12
          },
          color: '#333'
        },
      },
    } : undefined,
  }), [chartType, theme.palette.primary.main]);

  // Memoize chart type change handler
  const handleChartTypeChange = useCallback((type) => {
    setChartType(type);
  }, []);

  // Memoize card styles
  const cardStyles = useMemo(() => ({
    borderRadius: 3,
    boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
    border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    overflow: 'hidden',
    position: 'relative'
  }), [theme.palette.primary.main]);

  // Memoize chart container styles
  const chartContainerStyles = useMemo(() => ({
    height: 350,
    position: 'relative',
    bgcolor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 2,
    p: 2,
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.2)'
  }), []);

  return (
    <Card sx={cardStyles}>
      {/* Decorative background elements */}
      <Box
        sx={{
          position: 'absolute',
          top: -50,
          right: -50,
          width: 150,
          height: 150,
          borderRadius: '50%',
          background: alpha('#fff', 0.05),
        }}
      />
      <Box
        sx={{ 
          position: 'absolute',
          bottom: -30,
          left: -30,
          width: 100,
          height: 100,
          borderRadius: '50%',
          background: alpha('#fff', 0.03),
        }}
      />
      
      <CardContent sx={{ p: 4, position: 'relative', zIndex: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Avatar 
              sx={{ 
                bgcolor: alpha('#fff', 0.2), 
                color: 'white', 
                mr: 2,
                width: 48,
                height: 48
              }}
            >
              <TimelineIcon />
            </Avatar>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 700, color: 'white' }}>
                Tasks by Priority
              </Typography>
              <Typography variant="body2" sx={{ color: alpha('#fff', 0.8) }}>
                Visual breakdown of task priorities
              </Typography>
            </Box>
          </Box>
          
          <Stack direction="row" spacing={1}>
            <Tooltip title="Bar Chart">
              <IconButton 
                onClick={() => handleChartTypeChange('bar')}
                sx={{ 
                  color: chartType === 'bar' ? 'white' : alpha('#fff', 0.6),
                  bgcolor: chartType === 'bar' ? alpha('#fff', 0.2) : 'transparent',
                  '&:hover': { bgcolor: alpha('#fff', 0.1) }
                }}
              >
                <BarChartIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Doughnut Chart">
              <IconButton 
                onClick={() => handleChartTypeChange('doughnut')}
                sx={{ 
                  color: chartType === 'doughnut' ? 'white' : alpha('#fff', 0.6),
                  bgcolor: chartType === 'doughnut' ? alpha('#fff', 0.2) : 'transparent',
                  '&:hover': { bgcolor: alpha('#fff', 0.1) }
                }}
              >
                <DonutIcon />
              </IconButton>
            </Tooltip>
          </Stack>
        </Box>

        <Box sx={chartContainerStyles}>
          {isLoading ? (
            <Box display="flex" justifyContent="center" alignItems="center" height="100%">
              <CircularProgress sx={{ color: 'white' }} />
            </Box>
          ) : (
            <Fade in={true} timeout={800}>
              <Box height="100%">
                {chartType === 'bar' ? (
                  <Bar data={chartData} options={chartOptions} />
                ) : (
                  <Doughnut data={chartData} options={chartOptions} />
                )}
              </Box>
            </Fade>
          )}
        </Box>

        {/* Chart Statistics */}
        <Grid container spacing={2} sx={{ mt: 2 }}>
          {priorityStats.map((stat, index) => (
            <Grid item xs={12} sm={6} md={3} key={stat.PriorityName || index}>
              <Box 
                sx={{ 
                  textAlign: 'center', 
                  p: 2.5, 
                  bgcolor: 'rgba(255, 255, 255, 0.15)', 
                  borderRadius: 2,
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    bgcolor: 'rgba(255, 255, 255, 0.2)',
                    transform: 'translateY(-2px)'
                  }
                }}
              >
                <Typography variant="h5" sx={{ fontWeight: 700, color: 'white', mb: 0.5 }}>
                  {parseInt(stat.TaskCount) || 0}
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.9)', fontWeight: 500 }}>
                  {stat.PriorityName || 'Unknown'} Priority
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </CardContent>
    </Card>
  );
});

ChartSection.propTypes = {
  priorityStats: PropTypes.arrayOf(
    PropTypes.shape({
      PriorityName: PropTypes.string,
      TaskCount: PropTypes.oneOfType([PropTypes.number, PropTypes.string])
    })
  ),
  isLoading: PropTypes.bool
};

ChartSection.displayName = 'ChartSection';

export default ChartSection; 