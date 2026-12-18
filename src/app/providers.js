"use client";

import { createTheme, ThemeProvider } from "@mui/material";
import { grey } from "@mui/material/colors";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { Provider } from "react-redux";
import { Toaster } from "react-hot-toast";
import { useEffect } from "react";
import store from "@/store/store";
import { cartActions } from "@/store/cartSlice";
import { loadCart, saveCart } from "@/lib/cart-storage";

const theme = createTheme({
  palette: {
    mode: "light",
    white: {
      main: "#fbfbfb",
    },
    primary: {
      main: "#9b834d",
    },
    secondary: {
      main: grey[900],
    },
    grey: {
      main: grey[600],
    },
  },
  typography: {
    fontFamily: "var(--font-source-sans), sans-serif",
  },
});

export default function Providers({ children }) {
  useEffect(() => {
    store.dispatch(cartActions.setItems(loadCart()));
    return store.subscribe(() => saveCart(store.getState().cart.items));
  }, []);

  return (
    <Provider store={store}>
      <AppRouterCacheProvider>
        <Toaster
          position="bottom-right"
          toastOptions={{
            success: {
              theme: {
                primary: "#4aed88",
              },
            },
          }}
        />
        <ThemeProvider theme={theme}>{children}</ThemeProvider>
      </AppRouterCacheProvider>
    </Provider>
  );
}
