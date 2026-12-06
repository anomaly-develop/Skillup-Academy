
import { useCallback, useEffect, useState } from "react";
import { emailValid } from "../utils/validasi";

const KEY_SESI = "skillup:sesi-mahasiswa";
const KEY_TOKEN = "skillup:token-mahasiswa";

const API_URL = import.meta.env.VITE_API_URL;

const bacaJSON = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

async function requestAPI(endpoint, data) {
  if (!API_URL) {
    throw new Error("Alamat backend belum dikonfigurasi.");
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const hasil = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      hasil.message || hasil.error || "Permintaan gagal. Coba lagi."
    );
  }

  return hasil;
}

export function useAuthMahasiswa() {
  const [sesi, setSesi] = useState(() =>
    bacaJSON(KEY_SESI, null)
  );

  useEffect(() => {
    if (sesi) {
      localStorage.setItem(KEY_SESI, JSON.stringify(sesi));
    } else {
      localStorage.removeItem(KEY_SESI);
      localStorage.removeItem(KEY_TOKEN);
    }
  }, [sesi]);

  const login = useCallback(async ({ email, password }) => {
    const e = (email || "").trim().toLowerCase();

    if (!e) return { ok: false, error: "Email wajib diisi." };
    if (!emailValid(e)) return { ok: false, error: "Format email tidak valid." };
    if (!password || password.length < 6) {
      return { ok: false, error: "Password minimal 6 karakter." };
    }

    try {
      const hasil = await requestAPI("/auth/mahasiswa/login", {
        email: e,
        password,
      });

      const user = hasil.user || hasil.data?.user || hasil.data || hasil;

      const token = hasil.token || hasil.data?.token;

      if (token) {
        localStorage.setItem(KEY_TOKEN, token);
      }

      const akun = {
        nama: user.nama || user.nama_lengkap || user.name || "",
        email: user.email || e,
      };

      setSesi({
        ...akun,
        masukPada: new Date().toISOString(),
      });

      return { ok: true };
    } catch (error) {
      return { ok: false, error: error.message };
    }
  }, []);

  const daftar = useCallback(async ({ nama, email, password }) => {
    const n = (nama || "").trim();
    const e = (email || "").trim().toLowerCase();

    if (!n) return { ok: false, error: "Nama lengkap wajib diisi." };
    if (!e) return { ok: false, error: "Email wajib diisi." };
    if (!emailValid(e)) return { ok: false, error: "Format email tidak valid." };
    if (!password || password.length < 6) {
      return { ok: false, error: "Password minimal 6 karakter." };
    }

    try {
      const hasil = await requestAPI("/auth/mahasiswa/register", {
        nama: n,
        email: e,
        password,
      });

      const token = hasil.token || hasil.data?.token;

      if (token) {
        localStorage.setItem(KEY_TOKEN, token);
      }

      const user = hasil.user || hasil.data?.user || hasil.data || hasil;

      setSesi({
        nama: user.nama || user.nama_lengkap || user.name || n,
        email: user.email || e,
        masukPada: new Date().toISOString(),
      });

      return { ok: true };
    } catch (error) {
      return { ok: false, error: error.message };
    }
  }, []);

  const loginDemo = useCallback(() => ({
    ok: false,
    error: "Akun demo belum tersedia melalui backend.",
  }), []);

  const logout = useCallback(() => {
    setSesi(null);
  }, []);

  return { sesi, login, daftar, logout, loginDemo };
}
