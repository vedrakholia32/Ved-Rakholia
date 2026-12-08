// A small drawn screen for each project, picked by project.kind.
const DISPLAY = "Fraunces, serif";
const TEXT = "IBM Plex Mono, monospace";

function Header({ p }) {
  return (
    <>
      <rect width="400" height="300" fill="#fff" />
      <rect width="400" height="44" fill={p.color} />
      <text x="20" y="28" fill="#fff" fontFamily={DISPLAY} fontWeight="700" fontSize="17">{p.name}</text>
    </>
  );
}

function List({ p }) {
  return (
    <>
      <Header p={p} />
      {[0, 1, 2, 3].map((i) => {
        const y = 62 + i * 56;
        return (
          <g key={i}>
            <rect x="20" y={y} width="360" height="44" rx="8" fill="#f1f4f2" />
            <circle cx="42" cy={y + 22} r="9" fill={i === 0 ? p.color : "#cfd8d3"} />
            <rect x="62" y={y + 12} width={180 - i * 24} height="8" rx="4" fill="#2b3a33" />
            <rect x="62" y={y + 26} width={240 - i * 30} height="6" rx="3" fill="#a9b6af" />
          </g>
        );
      })}
      <rect x="290" y="252" width="90" height="34" rx="17" fill={p.color} />
      <text x="335" y="274" fill="#fff" textAnchor="middle" fontFamily={TEXT} fontSize="13">Synced</text>
    </>
  );
}

function Chart({ p }) {
  const v = [60, 90, 72, 130, 105, 150, 118, 170];
  return (
    <>
      <Header p={p} />
      <text x="20" y="80" fill="#0b1f4b" fontFamily={DISPLAY} fontWeight="900" fontSize="30">$2,340</text>
      <text x="20" y="100" fill="#6a7697" fontFamily={TEXT} fontSize="12">spent this month</text>
      {v.map((x, i) => (
        <rect key={i} x={24 + i * 45} y={280 - x} width="30" height={x} rx="4" fill={i === 7 ? p.color : "#d9deec"} />
      ))}
    </>
  );
}

function MapView({ p }) {
  return (
    <>
      <Header p={p} />
      <rect y="44" width="400" height="256" fill="#eef2e6" />
      <path d="M0 120 Q100 80 200 130 T400 110" stroke="#cfe0bf" strokeWidth="30" fill="none" />
      <path d="M0 220 Q120 190 240 230 T400 210" stroke="#bfe3ee" strokeWidth="18" fill="none" />
      <path d="M40 250 C90 200 120 170 170 180 S250 110 300 100 S350 80 360 70" stroke={p.color} strokeWidth="5" fill="none" strokeLinecap="round" />
      <circle cx="40" cy="250" r="8" fill="#0b1f4b" />
      <circle cx="360" cy="70" r="8" fill={p.color} />
      <rect x="230" y="232" width="150" height="54" rx="8" fill="#fff" />
      <text x="244" y="256" fill="#0b1f4b" fontFamily={DISPLAY} fontWeight="700" fontSize="15">12.4 km</text>
      <text x="244" y="275" fill="#6a7697" fontFamily={TEXT} fontSize="12">640 m climb</text>
    </>
  );
}

function Terminal() {
  const lines = ["$ npm i tiny-queue", "added 1 package in 0.8s", "", "> queue.add('email', job)", "✓ job 41 done in 120ms", "↻ job 42 retry 1/3", "✓ job 42 done in 340ms"];
  const color = (t, i) => (t[0] === "✓" ? "#2ee59d" : t[0] === "↻" ? "#ffb84d" : i === 0 || i === 3 ? "#fff" : "#8a96c0");
  return (
    <>
      <rect width="400" height="300" fill="#0f1530" />
      <rect width="400" height="44" fill="#151d40" />
      <text x="20" y="28" fill="#9fb0dc" fontFamily="monospace" fontSize="14">~/tiny-queue</text>
      {lines.map((t, i) => (
        <text key={i} x="20" y={78 + i * 28} fill={color(t, i)} fontFamily="monospace" fontSize="15">{t}</text>
      ))}
    </>
  );
}

const KINDS = { list: List, chart: Chart, map: MapView, term: Terminal };

export default function MockScreen({ project, className }) {
  const Body = KINDS[project.kind] ?? Header;
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <Body p={project} />
    </svg>
  );
}
