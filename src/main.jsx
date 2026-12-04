import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import RequireAuth from "./components/RequireAuth.jsx";
import LoginMahasiswa from "./pages/LoginMahasiswa.jsx";
import DashboardMahasiswa from "./pages/DashboardMahasiswa.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/login" element={<LoginMahasiswa />} />
        <Route
          path="/dashboard-mahasiswa"
          element={
            <RequireAuth>
              <DashboardMahasiswa />
            </RequireAuth>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
