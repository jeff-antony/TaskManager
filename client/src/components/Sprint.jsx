import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
  Paper,
  IconButton,
  Grid,
  Alert,
  Snackbar,
  CircularProgress
} from '@mui/material';
import { Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { getModuleSprints, createSprint, updateSprint, deleteSprint } from '../services/sprintService';

const Sprint = ({ moduleId }) => {
  const [sprints, setSprints] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingSprint, setEditingSprint] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    SprintName: '',
    StartDate: null,
    EndDate: null,
  });

  useEffect(() => {
    fetchSprints();
  }, [moduleId]);

  const fetchSprints = async () => {
    try {
      setLoading(true);
      const data = await getModuleSprints(moduleId);
      setSprints(data);
    } catch (error) {
      setError(error.message || 'Failed to fetch sprints');
    } finally {
      setLoading(false);
    }
  };

  const handleOpen = (sprint = null) => {
    if (sprint) {
      setEditingSprint(sprint);
      setFormData({
        SprintName: sprint.SprintName,
        StartDate: new Date(sprint.StartDate),
        EndDate: new Date(sprint.EndDate),
      });
    } else {
      setEditingSprint(null);
      setFormData({
        SprintName: '',
        StartDate: null,
        EndDate: null,
      });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingSprint(null);
    setFormData({
      SprintName: '',
      StartDate: null,
      EndDate: null,
    });
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);

      if (editingSprint) {
        await updateSprint(editingSprint.SprintId, {
          ...formData,
          ModuleId: moduleId,
        });
        setSuccess('Sprint updated successfully');
      } else {
        await createSprint({
          ...formData,
          ModuleId: moduleId,
        });
        setSuccess('Sprint created successfully');
      }
      handleClose();
      fetchSprints();
    } catch (error) {
      setError(error.message || 'Failed to save sprint');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (sprintId) => {
    if (window.confirm('Are you sure you want to delete this sprint?')) {
      try {
        setLoading(true);
        await deleteSprint(sprintId);
        setSuccess('Sprint deleted successfully');
        fetchSprints();
      } catch (error) {
        setError(error.message || 'Failed to delete sprint');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleCloseSnackbar = () => {
    setError(null);
    setSuccess(false);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="h6">Sprints</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpen()}
          disabled={loading}
        >
          Add Sprint
        </Button>
      </Box>

      {loading && !open && (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 2 }}>
          <CircularProgress />
        </Box>
      )}

      <Grid container spacing={2}>
        {sprints.map((sprint) => (
          <Grid item xs={12} md={6} lg={4} key={sprint.SprintId}>
            <Paper sx={{ p: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="h6">{sprint.SprintName}</Typography>
                <Box>
                  <IconButton 
                    onClick={() => handleOpen(sprint)} 
                    size="small"
                    disabled={loading}
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton 
                    onClick={() => handleDelete(sprint.SprintId)} 
                    size="small"
                    disabled={loading}
                  >
                    <DeleteIcon />
                  </IconButton>
                </Box>
              </Box>
              <Typography variant="body2" color="text.secondary">
                {new Date(sprint.StartDate).toLocaleDateString()} - {new Date(sprint.EndDate).toLocaleDateString()}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingSprint ? 'Edit Sprint' : 'Add New Sprint'}
        </DialogTitle>
        <form onSubmit={handleSubmit}>
          <DialogContent>
            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}
            <TextField
              fullWidth
              label="Sprint Name"
              value={formData.SprintName}
              onChange={(e) => setFormData({ ...formData, SprintName: e.target.value })}
              margin="normal"
              required
              disabled={loading}
            />
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <Box sx={{ mt: 2, mb: 2 }}>
                <DatePicker
                  label="Start Date"
                  value={formData.StartDate}
                  onChange={(date) => setFormData({ ...formData, StartDate: date })}
                  renderInput={(params) => (
                    <TextField {...params} fullWidth required disabled={loading} />
                  )}
                />
              </Box>
              <Box sx={{ mt: 2, mb: 2 }}>
                <DatePicker
                  label="End Date"
                  value={formData.EndDate}
                  onChange={(date) => setFormData({ ...formData, EndDate: date })}
                  renderInput={(params) => (
                    <TextField {...params} fullWidth required disabled={loading} />
                  )}
                />
              </Box>
            </LocalizationProvider>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose} disabled={loading}>
              Cancel
            </Button>
            <Button 
              type="submit" 
              variant="contained"
              disabled={loading || !formData.SprintName || !formData.StartDate || !formData.EndDate}
            >
              {loading ? (
                <CircularProgress size={24} />
              ) : editingSprint ? (
                'Update'
              ) : (
                'Create'
              )}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Error Snackbar */}
      <Snackbar 
        open={!!error} 
        autoHideDuration={6000} 
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity="error" sx={{ width: '100%' }}>
          {error}
        </Alert>
      </Snackbar>

      {/* Success Snackbar */}
      <Snackbar 
        open={!!success} 
        autoHideDuration={6000} 
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity="success" sx={{ width: '100%' }}>
          {success}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Sprint; 