/* FlexMachine — Browse screens (Home, Detail, Plan, Filters) */

// ─────────────────────────────────────────────────────────────
// Home (listing)
// ─────────────────────────────────────────────────────────────
function ScreenHome({ nav, openFilters, setTab }) {
  const [tab, setLocalTab] = React.useState('all');
  const [search, setSearch] = React.useState('');
  const cats = [
    { id: 'all', label: 'All rigs', count: HARDWARE.length },
    { id: 'gaming', label: '🎮 Gaming', count: 18 },
    { id: 'creator', label: '🎬 Creator', count: 9 },
    { id: 'ml', label: '🧠 ML / AI', count: 4 },
    { id: 'laptop', label: '💼 Portable', count: 7 },
  ];
  const featured = HARDWARE[0];
  const rest = HARDWARE.slice(1);

  return (
    <div className="fm-screen">
      <StatusBar/>

      <div className="fm-screen-scroll" style={{ paddingBottom: 16 }}>
        {/* Header */}
        <div style={{ padding: '12px 18px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div className="eyebrow">// Belo Horizonte, MG <Icon.chevD style={{ display: 'inline', verticalAlign: 'middle', marginLeft: 2 }}/></div>
            <div style={{ fontSize: 19, fontWeight: 700, letterSpacing: '-0.02em', marginTop: 2 }}>
              Olá, Camila <span style={{ color: 'var(--violet-2)' }}>/</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button style={iconBtn}><Icon.bell/></button>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'linear-gradient(135deg, #7C5CFF, #FF45B5)',
              display: 'grid', placeItems: 'center',
              color: '#fff', fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 13,
            }}>CL</div>
          </div>
        </div>

        {/* Search + filter */}
        <div style={{ padding: '0 18px 16px', display: 'flex', gap: 8 }}>
          <div className="input-wrap" style={{ flex: 1 }}>
            <span className="input-icon"><Icon.search/></span>
            <input className="input" placeholder="Search GPU, CPU, model…" value={search} onChange={e=>setSearch(e.target.value)}/>
          </div>
          <button onClick={openFilters} style={{
            ...iconBtn, width: 50, height: 50, borderRadius: 14,
            background: 'var(--violet-soft)', borderColor: 'var(--violet)', color: 'var(--violet-2)',
          }}><Icon.sliders/></button>
        </div>

        {/* Category chips */}
        <div style={{ overflowX: 'auto', overflowY: 'hidden', marginBottom: 18 }}>
          <div style={{ display: 'flex', gap: 8, padding: '0 18px', width: 'max-content' }}>
            {cats.map(c => (
              <button key={c.id} onClick={() => setLocalTab(c.id)} className={`chip ${tab === c.id ? 'chip-on' : ''}`} style={{ padding: '8px 14px', fontSize: 12 }}>
                {c.label} <span style={{ opacity: 0.6 }}>· {c.count}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Featured banner */}
        <div style={{ padding: '0 18px', marginBottom: 22 }}>
          <SectionTitle action={{ label: 'See all →' }}>This week's drop</SectionTitle>
        </div>
        <div style={{ padding: '0 18px', marginBottom: 22 }}>
          <div className="card press" onClick={() => nav('detail', { id: featured.id })} style={{ padding: 0, overflow: 'hidden', position: 'relative' }}>
            <div style={{ position: 'relative' }}>
              <RigVisual hw={featured} height={200}/>
              <div style={{
                position: 'absolute', top: 12, left: 12,
                display: 'flex', alignItems: 'center', gap: 4,
                padding: '4px 10px', borderRadius: 99,
                background: 'rgba(255,69,181,0.18)', border: '1px solid var(--magenta)',
                color: '#fff', fontSize: 10, fontFamily: 'var(--font-mono)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase',
              }}>
                <Icon.flame style={{ color: 'var(--magenta)' }}/> Hot · {featured.available} left
              </div>
            </div>
            <div style={{ padding: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                <div>
                  <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em' }}>{featured.name}</div>
                  <div style={{ fontSize: 13, color: 'var(--fg-3)', marginTop: 2 }}>{featured.tagline} · {featured.tier}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="mono" style={{ fontSize: 20, fontWeight: 700, color: 'var(--violet-2)' }}>R$ {featured.daily}</div>
                  <div className="mono" style={{ fontSize: 10, color: 'var(--fg-3)' }}>per day</div>
                </div>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                <span className="spec-pill"><Icon.gpu/> RTX 4090</span>
                <span className="spec-pill"><Icon.cpu/> Ryzen 9 7950X3D</span>
                <span className="spec-pill"><Icon.ram/> 64GB DDR5</span>
                <span className="spec-pill"><Icon.ssd/> 2TB</span>
              </div>
            </div>
          </div>
        </div>

        {/* All rigs */}
        <div style={{ padding: '0 18px', marginBottom: 12 }}>
          <SectionTitle action={{ label: 'Sort: Popular' }}>Available now</SectionTitle>
        </div>
        <div style={{ padding: '0 18px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {rest.map(hw => (
            <CompactCard key={hw.id} hw={hw} onClick={() => nav('detail', { id: hw.id })}/>
          ))}
        </div>

        {/* Banner — be a host */}
        <div style={{ padding: '24px 18px 8px' }}>
          <div onClick={() => setTab('host')} className="press" style={{
            padding: 16, borderRadius: 16, cursor: 'pointer',
            background: 'linear-gradient(135deg, rgba(124,92,255,0.18), rgba(43,224,245,0.08))',
            border: '1px solid var(--violet)', position: 'relative', overflow: 'hidden',
          }}>
            <div className="eyebrow" style={{ color: 'var(--violet-2)' }}>// EARN</div>
            <div style={{ fontSize: 16, fontWeight: 600, letterSpacing: '-0.01em', marginTop: 4 }}>
              Got idle hardware? List it.
            </div>
            <div style={{ fontSize: 12, color: 'var(--fg-2)', marginTop: 4 }}>
              Average host earns <span className="mono" style={{ color: 'var(--violet-2)', fontWeight: 600 }}>R$ 2,200/mo</span>
            </div>
            <div style={{ position: 'absolute', right: -10, bottom: -10, opacity: 0.5 }}>
              <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                <rect x="20" y="14" width="40" height="60" rx="4" stroke="#9D85FF" strokeWidth="1.2"/>
                <rect x="26" y="32" width="28" height="8" rx="1" fill="#7C5CFF" opacity="0.5"/>
                <circle cx="40" cy="58" r="6" stroke="#9D85FF" strokeWidth="1"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const iconBtn = {
  width: 36, height: 36, borderRadius: 10,
  background: 'var(--surface)', border: '1px solid var(--border)',
  display: 'grid', placeItems: 'center', color: 'var(--fg-2)', cursor: 'pointer',
};

function CompactCard({ hw, onClick }) {
  return (
    <div className="card press" onClick={onClick} style={{ padding: 8, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <RigVisual hw={hw} height={104}/>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: '-0.01em' }}>{hw.name}</div>
          <div className="mono" style={{ fontSize: 12, fontWeight: 600, color: 'var(--violet-2)' }}>R${hw.daily}</div>
        </div>
        <div style={{ fontSize: 10, color: 'var(--fg-3)', marginTop: 2, fontFamily: 'var(--font-mono)' }}>
          {hw.gpu.split(' ').slice(0,2).join(' ')}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontSize: 10, color: 'var(--fg-3)' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
            <Icon.star style={{ color: '#FFB547', width: 10, height: 10 }}/> {hw.rating}
          </span>
          <span><span className="dot dot-success"/> {hw.available}</span>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Filters bottom sheet
// ─────────────────────────────────────────────────────────────
function ScreenFilters({ nav, close }) {
  const [gpu, setGpu] = React.useState(['RTX 4090']);
  const [cpu, setCpu] = React.useState([]);
  const [ram, setRam] = React.useState(32);
  const [price, setPrice] = React.useState(180);

  const toggle = (arr, set, val) => set(arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val]);

  return (
    <div className="fm-screen" style={{ background: 'var(--bg-1)' }}>
      <StatusBar/>
      <TopBar title="Filters" onBack={close} right={
        <button onClick={() => { setGpu([]); setCpu([]); setRam(16); setPrice(280); }} style={{
          background: 'none', border: 'none', color: 'var(--fg-2)', fontSize: 13, cursor: 'pointer',
        }}>Reset</button>
      }/>
      <div className="fm-screen-scroll" style={{ padding: '20px 20px 100px' }}>

        {/* GPU */}
        <FilterGroup label="GPU" icon={<Icon.gpu/>}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {['RTX 4090', 'RTX 4080', 'RTX 4070', 'RTX 4060', 'M2 Ultra', 'Dual GPU'].map(g => (
              <button key={g} onClick={() => toggle(gpu, setGpu, g)} className={`chip ${gpu.includes(g) ? 'chip-on' : ''}`}>
                {g}
              </button>
            ))}
          </div>
        </FilterGroup>

        {/* CPU */}
        <FilterGroup label="CPU" icon={<Icon.cpu/>}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {['Ryzen 9', 'Ryzen 7', 'Core i9', 'Core i7', 'Threadripper', 'Apple Silicon'].map(c => (
              <button key={c} onClick={() => toggle(cpu, setCpu, c)} className={`chip ${cpu.includes(c) ? 'chip-on' : ''}`}>
                {c}
              </button>
            ))}
          </div>
        </FilterGroup>

        {/* RAM slider */}
        <FilterGroup label={`RAM — at least ${ram}GB`} icon={<Icon.ram/>}>
          <input type="range" min="8" max="128" step="8" value={ram} onChange={e => setRam(+e.target.value)} style={{ width: '100%', accentColor: '#7C5CFF' }}/>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-3)', marginTop: 4 }}>
            <span>8GB</span><span>64GB</span><span>128GB</span>
          </div>
        </FilterGroup>

        {/* Price */}
        <FilterGroup label={`Max R$ ${price}/day`} icon={<span className="mono" style={{ fontWeight: 700, color: 'var(--violet-2)' }}>R$</span>}>
          <input type="range" min="50" max="300" step="10" value={price} onChange={e => setPrice(+e.target.value)} style={{ width: '100%', accentColor: '#7C5CFF' }}/>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-3)', marginTop: 4 }}>
            <span>R$50</span><span>R$175</span><span>R$300+</span>
          </div>
        </FilterGroup>

        {/* Delivery */}
        <FilterGroup label="Delivery" icon={<Icon.truck/>}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {['Same-day available', 'Free delivery only', 'Pickup at locker'].map((l, i) => (
              <label key={l} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, color: 'var(--fg-2)', cursor: 'pointer' }}>
                <span style={{
                  width: 20, height: 20, borderRadius: 6,
                  border: `1.5px solid ${i === 0 ? 'var(--violet)' : 'var(--border-strong)'}`,
                  background: i === 0 ? 'var(--violet)' : 'transparent',
                  display: 'grid', placeItems: 'center', color: '#fff',
                }}>{i === 0 && <Icon.check style={{ width: 12, height: 12 }}/>}</span>
                {l}
              </label>
            ))}
          </div>
        </FilterGroup>
      </div>

      {/* Sticky bottom action */}
      <div style={{
        padding: '12px 20px 8px',
        background: 'linear-gradient(180deg, transparent 0%, var(--bg) 30%)',
        borderTop: '1px solid var(--border)',
      }}>
        <button className="btn btn-primary btn-block" onClick={close}>
          Show 12 results
        </button>
      </div>
      <HomeIndicator/>
    </div>
  );
}

function FilterGroup({ label, icon, children }) {
  return (
    <div style={{ marginBottom: 22 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <span style={{ color: 'var(--violet-2)' }}>{icon}</span>
        <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: '-0.01em' }}>{label}</span>
      </div>
      {children}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Detail
// ─────────────────────────────────────────────────────────────
function ScreenDetail({ nav, back, hwId }) {
  const hw = findHW(hwId);
  const [liked, setLiked] = React.useState(false);

  return (
    <div className="fm-screen">
      <StatusBar/>

      {/* Floating top bar */}
      <div style={{ position: 'absolute', top: 48, left: 0, right: 0, zIndex: 10, padding: '8px 18px', display: 'flex', justifyContent: 'space-between' }}>
        <button onClick={back} style={floatBtn}><Icon.back/></button>
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={floatBtn}><Icon.share/></button>
          <button onClick={() => setLiked(!liked)} style={{...floatBtn, color: liked ? 'var(--magenta)' : 'var(--fg)'}}>
            <Icon.heart style={{ fill: liked ? 'var(--magenta)' : 'none' }}/>
          </button>
        </div>
      </div>

      <div className="fm-screen-scroll" style={{ paddingBottom: 100 }}>
        {/* Hero */}
        <div style={{ padding: '12px 16px 0' }}>
          <RigVisual hw={hw} height={280}/>
          {/* Thumbnail dots */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 4, marginTop: 12 }}>
            {[0,1,2,3].map(i => (
              <div key={i} style={{
                width: i === 0 ? 16 : 4, height: 4, borderRadius: 99,
                background: i === 0 ? 'var(--violet)' : 'var(--border-strong)',
                transition: 'width .2s',
              }}/>
            ))}
          </div>
        </div>

        {/* Title block */}
        <div style={{ padding: '20px 20px 0' }}>
          <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
            {hw.badge && <span style={{
              padding: '4px 8px', borderRadius: 6,
              background: 'var(--magenta)', color: '#fff',
              fontSize: 10, fontFamily: 'var(--font-mono)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase',
            }}>{hw.badge}</span>}
            <span className="spec-pill" style={{ color: 'var(--fg-2)' }}>{hw.tier}</span>
          </div>
          <h1 style={{ margin: 0, fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em' }}>{hw.name}</h1>
          <div style={{ fontSize: 14, color: 'var(--fg-3)', marginTop: 4 }}>{hw.tagline}</div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 14, fontSize: 12, color: 'var(--fg-2)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Icon.star style={{ color: '#FFB547' }}/>
              <span style={{ fontWeight: 600, color: 'var(--fg)' }}>{hw.rating}</span>
              <span style={{ color: 'var(--fg-3)' }}>({hw.reviews})</span>
            </span>
            <span style={{ width: 3, height: 3, borderRadius: 99, background: 'var(--border-strong)' }}/>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Icon.mapPin/> {hw.location.split(' · ')[0]}
            </span>
            <span style={{ width: 3, height: 3, borderRadius: 99, background: 'var(--border-strong)' }}/>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <span className="dot dot-success"/> {hw.available} available
            </span>
          </div>
        </div>

        {/* Specs grid */}
        <div style={{ padding: '24px 20px 0' }}>
          <div className="eyebrow" style={{ marginBottom: 10 }}>// FULL SPECS</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <SpecCard icon={<Icon.gpu/>} label="GPU" value={hw.gpu} color="var(--violet-2)"/>
            <SpecCard icon={<Icon.cpu/>} label="CPU" value={hw.cpu}/>
            <SpecCard icon={<Icon.ram/>} label="RAM" value={hw.ram}/>
            <SpecCard icon={<Icon.ssd/>} label="Storage" value={hw.storage}/>
            <SpecCard icon={<Icon.fan/>} label="Cooling" value={hw.cooling}/>
            <SpecCard icon={<Icon.bolt/>} label="PSU" value="850W Gold"/>
          </div>
        </div>

        {/* Benchmarks */}
        <div style={{ padding: '22px 20px 0' }}>
          <div className="eyebrow" style={{ marginBottom: 10 }}>// PERFORMANCE</div>
          <div className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
            {Object.entries(hw.benchmarks).map(([label, val]) => (
              <div key={label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 5 }}>
                  <span style={{ color: 'var(--fg-2)' }}>{label}</span>
                  <span className="mono tabular" style={{ color: 'var(--fg)', fontWeight: 600 }}>{val}<span style={{ color: 'var(--fg-3)' }}>/100</span></span>
                </div>
                <div style={{ height: 4, background: 'var(--surface-3)', borderRadius: 99, overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', width: `${val}%`,
                    background: `linear-gradient(90deg, ${hw.palette[0]}, ${hw.palette[1]})`,
                  }}/>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Host info */}
        <div style={{ padding: '22px 20px 0' }}>
          <div className="eyebrow" style={{ marginBottom: 10 }}>// HOSTED BY</div>
          <div className="card" style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: `linear-gradient(135deg, ${hw.palette[0]}, ${hw.palette[1]})`,
              display: 'grid', placeItems: 'center',
              color: '#fff', fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 16,
            }}>{hw.host[0].toUpperCase()}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600 }}>@{hw.host}</div>
              <div style={{ fontSize: 11, color: 'var(--fg-3)', display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
                <Icon.shield style={{ color: 'var(--success)' }}/> Verified host · 98% response
              </div>
            </div>
            <button style={{
              padding: '8px 12px', borderRadius: 10, background: 'var(--surface-2)',
              border: '1px solid var(--border)', color: 'var(--fg)', fontSize: 12, cursor: 'pointer',
              fontFamily: 'var(--font-ui)', fontWeight: 500,
            }}>Message</button>
          </div>
        </div>

        {/* Reviews */}
        <div style={{ padding: '22px 20px 0' }}>
          <SectionTitle action={{ label: `All ${hw.reviews}` }}>Reviews</SectionTitle>
        </div>
        <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            { who: 'Lucas R.', when: '2 weeks ago', rating: 5, text: 'Setup chegou impecável. Rodei Cyberpunk em 4K ultra com path tracing, 90fps estáveis. Devolução foi super rápida.' },
            { who: 'Marina K.', when: '1 month ago', rating: 5, text: 'Aluguei pro Final Cut e o render que demorava 4h levou 40min. Vale cada centavo, recomendo demais.' },
          ].map((r,i) => (
            <div key={i} className="card" style={{ padding: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: 99,
                    background: 'var(--surface-3)', display: 'grid', placeItems: 'center',
                    fontSize: 11, fontWeight: 600,
                  }}>{r.who[0]}</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{r.who}</div>
                    <div style={{ fontSize: 10, color: 'var(--fg-3)', fontFamily: 'var(--font-mono)' }}>{r.when}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 1 }}>
                  {Array.from({length: r.rating}).map((_,j) => <Icon.star key={j} style={{ color: '#FFB547', width: 12, height: 12 }}/>)}
                </div>
              </div>
              <div style={{ fontSize: 13, color: 'var(--fg-2)', lineHeight: 1.45 }}>{r.text}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Sticky bottom CTA */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        background: 'rgba(8,8,12,0.92)', backdropFilter: 'blur(20px)',
        borderTop: '1px solid var(--border)',
        padding: '14px 20px 8px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div>
            <div className="mono" style={{ fontSize: 22, fontWeight: 700, color: 'var(--fg)' }}>
              R$ {hw.daily}<span style={{ fontSize: 12, color: 'var(--fg-3)', fontWeight: 400 }}> /day</span>
            </div>
            <div style={{ fontSize: 10, color: 'var(--fg-3)' }}>from R$ {hw.monthly}/mo</div>
          </div>
          <button className="btn btn-primary" style={{ flex: 1, padding: '14px 20px' }} onClick={() => nav('plan', { id: hw.id })}>
            Choose plan <Icon.chevR/>
          </button>
        </div>
      </div>
      <HomeIndicator/>
    </div>
  );
}

const floatBtn = {
  width: 40, height: 40, borderRadius: 12,
  background: 'rgba(8,8,12,0.65)', backdropFilter: 'blur(20px)',
  border: '1px solid rgba(255,255,255,0.1)', color: 'var(--fg)',
  display: 'grid', placeItems: 'center', cursor: 'pointer',
};

function SpecCard({ icon, label, value, color }) {
  return (
    <div className="card" style={{ padding: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: color || 'var(--fg-3)' }}>
        {icon}
        <span className="eyebrow" style={{ color: 'var(--fg-3)' }}>{label}</span>
      </div>
      <div style={{
        marginTop: 6, fontSize: 13, fontWeight: 600, letterSpacing: '-0.01em',
        color: color || 'var(--fg)',
      }}>{value}</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Plan selection
// ─────────────────────────────────────────────────────────────
function ScreenPlan({ nav, back, hwId }) {
  const hw = findHW(hwId);
  const [plan, setPlan] = React.useState('weekly');
  const [days, setDays] = React.useState(7);

  const plans = [
    { id: 'daily', label: 'Daily', sub: 'Pay per day', price: hw.daily, unit: 'day', minDays: 1, save: 0 },
    { id: 'weekly', label: 'Weekly', sub: '7-day pack', price: hw.weekly, unit: 'week', minDays: 7, save: 16, badge: 'Popular' },
    { id: 'monthly', label: 'Monthly', sub: '30 days', price: hw.monthly, unit: 'month', minDays: 30, save: 35 },
  ];
  const active = plans.find(p => p.id === plan);
  const total = plan === 'daily' ? hw.daily * days : active.price;

  return (
    <div className="fm-screen">
      <StatusBar/>
      <TopBar title="Choose a plan" onBack={back}/>

      <div className="fm-screen-scroll" style={{ padding: '8px 20px 130px' }}>
        {/* Compact rig summary */}
        <div className="card" style={{ padding: 12, display: 'flex', alignItems: 'center', gap: 12, marginBottom: 22 }}>
          <div style={{ width: 64, height: 56, borderRadius: 10, overflow: 'hidden', flexShrink: 0 }}>
            <RigVisual hw={hw} height={56}/>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: '-0.01em' }}>{hw.name}</div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--fg-3)', marginTop: 2 }}>{hw.gpu.split(' ').slice(0,3).join(' ')} · {hw.cpu.split(' ').slice(0,3).join(' ')}</div>
          </div>
        </div>

        {/* Plans */}
        <div className="eyebrow" style={{ marginBottom: 12 }}>// SELECT YOUR PLAN</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
          {plans.map(p => {
            const on = plan === p.id;
            return (
              <button key={p.id} onClick={() => setPlan(p.id)} style={{
                textAlign: 'left', padding: 16, borderRadius: 16,
                background: on ? 'var(--violet-soft)' : 'var(--surface)',
                border: `1px solid ${on ? 'var(--violet)' : 'var(--border)'}`,
                color: 'var(--fg)', cursor: 'pointer',
                fontFamily: 'var(--font-ui)',
                position: 'relative',
                boxShadow: on ? '0 0 0 3px var(--violet-soft)' : 'none',
              }}>
                {p.badge && (
                  <div style={{
                    position: 'absolute', top: -8, right: 14,
                    padding: '3px 8px', borderRadius: 6,
                    background: 'var(--magenta)', color: '#fff',
                    fontSize: 9, fontFamily: 'var(--font-mono)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase',
                  }}>{p.badge}</div>
                )}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: 99, flexShrink: 0,
                    border: `1.5px solid ${on ? 'var(--violet)' : 'var(--border-strong)'}`,
                    background: on ? 'var(--violet)' : 'transparent',
                    display: 'grid', placeItems: 'center', color: '#fff',
                  }}>{on && <div style={{ width: 8, height: 8, background: '#fff', borderRadius: 99 }}/>}</div>

                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                      <div style={{ fontSize: 16, fontWeight: 600 }}>{p.label}</div>
                      {p.save > 0 && <span className="mono" style={{ fontSize: 10, color: 'var(--success)', fontWeight: 600 }}>save {p.save}%</span>}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--fg-3)', marginTop: 2 }}>{p.sub}</div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div className="mono" style={{ fontSize: 16, fontWeight: 700, color: on ? 'var(--violet-2)' : 'var(--fg)' }}>R$ {p.price.toLocaleString('pt-BR')}</div>
                    <div className="mono" style={{ fontSize: 10, color: 'var(--fg-3)' }}>/ {p.unit}</div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Date selection */}
        <div className="eyebrow" style={{ marginBottom: 12 }}>// DELIVERY DATE</div>
        <div className="card" style={{ padding: 14, marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <div>
              <div className="mono" style={{ fontSize: 10, color: 'var(--fg-3)', letterSpacing: '0.1em' }}>DELIVERED</div>
              <div style={{ fontSize: 15, fontWeight: 600, marginTop: 2 }}>Tomorrow, May 16</div>
            </div>
            <Icon.chevR style={{ color: 'var(--fg-3)' }}/>
          </div>
          <div className="hr" style={{ margin: '0 -14px' }}/>
          <div style={{ marginTop: 12 }}>
            <div className="mono" style={{ fontSize: 10, color: 'var(--fg-3)', letterSpacing: '0.1em' }}>RETURN BY</div>
            <div style={{ fontSize: 15, fontWeight: 600, marginTop: 2 }}>May 23 · 7 days</div>
          </div>
        </div>

        {/* Add-ons */}
        <div className="eyebrow" style={{ marginBottom: 12 }}>// EXTRAS (OPTIONAL)</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[
            { l: '4K monitor 27"', p: 'R$ 25/day', on: true },
            { l: 'Mechanical keyboard + mouse', p: 'R$ 10/day', on: false },
            { l: 'Damage protection +', p: 'R$ 15/day', on: false },
          ].map((a, i) => {
            const [checked, setChecked] = [a.on, () => {}];
            return (
              <div key={i} className="card" style={{ padding: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 22, height: 22, borderRadius: 6, flexShrink: 0,
                  border: `1.5px solid ${a.on ? 'var(--violet)' : 'var(--border-strong)'}`,
                  background: a.on ? 'var(--violet)' : 'transparent',
                  display: 'grid', placeItems: 'center', color: '#fff',
                }}>{a.on && <Icon.check style={{ width: 12, height: 12 }}/>}</div>
                <div style={{ flex: 1, fontSize: 13 }}>{a.l}</div>
                <div className="mono" style={{ fontSize: 12, color: 'var(--fg-2)' }}>{a.p}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Sticky bottom CTA */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        background: 'rgba(8,8,12,0.92)', backdropFilter: 'blur(20px)',
        borderTop: '1px solid var(--border)',
        padding: '14px 20px 8px',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 13 }}>
          <span style={{ color: 'var(--fg-2)' }}>Estimated total</span>
          <span className="mono" style={{ fontWeight: 700, fontSize: 18, color: 'var(--fg)' }}>R$ {total.toLocaleString('pt-BR')}</span>
        </div>
        <button className="btn btn-primary btn-block" onClick={() => nav('checkout', { id: hw.id, plan, total })}>
          Continue to checkout <Icon.chevR/>
        </button>
      </div>
      <HomeIndicator/>
    </div>
  );
}

Object.assign(window, { ScreenHome, ScreenFilters, ScreenDetail, ScreenPlan });
