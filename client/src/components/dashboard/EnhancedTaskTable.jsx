import React, { memo, useState, useMemo, useCallback } from 'react';
import PropTypes from 'prop-types';
import { 
  Box, 
  Typography, 
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Paper,
  Card,
  CardContent,
  TextField,
  Stack,
  Grid,
  useTheme,
  alpha,
  TablePagination,
  IconButton,
  MenuItem
} from "@mui/material";
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import {
  FilterList as FilterIcon,
  Star as StarIcon,
} from "@mui/icons-material";

const ROW_HEIGHT = 53;
const WINDOW_SIZE = 10;

const EnhancedTaskTable = memo(({ tasks = [] }) => {
  const theme = useTheme();
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [scrollTop, setScrollTop] = useState(0);

  // Memoize filter handlers
  const handleStartDateChange = useCallback((newValue) => {
    setStartDate(newValue);
    setPage(0);
  }, []);

  const handleEndDateChange = useCallback((newValue) => {
    setEndDate(newValue);
    setPage(0);
  }, []);

  const handleStatusFilterChange = useCallback((event) => {
    setStatusFilter(event.target.value);
    setPage(0);
  }, []);

  // Memoize pagination handlers
  const handleChangePage = useCallback((event, newPage) => {
    setPage(newPage);
  }, []);

  const handleChangeRowsPerPage = useCallback((event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  }, []);

  // Memoize scroll handler
  const handleScroll = useCallback((event) => {
    setScrollTop(event.target.scrollTop);
  }, []);

  // Filter tasks based on date and status
  const filteredTasks = useMemo(() => {
    const validTasks = Array.isArray(tasks) ? tasks : [];
    
    return validTasks.filter(task => {
      if (!task) return false;
      
      const taskDate = new Date(task.CreatedDate);
      const dateFilter = (startDate && endDate) ? (taskDate >= startDate && taskDate <= endDate) :
                        startDate ? (taskDate >= startDate) :
                        endDate ? (taskDate <= endDate) : true;
      
      const statusMatch = statusFilter === 'all' ? true :
                         statusFilter === 'completed' ? task.StatusId === 2 :
                         statusFilter === 'in-progress' ? task.StatusId === 1 :
                         statusFilter === 'todo' ? task.StatusId === 3 : true;

      return dateFilter && statusMatch;
    });
  }, [tasks, startDate, endDate, statusFilter]);

  // Get paginated tasks
  const paginatedTasks = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredTasks.slice(start, start + rowsPerPage);
  }, [filteredTasks, page, rowsPerPage]);

  // Calculate visible range
  const visibleTasks = useMemo(() => {
    const startIndex = Math.floor(scrollTop / ROW_HEIGHT);
    return paginatedTasks.slice(
      startIndex,
      Math.min(startIndex + WINDOW_SIZE, paginatedTasks.length)
    );
  }, [paginatedTasks, scrollTop]);

  // Memoize status config
  const getStatusConfig = useCallback((statusId) => {
    switch (statusId) {
      case 1: return { color: '#FF9800', bg: '#FFF3E0', label: 'In Progress' };
      case 2: return { color: '#4CAF50', bg: '#E8F5E8', label: 'Completed' };
      case 3: return { color: '#2196F3', bg: '#E3F2FD', label: 'To Do' };
      default: return { color: '#757575', bg: '#F5F5F5', label: 'Unknown' };
    }
  }, []);

  // Memoize card styles
  const cardStyles = useMemo(() => ({
    mb: 3, 
    borderRadius: 3,
    boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
    border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`
  }), [theme.palette.primary.main]);

  // Memoize table styles
  const tableStyles = useMemo(() => ({
    borderRadius: 3,
    boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
    overflow: 'hidden'
  }), []);

  return (
    <Box>
      {/* Filter Section */}
      <Card sx={cardStyles}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <Avatar sx={{ bgcolor: theme.palette.primary.main, mr: 2 }}>
              <FilterIcon />
            </Avatar>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Filter & Search Tasks
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Refine your task view with advanced filters
              </Typography>
            </Box>
          </Box>
          
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} sm={6} md={3}>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DatePicker
                  label="Start Date"
                  value={startDate}
                  onChange={handleStartDateChange}
                  renderInput={(params) => 
                    <TextField 
                      {...params} 
                      fullWidth 
                      size="small"
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2
                        }
                      }}
                    />
                  }
                />
              </LocalizationProvider>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DatePicker
                  label="End Date"
                  value={endDate}
                  onChange={handleEndDateChange}
                  renderInput={(params) => 
                    <TextField 
                      {...params} 
                      fullWidth 
                      size="small"
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2
                        }
                      }}
                    />
                  }
                />
              </LocalizationProvider>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                select
                label="Status Filter"
                value={statusFilter}
                onChange={handleStatusFilterChange}
                fullWidth
                size="small"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2
                  }
                }}
              >
                <MenuItem value="all">All Status</MenuItem>
                <MenuItem value="completed">Completed</MenuItem>
                <MenuItem value="in-progress">In Progress</MenuItem>
                <MenuItem value="todo">To Do</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Paper 
                sx={{ 
                  p: 2, 
                  textAlign: 'center', 
                  bgcolor: theme.palette.primary.main,
                  color: 'white',
                  borderRadius: 2
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  {filteredTasks.length}
                </Typography>
                <Typography variant="caption">
                  Tasks Found
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Virtualized Table */}
      <Card sx={tableStyles}>
        <TableContainer 
          sx={{ height: 400, overflow: 'auto' }}
          onScroll={handleScroll}
        >
          <Table stickyHeader>
            <TableHead>
              <TableRow sx={{ bgcolor: alpha(theme.palette.primary.main, 0.05) }}>
                {['Task Title', 'Priority', 'Assigned To', 'Created Date', 'Status'].map((header) => (
                  <TableCell 
                    key={header}
                    sx={{ 
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      fontSize: '0.75rem',
                      letterSpacing: '0.5px',
                      color: theme.palette.primary.main,
                      py: 2
                    }}
                  >
                    {header}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              <tr>
                <td style={{ height: `${paginatedTasks.length * ROW_HEIGHT}px` }}>
                  <div style={{ position: 'relative', height: '100%' }}>
                    {visibleTasks.map((task, index) => {
                      if (!task) return null;
                      
                      const statusConfig = getStatusConfig(task.StatusId);
                      const startIndex = Math.floor(scrollTop / ROW_HEIGHT);
                      
                      return (
                        <TableRow
                          key={task.TaskId}
                          sx={{ 
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            transform: `translateY(${(startIndex + index) * ROW_HEIGHT}px)`,
                            '&:nth-of-type(odd)': { bgcolor: alpha(theme.palette.primary.main, 0.02) },
                            '&:hover': { 
                              bgcolor: alpha(theme.palette.primary.main, 0.05),
                              transform: `translateY(${(startIndex + index) * ROW_HEIGHT}px) scale(1.001)`,
                              transition: 'all 0.2s ease'
                            },
                            cursor: 'pointer'
                          }}
                        >
                          <TableCell>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <Avatar 
                                sx={{ 
                                  width: 32, 
                                  height: 32, 
                                  mr: 2, 
                                  bgcolor: theme.palette.primary.main,
                                  fontSize: '0.75rem'
                                }}
                              >
                                {task.TaskTitle?.charAt(0) || '?'}
                              </Avatar>
                              <Box>
                                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                  {task.TaskTitle || 'Untitled Task'}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  ID: {task.TaskId || 'N/A'}
                                </Typography>
                              </Box>
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={task.Priority || 'Normal'}
                              size="small"
                              icon={task.Priority === 'High' ? <StarIcon /> : undefined}
                              sx={{
                                bgcolor: task.Priority === 'High' ? '#ffebee' : 
                                        task.Priority === 'Medium' ? '#fff3e0' : '#e8f5e8',
                                color: task.Priority === 'High' ? '#d32f2f' : 
                                      task.Priority === 'Medium' ? '#f57c00' : '#2e7d32',
                                fontWeight: 600,
                                borderRadius: 2
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <Avatar sx={{ width: 24, height: 24, mr: 1, fontSize: '0.7rem' }}>
                                {task.AssignedToName?.charAt(0) || '?'}
                              </Avatar>
                              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                {task.AssignedToName || 'Unassigned'}
                              </Typography>
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" color="text.secondary">
                              {task.CreatedDate ? new Date(task.CreatedDate).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric'
                              }) : 'N/A'}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={statusConfig.label}
                              size="small"
                              sx={{
                                bgcolor: statusConfig.bg,
                                color: statusConfig.color,
                                fontWeight: 600,
                                borderRadius: 2,
                                border: `1px solid ${alpha(statusConfig.color, 0.2)}`
                              }}
                            />
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </div>
                </td>
              </tr>
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          component="div"
          count={filteredTasks.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={[5, 10, 25, 50]}
          sx={{
            borderTop: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
            '.MuiTablePagination-select': {
              borderRadius: 2
            }
          }}
        />
      </Card>
    </Box>
  );
});

EnhancedTaskTable.propTypes = {
  tasks: PropTypes.arrayOf(
    PropTypes.shape({
      TaskId: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
      TaskTitle: PropTypes.string,
      Priority: PropTypes.string,
      AssignedToName: PropTypes.string,
      CreatedDate: PropTypes.string,
      StatusId: PropTypes.number
    })
  )
};

EnhancedTaskTable.displayName = 'EnhancedTaskTable';

export default EnhancedTaskTable; 