import { createTheme, ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';

// Create a theme instance with custom settings
const theme = createTheme({
  palette: {
    primary: {
      main: '#2584f8',
      light: '#4b79e4',
      dark: '#1a56c4',
    },
    secondary: {
      main: '#cb259c', // From your original animation colors
    },
    background: {
      default: '#f3f4f6',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Nunito Sans", sans-serif',
    h1: {
      fontWeight: 900,
    },
    h2: {
      fontWeight: 900,
    },
    h5: {
      fontWeight: 700,
    },
    button: {
      fontWeight: 600,
    }
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
          textTransform: 'none',
          '&:hover': {
            boxShadow: '0px 2px 4px -1px rgba(0,0,0,0.2)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            '&.Mui-focused fieldset': {
              borderColor: '#2584f8',
            },
          },
        },
      },
    },
  },
});

// Theme provider component to wrap your app
const ThemeConfig = ({ children }) => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};

export default ThemeConfig;