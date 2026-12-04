import { useCallback, useEffect, useState } from "react";
import { emailValid } from "../utils/validasi";

const KEY_AKUN = "skillup:akun-tentor";
const KEY_SESI = "skillup:sesi-tentor";

const DEMO = {
  nama: "Andira Putri",
  email: "tentor@skillup.academy",
  password: "demopassword",
  mentorId: "andira",
};

const bacaJSON = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const tulisJSON = (key, nilai) => {
  try {
    localStorage.setItem(key, JSON.stringify(nilai));
  } catch {
    /* penyimpanan tidak tersedia */
  }
};

export function useAuthTentor() {
  const [akun, setAkun] = useState(() => bacaJSON(KEY_AKUN, []));
  const [sesi, setSesi] = useState(() => bacaJSON(KEY_SESI, null));

  useEffect(() => {
    tulisJSON(KEY_AKUN, akun);
  }, [akun]);

  useEffect(() => {
    tulisJSON(KEY_SESI, sesi);
  }, [sesi]);

  const bukaSesi = useCallback((a) => {
    const rec = {
      nama: a.nama,
      email: a.email,
      mentorId: a.mentorId,
      masukPada: new Date().toISOString(),
    };
    setSesi(rec);
    return { ok: true };
  }, []);

  const login = useCallback(
    ({ email, password }) => {
      const e = (email || "").trim().toLowerCase();
      if (!e) return { ok: false, error: "Email wajib diisi." };
      if (!emailValid(e)) return { ok: false, error: "Format email tidak valid." };
      if (!password) return { ok: false, error: "Password wajib diisi." };
      if (password.length < 6) return { ok: false, error: "Password minimal 6 karakter." };

      const ditemukan = akun.find((a) => a.email.toLowerCase() === e);
      if (!ditemukan) return { ok: false, error: "Akun tentor tidak ditemukan. Daftar dulu atau gunakan akun demo." };
      if (ditemukan.password !== password) return { ok: false, error: "Password salah." };

      return bukaSesi(ditemukan);
    },
    [akun, bukaSesi]
  );

  const daftar = useCallback(
    ({ nama, email, password, mentorId }) => {
      const n = (nama || "").trim();
      const e = (email || "").trim().toLowerCase();
      if (!n) return { ok: false, error: "Nama lengkap wajib diisi." };
      if (!e) return { ok: false, error: "Email wajib diisi." };
      if (!emailValid(e)) return { ok: false, error: "Format email tidak valid." };
      if (!password || password.length < 6) return { ok: false, error: "Password minimal 6 karakter." };
      if (!mentorId) return { ok: false, error: "Silakan pilih identitas mentor." };
      if (akun.some((a) => a.email.toLowerCase() === e))
        return { ok: false, error: "Email sudah terdaftar. Gunakan masuk." };

      const baru = { nama: n, email: e, password, mentorId };
      setAkun((list) => [...list, baru]);
      return bukaSesi(baru);
    },
    [akun, bukaSesi]
  );

  const loginDemo = useCallback(() => {
    const existing = akun.find((a) => a.email.toLowerCase() === DEMO.email);
    if (existing) return bukaSesi(existing);
    const baru = { ...DEMO };
    setAkun((list) => [...list, baru]);
    return bukaSesi(baru);
  }, [akun, bukaSesi]);

  const logout = useCallback(() => setSesi(null), []);

  return { sesi, login, daftar, logout, loginDemo };
}
