import { createTheme } from "@mui/material/styles";

const lightPalette = {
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
};

const darkPalette = {
  mode: "dark",

  primary: {
    main: "#E6A0BE",
    light: "#F5C9DD",
    dark: "#B85C83",
    contrastText: "#241A23",
  },

  secondary: {
    main: "#D48BAA",
    light: "#F0B9D2",
    dark: "#9D456B",
    contrastText: "#241A23",
  },

  success: {
    main: "#81C784",
  },

  error: {
    main: "#F44336",
  },

  warning: {
    main: "#FFB74D",
  },

  info: {
    main: "#4FC3F7",
  },

  background: {
    default: "#241A23",
    paper: "#322630",
  },

  text: {
    primary: "#F7EAF1",
    secondary: "#C4B0BE",
  },

  divider: "#50404E",

  action: {
    hover: "#493341",
    selected: "#59404F",
  },
};

export const getTheme = (
  mode = "light",
  direction = "ltr"
) => {
  return createTheme({
    direction: direction,

    spacing: 8,

    palette: mode === "light" ? lightPalette : darkPalette,

    typography: {
     fontFamily: direction === "rtl"? "Cairo, sans-serif": "Roboto, Arial, sans-serif",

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
      MuiTextField: {
        defaultProps: {
          fullWidth: true,
          size: "small",
        },
      },

      MuiInputLabel: {
        styleOverrides: {
          root: {
            fontSize: 12,
          },
        },
      },

      MuiFormHelperText: {
        styleOverrides: {
          root: {
            fontSize: 11,
          },
        },
      },

      MuiTooltip: {
        defaultProps: {
          arrow: true,
        },
      },

      MuiCheckbox: {
        defaultProps: {
          color: "primary",
          size: "small",
        },
      },

      MuiAppBar: {
        styleOverrides: {
          root: {
            boxShadow: "none",
            backgroundImage: "none",
          },
        },
      },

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
};