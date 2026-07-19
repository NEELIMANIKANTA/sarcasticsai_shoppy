import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#FF7A00', // Orange
      light: '#FF9E40',
      dark: '#CC6200',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#FFD54A', // Yellow
      light: '#FFE280',
      dark: '#C7A218',
      contrastText: '#1E1E1E',
    },
    background: {
      default: '#F1F5F9', // Premium distinct light grey page background
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1E293B',
      secondary: '#64748B',
    },
  },
  typography: {
    fontFamily: 'var(--font-nunito), var(--font-poppins), sans-serif',
    h1: {
      fontFamily: 'var(--font-poppins), sans-serif',
      fontWeight: 800,
    },
    h2: {
      fontFamily: 'var(--font-poppins), sans-serif',
      fontWeight: 700,
    },
    h3: {
      fontFamily: 'var(--font-poppins), sans-serif',
      fontWeight: 700,
    },
    h4: {
      fontFamily: 'var(--font-poppins), sans-serif',
      fontWeight: 600,
    },
    h5: {
      fontFamily: 'var(--font-poppins), sans-serif',
      fontWeight: 600,
    },
    h6: {
      fontFamily: 'var(--font-poppins), sans-serif',
      fontWeight: 600,
    },
    body1: {
      fontFamily: 'var(--font-nunito), sans-serif',
      fontSize: '1rem',
    },
    body2: {
      fontFamily: 'var(--font-nunito), sans-serif',
      fontSize: '0.875rem',
    },
    button: {
      fontFamily: 'var(--font-poppins), sans-serif',
      fontWeight: 600,
      textTransform: 'none',
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12, // Reduced from 24 for a cleaner look
          padding: '8px 20px',
          boxShadow: 'none',
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            transform: 'scale(1.03)',
            boxShadow: '0 8px 16px rgba(255, 122, 0, 0.15)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12, // Reduced from 20 to 12 for professional clean styling
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.04)',
          border: '1px solid rgba(241, 245, 249, 0.8)',
          overflow: 'hidden',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12, // Reduced from 16 to 12
          },
        },
      },
    },
  },
});

export default theme;
