import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Grid,
  InputAdornment,
  Box,
  MenuItem,
} from '@mui/material';

const ProjectForm = ({
  open,
  onClose,
  editId,
  projectName,
  setProjectName,
  description,
  setDescription,
  status,
  setStatus,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  budgetCost,
  setBudgetCost,
  budgetTime,
  setBudgetTime,
  statusOptions,
  getStatusConfig,
  onSave,
}) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          boxShadow: "0 24px 70px rgba(0,0,0,0.22)",
        },
      }}
    >
      <DialogTitle
        sx={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "white",
          fontWeight: 700,
          fontSize: "1.5rem",
          py: 3,
          position: 'relative',
          '&::after': {
            content: '""',
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 1,
            background: 'rgba(255,255,255,0.2)',
          }
        }}
      >
        {editId ? "✏️ Edit Project" : "➕ Create New Project"}
      </DialogTitle>
      <DialogContent sx={{ p: 4, backgroundColor: '#fafafa' }}>
        <Grid container spacing={3} sx={{ mt: 0.5 }}>
          <Grid item xs={12}>
            <TextField
              label="Project Name"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              fullWidth
              variant="outlined"
              sx={{ 
                '& .MuiOutlinedInput-root': { 
                  borderRadius: 2,
                  backgroundColor: 'white'
                } 
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Description"
              multiline
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              fullWidth
              variant="outlined"
              sx={{ 
                '& .MuiOutlinedInput-root': { 
                  borderRadius: 2,
                  backgroundColor: 'white'
                } 
              }}
            />
          </Grid>
          <Grid item xs={12} sm={8}>
            <TextField
              select
              label="Status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              fullWidth
              variant="outlined"
              sx={{ 
                '& .MuiOutlinedInput-root': { 
                  borderRadius: 2,
                  backgroundColor: 'white',
                  minWidth: '300px'
                } 
              }}
            >
              {statusOptions.map((option) => (
                <MenuItem key={option} value={option}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box 
                      sx={{ 
                        width: 12, 
                        height: 12, 
                        borderRadius: '50%', 
                        bgcolor: getStatusConfig(option).color 
                      }} 
                    />
                    {option}
                  </Box>
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Budget Cost"
              type="number"
              value={budgetCost}
              onChange={(e) => setBudgetCost(e.target.value)}
              fullWidth
              variant="outlined"
              InputProps={{
                startAdornment: <InputAdornment position="start">₹</InputAdornment>,
              }}
              sx={{ 
                '& .MuiOutlinedInput-root': { 
                  borderRadius: 2,
                  backgroundColor: 'white'
                } 
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Start Date"
              type="date"
              InputLabelProps={{ shrink: true }}
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              fullWidth
              variant="outlined"
              sx={{ 
                '& .MuiOutlinedInput-root': { 
                  borderRadius: 2,
                  backgroundColor: 'white'
                } 
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="End Date"
              type="date"
              InputLabelProps={{ shrink: true }}
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              fullWidth
              variant="outlined"
              sx={{ 
                '& .MuiOutlinedInput-root': { 
                  borderRadius: 2,
                  backgroundColor: 'white'
                } 
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Budget Time (hours)"
              type="number"
              value={budgetTime}
              onChange={(e) => setBudgetTime(e.target.value)}
              fullWidth
              variant="outlined"
              InputProps={{
                endAdornment: <InputAdornment position="end">hours</InputAdornment>,
              }}
              sx={{ 
                '& .MuiOutlinedInput-root': { 
                  borderRadius: 2,
                  backgroundColor: 'white'
                } 
              }}
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ p: 3, pt: 2, backgroundColor: '#fafafa' }}>
        <Button
          onClick={onClose}
          variant="outlined"
          sx={{
            textTransform: "none",
            fontWeight: 600,
            px: 3,
            py: 1,
            borderRadius: 2,
          }}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={onSave}
          sx={{
            textTransform: "none",
            fontWeight: 600,
            px: 4,
            py: 1,
            borderRadius: 2,
            background: "linear-gradient(45deg, #667eea 30%, #764ba2 90%)",
            boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
            "&:hover": {
              boxShadow: '0 6px 20px rgba(102, 126, 234, 0.6)',
              transform: 'translateY(-2px)',
            },
            transition: 'all 0.2s ease'
          }}
        >
          {editId ? "Update Project" : "Create Project"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ProjectForm; 