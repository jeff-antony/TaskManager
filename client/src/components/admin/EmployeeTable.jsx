import React from 'react';
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Avatar,
  Chip,
  IconButton,
  Tooltip,
  Fade,
} from '@mui/material';
import { Edit, Delete, CheckCircle, Cancel, Work } from '@mui/icons-material';

const EmployeeTable = ({
  employees,
  page,
  rowsPerPage,
  onEdit,
  onDelete,
  getRoleColor,
  getRoleName,
  getRoleIcon,
}) => {
  return (
    <Fade in timeout={800}>
      <Box>
        <TableContainer 
          component={Paper}
          sx={{
            borderRadius: 3,
            boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
            overflow: 'hidden',
          }}
        >
          <Table>
            <TableHead>
              <TableRow sx={{ background: '#4364f7' }}>
                {['Employee', 'Email', 'Password', 'Role', 'Salary', 'Status', 'Actions'].map((header) => (
                  <TableCell
                    key={header}
                    sx={{
                      color: 'white',
                      fontWeight: 700,
                      fontSize: '0.95rem',
                      textAlign: header === 'Actions' ? 'center' : 'left',
                    }}
                  >
                    {header}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {employees.length > 0 ? (
                employees
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((row, index) => (
                    <TableRow
                      key={row.Id}
                      sx={{
                        '&:hover': {
                          backgroundColor: 'rgba(67, 100, 247, 0.04)',
                          transform: 'scale(1.001)',
                        },
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Avatar
                            sx={{
                              width: 40,
                              height: 40,
                              background: `linear-gradient(45deg, ${getRoleColor(row.RoleId)}, ${getRoleColor(row.RoleId)}99)`,
                              fontSize: '0.9rem',
                            }}
                          >
                            {row.FullName?.charAt(0)?.toUpperCase()}
                          </Avatar>
                          <Box>
                            <Typography variant="body1" fontWeight={600}>
                              {row.FullName}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" color="text.secondary">
                          {row.Email}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                          {"•".repeat(8)}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                              <span>{getRoleIcon(row.RoleId)}</span>
                              {getRoleName(row.RoleId)}
                            </Box>
                          }
                          sx={{
                            backgroundColor: `${getRoleColor(row.RoleId)}15`,
                            color: getRoleColor(row.RoleId),
                            fontWeight: 600,
                            borderRadius: 2,
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body1" fontWeight={600} color="success.main">
                          ₹{row.MonthlySalary?.toLocaleString()}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Chip
                            icon={row.IsActive ? <CheckCircle /> : <Cancel />}
                            label={row.IsActive ? "Active" : "Inactive"}
                            color={row.IsActive ? "success" : "default"}
                            variant="outlined"
                            size="small"
                            sx={{ borderRadius: 2 }}
                          />
                          <Chip
                            label={`Status: ${row.Status}`}
                            size="small"
                            sx={{
                              backgroundColor: '#f5f5f5',
                              fontSize: '0.75rem',
                            }}
                          />
                        </Box>
                      </TableCell>
                      <TableCell align="center">
                        <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                          <Tooltip title="Edit Employee">
                            <IconButton
                              onClick={() => onEdit(row)}
                              sx={{
                                color: '#4364f7',
                                '&:hover': {
                                  backgroundColor: 'rgba(67, 100, 247, 0.1)',
                                  transform: 'scale(1.1)',
                                },
                                transition: 'all 0.2s ease',
                              }}
                            >
                              <Edit />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete Employee">
                            <IconButton
                              onClick={() => onDelete(row.Id)}
                              sx={{
                                color: '#f44336',
                                '&:hover': {
                                  backgroundColor: 'rgba(244, 67, 54, 0.1)',
                                  transform: 'scale(1.1)',
                                },
                                transition: 'all 0.2s ease',
                              }}
                            >
                              <Delete />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ py: 8 }}>
                    <Box sx={{ opacity: 0.5 }}>
                      <Work sx={{ fontSize: 60, color: '#ccc', mb: 2 }} />
                      <Typography variant="h6" color="text.secondary">
                        No employees found
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Start by adding your first employee
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Fade>
  );
};

export default EmployeeTable; 