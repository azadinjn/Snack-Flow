import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { CartProvider } from "./context/CartContext";

import App from "./App.jsx";
import "./App.css";

import { LanguageProvider } from "./localization/LanguageContext";
import snackConfig from "./config/snack.config";
import { applyTheme } from "./themes/applyTheme";

// Apply the selected design theme
applyTheme(snackConfig);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <LanguageProvider>
      <CartProvider>
        <App />
      </CartProvider>
    </LanguageProvider>
  </StrictMode>
);
