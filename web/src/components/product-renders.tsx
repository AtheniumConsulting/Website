// Flat product renders for the Home product cards. They are drawn from each product's own one line
// description, carry no figures and no client data, and use only brand colours with no gradients or shadows.

const LINE = "rgba(255,255,255,.28)";
const SOFT = "rgba(255,255,255,.14)";
const TEXT = "rgba(255,255,255,.72)";
const GOLD = "#FBA91A";

function Frame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <svg className="rend" viewBox="0 0 320 180" role="img" aria-label={label} fontFamily="inherit">
      <rect x="0.5" y="0.5" width="319" height="179" rx="8" fill="#2D363F" stroke={SOFT} />
      {children}
    </svg>
  );
}

export function AopRender() {
  return (
    <Frame label="Illustration of AOP: a list of SAP core findings with one flagged to fix first.">
      <rect x="20" y="20" width="8" height="8" rx="4" fill={GOLD} />
      <text x="36" y="28" fontSize="10" letterSpacing="1.6" fill={TEXT}>SAP CORE ASSESSMENT</text>
      <line x1="20" y1="42" x2="300" y2="42" stroke={SOFT} />
      <g>
        <rect x="20" y="56" width="280" height="30" rx="4" fill="rgba(251,169,26,.1)" stroke={GOLD} />
        <circle cx="38" cy="71" r="4" fill={GOLD} />
        <rect x="52" y="67" width="110" height="8" rx="2" fill={TEXT} />
        <rect x="232" y="64" width="56" height="14" rx="3" fill={GOLD} />
        <text x="260" y="74.5" fontSize="8.5" fontWeight="700" textAnchor="middle" fill="#2D363F">FIX FIRST</text>
      </g>
      <g>
        <rect x="20" y="94" width="280" height="30" rx="4" fill="none" stroke={LINE} />
        <circle cx="38" cy="109" r="4" fill="none" stroke={TEXT} />
        <rect x="52" y="105" width="150" height="8" rx="2" fill={LINE} />
        <rect x="232" y="105" width="56" height="8" rx="2" fill={SOFT} />
      </g>
      <g>
        <rect x="20" y="132" width="280" height="30" rx="4" fill="none" stroke={LINE} />
        <circle cx="38" cy="147" r="4" fill="none" stroke={TEXT} />
        <rect x="52" y="143" width="90" height="8" rx="2" fill={LINE} />
        <rect x="232" y="143" width="40" height="8" rx="2" fill={SOFT} />
      </g>
    </Frame>
  );
}

export function WsraasRender() {
  const nodes = [
    { x: 44, t: "Tank" },
    { x: 124, t: "Pump" },
    { x: 204, t: "Sale" },
    { x: 276, t: "Bank" },
  ];
  return (
    <Frame label="Illustration of WSRaaS: the Tank-to-Bank chain with a gap flagged between stock on the books and stock measured.">
      <line x1="44" y1="44" x2="276" y2="44" stroke={LINE} strokeWidth="2" />
      {nodes.map((n) => (
        <g key={n.t}>
          <circle cx={n.x} cy="44" r="7" fill="#2D363F" stroke={TEXT} strokeWidth="2" />
          <text x={n.x} y="72" fontSize="10" letterSpacing="1.2" textAnchor="middle" fill={TEXT}>{n.t.toUpperCase()}</text>
        </g>
      ))}
      <line x1="20" y1="92" x2="300" y2="92" stroke={SOFT} />
      <text x="20" y="112" fontSize="8.5" letterSpacing="1.2" fill={TEXT}>BOOKS</text>
      <text x="20" y="152" fontSize="8.5" letterSpacing="1.2" fill={TEXT}>MEASURED</text>
      <path d="M96 108 H150 H230 H300" fill="none" stroke={LINE} strokeWidth="2" />
      <path d="M96 148 H150 C176 148 184 134 210 134 H300" fill="none" stroke={TEXT} strokeWidth="2" />
      <line x1="196" y1="108" x2="196" y2="136" stroke={GOLD} strokeWidth="2" strokeDasharray="3 3" />
      <circle cx="196" cy="122" r="5" fill={GOLD} />
    </Frame>
  );
}

export function EpodRender() {
  const steps = [
    { x: 52, t: "DISPATCH" },
    { x: 160, t: "DELIVERED" },
    { x: 268, t: "SIGNED" },
  ];
  return (
    <Frame label="Illustration of ePOD: three steps from dispatch to signature, with a signature captured on delivery.">
      <line x1="52" y1="38" x2="268" y2="38" stroke={LINE} strokeWidth="2" />
      <line x1="52" y1="38" x2="268" y2="38" stroke={GOLD} strokeWidth="2" strokeDasharray="216" strokeDashoffset="0" />
      {steps.map((s) => (
        <g key={s.t}>
          <circle cx={s.x} cy="38" r="7" fill={GOLD} />
          <text x={s.x} y="62" fontSize="9" letterSpacing="1.2" textAnchor="middle" fill={TEXT}>{s.t}</text>
        </g>
      ))}
      <rect x="20" y="84" width="280" height="78" rx="6" fill="none" stroke={LINE} />
      <text x="34" y="104" fontSize="8.5" letterSpacing="1.2" fill={TEXT}>PROOF OF DELIVERY</text>
      <line x1="34" y1="146" x2="206" y2="146" stroke={LINE} />
      <path d="M44 138 C54 116 62 126 66 136 C70 146 78 114 90 122 C98 128 94 142 108 134 C120 127 124 138 140 132 L172 130" fill="none" stroke={GOLD} strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="262" cy="124" r="16" fill="none" stroke={GOLD} strokeWidth="2" />
      <path d="M254 124 l6 6 l11 -12" fill="none" stroke={GOLD} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </Frame>
  );
}
