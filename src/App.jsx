import { useMemo, useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ToastContainer } from "react-toastify";

import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import { prefixer } from "stylis";
import rtlPlugin from "@mui/stylis-plugin-rtl";

import { getTheme } from "./theme";
import { useThemeStore } from "./store/useThemeStore";
import { useLanguageStore } from "./store/useLanguageStore";

import router from "./router";

const queryClient = new QueryClient();

const cacheLTR = createCache({
  key: "muiltr",
});

const cacheRTL = createCache({
  key: "muirtl",
  stylisPlugins: [prefixer, rtlPlugin],
});

function App() {
  const mode = useThemeStore((state) => state.mode);

  const language = useLanguageStore((state) => state.language);

  const direction = language === "ar" ? "rtl" : "ltr";

  const theme = useMemo(
    () => getTheme(mode, direction),
    [mode, direction]
  );

  useEffect(() => {
    document.documentElement.dir = direction;
    document.documentElement.lang = language;
  }, [direction, language]);

  return (
    <CacheProvider
      value={direction === "rtl" ? cacheRTL : cacheLTR}
    >
      <ThemeProvider theme={theme}>
        <CssBaseline />

        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />

          <ToastContainer
            position="top-right"
            autoClose={3000}
            theme={mode}
            rtl={direction === "rtl"}
          />
        </QueryClientProvider>
      </ThemeProvider>
    </CacheProvider>
  );
}

export default App;