import { useMemo } from "react";
import { RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ToastContainer } from "react-toastify";

import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

import { getTheme } from "./theme";
import { useThemeStore } from "./store/useThemeStore";

import router from "./router";

const queryClient = new QueryClient();

function App() {

  const mode = useThemeStore((state) => state.mode);

  const theme = useMemo(() => getTheme(mode), [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />

        <ToastContainer
          position="top-right"
          autoClose={3000}
          theme={mode}
        />
      </QueryClientProvider>

    </ThemeProvider>
  );
}

export default App;