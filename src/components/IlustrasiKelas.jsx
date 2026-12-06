const base = {
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg",
  "aria-hidden": "true",
  className: "h-full w-full",
};

const frame = (bg, children) => (
  <svg {...base} viewBox="0 0 320 144" preserveAspectRatio="xMidYMid slice">
    <rect width="320" height="144" fill={bg} />
    {children}
  </svg>
);

const INK = "#14171f";
const BRAND = "#0f766e";
const ACCENT = "#e85d04";
const PAPER = "#f7f5ef";
const LINE = "#e3dfd5";

/** Ilustrasi unik per kelas — dipakai di kartu katalog. */
export default function IlustrasiKelas({ kelasId, className = "" }) {
  const inner = scenes[kelasId] || scenes.default;
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      {inner}
    </div>
  );
}

const scenes = {
  1: frame(
    "#e8eef0",
    <>
      <rect x="36" y="28" width="140" height="90" rx="2" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <rect x="36" y="28" width="140" height="16" fill={INK} />
      <circle cx="46" cy="36" r="2.5" fill={ACCENT} />
      <circle cx="54" cy="36" r="2.5" fill={BRAND} />
      <rect x="48" y="54" width="70" height="6" fill={INK} opacity=".85" />
      <rect x="48" y="66" width="52" height="6" fill={BRAND} opacity=".7" />
      <rect x="48" y="78" width="62" height="6" fill={INK} opacity=".45" />
      <rect x="48" y="96" width="40" height="10" fill={ACCENT} />
      <path d="M200 40h80M200 56h64M200 72h72M200 88h48" stroke={INK} strokeWidth="3" opacity=".25" />
      <rect x="210" y="30" width="90" height="86" rx="2" fill="none" stroke={BRAND} strokeWidth="1.5" strokeDasharray="4 3" />
    </>
  ),
  2: frame(
    "#e7f0ee",
    <>
      <rect x="40" y="24" width="100" height="96" rx="8" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <rect x="52" y="36" width="76" height="10" rx="2" fill={BRAND} />
      <rect x="52" y="52" width="76" height="8" fill={INK} opacity=".3" />
      <rect x="52" y="64" width="56" height="8" fill={INK} opacity=".2" />
      <rect x="52" y="80" width="76" height="28" rx="2" fill={INK} opacity=".08" />
      <path d="M160 48l40 24-40 24" stroke={ACCENT} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="220" y="40" width="64" height="64" rx="4" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <circle cx="252" cy="64" r="12" fill={BRAND} opacity=".85" />
      <rect x="236" y="84" width="32" height="6" fill={INK} opacity=".35" />
    </>
  ),
  3: frame(
    "#efeae2",
    <>
      <rect x="36" y="30" width="160" height="90" rx="2" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <path d="M52 100V70M72 100V54M92 100V78M112 100V46M132 100V62M152 100V40" stroke={BRAND} strokeWidth="10" />
      <path d="M52 100h128" stroke={INK} strokeWidth="1.5" />
      <polyline points="52,78 72,62 92,70 112,48 132,58 152,36" fill="none" stroke={ACCENT} strokeWidth="2.5" />
      <circle cx="250" cy="72" r="36" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <path d="M250 48v24l16 10" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <circle cx="250" cy="72" r="3" fill={ACCENT} />
    </>
  ),
  4: frame(
    "#efe8e6",
    <>
      <path d="M160 28l52 20v36c0 28-22 48-52 56-30-8-52-28-52-56V48l52-20z" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <path d="M160 48l30 12v24c0 16-12 28-30 34-18-6-30-18-30-34V60l30-12z" fill={ACCENT} opacity=".2" />
      <rect x="148" y="70" width="24" height="28" rx="3" fill="none" stroke={INK} strokeWidth="2" />
      <path d="M152 70v-8a8 8 0 0 1 16 0v8" stroke={INK} strokeWidth="2" fill="none" />
      <circle cx="160" cy="84" r="3" fill={ACCENT} />
      <path d="M40 48h48M40 64h36M40 80h44" stroke={INK} strokeWidth="2" opacity=".25" />
      <path d="M232 48h48M244 64h36M236 80h44" stroke={INK} strokeWidth="2" opacity=".25" />
    </>
  ),
  5: frame(
    "#e8eef0",
    <>
      <rect x="96" y="20" width="56" height="104" rx="8" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <rect x="104" y="32" width="40" height="72" rx="2" fill={BRAND} opacity=".15" />
      <rect x="110" y="40" width="28" height="6" fill={BRAND} />
      <rect x="110" y="52" width="20" height="6" fill={INK} opacity=".35" />
      <rect x="110" y="64" width="24" height="6" fill={INK} opacity=".25" />
      <circle cx="124" cy="114" r="5" fill={INK} opacity=".4" />
      <rect x="176" y="36" width="72" height="72" rx="6" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <path d="M192 60h40M192 74h28M192 88h34" stroke={INK} strokeWidth="2.5" opacity=".35" />
      <circle cx="232" cy="48" r="8" fill={ACCENT} />
    </>
  ),
  6: frame(
    "#f0ebe4",
    <>
      <rect x="40" y="28" width="110" height="88" rx="2" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <rect x="52" y="42" width="40" height="28" fill={BRAND} opacity=".25" stroke={BRAND} strokeWidth="1" />
      <rect x="100" y="42" width="38" height="12" fill={INK} opacity=".2" />
      <rect x="100" y="58" width="38" height="12" fill={INK} opacity=".15" />
      <rect x="52" y="80" width="86" height="24" fill={INK} opacity=".1" />
      <circle cx="220" cy="72" r="40" fill="none" stroke={INK} strokeWidth="1.5" />
      <circle cx="220" cy="72" r="22" fill="none" stroke={ACCENT} strokeWidth="2" />
      <circle cx="220" cy="72" r="6" fill={BRAND} />
      <path d="M220 32v12M220 100v12M180 72h12M248 72h12" stroke={INK} strokeWidth="1.5" opacity=".4" />
    </>
  ),
  7: frame(
    "#e9eef5",
    <>
      <circle cx="80" cy="72" r="28" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <circle cx="80" cy="72" r="10" fill={BRAND} />
      <circle cx="160" cy="44" r="20" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <circle cx="160" cy="44" r="7" fill={ACCENT} />
      <circle cx="160" cy="100" r="20" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <circle cx="160" cy="100" r="7" fill={BRAND} />
      <circle cx="240" cy="72" r="28" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <circle cx="240" cy="72" r="10" fill={INK} />
      <path d="M108 72h24M174 52l40 12M174 92l40-12" stroke={INK} strokeWidth="1.5" opacity=".45" />
      <path d="M60 120h200" stroke={LINE} strokeWidth="2" />
    </>
  ),
  8: frame(
    "#e7eef2",
    <>
      <ellipse cx="160" cy="52" rx="70" ry="22" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <path d="M90 52v40c0 12 31 22 70 22s70-10 70-22V52" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <path d="M90 72c0 12 31 22 70 22s70-10 70-22" fill="none" stroke={INK} strokeWidth="1.5" opacity=".5" />
      <ellipse cx="160" cy="52" rx="40" ry="12" fill={BRAND} opacity=".2" />
      <rect x="230" y="88" width="50" height="36" rx="2" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <path d="M240 100h30M240 110h22" stroke={ACCENT} strokeWidth="2.5" />
      <path d="M40 96h48M40 108h36" stroke={INK} strokeWidth="2" opacity=".25" />
    </>
  ),
  9: frame(
    "#efeae2",
    <>
      <ellipse cx="130" cy="44" rx="56" ry="18" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <path d="M74 44v52c0 10 25 18 56 18s56-8 56-18V44" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <ellipse cx="130" cy="44" rx="30" ry="9" fill={BRAND} opacity=".25" />
      <path d="M74 70c0 10 25 18 56 18s56-8 56-18" fill="none" stroke={INK} strokeWidth="1.2" opacity=".5" />
      <rect x="210" y="40" width="70" height="70" rx="2" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <path d="M222 56h46M222 70h46M222 84h46M238 48v44M260 48v44" stroke={INK} strokeWidth="1.2" opacity=".45" />
      <rect x="222" y="56" width="16" height="14" fill={ACCENT} opacity=".35" />
    </>
  ),
  10: frame(
    "#e8eef0",
    <>
      <rect x="48" y="32" width="120" height="80" rx="4" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <rect x="48" y="32" width="120" height="16" fill={INK} />
      <path d="M70 68l16 14-16 14M98 96h36" stroke={BRAND} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M196 48h80v12H196zM196 72h80v12H196zM196 96h56v12H196z" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <circle cx="208" cy="54" r="3" fill={ACCENT} />
      <circle cx="208" cy="78" r="3" fill={BRAND} />
      <circle cx="208" cy="102" r="3" fill={INK} />
    </>
  ),
  11: frame(
    "#efe8e6",
    <>
      <rect x="40" y="30" width="160" height="90" rx="2" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <rect x="56" y="70" width="18" height="36" fill={BRAND} />
      <rect x="82" y="54" width="18" height="52" fill={BRAND} opacity=".75" />
      <rect x="108" y="42" width="18" height="64" fill={ACCENT} />
      <rect x="134" y="62" width="18" height="44" fill={BRAND} opacity=".55" />
      <rect x="160" y="50" width="18" height="56" fill={INK} opacity=".35" />
      <path d="M56 48l40-8 40 12 36-16" stroke={INK} strokeWidth="2" fill="none" opacity=".5" />
      <circle cx="250" cy="72" r="34" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <path d="M250 50v22l14 8" stroke={ACCENT} strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  12: frame(
    "#e7f0ee",
    <>
      <circle cx="80" cy="72" r="36" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <circle cx="80" cy="72" r="20" fill="none" stroke={BRAND} strokeWidth="2" />
      <circle cx="80" cy="72" r="6" fill={ACCENT} />
      <path d="M80 36v-12M80 120v-12M44 72H32M128 72h-12M54 46l-9-9M105 97l-9-9M54 98l-9 9M105 47l-9 9" stroke={INK} strokeWidth="2" opacity=".4" />
      <path d="M140 72h40" stroke={INK} strokeWidth="1.5" strokeDasharray="4 3" />
      <rect x="190" y="40" width="90" height="64" rx="2" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <path d="M204 58h62M204 72h48M204 86h54" stroke={INK} strokeWidth="2" opacity=".3" />
      <circle cx="268" cy="58" r="6" fill={ACCENT} />
    </>
  ),
  default: frame(
    "#e8eef0",
    <>
      <rect x="60" y="36" width="200" height="72" rx="2" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <path d="M80 60h60M80 76h100M80 92h48" stroke={INK} strokeWidth="2.5" opacity=".35" />
      <rect x="200" y="56" width="40" height="32" fill={BRAND} opacity=".3" />
    </>
  ),
};
