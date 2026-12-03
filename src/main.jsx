import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ProvedorApp } from "./contexto/ContextoApp";
import App from "./App";
import "./estilos.css";

createRoot(document.getElementById("raiz")).render(
  <StrictMode>
    <BrowserRouter>
      <ProvedorApp>
        <App />
      </ProvedorApp>
    </BrowserRouter>
  </StrictMode>,
);
