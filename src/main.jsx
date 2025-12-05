import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import ThemeProvider from "./Context/ThemeContext";
import CartProvider from "./Context/CartContext";
import AuthProvider from "./Context/AuthContext";



ReactDOM.createRoot(document.getElementById("root")).render(
  <ThemeProvider>
    <AuthProvider>
    <CartProvider>
      <App />
    </CartProvider>
    </AuthProvider>   
  </ThemeProvider>
);
