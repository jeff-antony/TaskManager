import React, { memo, useMemo } from 'react';
import PropTypes from 'prop-types';
import { 
  Box, 
  Typography, 
  Avatar,
  Card,
  CardContent,
  CircularProgress,
  LinearProgress,
  useTheme,
  alpha,
  Zoom
} from "@mui/material";

const EnhancedStatsCard = memo(({ 
  title, 
  value, 
  subtitle, 
  icon, 
  color, 
  trend, 
  isLoading = false 
}) => {
  const theme = useTheme();
  
  // Memoize value conversion and formatting
  const formattedValue = useMemo(() => {
    const numericValue = typeof value === 'number' ? value : parseInt(value) || 0;
    return numericValue.toLocaleString();
  }, [value]);

  // Memoize card styles
  const cardStyles = useMemo(() => ({
    background: `linear-gradient(135deg, ${color}15 0%, ${color}05 100%)`,
    borderRadius: 3,
    border: `1px solid ${alpha(color, 0.1)}`,
    boxShadow: `0 8px 32px ${alpha(color, 0.1)}`,
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    position: 'relative',
    overflow: 'hidden',
    '&:hover': {
      transform: 'translateY(-4px)',
      boxShadow: `0 16px 48px ${alpha(color, 0.15)}`,
      '& .stat-icon': {
        transform: 'scale(1.1) rotate(5deg)',
      }
    },
    '&::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: '3px',
      background: `linear-gradient(90deg, ${color}, ${alpha(color, 0.7)})`,
    }
  }), [color]);

  // Memoize avatar styles
  const avatarStyles = useMemo(() => ({
    bgcolor: alpha(color, 0.1),
    color: color,
    width: 56,
    height: 56,
    border: `2px solid ${alpha(color, 0.1)}`,
    transition: 'all 0.3s ease',
    '& .MuiSvgIcon-root': {
      fontSize: '1.75rem'
    }
  }), [color]);

  // Memoize progress value
  const progressValue = useMemo(() => {
    const numericValue = typeof value === 'number' ? value : parseInt(value) || 0;
    return Math.min((numericValue / 100) * 100, 100);
  }, [value]);

  return (
    <Zoom in={true} style={{ transitionDelay: '100ms' }}>
      <Card sx={cardStyles}>
        <CardContent sx={{ p: 3, position: 'relative' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Box sx={{ flex: 1 }}>
              <Typography 
                variant="body2" 
                sx={{ 
                  color: 'text.secondary', 
                  fontWeight: 500,
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  fontSize: '0.75rem',
                  mb: 1
                }}
              >
                {title}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'baseline', mb: 1 }}>
                {isLoading ? (
                  <CircularProgress size={24} sx={{ color }} />
                ) : (
                  <Typography 
                    variant="h3" 
                    sx={{ 
                      fontWeight: 700, 
                      color: 'text.primary',
                      lineHeight: 1
                    }}
                  >
                    {formattedValue}
                  </Typography>
                )}
                {trend !== undefined && (
                  <Typography 
                    variant="caption" 
                    sx={{ 
                      ml: 1, 
                      color: trend > 0 ? 'success.main' : 'error.main',
                      fontWeight: 600
                    }}
                  >
                    {trend > 0 ? '+' : ''}{trend}%
                  </Typography>
                )}
              </Box>
              <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                {subtitle}
              </Typography>
            </Box>
            <Avatar 
              className="stat-icon"
              sx={avatarStyles}
            >
              {icon}
            </Avatar>
          </Box>
          
          <Box sx={{ mt: 2 }}>
            <LinearProgress 
              variant="determinate" 
              value={progressValue}
              sx={{
                height: 4,
                borderRadius: 2,
                backgroundColor: alpha(color, 0.1),
                '& .MuiLinearProgress-bar': {
                  backgroundColor: color,
                  borderRadius: 2
                }
              }}
            />
          </Box>
        </CardContent>
      </Card>
    </Zoom>
  );
});

EnhancedStatsCard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
  subtitle: PropTypes.string.isRequired,
  icon: PropTypes.node.isRequired,
  color: PropTypes.string.isRequired,
  trend: PropTypes.number,
  isLoading: PropTypes.bool
};

EnhancedStatsCard.displayName = 'EnhancedStatsCard';

export default EnhancedStatsCard; 