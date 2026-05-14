import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import { Toaster } from "react-hot-toast";

// Create root and render the app
ReactDOM.createRoot(document.getElementById("root")).render(
  // Enable routing across the app
  <BrowserRouter>
    {/* Main application component */}
    <App />

    {/* Global toast notifications */}
    <Toaster position="top-right" />
  </BrowserRouter>
);
