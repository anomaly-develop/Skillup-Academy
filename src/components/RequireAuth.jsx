import { Navigate, useLocation } from "react-router-dom";
import { useAuthMahasiswa } from "../hooks/useAuthMahasiswa";

export default function RequireAuth({ children }) {
  const { sesi } = useAuthMahasiswa();
  const lokasi = useLocation();

  if (!sesi) {
    return <Navigate to="/login" replace state={{ dari: lokasi.pathname }} />;
  }

  return children;
}
