import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  CssBaseline,
  Paper,
  Link,
  Grid,
  useTheme,
  useMediaQuery,
  InputAdornment,
  IconButton,
  Alert,
  CircularProgress,
} from "@mui/material";
import { Visibility, VisibilityOff, Email, Lock } from "@mui/icons-material";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setCredentials } from "../redux/authSlice";
import { useLoginMutation } from "../redux/api/authApiSlice";
import { toast } from "sonner";

const Login = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const [login] = useLoginMutation();

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  const validateForm = () => {
    let valid = true;
    const newErrors = { email: "", password: "" };

    if (!formData.email) {
      newErrors.email = "Email Address is required!";
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email format is invalid";
      valid = false;
    }

    if (!formData.password) {
      newErrors.password = "Password is required!";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await login({ email: formData.email, password: formData.password }).unwrap();
      
      // Show welcome message immediately
      toast.success(`Welcome, ${res.fullName || 'User'}!`);
      
      // Then dispatch and navigate
      dispatch(setCredentials({ ...res }));
      
      // Redirect based on role
      if (res.roleId === 1) {
        navigate("/dashboard");
      } else {
        navigate("/employee");
      }
    } catch (err) {
      toast.error(err?.data?.message || err.error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      // Redirect based on role
      if (user.roleId === 1) {
        navigate("/dashboard");
      } else {
        navigate("/employee");
      }
    }
  }, [user, navigate]);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        bgcolor: (theme) =>
          theme.palette.mode === "light" ? "#f3f4f6" : "background.paper",
        background: (theme) =>
          theme.palette.mode === "dark"
            ? "radial-gradient(ellipse at top, #302943, #1a1a2e, #000000)"
            : "#f3f4f6",
      }}
    >
      <CssBaseline />
      <Container maxWidth="lg">
        <Grid
          container
          spacing={2}
          alignItems="center"
          justifyContent="center"
          sx={{ minHeight: "100vh" }}
        >
          {/* Left Side - Brand */}
          <Grid
            item
            xs={12}
            md={7}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              py: 5,
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 4,
                maxWidth: { xs: "100%", md: "70%" },
              }}
            >
              <Box textAlign="center">
                <Typography
                  variant="h2"
                  component="h1"
                  fontWeight="900"
                  sx={{
                    fontSize: { xs: "3rem", md: "4rem", lg: "5rem" },
                    lineHeight: 1.1,
                    display: "flex",
                    flexDirection: "column",
                    background: "linear-gradient(45deg, #5c6bc0 50%,#94d1f1 90%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  <Box component="span">Task</Box>
                  <Box component="span">Manager</Box>
                </Typography>
              </Box>
              <Box
                className="circle-animation"
                sx={{
                  width: 100,
                  height: 100,
                  borderRadius: "50%",
                  background: "rgba(203, 37, 156, 0.671)",
                  boxShadow: "4px -40px 60px 5px rgb(40, 37, 203) inset",
                  animation: "rotate-in-up-left 2s ease infinite",
                  "@keyframes rotate-in-up-left": {
                    "0%": {
                      transformOrigin: "left bottom",
                      transform: "rotate(90deg)",
                      opacity: 0,
                    },
                    "100%": {
                      transformOrigin: "left bottom",
                      transform: "rotate(0)",
                      opacity: 1,
                    },
                  },
                }}
              />
            </Box>
          </Grid>

          {/* Right Side - Login Form */}
          <Grid
            item
            xs={12}
            md={5}
            sx={{ display: "flex", justifyContent: "center", p: 2 }}
          >
            <Paper
              elevation={isMobile ? 1 : 10}
              sx={{
                width: "100%",
                maxWidth: 450,
                p: 4,
                borderRadius: 3,
                display: "flex",
                flexDirection: "column",
                gap: 4,
              }}
            >
              <Box textAlign="center">
                <Typography
                  variant="h5"
                  color="primary"
                  fontWeight="bold"
                  gutterBottom
                >
                  Welcome back!
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Keep all your credentials safe!
                </Typography>
              </Box>

              {error && (
                <Alert severity="error" sx={{ mb: 2 }}>
                  {error}
                </Alert>
              )}

              <Box
                component="form"
                onSubmit={submitHandler}
                noValidate
                sx={{ width: "100%" }}
              >
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  id="email"
                  label="Email Address"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  variant="outlined"
                  value={formData.email}
                  onChange={handleChange}
                  error={!!errors.email}
                  helperText={errors.email}
                  disabled={loading}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Email color="action" />
                      </InputAdornment>
                    ),
                    sx: { borderRadius: 20 },
                  }}
                />

                <TextField
                  margin="normal"
                  required
                  fullWidth
                  name="password"
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  id="password"
                  autoComplete="current-password"
                  placeholder="password"
                  variant="outlined"
                  value={formData.password}
                  onChange={handleChange}
                  error={!!errors.password}
                  helperText={errors.password}
                  disabled={loading}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock color="action" />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={handleClickShowPassword}
                          edge="end"
                          disabled={loading}
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                    sx: { borderRadius: 20 },
                  }}
                />

                <Box
                  sx={{ display: "flex", justifyContent: "flex-end", mt: 1 }}
                >
                  <Link href="#" variant="body2" underline="hover">
                    Forgot Password?
                  </Link>
                </Box>

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  disabled={loading}
                  sx={{
                    mt: 3,
                    mb: 2,
                    py: 1.5,
                    borderRadius: 20,
                    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                    background: "linear-gradient(45deg, #4364f7 50%, #5c6bc0 90%)",
                    textTransform: "none",
                    fontSize: "1rem",
                  }}
                >
                  {loading ? <CircularProgress size={24} /> : "Log in"}
                </Button>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Login;
