import { KELAS } from "../data/kelas";
import { MENTOR } from "../data/mentor";
import { pad2 } from "../utils/validasi";

function MentorCard({ mentor, onProfil }) {
  const jumlahKelas = KELAS.filter((k) => k.mentorId === mentor.id).length;
  const pendidikan = mentor.riwayat?.pendidikan?.[0] || "";

  return (
    <article className="card flex flex-col">
      <div className="relative h-48 shrink-0 overflow-hidden border-b border-line bg-ink/[0.04]">
        {mentor.foto ? (
          <img
            src={mentor.foto}
            alt={`Foto ${mentor.nama}`}
            width={768}
            height={1024}
            loading="lazy"
            className="h-full w-full object-cover object-[center_28%]"
          />
        ) : (
          <div className="flex h-full items-center justify-center font-mono text-4xl font-bold text-ink/15" aria-hidden="true">
            {mentor.nama
              .split(" ")
              .map((w) => w[0])
              .join("")}
          </div>
        )}
        <span className="chip absolute bottom-3 left-3 bg-white/95">{mentor.bidang}</span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold">{mentor.nama}</h3>
        {pendidikan && (
          <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-ink/50">{pendidikan}</p>
        )}
        <p className="mt-3 text-sm leading-relaxed text-ink/65">{mentor.bio}</p>

        {mentor.riwayat?.pengalaman?.[0] && (
          <p className="mt-3 border-l-2 border-brand/40 pl-3 text-sm text-ink/65">
            {mentor.riwayat.pengalaman[0]}
          </p>
        )}

        <dl className="mt-auto grid grid-cols-3 gap-3 border-t border-line pt-4 text-center">
          <div>
            <dt className="text-[11px] uppercase tracking-wide text-ink/50">Kelas</dt>
            <dd className="font-mono text-lg font-semibold">{pad2(jumlahKelas)}</dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-wide text-ink/50">Pengalaman</dt>
            <dd className="font-mono text-lg font-semibold">{pad2(mentor.pengalamanTahun)} th</dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-wide text-ink/50">Status</dt>
            <dd className="font-mono text-lg font-semibold text-brand">Aktif</dd>
          </div>
        </dl>
        <button type="button" className="btn btn-ghost btn-sm mt-5" onClick={() => onProfil(mentor.id)}>
          Lihat Profil
        </button>
      </div>
    </article>
  );
}

export default function MentorSection({ onProfil }) {
  return (
    <section id="mentor" className="border-b border-line">
      <div className="container-x py-16 md:py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="kicker mb-3">04 — Mentor</p>
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Praktisi yang mengampu kelas</h2>
          </div>
          <p className="max-w-sm text-sm text-ink/60">Mentor lolos seleksi pengelola berdasarkan bidang keahlian, pengalaman mengajar, dan portofolio.</p>
        </div>

        <div id="grid-mentor" className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MENTOR.map((mentor) => (
            <MentorCard key={mentor.id} mentor={mentor} onProfil={onProfil} />
          ))}
        </div>
      </div>
    </section>
  );
}
