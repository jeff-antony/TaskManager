import Login from "./pages/Login.jsx";
import {
  Routes,
  Route,
  Navigate,
  Outlet,
  useLocation,
} from "react-router-dom";
import Dashboard from "./pages/admin/Dashboard.jsx";
import Users from "./pages/admin/Users.jsx";
import { Toaster } from "sonner";
import { useSelector, useDispatch } from "react-redux";
import { useState, useEffect, useMemo, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "./redux/authSlice.js";
import React from "react";
import './App.css';

// Material UI imports
import { 
  Box, 
  CssBaseline, 
  Drawer, 
  AppBar, 
  Toolbar, 
  Typography, 
  Divider, 
  List, 
  ListItem, 
  ListItemButton, 
  ListItemIcon, 
  ListItemText,
  IconButton,
  Avatar,
  Menu,
  MenuItem,
  useTheme,
  useMediaQuery,
  InputBase,
  Badge,
  Button,
  Chip,
  Tooltip,
  Collapse,
  Paper,
  Fade,
  Zoom
} from "@mui/material";

// Material UI Icons
import {
  Dashboard as DashboardIcon,
  Assignment as TaskIcon,
  People as TeamIcon,
  Menu as MenuIcon,
  NotificationsOutlined as NotificationIcon,
  CheckCircleOutline as CompletedIcon,
  TrendingUp as InProgressIcon,
  AccessTime as TodoIcon,
  Logout as LogoutIcon,
  AccountCircle as AccountIcon,
  Settings as SettingsIcon,
  Search as SearchIcon,
  ExpandLess,
  ExpandMore,
  Close as CloseIcon,
  LightMode,
  DarkMode,
  Home as HomeIcon,
} from "@mui/icons-material";
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import { getInitials } from "./utils/index.js";

import Project from "./pages/admin/Project.jsx";
import ProjectDetails from "./pages/admin/ProjectDetails.jsx";
import EmployeePage from "./pages/employee/EmployeePage.jsx";
import EmployeeTaskPage from "./pages/employee/EmployeeTaskPage.jsx";

// Enhanced Sidebar component
const Sidebar = React.memo(({ mobileOpen, setMobileOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [hoveredItem, setHoveredItem] = useState(null);
  
  const drawerWidth = 260;
  
  const menuItems = useMemo(() => [
    { text: "Dashboard", icon: <DashboardIcon />, path: "/dashboard", color: "#4f46e5" },
    { text: "Team", icon: <TeamIcon />, path: "/team", color: "#059669" },
    { text: "Projects", icon: <AccountTreeIcon />, path: "/project", color: "#dc2626" },
  ], []);

  const handleNavigation = useCallback((path) => {
    navigate(path);
    if (isMobile) setMobileOpen(false);
  }, [navigate, isMobile, setMobileOpen]);

  const drawerContent = (
    <Box className="sidebar-container">
      {/* Logo Section */}
      <Box className="sidebar-header">
        <Box className="logo-container">
          <Avatar className="logo-avatar">
            <DashboardIcon />
          </Avatar>
          <Box>
            <Typography variant="h6" className="logo-text">
              Task Manager
            </Typography>
            <Typography variant="caption" className="logo-subtitle">
              Project Management
            </Typography>
          </Box>
        </Box>
        {isMobile && (
          <IconButton 
            onClick={() => setMobileOpen(false)}
            className="close-button"
          >
            <CloseIcon />
          </IconButton>
        )}
      </Box>

      <Divider className="sidebar-divider" />

      {/* Navigation Menu */}
      <List className="sidebar-menu">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path || 
                          location.pathname.startsWith(item.path + '/');
          
          return (
            <ListItem disablePadding className="menu-item" key={item.text}>
              <Tooltip title={item.text} placement="right" arrow>
                <ListItemButton 
                  onClick={() => handleNavigation(item.path)}
                  className={`menu-button ${isActive ? 'active' : ''}`}
                  onMouseEnter={() => setHoveredItem(item.text)}
                  onMouseLeave={() => setHoveredItem(null)}
                  sx={{
                    '&::before': {
                      backgroundColor: item.color,
                    }
                  }}
                >
                  <ListItemIcon className="menu-icon">
                    <Box 
                      className="icon-wrapper"
                      sx={{ backgroundColor: isActive ? item.color : 'transparent' }}
                    >
                      {item.icon}
                    </Box>
                  </ListItemIcon>
                  <ListItemText 
                    primary={item.text} 
                    className="menu-text"
                  />
                  {hoveredItem === item.text && (
                    <Box className="hover-indicator" />
                  )}
                </ListItemButton>
              </Tooltip>
            </ListItem>
          );
        })}
      </List>

      {/* Status Card */}
      <Box className="status-card">
        <Paper className="status-paper">
          <Typography variant="subtitle2" className="status-title">
            System Status
          </Typography>
          <Box className="status-items">
            <Chip label="Online" size="small" className="status-chip online" />
            <Chip label="4 Active" size="small" className="status-chip active" />
          </Box>
        </Paper>
      </Box>
    </Box>
  );

  return (
    <>
      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { 
            width: drawerWidth,
            boxSizing: 'border-box',
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Desktop Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', md: 'block' },
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': { 
            width: drawerWidth, 
            boxSizing: 'border-box',
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
});

Sidebar.displayName = 'Sidebar';

// Enhanced Admin Navbar component
function AdminNavbar({ mobileOpen, setMobileOpen }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const [notificationAnchor, setNotificationAnchor] = useState(null);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleNotificationClick = (event) => {
    setNotificationAnchor(event.currentTarget);
  };

  const handleNotificationClose = () => {
    setNotificationAnchor(null);
  };

  const handleLogout = () => {
    dispatch(logout());
    handleClose();
    navigate("/log-in");
  };

  return (
    <AppBar position="fixed" className="admin-navbar">
      <Toolbar className="navbar-toolbar">
        {isMobile && (
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="menu-toggle"
          >
            <MenuIcon />
          </IconButton>
        )}

        <Typography variant="h6" noWrap component="div" className="navbar-title">
          Task Manager Pro
        </Typography>

        <Box className="navbar-actions">
          {/* Search Bar */}
          <Box className="search-container">
            <SearchIcon className="search-icon" />
            <InputBase
              placeholder="Search projects, tasks..."
              className="search-input"
            />
          </Box>

          {/* Notifications */}
          <Tooltip title="Notifications" arrow>
            <IconButton
              size="large"
              color="inherit"
              onClick={handleNotificationClick}
              className="notification-button"
            >
              <Badge badgeContent={3} color="error" className="notification-badge">
                <NotificationIcon />
              </Badge>
            </IconButton>
          </Tooltip>

          {/* Profile Menu */}
          <Tooltip title="Profile" arrow>
            <IconButton
              size="large"
              onClick={handleMenu}
              className="profile-button"
            >
              <Avatar className="profile-avatar">
                {user?.fullName?.charAt(0) || 'U'}
              </Avatar>
            </IconButton>
          </Tooltip>
        </Box>

        {/* Notification Menu */}
        <Menu
          anchorEl={notificationAnchor}
          open={Boolean(notificationAnchor)}
          onClose={handleNotificationClose}
          className="notification-menu"
        >
          <MenuItem className="notification-item">
            <Box className="notification-content">
              <Typography variant="subtitle2">New task assigned</Typography>
              <Typography variant="caption" color="textSecondary">2 minutes ago</Typography>
            </Box>
          </MenuItem>
          <MenuItem className="notification-item">
            <Box className="notification-content">
              <Typography variant="subtitle2">Project deadline approaching</Typography>
              <Typography variant="caption" color="textSecondary">1 hour ago</Typography>
            </Box>
          </MenuItem>
        </Menu>

        {/* Profile Menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleClose}
          className="profile-menu"
        >
          <MenuItem onClick={handleClose} className="profile-menu-item">
            <ListItemIcon>
              <AccountIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>My Profile</ListItemText>
          </MenuItem>
          <MenuItem onClick={handleClose} className="profile-menu-item">
            <ListItemIcon>
              <SettingsIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Settings</ListItemText>
          </MenuItem>
          <Divider />
          <MenuItem onClick={handleLogout} className="profile-menu-item logout">
            <ListItemIcon>
              <LogoutIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Logout</ListItemText>
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
}

// Enhanced Employee Navbar component
function EmployeeNavbar() {
  const [anchorEl, setAnchorEl] = useState(null);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  
  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    dispatch(logout());
    handleClose();
    navigate("/log-in");
  };

  const navItems = [
    { text: "Home", path: "/employee", icon: <HomeIcon /> },
    { text: "My Tasks", path: "/employee/tasks", icon: <TaskIcon /> }
  ];

  return (
    <AppBar position="fixed" className="employee-navbar">
      <Toolbar className="employee-toolbar">
        <Box className="employee-brand">
          <Avatar className="employee-logo">
            <TaskIcon />
          </Avatar>
          <Typography variant="h6" noWrap component="div" className="employee-title">
            Task Manager - Employee
          </Typography>
        </Box>
        
        <Box className="employee-nav">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Button
                key={item.text}
                onClick={() => navigate(item.path)}
                startIcon={item.icon}
                className={`nav-button ${isActive ? 'active' : ''}`}
              >
                {item.text}
              </Button>
            );
          })}
        </Box>

        <Box className="employee-actions">
          <Tooltip title="Notifications" arrow>
            <IconButton color="inherit" className="employee-notification">
              <Badge badgeContent={2} color="error">
                <NotificationIcon />
              </Badge>
            </IconButton>
          </Tooltip>

          <Tooltip title="Profile" arrow>
            <IconButton onClick={handleMenu} className="employee-profile">
              <Avatar className="employee-avatar">
                {user?.fullName?.charAt(0) || 'U'}
              </Avatar>
            </IconButton>
          </Tooltip>
        </Box>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleClose}
          className="employee-menu"
        >
          <MenuItem onClick={handleClose} className="employee-menu-item">
            <ListItemIcon>
              <AccountIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>My Profile</ListItemText>
          </MenuItem>
          <Divider />
          <MenuItem onClick={handleLogout} className="employee-menu-item logout">
            <ListItemIcon>
              <LogoutIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Logout</ListItemText>
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
}

function Layout() {
  const { user } = useSelector((state) => state.auth);
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  
  if (!user) {
    return <Navigate to="/log-in" state={{ from: location }} replace />;
  }

  // Show different layouts based on role
  if (user.roleId === 1) {
    return (
      <Box className="admin-layout">
        <CssBaseline />
        <AdminNavbar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
        <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
        <Box component="main" className="main-content admin-main">
          <Fade in={true} timeout={500}>
            <Box>
              <Outlet />
            </Box>
          </Fade>
        </Box>
      </Box>
    );
  }

  // Employee layout (simpler, without sidebar)
  return (
    <Box className="employee-layout">
      <CssBaseline />
      <EmployeeNavbar />
      <Box component="main" className="main-content employee-main">
        <Fade in={true} timeout={500}>
          <Box>
            <Outlet />
          </Box>
        </Fade>
      </Box>
    </Box>
  );
}

function EmployeeLayout() {
  const { user } = useSelector((state) => state.auth);
  const location = useLocation();
  
  if (!user) {
    return <Navigate to="/log-in" state={{ from: location }} replace />;
  }

  // Redirect to login if user is admin trying to access employee pages
  if (user.roleId === 1) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <Box className="employee-layout">
      <CssBaseline />
      <EmployeeNavbar />
      <Box component="main" className="main-content employee-main">
        <Fade in={true} timeout={500}>
          <Box>
            <Outlet />
          </Box>
        </Fade>
      </Box>
    </Box>
  );
}

function App() {
  useEffect(() => {
    // Add smooth scrolling behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <Box className="app-container">
      <Routes>
        {/* Admin Routes */}
        <Route element={<Layout />}>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/team" element={<Users />} />
          <Route path="/project" element={<Project />} />
          <Route path="/project/:id" element={<ProjectDetails />} />
        </Route>

        {/* Employee Routes */}
        <Route element={<EmployeeLayout />}>
          <Route path="/employee" element={<EmployeePage />} />
          <Route path="/employee/tasks" element={<EmployeeTaskPage />} />
        </Route>

        <Route path="/log-in" element={<Login />} />
      </Routes>
      <Toaster 
        richColors 
        position="top-right"
        toastOptions={{
          className: 'custom-toast',
          duration: 4000,
        }}
      />
    </Box>
  );
}

export default App;