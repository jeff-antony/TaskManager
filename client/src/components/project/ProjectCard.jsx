import React from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Box,
  Button,
  IconButton,
  Tooltip,
  LinearProgress,
  Chip,
  Grid,
  Avatar,
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as ViewIcon,
  CalendarToday as CalendarIcon,
  AttachMoney as MoneyIcon,
  Schedule as ScheduleIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

// Enhanced InfoItem component with icons
const InfoItem = ({ label, value, icon }) => (
  <Box sx={{ 
    display: 'flex', 
    alignItems: 'center', 
    gap: 1,
    mb: 1.5,
    p: 1,
    borderRadius: 1,
    backgroundColor: 'rgba(0,0,0,0.02)',
    border: '1px solid rgba(0,0,0,0.05)'
  }}>
    <Avatar sx={{ 
      width: 32, 
      height: 32, 
      bgcolor: 'primary.main',
      '& .MuiSvgIcon-root': { fontSize: '1rem' }
    }}>
      {icon}
    </Avatar>
    <Box sx={{ flex: 1, minWidth: 0 }}>
      <Typography
        variant="caption"
        sx={{
          fontWeight: 600,
          fontSize: "0.7rem",
          color: "text.secondary",
          textTransform: "uppercase",
          letterSpacing: "0.5px",
          display: "block",
          lineHeight: 1,
        }}
      >
        {label}
      </Typography>
      <Typography
        variant="body2"
        sx={{
          color: "text.primary",
          fontWeight: 500,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
          mt: 0.5,
        }}
      >
        {value}
      </Typography>
    </Box>
  </Box>
);

const ProjectCard = ({ 
  project, 
  index, 
  onEdit, 
  onDelete, 
  getStatusConfig, 
  getStatusText 
}) => {
  const navigate = useNavigate();
  const statusConf = getStatusConfig(getStatusText(project.Status));

  return (
    <Card
      sx={{
        height: 420,
        display: "flex",
        flexDirection: "column",
        borderRadius: 3,
        boxShadow: "0 8px 40px rgba(0,0,0,0.12)",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        position: "relative",
        overflow: "hidden",
        backgroundColor: "#fff",
        border: '1px solid rgba(0,0,0,0.05)',
        "&:hover": {
          transform: "translateY(-8px)",
          boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
          '& .project-actions': {
            opacity: 1,
            transform: 'translateY(0)',
          }
        },
      }}
    >
      {/* Status Bar */}
      <LinearProgress
        variant="determinate"
        value={100}
        sx={{
          height: 6,
          backgroundColor: 'rgba(0,0,0,0.05)',
          '& .MuiLinearProgress-bar': {
            backgroundColor: statusConf.color,
          }
        }}
      />

      {/* Floating Action Buttons */}
      <Box
        className="project-actions"
        sx={{
          position: "absolute",
          top: 16,
          right: 16,
          display: "flex",
          gap: 1,
          opacity: 0,
          transform: 'translateY(-10px)',
          transition: 'all 0.3s ease',
          zIndex: 2,
        }}
      >
        <Tooltip title="Edit Project">
          <IconButton
            size="small"
            onClick={() => onEdit(project)}
            sx={{
              bgcolor: "rgba(255,255,255,0.9)",
              backdropFilter: "blur(10px)",
              color: "primary.main",
              width: 36,
              height: 36,
              "&:hover": {
                bgcolor: "primary.main",
                color: "white",
                transform: "scale(1.1)",
              },
              transition: "all 0.2s ease"
            }}
          >
            <EditIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="Delete Project">
          <IconButton
            size="small"
            onClick={() => onDelete(project.ProjectId)}
            sx={{
              bgcolor: "rgba(255,255,255,0.9)",
              backdropFilter: "blur(10px)",
              color: "error.main",
              width: 36,
              height: 36,
              "&:hover": {
                bgcolor: "error.main",
                color: "white",
                transform: "scale(1.1)",
              },
              transition: "all 0.2s ease"
            }}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>

      <CardContent sx={{ p: 3, pb: 2, flex: 1 }}>
        {/* Status Chip */}
        <Box sx={{ mb: 2 }}>
          <Chip
            label={getStatusText(project.Status)}
            size="small"
            sx={{
              bgcolor: statusConf.bg,
              color: statusConf.text,
              fontWeight: 600,
              fontSize: '0.75rem',
              border: `1px solid ${statusConf.color}20`,
            }}
          />
        </Box>

        {/* Project Title */}
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            color: "text.primary",
            fontSize: "1.25rem",
            mb: 1.5,
            lineHeight: 1.3,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {project.ProjectName}
        </Typography>

        {/* Description */}
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 3,
            lineHeight: 1.6,
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            minHeight: '4.8rem',
          }}
        >
          {project.Description}
        </Typography>

        {/* Project Details Grid */}
        <Box sx={{ mt: 'auto' }}>
          <Grid container spacing={1}>
            <Grid item xs={6}>
              <InfoItem 
                label="Budget" 
                value={`₹${project.BudgetedCost?.toLocaleString()}`}
                icon={<MoneyIcon />}
              />
            </Grid>
            <Grid item xs={6}>
              <InfoItem 
                label="Duration" 
                value={`${project.BudgetedTime}h`}
                icon={<ScheduleIcon />}
              />
            </Grid>
            <Grid item xs={6}>
              <InfoItem 
                label="Start Date" 
                value={new Date(project.StartDate).toLocaleDateString()}
                icon={<CalendarIcon />}
              />
            </Grid>
            <Grid item xs={6}>
              <InfoItem 
                label="End Date" 
                value={new Date(project.EndDate).toLocaleDateString()}
                icon={<CalendarIcon />}
              />
            </Grid>
          </Grid>
        </Box>
      </CardContent>

      <CardActions sx={{ p: 3, pt: 0 }}>
        <Button
          fullWidth
          variant="outlined"
          startIcon={<ViewIcon />}
          onClick={() => navigate(`/project/${project.ProjectId}`)}
          sx={{
            textTransform: "none",
            fontWeight: 600,
            borderRadius: 2,
            py: 1,
            borderColor: 'primary.main',
            color: 'primary.main',
            '&:hover': {
              bgcolor: 'primary.main',
              color: 'white',
              transform: 'translateY(-2px)',
              boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)',
            },
            transition: 'all 0.2s ease'
          }}
        >
          View Details
        </Button>
      </CardActions>
    </Card>
  );
};

export default ProjectCard; 