import { Box, Typography, Container, Paper } from "@mui/material";
import { useSelector } from "react-redux";
import { useState, useEffect } from "react";
import EmployeePageSkeleton from "../../components/employee/EmployeePageSkeleton";

const EmployeePage = () => {
  const { user } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading delay
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const getRoleName = (roleId) => {
    switch (roleId) {
      case 2:
        return "Developer";
      case 3:
        return "Operation";
      default:
        return "Employee";
    }
  };

  if (loading) {
    return <EmployeePageSkeleton />;
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Paper elevation={3} sx={{ p: 3 }}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" component="h1" gutterBottom>
            Welcome, {user?.fullName}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Employee Dashboard
          </Typography>
        </Box>

        <Box sx={{ display: 'grid', gap: 3 }}>
          {/* Stats Cards */}
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 3 }}>
            <Paper elevation={2} sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                Total Tasks
              </Typography>
              <Typography variant="h4" color="primary">
                12
              </Typography>
            </Paper>
            <Paper elevation={2} sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                In Progress
              </Typography>
              <Typography variant="h4" color="primary">
                5
              </Typography>
            </Paper>
            <Paper elevation={2} sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                Completed
              </Typography>
              <Typography variant="h4" color="success.main">
                7
              </Typography>
            </Paper>
          </Box>

          <Paper elevation={2} sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              My Profile
            </Typography>
            <Typography variant="body2">
              Email: {user?.email}
            </Typography>
            <Typography variant="body2">
              Role: {getRoleName(user?.roleId)}
            </Typography>
          </Paper>
        </Box>
      </Paper>
    </Container>
  );
};

export default EmployeePage;