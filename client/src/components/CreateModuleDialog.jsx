import React from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField
} from '@mui/material';

const CreateModuleDialog = ({ open, onClose, onSave, formData, setFormData, isEditing }) => {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{isEditing ? 'Edit Module' : 'Create Module'}</DialogTitle>
      <DialogContent>
        <TextField
          label="Module Name"
          fullWidth
          value={formData.ModuleName}
          onChange={(e) => setFormData({ ...formData, ModuleName: e.target.value })}
          margin="normal"
        />
        <TextField
          label="Description"
          fullWidth
          multiline
          rows={3}
          value={formData.Description}
          onChange={(e) => setFormData({ ...formData, Description: e.target.value })}
          margin="normal"
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={onSave} variant="contained">
          {isEditing ? 'Update' : 'Create'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CreateModuleDialog;
