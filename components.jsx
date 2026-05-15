/* FlexMachine — shared components, icons, data */

// ─────────────────────────────────────────────────────────────
// Icon set (stroke-based, tech feel)
// ─────────────────────────────────────────────────────────────
const Icon = {
  back: (p) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" {...p}><path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  chevR: (p) => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" {...p}><path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  chevD: (p) => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" {...p}><path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  search: (p) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" {...p}><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2"/><path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
  filter: (p) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" {...p}><path d="M3 5h18M6 12h12M10 19h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
  home: (p) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" {...p}><path d="M3 11l9-7 9 7v9a2 2 0 01-2 2h-4v-7h-6v7H5a2 2 0 01-2-2v-9z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/></svg>,
  rentals: (p) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" {...p}><rect x="3" y="6" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.8"/><path d="M7 6V4m10 2V4M3 11h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>,
  host: (p) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" {...p}><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8"/><path d="M12 8v8M8 12h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>,
  profile: (p) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" {...p}><circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.8"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>,
  heart: (p) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" {...p}><path d="M12 21s-7-4.5-9-9c-1.3-3 .5-7 4-7 2 0 3.5 1 5 3 1.5-2 3-3 5-3 3.5 0 5.3 4 4 7-2 4.5-9 9-9 9z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/></svg>,
  share: (p) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" {...p}><path d="M12 3v13M7 8l5-5 5 5M5 14v5a2 2 0 002 2h10a2 2 0 002-2v-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  star: (p) => <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2l3 6.5 7 1-5 5 1 7-6-3.5L6 21.5l1-7-5-5 7-1L12 2z"/></svg>,
  bolt: (p) => <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M13 2L4 14h6l-2 8 10-13h-6l1-7z"/></svg>,
  cpu: (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" {...p}><rect x="5" y="5" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.6"/><rect x="9" y="9" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.6"/><path d="M9 1v3m6-3v3M9 20v3m6-3v3M1 9h3m-3 6h3m17-6h3m-3 6h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>,
  gpu: (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" {...p}><rect x="2" y="7" width="20" height="10" rx="2" stroke="currentColor" strokeWidth="1.6"/><circle cx="8" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.6"/><circle cx="16" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.6"/><path d="M5 17v3m14-3v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>,
  ram: (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" {...p}><rect x="2" y="6" width="20" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.6"/><path d="M6 6v12M10 6v12M14 6v12M18 6v12M2 20h2m4 0h2m4 0h2m4 0h2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>,
  ssd: (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" {...p}><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6"/><circle cx="8" cy="12" r="2" stroke="currentColor" strokeWidth="1.6"/><path d="M14 10h4M14 14h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>,
  fan: (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" {...p}><circle cx="12" cy="12" r="2" stroke="currentColor" strokeWidth="1.6"/><path d="M12 4c2 0 3 2 3 4-1.5 1-3 1-4 0 0-2 1-4 1-4zM20 12c0 2-2 3-4 3-1-1.5-1-3 0-4 2 0 4 1 4 1zM12 20c-2 0-3-2-3-4 1.5-1 3-1 4 0 0 2-1 4-1 4zM4 12c0-2 2-3 4-3 1 1.5 1 3 0 4-2 0-4-1-4-1z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/></svg>,
  mapPin: (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" {...p}><path d="M12 22s7-7 7-12a7 7 0 10-14 0c0 5 7 12 7 12z" stroke="currentColor" strokeWidth="1.8"/><circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.8"/></svg>,
  truck: (p) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" {...p}><path d="M3 6h11v10H3z M14 9h4l3 4v3h-7" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><circle cx="7" cy="18" r="2" stroke="currentColor" strokeWidth="1.8"/><circle cx="17" cy="18" r="2" stroke="currentColor" strokeWidth="1.8"/></svg>,
  check: (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" {...p}><path d="M4 12l5 5L20 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  x: (p) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" {...p}><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
  plus: (p) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" {...p}><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
  card: (p) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" {...p}><rect x="2" y="5" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.8"/><path d="M2 10h20M6 15h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>,
  pix: (p) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" {...p}><path d="M12 3l9 9-9 9-9-9 9-9zM7 8l5 5 5-5M7 16l5-5 5 5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/></svg>,
  shield: (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" {...p}><path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6l8-3z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/><path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  apple: (p) => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M16.5 12.5c0-2.5 2-3.7 2.1-3.7-1.1-1.7-2.9-1.9-3.5-2-1.5-.2-2.9.9-3.7.9s-1.9-.9-3.2-.8c-1.6 0-3.1 1-4 2.5-1.7 3-.4 7.4 1.3 9.8.8 1.2 1.7 2.5 3 2.4s1.7-.8 3.2-.8 1.9.8 3.2.8 2.2-1.2 3-2.4c.9-1.3 1.3-2.6 1.3-2.7-1.7-.6-3.7-2.4-3.7-4z M14.5 6.2c.7-.8 1.1-1.9 1-3-1 .1-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.5 2.8-1.4z"/></svg>,
  google: (p) => <svg width="18" height="18" viewBox="0 0 24 24" {...p}><path fill="#4285f4" d="M22 12.2c0-.8-.1-1.6-.2-2.3H12v4.3h5.6c-.2 1.3-1 2.4-2 3.2v2.6h3.3c1.9-1.8 3.1-4.4 3.1-7.8z"/><path fill="#34a853" d="M12 22c2.7 0 5-.9 6.7-2.4l-3.3-2.6c-.9.6-2.1 1-3.4 1-2.6 0-4.8-1.7-5.6-4.1H3v2.6C4.7 19.9 8.1 22 12 22z"/><path fill="#fbbc04" d="M6.4 13.9c-.4-1.3-.4-2.6 0-3.8V7.4H3c-1.4 2.8-1.4 6.1 0 8.9l3.4-2.4z"/><path fill="#ea4335" d="M12 5.9c1.4 0 2.7.5 3.7 1.4l2.8-2.8C16.9 2.9 14.5 2 12 2 8.1 2 4.7 4.2 3 7.4l3.4 2.6c.8-2.4 3-4.1 5.6-4.1z"/></svg>,
  flame: (p) => <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2s4 4 4 8a4 4 0 11-8 0c0-2 1.5-3 1.5-3S8 9 8 12c-1 0-3-2-3-5 0 0 2 1 3 0 0-3 2-4 2-4s1 1 1 3c1-1 1-4 1-4z"/></svg>,
  globe: (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" {...p}><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" stroke="currentColor" strokeWidth="1.6"/></svg>,
  bell: (p) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" {...p}><path d="M6 8a6 6 0 1112 0v5l2 3H4l2-3V8z M10 19a2 2 0 004 0" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"/></svg>,
  qr: (p) => <svg width="120" height="120" viewBox="0 0 120 120" {...p}>
    <rect width="120" height="120" fill="#fff"/>
    {Array.from({length: 14}, (_, i) =>
      Array.from({length: 14}, (_, j) => {
        const hash = (i * 31 + j * 17 + i*j) % 7;
        const isCorner = (i<3 && j<3) || (i<3 && j>10) || (i>10 && j<3);
        if (isCorner) return null;
        return hash < 3 ? <rect key={`${i}-${j}`} x={5 + j * 7.8} y={5 + i * 7.8} width="7" height="7" fill="#000"/> : null;
      })
    )}
    {[[5,5],[5,86],[86,5]].map(([x,y],i)=> (
      <g key={i}>
        <rect x={x} y={y} width="29" height="29" fill="#000"/>
        <rect x={x+4} y={y+4} width="21" height="21" fill="#fff"/>
        <rect x={x+8} y={y+8} width="13" height="13" fill="#000"/>
      </g>
    ))}
  </svg>,
  sliders: (p) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" {...p}><path d="M4 6h12M4 12h6M4 18h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><circle cx="19" cy="6" r="2" stroke="currentColor" strokeWidth="2"/><circle cx="13" cy="12" r="2" stroke="currentColor" strokeWidth="2"/><circle cx="20" cy="18" r="2" stroke="currentColor" strokeWidth="2"/></svg>,
};

// ─────────────────────────────────────────────────────────────
// Hardware data (realistic)
// ─────────────────────────────────────────────────────────────
const HARDWARE = [
  {
    id: 'phantom-x',
    name: 'Phantom X',
    tier: 'Elite',
    tagline: 'Flagship gaming rig',
    gpu: 'RTX 4090 24GB',
    cpu: 'Ryzen 9 7950X3D',
    ram: '64GB DDR5 6000MHz',
    storage: '2TB NVMe Gen4',
    cooling: '360mm AIO',
    daily: 150, weekly: 890, monthly: 2900,
    rating: 4.9, reviews: 142, host: 'flexpool',
    location: 'Belo Horizonte · MG',
    delivery: 'Same-day · Free',
    available: 8,
    badge: 'Hot',
    palette: ['#7C5CFF', '#FF45B5'],
    benchmarks: { '4K Gaming': 142, 'Blender': 98, 'Stable Diffusion': 21 },
  },
  {
    id: 'vortex-studio',
    name: 'Vortex Studio',
    tier: 'Pro',
    tagline: 'Creator workstation',
    gpu: 'RTX 4080 Super 16GB',
    cpu: 'Intel Core i9-14900K',
    ram: '32GB DDR5 5600MHz',
    storage: '1TB NVMe Gen4',
    cooling: '280mm AIO',
    daily: 120, weekly: 720, monthly: 2200,
    rating: 4.8, reviews: 89, host: 'kreatorlab',
    location: 'São Paulo · SP',
    delivery: 'Next-day · R$ 25',
    available: 4,
    badge: null,
    palette: ['#2BE0F5', '#7C5CFF'],
    benchmarks: { 'DaVinci Resolve': 95, 'Cinema 4D': 91, 'Premiere': 88 },
  },
  {
    id: 'nomadcore',
    name: 'NomadCore',
    tier: 'Mid',
    tagline: 'Compact powerhouse',
    gpu: 'RTX 4070 Ti 12GB',
    cpu: 'Ryzen 7 7800X3D',
    ram: '32GB DDR5 6000MHz',
    storage: '1TB NVMe Gen4',
    cooling: 'Air · Noctua D15',
    daily: 90, weekly: 540, monthly: 1700,
    rating: 4.7, reviews: 213, host: 'compactmod',
    location: 'Belo Horizonte · MG',
    delivery: 'Same-day · Free',
    available: 12,
    badge: 'Top rated',
    palette: ['#B7FF3D', '#2BE0F5'],
    benchmarks: { '1440p Gaming': 130, 'Streaming': 92, 'Editing': 80 },
  },
  {
    id: 'renderforge',
    name: 'RenderForge Pro',
    tier: 'Studio',
    tagline: 'Render & ML beast',
    gpu: 'Dual RTX 4090 24GB',
    cpu: 'Threadripper Pro 7975WX',
    ram: '128GB DDR5 ECC',
    storage: '4TB NVMe RAID',
    cooling: 'Custom loop',
    daily: 280, weekly: 1700, monthly: 5800,
    rating: 5.0, reviews: 31, host: 'flexpool',
    location: 'São Paulo · SP',
    delivery: 'Next-day · R$ 80',
    available: 2,
    badge: 'Premium',
    palette: ['#FF45B5', '#7C5CFF'],
    benchmarks: { 'V-Ray': 100, 'LLM Inference': 98, 'Houdini': 96 },
  },
  {
    id: 'stealth-m16',
    name: 'Stealth M16',
    tier: 'Laptop',
    tagline: 'Portable RTX 4080',
    gpu: 'RTX 4080 Mobile 12GB',
    cpu: 'Ryzen 9 7945HX',
    ram: '32GB DDR5',
    storage: '1TB NVMe',
    cooling: 'Vapor chamber',
    daily: 70, weekly: 420, monthly: 1400,
    rating: 4.6, reviews: 67, host: 'roaming.rigs',
    location: 'Belo Horizonte · MG',
    delivery: 'Same-day · Free',
    available: 6,
    badge: null,
    palette: ['#7C5CFF', '#B7FF3D'],
    benchmarks: { 'AAA Gaming': 88, 'Travel-ready': 100, 'Battery': 60 },
  },
  {
    id: 'mac-studio',
    name: 'Mac Studio M2 Ultra',
    tier: 'Pro',
    tagline: 'For Apple natives',
    gpu: 'M2 Ultra 76-core GPU',
    cpu: 'M2 Ultra 24-core',
    ram: '192GB Unified',
    storage: '8TB SSD',
    cooling: 'Silent',
    daily: 220, weekly: 1320, monthly: 4100,
    rating: 4.9, reviews: 54, host: 'flexpool',
    location: 'São Paulo · SP',
    delivery: 'Next-day · R$ 45',
    available: 3,
    badge: 'macOS',
    palette: ['#FFFFFF', '#7C5CFF'],
    benchmarks: { 'Final Cut': 100, 'Logic Pro': 100, 'Xcode': 99 },
  },
];

const findHW = (id) => HARDWARE.find(h => h.id === id) || HARDWARE[0];

// ─────────────────────────────────────────────────────────────
// Shared UI bits
// ─────────────────────────────────────────────────────────────

// iOS status bar (dark)
function StatusBar({ time = '9:41' }) {
  return (
    <div style={{
      height: 48, display: 'flex', alignItems: 'center',
      justifyContent: 'space-between', padding: '0 28px',
      fontFamily: 'var(--font-ui)', fontSize: 16, fontWeight: 600,
      color: '#fff', flexShrink: 0,
    }}>
      <span>{time}</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <svg width="18" height="11" viewBox="0 0 18 11"><rect x="0" y="7" width="3" height="4" rx=".5" fill="#fff"/><rect x="4.5" y="5" width="3" height="6" rx=".5" fill="#fff"/><rect x="9" y="2.5" width="3" height="8.5" rx=".5" fill="#fff"/><rect x="13.5" y="0" width="3" height="11" rx=".5" fill="#fff"/></svg>
        <svg width="16" height="11" viewBox="0 0 16 11"><path d="M8 3a8 8 0 015.5 2.1l1-1.1a9.5 9.5 0 00-13 0l1 1.1A8 8 0 018 3z M8 6a5 5 0 013.4 1.4l1-1.1a6.5 6.5 0 00-8.8 0l1 1.1A5 5 0 018 6z" fill="#fff"/><circle cx="8" cy="9.5" r="1.3" fill="#fff"/></svg>
        <svg width="25" height="11" viewBox="0 0 25 11"><rect x=".5" y=".5" width="21" height="10" rx="2.5" stroke="#fff" strokeOpacity=".4" fill="none"/><rect x="2" y="2" width="18" height="7" rx="1.2" fill="#fff"/><path d="M23 3v5c.7-.3 1-1 1-2.5S23.7 3.3 23 3z" fill="#fff" opacity=".4"/></svg>
      </div>
    </div>
  );
}

function HomeIndicator() {
  return (
    <div style={{ height: 34, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 8, flexShrink: 0 }}>
      <div style={{ width: 134, height: 5, background: '#fff', borderRadius: 99 }}/>
    </div>
  );
}

// Top bar
function TopBar({ title, onBack, right, transparent = false }) {
  return (
    <div style={{
      padding: '10px 18px 12px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      gap: 8, flexShrink: 0,
      background: transparent ? 'transparent' : 'var(--bg)',
      borderBottom: transparent ? 'none' : '1px solid var(--border)',
    }}>
      <div style={{ width: 36, display: 'flex', alignItems: 'center' }}>
        {onBack && (
          <button onClick={onBack} style={{
            width: 36, height: 36, borderRadius: 12, border: '1px solid var(--border)',
            background: 'var(--surface)', color: 'var(--fg)', display: 'grid', placeItems: 'center', cursor: 'pointer',
          }}><Icon.back/></button>
        )}
      </div>
      <div style={{ fontSize: 16, fontWeight: 600, letterSpacing: '-0.01em', textAlign: 'center', flex: 1 }}>{title}</div>
      <div style={{ width: 36, display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>{right}</div>
    </div>
  );
}

// TabBar
function TabBar({ active, onChange }) {
  const tabs = [
    { id: 'home', label: 'Browse', icon: Icon.home },
    { id: 'rentals', label: 'Rentals', icon: Icon.rentals },
    { id: 'host', label: 'Host', icon: Icon.host },
    { id: 'profile', label: 'Profile', icon: Icon.profile },
  ];
  return (
    <div className="tabbar">
      {tabs.map(t => {
        const on = active === t.id;
        const I = t.icon;
        return (
          <button key={t.id} className={on ? 'on' : ''} onClick={() => onChange(t.id)}>
            <I/>
            <span>{t.label}</span>
            <span className="tab-pip"/>
          </button>
        );
      })}
    </div>
  );
}

// Logo lockup
function FlexLogo({ size = 22, mono = false }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{
        width: size, height: size,
        background: mono ? '#fff' : 'linear-gradient(135deg, #9D85FF 0%, #6D4DFF 60%, #FF45B5 100%)',
        borderRadius: 6, position: 'relative',
        boxShadow: mono ? 'none' : '0 0 14px var(--violet-glow)',
        display: 'grid', placeItems: 'center',
      }}>
        <span style={{
          color: mono ? '#08080C' : '#fff',
          fontFamily: 'var(--font-mono)',
          fontWeight: 700,
          fontSize: size * 0.55,
          lineHeight: 1,
        }}>/</span>
      </div>
      <span style={{
        fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: size * 0.78,
        letterSpacing: '-0.02em', color: mono ? '#08080C' : '#fff',
      }}>
        flex<span style={{ color: mono ? '#08080C' : 'var(--violet-2)' }}>machine</span>
      </span>
    </div>
  );
}

// Hardware visual (placeholder, monogrammed by id) — feels like product art
function RigVisual({ hw, height = 180 }) {
  const [c1, c2] = hw.palette;
  return (
    <div style={{
      position: 'relative', height, borderRadius: 16, overflow: 'hidden',
      background:
        `radial-gradient(120% 80% at 50% 100%, ${c1}30, transparent 60%),` +
        `radial-gradient(80% 60% at 80% 0%, ${c2}25, transparent 65%),` +
        `linear-gradient(180deg, #1B1B26 0%, #0C0C14 100%)`,
      border: '1px solid var(--border)',
    }}>
      {/* grid */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
        maskImage: 'radial-gradient(60% 60% at 50% 60%, #000 30%, transparent 80%)',
      }}/>
      {/* tower silhouette */}
      <svg viewBox="0 0 200 200" width="100%" height="100%" style={{ position: 'absolute', inset: 0 }} preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id={`g-${hw.id}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#2A2A38"/>
            <stop offset="100%" stopColor="#0C0C14"/>
          </linearGradient>
          <linearGradient id={`l-${hw.id}`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor={c1}/>
            <stop offset="100%" stopColor={c2}/>
          </linearGradient>
        </defs>
        {/* case */}
        <rect x="62" y="50" width="76" height="116" rx="6" fill={`url(#g-${hw.id})`} stroke="#3A3A4A" strokeWidth="0.8"/>
        {/* glass panel */}
        <rect x="68" y="56" width="64" height="104" rx="4" fill="#08080C" stroke="#26263A" strokeWidth="0.6"/>
        {/* gpu inside */}
        <rect x="74" y="92" width="52" height="14" rx="2" fill="#1A1A24" stroke={c1} strokeWidth="0.6" opacity="0.9"/>
        <rect x="74" y="106" width="52" height="3" rx="1" fill={c1} opacity="0.6"/>
        {/* fans */}
        {[120, 140].map((y, i) => (
          <g key={i} transform={`translate(100 ${y})`}>
            <circle r="8" fill="#0C0C14" stroke="#2A2A38" strokeWidth="0.6"/>
            <circle r="2" fill={i === 0 ? c1 : c2}/>
            {[0,60,120,180,240,300].map(a => (
              <rect key={a} x="-0.6" y="-7" width="1.2" height="6" fill="#3A3A4A" transform={`rotate(${a})`}/>
            ))}
          </g>
        ))}
        {/* rgb strip */}
        <rect x="68" y="68" width="64" height="2" fill={`url(#l-${hw.id})`} opacity="0.85"/>
        <rect x="68" y="156" width="64" height="2" fill={`url(#l-${hw.id})`} opacity="0.6"/>
        {/* power button */}
        <circle cx="100" cy="80" r="1.4" fill={c1}/>
        {/* base shadow */}
        <ellipse cx="100" cy="172" rx="46" ry="3" fill="#000" opacity="0.6"/>
      </svg>

      {/* corner stamp */}
      <div style={{
        position: 'absolute', top: 10, left: 12,
        fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase',
        color: 'rgba(255,255,255,0.5)',
      }}>// {hw.tier}</div>
      <div style={{
        position: 'absolute', top: 10, right: 12,
        fontFamily: 'var(--font-mono)', fontSize: 9, color: 'rgba(255,255,255,0.4)',
      }}>#{hw.id.slice(0,6).toUpperCase()}</div>
    </div>
  );
}

// Hardware list card
function HardwareCard({ hw, onClick }) {
  return (
    <div className="card press" onClick={onClick} style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <RigVisual hw={hw} height={140}/>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
        <div>
          <div style={{ fontSize: 16, fontWeight: 600, letterSpacing: '-0.01em' }}>{hw.name}</div>
          <div style={{ fontSize: 12, color: 'var(--fg-3)', marginTop: 2 }}>{hw.tagline}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div className="mono" style={{ fontSize: 14, fontWeight: 600, color: 'var(--violet-2)' }}>R$ {hw.daily}</div>
          <div className="mono" style={{ fontSize: 10, color: 'var(--fg-3)' }}>/ day</div>
        </div>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
        <span className="spec-pill"><Icon.gpu/> {hw.gpu.split(' ').slice(0,3).join(' ')}</span>
        <span className="spec-pill"><Icon.cpu/> {hw.cpu.split(' ').slice(0,3).join(' ')}</span>
        <span className="spec-pill"><Icon.ram/> {hw.ram.split(' ')[0]}</span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11, color: 'var(--fg-3)' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <Icon.star style={{ color: '#FFB547' }}/> {hw.rating} · {hw.reviews}
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <span className="dot dot-success"/> {hw.available} available
        </span>
      </div>
    </div>
  );
}

// Section title
function SectionTitle({ children, action }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '0 18px', marginBottom: 12 }}>
      <h3 style={{ margin: 0, fontSize: 17, fontWeight: 600, letterSpacing: '-0.02em' }}>{children}</h3>
      {action && <button onClick={action.onClick} style={{ background: 'none', border: 'none', color: 'var(--violet-2)', fontSize: 13, fontWeight: 500, cursor: 'pointer', fontFamily: 'var(--font-ui)' }}>{action.label}</button>}
    </div>
  );
}

Object.assign(window, {
  Icon, HARDWARE, findHW,
  StatusBar, HomeIndicator, TopBar, TabBar, FlexLogo,
  RigVisual, HardwareCard, SectionTitle,
});
