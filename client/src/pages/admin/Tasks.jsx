import React, { useState } from 'react';
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton
} from '@mui/material';
import { IoMdAdd } from 'react-icons/io';
import { Edit, Delete } from '@mui/icons-material';

const Task = ({ sprintId, employees = [] }) => {
  const [open, setOpen] = useState(false);
  const [employeeName, setEmployeeName] = useState('');
  const [task, setTask] = useState('');
  const [date, setDate] = useState('');
  const [taskList, setTaskList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleOpen = () => {
    setOpen(true);
    setEditIndex(null);
    setEmployeeName('');
    setTask('');
    setDate('');
  };

  const handleClose = () => {
    setOpen(false);
    setEmployeeName('');
    setTask('');
    setDate('');
    setEditIndex(null);
  };

  const handleSave = () => {
    const newTask = { employeeName, task, date };

    if (editIndex !== null) {
      const updatedList = [...taskList];
      updatedList[editIndex] = newTask;
      setTaskList(updatedList);
    } else {
      setTaskList([...taskList, newTask]);
    }

    handleClose();
  };

  const handleEdit = (index) => {
    const item = taskList[index];
    setEmployeeName(item.employeeName);
    setTask(item.task);
    setDate(item.date);
    setEditIndex(index);
    setOpen(true);
  };

  const handleDelete = (index) => {
    const updatedList = taskList.filter((_, i) => i !== index);
    setTaskList(updatedList);
  };

  return (
    <div style={{ width: '100%', padding: '24px' }}>
      {/* Header with Create Button */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '600' }}>Tasks</h2>
        <Button
          variant="contained"
          startIcon={<IoMdAdd />}
          onClick={handleOpen}
          sx={{ textTransform: 'none' }}
        >
          Create
        </Button>
      </div>

      {/* Modal Form */}
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>{editIndex !== null ? 'Edit Task' : 'Create Task'}</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 400 }}>
          <TextField
            label="Employee Name"
            value={employeeName}
            onChange={(e) => setEmployeeName(e.target.value)}
            fullWidth
          />
          <TextField
            label="Task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            fullWidth
          />
          <TextField
            type="date"
            label="Date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            fullWidth
            InputLabelProps={{ shrink: true }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>
            {editIndex !== null ? 'Update' : 'Save'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Task Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>Employee Name</strong></TableCell>
              <TableCell><strong>Task</strong></TableCell>
              <TableCell><strong>Date</strong></TableCell>
              <TableCell align="center"><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {taskList.map((row, index) => (
              <TableRow key={index}>
                <TableCell>{row.employeeName}</TableCell>
                <TableCell>{row.task}</TableCell>
                <TableCell>{row.date}</TableCell>
                <TableCell align="center">
                  <IconButton color="primary" onClick={() => handleEdit(index)}>
                    <Edit />
                  </IconButton>
                  <IconButton color="error" onClick={() => handleDelete(index)}>
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
            {taskList.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  No tasks found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default Task;
