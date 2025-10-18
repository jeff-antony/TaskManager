import React, { useState, useEffect, useRef } from "react";
import MuiAlert from "@mui/material/Alert";
import LinearProgress from "@mui/material/LinearProgress";
import { keyframes } from "@emotion/react";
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
  IconButton,
  FormControlLabel,
  Checkbox,
  Chip,
  MenuItem,
  Snackbar,
  CircularProgress,
  TablePagination,
  Typography,
  Box,
  Card,
  CardContent,
  Avatar,
  Fade,
  Slide,
  Zoom,
  InputAdornment,
  Tooltip,
  Divider,
} from "@mui/material";
import { 
  IoMdAdd, 
  IoMdPerson, 
  IoMdMail, 
  IoMdLock, 
  IoMdCash,
  IoMdSearch 
} from "react-icons/io";
import { 
  Edit, 
  Delete, 
  PersonAdd,
  Work,
  CheckCircle,
  Cancel,
  Visibility,
  VisibilityOff
} from "@mui/icons-material";
import {
  getEmployees,
  addEmployee,
  updateEmployee,
  deleteEmployee,
} from "../../services/employeeService";
import UsersTableSkeleton from "../../components/admin/UsersTableSkeleton";
import EmployeeTable from '../../components/admin/EmployeeTable';

const roleOptions = [
  { value: 1, label: "Admin", color: "#e91e63", icon: "👑" },
  { value: 2, label: "Developer", color: "#2196f3", icon: "💻" },
  { value: 3, label: "Tester", color: "#4caf50", icon: "💻" },
  { value: 4, label: "Service", color: "#ff9800", icon: "🛠️" },
];

// Enhanced animations
const pulse = keyframes`
  0% {
    opacity: 0.7;
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(67, 100, 247, 0.7);
  }
  70% {
    opacity: 1;
    transform: scale(1.02);
    box-shadow: 0 0 0 10px rgba(67, 100, 247, 0);
  }
  100% {
    opacity: 0.7;
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(67, 100, 247, 0);
  }
`;

const shimmer = keyframes`
  0% {
    background-position: -468px 0;
  }
  100% {
    background-position: 468px 0;
  }
`;

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const Users = () => {
  const [open, setOpen] = useState(false);
  const [employeeName, setEmployeeName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [monthSalary, setMonthSalary] = useState("");
  const [active, setActive] = useState(false);
  const [status, setStatus] = useState("");
  const [employeeList, setEmployeeList] = useState([]);
  const [editId, setEditId] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // Loading state for fetch
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [buffer, setBuffer] = useState(10);
  const progressRef = useRef(() => {});
  
  // Delete confirm dialog
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  
  // Pagination states
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // Toast Message
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");

  useEffect(() => {
    progressRef.current = () => {
      if (progress >= 100) {
        setProgress(100);
        setBuffer(100);
      } else {
        setProgress((oldProgress) => Math.min(oldProgress + 1, 100));
        if (buffer < 100 && progress % 5 === 0) {
          const diff = 1 + Math.random() * 10;
          setBuffer((oldBuffer) => Math.min(oldBuffer + diff, 100));
        }
      }
    };
  });

  useEffect(() => {
    const timer = setInterval(() => {
      progressRef.current();
    }, 20);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2000));
    try {
      const data = await getEmployees();
      setEmployeeList(data);
    } catch (error) {
      showSnackbar("Failed to fetch employees", "error");
    }
    setLoading(false);
    setProgress(100);
    setBuffer(100);
  };

  const handleOpen = () => {
    clearForm();
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    clearForm();
  };

  const clearForm = () => {
    setEmployeeName("");
    setEmail("");
    setPassword("");
    setRole("");
    setMonthSalary("");
    setActive(false);
    setStatus("");
    setEditId(null);
  };

  const showSnackbar = (message, severity = "success") => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setSnackbarOpen(true);
  };

  const handleSave = async () => {
    const payload = {
      Id: editId,
      FullName: employeeName,
      Email: email,
      Password: password,
      RoleId: parseInt(role),
      MonthlySalary: parseFloat(monthSalary),
      IsActive: active ? 1 : 0,
      Status: parseInt(status),
    };

    try {
      const result = editId
        ? await updateEmployee(payload)
        : await addEmployee(payload);
      showSnackbar(
        editId ? "Employee updated successfully! 🎉" : "Employee added successfully! ✨",
        editId ? "info" : "success"
      );
      await fetchEmployees();
      handleClose();
    } catch (error) {
      console.error("Error saving employee:", error);
      showSnackbar("Something went wrong! Please try again.", "error");
    }
  };

  const handleEdit = (employee) => {
    setEmployeeName(employee.FullName || "");
    setEmail(employee.Email || "");
    setPassword(employee.Password || "");
    setRole(employee.RoleId?.toString() || "");
    setMonthSalary(employee.MonthlySalary?.toString() || "");
    setActive(Boolean(employee.IsActive));
    setStatus(employee.Status?.toString() || "");
    setEditId(employee.Id);
    setOpen(true);
  };

  const handleDeleteClick = (id) => {
    setDeleteId(id);
    setConfirmOpen(true);
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteEmployee(deleteId);
      showSnackbar("Employee deleted successfully! 🗑️", "error");
      await fetchEmployees();
    } catch (error) {
      console.error("Error deleting employee:", error);
      showSnackbar("Failed to delete employee", "error");
    }
    setConfirmOpen(false);
    setDeleteId(null);
  };

  const getRoleName = (roleId) => {
    const role = roleOptions.find(r => r.value === roleId);
    return role ? role.label : "Unknown";
  };

  const getRoleColor = (roleId) => {
    const role = roleOptions.find(r => r.value === roleId);
    return role ? role.color : "#757575";
  };

  const getRoleIcon = (roleId) => {
    const role = roleOptions.find(r => r.value === roleId);
    return role ? role.icon : "❓";
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Filter employees based on search term
  const filteredEmployees = employeeList.filter(employee =>
    employee.FullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.Email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    getRoleName(employee.RoleId).toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        TransitionComponent={Slide}
      >
        <MuiAlert
          onClose={() => setSnackbarOpen(false)}
          severity={snackbarSeverity}
          variant="filled"
          sx={{ 
            width: "100%",
            boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
            '& .MuiAlert-icon': {
              fontSize: '1.2rem'
            }
          }}
        >
          {snackbarMessage}
        </MuiAlert>
      </Snackbar>

      {/* Main Content Card */}
      <Card
        sx={{
          maxWidth: 1400,
          margin: '0 auto',
          borderRadius: 4,
          boxShadow: '0 20px 60px rgba(0,0,0,0.1)',
          overflow: 'hidden',
          background: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(20px)',
        }}
      >
        <CardContent sx={{ p: 4 }}>
          {/* Header */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 4,
              pb: 3,
              borderBottom: '2px solid rgba(67, 100, 247, 0.1)',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Avatar
                sx={{
                  width: 60,
                  height: 60,
                  background: 'linear-gradient(45deg, #4364f7 30%, #5c6bc0 90%)',
                  animation: `${pulse} 2s infinite`,
                }}
              >
                <Work sx={{ fontSize: 30 }} />
              </Avatar>
              <Box>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 700,
                    background: 'linear-gradient(45deg, #4364f7 30%, #5c6bc0 90%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    mb: 0.5,
                  }}
                >
                  Employee Management
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Manage your team with style and efficiency
                </Typography>
              </Box>
            </Box>

            <Button
              variant="contained"
              startIcon={<PersonAdd />}
              onClick={handleOpen}
              sx={{
                textTransform: "none",
                borderRadius: 3,
                px: 3,
                py: 1.5,
                fontSize: '1rem',
                fontWeight: 600,
                boxShadow: '0 8px 25px rgba(67, 100, 247, 0.3)',
                background: 'linear-gradient(45deg, #4364f7 30%, #5c6bc0 90%)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 12px 35px rgba(67, 100, 247, 0.4)',
                },
              }}
            >
              Add New Employee
            </Button>
          </Box>

          {/* Search Bar */}
          <Box sx={{ mb: 3 }}>
            <TextField
              fullWidth
              placeholder="Search employees by name, email, or role..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <IoMdSearch style={{ color: '#4364f7', fontSize: '1.2rem' }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 3,
                  background: 'rgba(67, 100, 247, 0.05)',
                  '&:hover .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#4364f7',
                  },
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#4364f7',
                    borderWidth: 2,
                  },
                },
              }}
            />
          </Box>

          {/* Modal Form */}
          <Dialog 
            open={open} 
            onClose={handleClose}
            maxWidth="sm"
            fullWidth
            TransitionComponent={Zoom}
            PaperProps={{
              sx: {
                borderRadius: 4,
                boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
                background: 'linear-gradient(145deg, #ffffff 0%, #f8f9ff 100%)',
              }
            }}
          >
            <DialogTitle
              sx={{
                background: 'linear-gradient(45deg, #4364f7 30%, #5c6bc0 90%)',
                color: 'white',
                textAlign: 'center',
                fontWeight: 700,
                fontSize: '1.3rem',
                py: 3,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
                <PersonAdd />
                {editId ? "Edit Employee" : "Add New Employee"}
              </Box>
            </DialogTitle>
            
            <DialogContent sx={{ p: 4 }}>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 3, mt: 1 }}>
                <TextField
                  label="Employee Name"
                  value={employeeName}
                  onChange={(e) => setEmployeeName(e.target.value)}
                  fullWidth
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <IoMdPerson style={{ color: '#4364f7' }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                />
                
                <TextField
                  label="Email Address"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  fullWidth
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <IoMdMail style={{ color: '#4364f7' }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                />
                
                <TextField
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  fullWidth
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <IoMdLock style={{ color: '#4364f7' }} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                />
                
                <TextField
                  select
                  label="Role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  fullWidth
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                >
                  {roleOptions.map((option) => (
                    <MenuItem key={option.value} value={option.value.toString()}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <span>{option.icon}</span>
                        {option.label}
                      </Box>
                    </MenuItem>
                  ))}
                </TextField>
                
                <TextField
                  label="Monthly Salary"
                  type="number"
                  value={monthSalary}
                  onChange={(e) => setMonthSalary(e.target.value)}
                  fullWidth
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <IoMdCash style={{ color: '#4364f7' }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                />
                
                <Box sx={{ display: 'flex', gap: 3 }}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={Boolean(active)}
                        onChange={(e) => setActive(e.target.checked)}
                        sx={{ color: '#4364f7' }}
                      />
                    }
                    label={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <CheckCircle sx={{ fontSize: '1rem', color: active ? '#4caf50' : '#ccc' }} />
                        Active Status
                      </Box>
                    }
                  />
                  
                  <TextField
                    label="Status Code"
                    type="number"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    sx={{ 
                      flex: 1,
                      '& .MuiOutlinedInput-root': { borderRadius: 2 } 
                    }}
                  />
                </Box>
              </Box>
            </DialogContent>
            
            <DialogActions sx={{ p: 3, gap: 2 }}>
              <Button
                onClick={handleClose}
                variant="outlined"
                sx={{
                  borderRadius: 2,
                  px: 3,
                  textTransform: 'none',
                  fontWeight: 600,
                }}
              >
                Cancel
              </Button>
              <Button
                variant="contained"
                onClick={handleSave}
                sx={{
                  borderRadius: 2,
                  px: 4,
                  textTransform: 'none',
                  fontWeight: 600,
                  background: 'linear-gradient(45deg, #4364f7 30%, #5c6bc0 90%)',
                }}
              >
                {editId ? "Update Employee" : "Save Employee"}
              </Button>
            </DialogActions>
          </Dialog>

          {/* Loading or Table */}
          {loading ? (
            <UsersTableSkeleton />
          ) : (
            <EmployeeTable
              employees={filteredEmployees}
              page={page}
              rowsPerPage={rowsPerPage}
              onEdit={handleEdit}
              onDelete={handleDeleteClick}
              getRoleColor={getRoleColor}
              getRoleName={getRoleName}
              getRoleIcon={getRoleIcon}
            />
          )}

          {/* Enhanced Pagination */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mt: 3,
              p: 2,
              backgroundColor: 'rgba(67, 100, 247, 0.02)',
              borderRadius: 2,
            }}
          >
            <Typography variant="body2" color="text.secondary">
              Showing {Math.min(page * rowsPerPage + 1, filteredEmployees.length)} to{' '}
              {Math.min((page + 1) * rowsPerPage, filteredEmployees.length)} of{' '}
              {filteredEmployees.length} employees
            </Typography>
            <TablePagination
              component="div"
              count={filteredEmployees.length}
              page={page}
              onPageChange={handleChangePage}
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              rowsPerPageOptions={[5, 10, 25, 50]}
              sx={{
                '& .MuiTablePagination-toolbar': {
                  minHeight: 'auto',
                },
              }}
            />
          </Box>
        </CardContent>
      </Card>

      {/* Enhanced Delete Confirmation Dialog */}
      <Dialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        TransitionComponent={Zoom}
        PaperProps={{
          sx: {
            borderRadius: 3,
            boxShadow: '0 20px 60px rgba(244, 67, 54, 0.15)',
          }
        }}
      >
        <DialogTitle
          sx={{
            background: 'linear-gradient(45deg, #f44336 30%, #e57373 90%)',
            color: 'white',
            textAlign: 'center',
            fontWeight: 600,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
            <Delete />
            Confirm Deletion
          </Box>
        </DialogTitle>
        <DialogContent sx={{ textAlign: 'center', py: 4 }}>
          <Cancel sx={{ fontSize: 60, color: '#f44336', mb: 2 }} />
          <Typography variant="h6" gutterBottom>
            Are you sure you want to delete this employee?
          </Typography>
          <Typography variant="body2" color="text.secondary">
            This action cannot be undone. All employee data will be permanently removed.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 3, gap: 2, justifyContent: 'center' }}>
          <Button
            onClick={() => setConfirmOpen(false)}
            variant="outlined"
            sx={{
              borderRadius: 2,
              px: 3,
              textTransform: 'none',
              fontWeight: 600,
            }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            color="error"
            onClick={confirmDelete}
            sx={{
              borderRadius: 2,
              px: 4,
              textTransform: 'none',
              fontWeight: 600,
              background: 'linear-gradient(45deg, #f44336 30%, #e57373 90%)',
            }}
          >
            Delete Employee
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default Users;