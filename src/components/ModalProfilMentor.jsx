import { KELAS } from "../data/kelas";

function BlokRiwayat({ judul, items }) {
  if (!items?.length) return null;
  return (
    <div className="mt-5">
      <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ink/50">{judul}</h3>
      <ul className="mt-2 space-y-1.5">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm text-ink/70">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ModalProfilMentor({ mentor }) {
  if (!mentor) return null;
  const kelasDiampu = KELAS.filter((k) => k.mentorId === mentor.id);

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-start gap-5">
        {mentor.foto && (
          <img
            src={mentor.foto}
            alt={`Foto ${mentor.nama}`}
            width={96}
            height={96}
            className="h-24 w-24 shrink-0 border border-line object-cover object-[center_22%]"
          />
        )}
        <div className="min-w-40 flex-1">
          <div className="flex flex-wrap gap-2">
            {mentor.kategori.map((kat) => (
              <span key={kat} className="chip">
                {kat}
              </span>
            ))}
          </div>
          <p className="mt-3 text-sm leading-relaxed text-ink/70">{mentor.bio}</p>
        </div>
      </div>

      <dl className="grid grid-cols-3 gap-3 border border-line bg-white p-4 text-center">
        <div>
          <dt className="text-[11px] uppercase tracking-wide text-ink/50">Pengalaman</dt>
          <dd className="font-mono text-lg font-semibold">{String(mentor.pengalamanTahun).padStart(2, "0")} th</dd>
        </div>
        <div>
          <dt className="text-[11px] uppercase tracking-wide text-ink/50">Kelas Diampu</dt>
          <dd className="font-mono text-lg font-semibold">{String(kelasDiampu.length).padStart(2, "0")}</dd>
        </div>
        <div>
          <dt className="text-[11px] uppercase tracking-wide text-ink/50">Status</dt>
          <dd className="font-mono text-lg font-semibold text-brand">Aktif</dd>
        </div>
      </dl>

      <div className="mt-2 border border-line bg-white p-4">
        <BlokRiwayat judul="Pendidikan" items={mentor.riwayat?.pendidikan} />
        <BlokRiwayat judul="Pengalaman Kerja" items={mentor.riwayat?.pengalaman} />
        <BlokRiwayat judul="Sertifikasi" items={mentor.riwayat?.sertifikasi} />
      </div>

      <div className="mt-6">
        <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ink/50">Kelas yang Diampu</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {kelasDiampu.length > 0 ? (
            kelasDiampu.map((k) => (
              <li key={k.id} className="chip">
                {k.nama}
              </li>
            ))
          ) : (
            <li className="chip">Belum ada data</li>
          )}
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-6">
        <a href="#daftar-kelas" className="btn btn-primary" onClick={() => document.querySelector("#modal-detail-mentor")?.close()}>
          Lihat Katalog Kelas
        </a>
        <a href="#daftar-mentor" className="btn btn-ghost" onClick={() => document.querySelector("#modal-detail-mentor")?.close()}>
          Ajukan Diri Jadi Mentor
        </a>
      </div>
    </div>
  );
}
