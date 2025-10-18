import React from 'react';
import { Paper, Typography, Box, Button, Avatar, Fade } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';

const ProjectEmpty = ({ projects, onAddClick }) => {
  return (
    <Fade in timeout={600}>
      <Paper
        elevation={0}
        sx={{
          textAlign: "center",
          py: 8,
          px: 4,
          backgroundColor: "grey.50",
          borderRadius: 3,
          border: "2px dashed",
          borderColor: "grey.300",
        }}
      >
        <Box sx={{ mb: 3 }}>
          <Avatar sx={{ 
            width: 80, 
            height: 80, 
            bgcolor: 'primary.main', 
            mx: 'auto',
            mb: 2
          }}>
            <AddIcon sx={{ fontSize: 40 }} />
          </Avatar>
        </Box>
        <Typography variant="h5" sx={{ color: "text.primary", mb: 2, fontWeight: 600 }}>
          {projects.length === 0 ? "No projects yet" : "No projects found"}
        </Typography>
        <Typography variant="body1" sx={{ color: "text.secondary", mb: 4, maxWidth: 400, mx: 'auto' }}>
          {projects.length === 0 
            ? "Get started by creating your first project and begin organizing your work"
            : "Try adjusting your search or filter criteria"
          }
        </Typography>
        {projects.length === 0 && (
          <Button
            variant="contained"
            size="large"
            startIcon={<AddIcon />}
            onClick={onAddClick}
            sx={{ 
              textTransform: "none",
              px: 4,
              py: 1.5,
              borderRadius: 2,
              background: "linear-gradient(45deg, #667eea 30%, #764ba2 90%)",
            }}
          >
            Create Your First Project
          </Button>
        )}
      </Paper>
    </Fade>
  );
};

export default ProjectEmpty; 