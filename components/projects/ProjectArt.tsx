/** Original illustrations for the work page. They are not screenshots of client systems. */
const navy = "#071526", gold = "#c6a15b", sand = "#f6f1e8", line = "#e4dccf", soft = "#163556";

export function FashionArt({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 480 340" role="img" aria-label={label} className="h-auto w-full rounded-3xl bg-navy">
      <rect x="44" y="22" width="156" height="296" rx="26" fill={sand} />
      <rect x="94" y="32" width="56" height="8" rx="4" fill={navy} />
      <rect x="60" y="54" width="124" height="74" rx="12" fill={gold} />
      <path d="M108 70l14 8 14-8 16 12-9 12-7-4v32h-28V90l-7 4-9-12z" fill={navy} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${60 + (i % 2) * 66} ${138 + Math.floor(i / 2) * 68})`}>
          <rect width="58" height="60" rx="9" fill="#fff" stroke={line} />
          <path d="M24 10h10l9 24H15z" fill={i % 3 === 0 ? soft : gold} />
          <rect x="9" y="42" width="40" height="5" rx="2.5" fill={line} />
          <rect x="9" y="50" width="24" height="5" rx="2.5" fill={navy} />
        </g>
      ))}
      <rect x="60" y="278" width="124" height="24" rx="12" fill={navy} />
      {[58, 170, 282].map((y) => (
        <g key={y}>
          <path d={`M200 170C260 170 260 ${y} 320 ${y}`} fill="none" stroke={gold} strokeWidth="2.5" strokeDasharray="6 6" />
          <g transform={`translate(320 ${y - 36})`}>
            <rect width="112" height="72" rx="14" fill={soft} />
            <path d="M28 30h56l-6-14H34z" fill={gold} />
            <rect x="34" y="30" width="44" height="28" fill={sand} />
            <rect x="50" y="40" width="12" height="18" fill={navy} />
          </g>
        </g>
      ))}
    </svg>
  );
}

export function HealthArt({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 480 340" role="img" aria-label={label} className="h-auto w-full rounded-3xl bg-navy">
      <rect x="34" y="34" width="412" height="272" rx="18" fill={sand} />
      <path d="M34 52a18 18 0 0 1 18-18h376a18 18 0 0 1 18 18v18H34z" fill={soft} />
      {[56, 74, 92].map((x) => <circle key={x} cx={x} cy="52" r="5" fill={gold} />)}
      <rect x="52" y="88" width="72" height="200" rx="12" fill={navy} />
      <path d="M80 104h16v12h12v16H96v12H80v-12H68v-16h12z" fill={gold} />
      {[168, 192, 216, 240].map((y) => <rect key={y} x="66" y={y} width="44" height="7" rx="3.5" fill={soft} />)}
      <rect x="140" y="88" width="288" height="94" rx="12" fill="#fff" stroke={line} />
      <path d="M158 138h58l14-30 22 58 18-42 12 14h128" fill="none" stroke={gold} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${140 + i * 98} 196)`}>
          <rect width="92" height="92" rx="12" fill="#fff" stroke={line} />
          <circle cx="46" cy="32" r="16" fill={i === 1 ? gold : soft} />
          <rect x="18" y="60" width="56" height="7" rx="3.5" fill={navy} />
          <rect x="28" y="73" width="36" height="6" rx="3" fill={line} />
        </g>
      ))}
    </svg>
  );
}

function Frame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 480 340" role="img" aria-label={label} className="h-auto w-full rounded-3xl bg-navy">
      <rect x="34" y="34" width="412" height="272" rx="18" fill={sand} />
      <path d="M34 52a18 18 0 0 1 18-18h376a18 18 0 0 1 18 18v18H34z" fill={soft} />
      {[56, 74, 92].map((x) => <circle key={x} cx={x} cy="52" r="5" fill={gold} />)}
      {children}
    </svg>
  );
}

function WebsiteArt({ label }: { label: string }) {
  return (
    <Frame label={label}>
      <rect x="52" y="86" width="376" height="104" rx="12" fill={navy} />
      <rect x="74" y="108" width="170" height="14" rx="7" fill={sand} />
      <rect x="74" y="132" width="130" height="8" rx="4" fill={line} />
      <rect x="74" y="154" width="80" height="20" rx="10" fill={gold} />
      <circle cx="362" cy="138" r="34" fill={soft} />
      <path d="M346 138h32M362 122v32M362 104a34 34 0 0 0 0 68" stroke={gold} strokeWidth="3" fill="none" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${52 + i * 130} 204)`}>
          <rect width="116" height="86" rx="12" fill="#fff" stroke={line} />
          <rect x="16" y="16" width="30" height="30" rx="8" fill={i === 1 ? gold : soft} />
          <rect x="16" y="58" width="78" height="7" rx="3.5" fill={navy} />
          <rect x="16" y="71" width="54" height="6" rx="3" fill={line} />
        </g>
      ))}
    </Frame>
  );
}

function StoreArt({ label }: { label: string }) {
  return (
    <Frame label={label}>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${52 + (i % 2) * 122} ${86 + Math.floor(i / 2) * 106})`}>
          <rect width="108" height="94" rx="12" fill="#fff" stroke={line} />
          <rect x="34" y="14" width="40" height="38" rx="8" fill={i % 3 === 0 ? gold : soft} />
          <rect x="16" y="62" width="76" height="7" rx="3.5" fill={navy} />
          <rect x="30" y="76" width="48" height="8" rx="4" fill={gold} />
        </g>
      ))}
      <rect x="300" y="86" width="128" height="200" rx="14" fill={navy} />
      <path d="M326 118h12l12 46h46l10-32h-62" fill="none" stroke={gold} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="356" cy="182" r="7" fill={sand} />
      <circle cx="390" cy="182" r="7" fill={sand} />
      {[210, 228].map((y) => <rect key={y} x="320" y={y} width="88" height="8" rx="4" fill={soft} />)}
      <rect x="320" y="250" width="88" height="22" rx="11" fill={gold} />
    </Frame>
  );
}

function ErpArt({ label }: { label: string }) {
  const nodes = [[60, 90], [320, 90], [60, 226], [320, 226]];
  return (
    <Frame label={label}>
      <path d="M160 118L240 188L320 118M160 254L240 188L320 254" fill="none" stroke={gold} strokeWidth="3" strokeDasharray="6 6" />
      {nodes.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <rect width="100" height="62" rx="12" fill="#fff" stroke={line} />
          {[0, 1, 2].map((b) => <rect key={b} x={20 + b * 22} y={46 - 12 - ((b + i) % 3) * 8} width="14" height={12 + ((b + i) % 3) * 8} rx="3" fill={b === 1 ? gold : soft} />)}
        </g>
      ))}
      <circle cx="240" cy="188" r="46" fill={navy} />
      <circle cx="240" cy="174" r="13" fill={gold} />
      <path d="M216 210a24 20 0 0 1 48 0z" fill={gold} />
    </Frame>
  );
}

function AutomationArt({ label }: { label: string }) {
  return (
    <Frame label={label}>
      <path d="M140 140H190M290 140H340M390 174V226H340M240 226H190" fill="none" stroke={gold} strokeWidth="3" strokeDasharray="6 6" />
      {[[52, 106], [190, 106], [340, 106], [240, 192], [90, 192]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <rect width="100" height="68" rx="14" fill={i === 1 ? navy : "#fff"} stroke={line} />
          <circle cx="28" cy="34" r="14" fill={i === 4 ? gold : soft} />
          <path d="M22 34l5 5 8-9" fill="none" stroke="#fff" strokeWidth="3" />
          <rect x="50" y="26" width="38" height="6" rx="3" fill={gold} />
          <rect x="50" y="38" width="28" height="5" rx="2.5" fill={line} />
        </g>
      ))}
    </Frame>
  );
}

export function ProjectArt({ kind, label }: { kind: "fashion" | "health" | "website" | "store" | "erp" | "automation"; label: string }) {
  const Art = { fashion: FashionArt, health: HealthArt, website: WebsiteArt, store: StoreArt, erp: ErpArt, automation: AutomationArt }[kind];
  return <Art label={label} />;
}
