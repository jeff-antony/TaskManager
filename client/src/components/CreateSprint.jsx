import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  Alert,
  CircularProgress
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { createSprint, updateSprint } from '../services/sprintService';

const CreateSprint = ({ open, onClose, moduleId, onCreate, sprint }) => {
  const [formData, setFormData] = useState({
    SprintName: '',
    StartDate: null,
    EndDate: null,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (sprint) {
      setFormData({
        SprintName: sprint.SprintName,
        StartDate: new Date(sprint.StartDate),
        EndDate: new Date(sprint.EndDate),
      });
    } else {
      setFormData({
        SprintName: '',
        StartDate: null,
        EndDate: null,
      });
    }
  }, [sprint]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);

      const sprintData = {
        ...formData,
        ModuleId: moduleId,
      };

      let result;
      if (sprint) {
        // Update existing sprint
        result = await updateSprint(sprint.SprintId, {
          ...sprintData,
          ModuleId: sprint.ModuleId // Keep the original ModuleId
        });
        if (result) {
          onCreate({
            SprintId: sprint.SprintId,
            ...sprintData,
            Status: sprint.Status // Keep existing status
          });
        }
      } else {
        // Create new sprint
        result = await createSprint(sprintData);
        if (result && result.sprintId) {
          onCreate({
            SprintId: result.sprintId,
            ...sprintData,
            Status: 0
          });
        }
      }
      onClose();
    } catch (error) {
      setError(error.message || 'Failed to save sprint');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setFormData({
      SprintName: '',
      StartDate: null,
      EndDate: null,
    });
    setError(null);
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>{sprint ? 'Edit Sprint' : 'Create New Sprint'}</DialogTitle>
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
            ) : sprint ? (
              'Update'
            ) : (
              'Create'
            )}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default CreateSprint; 