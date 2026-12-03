import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  spacing: 8,
  palette: {
    mode: "light",

    primary: {
      main: "#B85C83",
      light: "#E6A0BE",
      dark: "#8A3F64",
      contrastText: "#FFFFFF",
    },

    secondary: {
      main: "#9D456B",
      light: "#D48BAA",
      dark: "#70304C",
      contrastText: "#FFFFFF",
    },

    success: {
      main: "#2E7D32",
    },

    error: {
      main: "#D32F2F",
    },

    warning: {
      main: "#ED6C02",
    },

    info: {
      main: "#0288D1",
    },

    background: {
      default: "#FFF7FA",
      paper: "#FFFFFF",
    },

    text: {
      primary: "#30212A",
      secondary: "#795266",
    },

    divider: "#F0DCE5",

    action: {
      hover: "#FCE4EC",
      selected: "#F5DCE8",
    },
  },

  typography: {
    fontFamily: '"Roboto", "Arial", sans-serif',

    h1: {
      fontWeight: 700,
    },

    h2: {
      fontWeight: 700,
    },

    h3: {
      fontWeight: 600,
    },

    h4: {
      fontWeight: 600,
    },

    h5: {
      fontWeight: 600,
    },

    h6: {
      fontWeight: 500,
    },

    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },

  shape: {
    borderRadius: 12,
  },

  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "30px",
          padding: "10px 24px",
          boxShadow: "none",
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: "18px",
        },
      },
    },

    MuiPaper: {
      styleOverrides: {
        rounded: {
          borderRadius: "18px",
        },
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: "12px",
        },
      },
    },
  },
});

export default theme;