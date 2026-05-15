/* FlexMachine — Account screens (Active, History, Host, Profile) */

// ─────────────────────────────────────────────────────────────
// Active Rentals (the "Rentals" tab)
// ─────────────────────────────────────────────────────────────
function ScreenRentals({ nav, setTab }) {
  const [seg, setSeg] = React.useState('active');
  const active = [
    {
      hw: findHW('phantom-x'),
      status: 'in-transit',
      eta: 'Today · 16:30 - 18:00',
      plan: 'Weekly',
      dayOf: 0, ofDays: 7,
      ends: 'May 23',
    },
    {
      hw: findHW('vortex-studio'),
      status: 'active',
      plan: 'Monthly',
      dayOf: 12, ofDays: 30,
      ends: 'Jun 02',
    },
  ];

  const history = [
    { hw: findHW('nomadcore'), plan: 'Weekly', when: 'Apr 14 — Apr 21', total: 540, rating: 5 },
    { hw: findHW('renderforge'), plan: 'Daily x3', when: 'Mar 28 — Mar 31', total: 840, rating: 5 },
    { hw: findHW('stealth-m16'), plan: 'Weekly', when: 'Mar 02 — Mar 09', total: 420, rating: 4 },
  ];

  return (
    <div className="fm-screen">
      <StatusBar/>
      <div style={{ padding: '12px 18px 4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0, fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em' }}>Rentals</h1>
        <button style={iconBtn}><Icon.search/></button>
      </div>

      {/* Segmented */}
      <div style={{ padding: '14px 18px 0' }}>
        <div style={{
          display: 'flex', padding: 4, borderRadius: 12,
          background: 'var(--surface)', border: '1px solid var(--border)',
        }}>
          {[
            { id: 'active', label: 'Active', count: active.length },
            { id: 'past', label: 'History', count: history.length },
          ].map(s => {
            const on = seg === s.id;
            return (
              <button key={s.id} onClick={() => setSeg(s.id)} style={{
                flex: 1, padding: '8px 12px', borderRadius: 9,
                background: on ? 'var(--violet)' : 'transparent',
                color: on ? '#fff' : 'var(--fg-2)',
                border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600,
                fontFamily: 'var(--font-ui)',
                boxShadow: on ? '0 4px 16px -2px var(--violet-glow)' : 'none',
              }}>
                {s.label}
                <span className="mono" style={{ marginLeft: 6, opacity: 0.7, fontSize: 11 }}>{s.count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="fm-screen-scroll" style={{ padding: '18px 18px 18px' }}>
        {seg === 'active' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {active.map((r, i) => (
              <ActiveRentalCard key={i} r={r} onTrack={() => nav('tracking', { id: r.hw.id })} onDetails={() => nav('detail', { id: r.hw.id })}/>
            ))}

            {/* Quick action */}
            <div className="card" style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 10, borderStyle: 'dashed', cursor: 'pointer' }} onClick={() => setTab('home')}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: 'var(--violet-soft)', color: 'var(--violet-2)',
                display: 'grid', placeItems: 'center',
              }}><Icon.plus/></div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>Rent another rig</div>
                <div style={{ fontSize: 11, color: 'var(--fg-3)', marginTop: 2 }}>Stack rentals · separate billing</div>
              </div>
              <Icon.chevR style={{ color: 'var(--fg-3)' }}/>
            </div>
          </div>
        )}

        {seg === 'past' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 6 }}>
              {[
                { l: 'Total rentals', v: '11', c: 'var(--fg)' },
                { l: 'Saved vs buying', v: 'R$ 8.4k', c: 'var(--success)' },
                { l: 'Hours saved', v: '124h', c: 'var(--violet-2)' },
              ].map(s => (
                <div key={s.l} className="card" style={{ padding: 10, textAlign: 'center' }}>
                  <div className="mono" style={{ fontSize: 16, fontWeight: 700, color: s.c }}>{s.v}</div>
                  <div className="mono" style={{ fontSize: 9, color: 'var(--fg-3)', marginTop: 2, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{s.l}</div>
                </div>
              ))}
            </div>

            {history.map((h, i) => (
              <div key={i} className="card press" onClick={() => nav('detail', { id: h.hw.id })} style={{ padding: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 56, height: 50, borderRadius: 10, overflow: 'hidden', flexShrink: 0 }}>
                  <RigVisual hw={h.hw} height={50}/>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: '-0.01em' }}>{h.hw.name}</div>
                    <div className="mono" style={{ fontSize: 12, fontWeight: 600, color: 'var(--fg-2)' }}>R$ {h.total}</div>
                  </div>
                  <div className="mono" style={{ fontSize: 10, color: 'var(--fg-3)', marginTop: 2 }}>
                    {h.plan.toUpperCase()} · {h.when}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 6 }}>
                    {Array.from({length: 5}).map((_, j) => (
                      <Icon.star key={j} style={{ width: 10, height: 10, color: j < h.rating ? '#FFB547' : 'var(--surface-3)' }}/>
                    ))}
                    <span style={{ fontSize: 10, color: 'var(--fg-3)', marginLeft: 6 }}>You rated</span>
                  </div>
                </div>
              </div>
            ))}

            <button className="btn btn-secondary btn-block" style={{ marginTop: 8 }}>
              Download statement (PDF)
            </button>
          </div>
        )}
      </div>

      <TabBar active="rentals" onChange={setTab}/>
      <HomeIndicator/>
    </div>
  );
}

function ActiveRentalCard({ r, onTrack, onDetails }) {
  const pct = (r.dayOf / r.ofDays) * 100;
  return (
    <div className="card" style={{ overflow: 'hidden' }}>
      <div style={{ position: 'relative' }}>
        <RigVisual hw={r.hw} height={130}/>
        <div style={{
          position: 'absolute', top: 12, left: 12,
          display: 'inline-flex', alignItems: 'center', gap: 5,
          padding: '4px 10px', borderRadius: 99,
          background: 'rgba(8,8,12,0.65)', backdropFilter: 'blur(8px)',
          border: `1px solid ${r.status === 'in-transit' ? 'var(--violet)' : 'var(--success)'}`,
          fontSize: 10, fontFamily: 'var(--font-mono)', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase',
          color: r.status === 'in-transit' ? 'var(--violet-2)' : 'var(--success)',
        }}>
          <span className={`dot ${r.status === 'in-transit' ? 'dot-violet' : 'dot-success'}`}/>
          {r.status === 'in-transit' ? 'In transit' : 'Active'}
        </div>
      </div>
      <div style={{ padding: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10, marginBottom: 8 }}>
          <div>
            <div style={{ fontSize: 16, fontWeight: 600, letterSpacing: '-0.01em' }}>{r.hw.name}</div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--fg-3)', marginTop: 2 }}>
              {r.plan.toUpperCase()} · ends {r.ends}
            </div>
          </div>
          {r.status === 'in-transit' && <span className="mono" style={{ fontSize: 11, color: 'var(--violet-2)', fontWeight: 600 }}>ETA 42 min</span>}
        </div>

        {r.status === 'active' ? (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--fg-3)', marginBottom: 4 }}>
              <span className="mono">DAY {r.dayOf} / {r.ofDays}</span>
              <span className="mono">{Math.round(100 - pct)}% LEFT</span>
            </div>
            <div style={{ height: 5, background: 'var(--surface-3)', borderRadius: 99, overflow: 'hidden' }}>
              <div style={{
                height: '100%', width: `${pct}%`,
                background: 'linear-gradient(90deg, var(--violet), var(--magenta))',
                boxShadow: '0 0 8px var(--violet-glow)',
              }}/>
            </div>
          </>
        ) : (
          <div style={{ fontSize: 12, color: 'var(--fg-2)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Icon.truck style={{ color: 'var(--violet-2)' }}/> {r.eta}
          </div>
        )}

        <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
          {r.status === 'in-transit' ? (
            <button onClick={onTrack} className="btn btn-primary" style={{ flex: 1, padding: '11px 14px', fontSize: 14 }}>
              Track live <Icon.chevR/>
            </button>
          ) : (
            <button className="btn btn-primary" style={{ flex: 1, padding: '11px 14px', fontSize: 14 }}>
              Extend rental
            </button>
          )}
          <button onClick={onDetails} className="btn btn-secondary" style={{ padding: '11px 14px', fontSize: 14 }}>
            Details
          </button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Become a Host
// ─────────────────────────────────────────────────────────────
function ScreenHost({ nav, setTab }) {
  const [step, setStep] = React.useState(0);
  const [data, setData] = React.useState({
    nick: "Camila's Beast",
    gpu: 'RTX 4080',
    cpu: 'Core i7-14700K',
    ram: 32,
    storage: 1,
    daily: 95,
  });
  const estMo = data.daily * 22;

  if (step === 3) return <HostSuccess onDone={() => { setStep(0); setTab && setTab('rentals'); }}/>;

  return (
    <div className="fm-screen">
      <StatusBar/>
      <div style={{ padding: '12px 18px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0, fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em' }}>Become a host</h1>
        <button style={iconBtn} onClick={() => setTab('home')}><Icon.x/></button>
      </div>

      {/* Progress */}
      <div style={{ padding: '8px 18px 0', display: 'flex', gap: 4 }}>
        {[0,1,2].map(i => (
          <div key={i} style={{
            flex: 1, height: 3, borderRadius: 99,
            background: i <= step ? 'var(--violet)' : 'var(--border)',
          }}/>
        ))}
      </div>
      <div style={{ padding: '8px 18px 0', fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-3)', letterSpacing: '0.1em' }}>
        STEP {step + 1} OF 3
      </div>

      <div className="fm-screen-scroll" style={{ padding: '16px 18px 24px' }}>
        {step === 0 && (
          <HostStepIntro estMo={estMo} setData={setData} data={data}/>
        )}

        {step === 1 && (
          <div>
            <div className="eyebrow" style={{ marginBottom: 8 }}>// SPECS</div>
            <h2 style={{ margin: '0 0 6px', fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em' }}>
              What's in the build?
            </h2>
            <p style={{ margin: '0 0 22px', color: 'var(--fg-2)', fontSize: 14 }}>
              We'll auto-suggest a competitive price.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <FieldRow icon={<Icon.gpu/>} label="GPU">
                <input className="input" value={data.gpu} onChange={e => setData({...data, gpu: e.target.value})}/>
              </FieldRow>
              <FieldRow icon={<Icon.cpu/>} label="CPU">
                <input className="input" value={data.cpu} onChange={e => setData({...data, cpu: e.target.value})}/>
              </FieldRow>
              <FieldRow icon={<Icon.ram/>} label={`RAM — ${data.ram}GB`}>
                <input type="range" min="8" max="128" step="8" value={data.ram} onChange={e => setData({...data, ram: +e.target.value})} style={{ width: '100%', accentColor: '#7C5CFF' }}/>
              </FieldRow>
              <FieldRow icon={<Icon.ssd/>} label={`Storage — ${data.storage}TB`}>
                <input type="range" min="0.5" max="8" step="0.5" value={data.storage} onChange={e => setData({...data, storage: +e.target.value})} style={{ width: '100%', accentColor: '#7C5CFF' }}/>
              </FieldRow>
            </div>

            {/* Upload photos */}
            <div style={{ marginTop: 22 }}>
              <div className="eyebrow" style={{ marginBottom: 8 }}>// PHOTOS (min 3)</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
                {[1,2,3,4].map(i => (
                  <div key={i} style={{
                    aspectRatio: '1', borderRadius: 12,
                    background: i === 1 ? 'var(--surface)' : 'transparent',
                    border: `1.5px ${i === 1 ? 'solid' : 'dashed'} var(--border-strong)`,
                    display: 'grid', placeItems: 'center',
                    color: i === 1 ? 'var(--violet-2)' : 'var(--fg-3)',
                  }}>
                    {i === 1 ? <RigVisual hw={findHW('vortex-studio')} height={80}/> : <Icon.plus/>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <div className="eyebrow" style={{ marginBottom: 8 }}>// PRICING</div>
            <h2 style={{ margin: '0 0 6px', fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em' }}>
              Set your daily rate.
            </h2>
            <p style={{ margin: '0 0 22px', color: 'var(--fg-2)', fontSize: 14 }}>
              Market avg for similar rigs: <span className="mono" style={{ color: 'var(--violet-2)', fontWeight: 600 }}>R$ 88-110</span>
            </p>

            {/* Price ring */}
            <div className="card" style={{ padding: 24, textAlign: 'center', marginBottom: 16, background: 'radial-gradient(circle at 50% 50%, rgba(124,92,255,0.12), transparent 70%)', border: '1px solid var(--violet)' }}>
              <div className="eyebrow" style={{ color: 'var(--violet-2)' }}>// YOUR DAILY RATE</div>
              <div className="mono" style={{ fontSize: 44, fontWeight: 700, color: 'var(--fg)', marginTop: 6, letterSpacing: '-0.02em' }}>
                R$ {data.daily}
              </div>
              <input type="range" min="40" max="200" step="5" value={data.daily} onChange={e => setData({...data, daily: +e.target.value})} style={{ width: '100%', accentColor: '#7C5CFF', marginTop: 8 }}/>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--fg-3)', marginTop: 4 }}>
                <span>R$40</span><span style={{ color: 'var(--success)' }}>Sweet spot</span><span>R$200</span>
              </div>
            </div>

            {/* Earnings projection */}
            <div className="eyebrow" style={{ marginBottom: 10 }}>// EARNINGS ESTIMATE</div>
            <div className="card" style={{ padding: 14 }}>
              {[
                { l: 'Monthly avg', util: '22 days @ 73% util', v: `R$ ${(data.daily * 22 * 0.7).toFixed(0)}` },
                { l: 'Platform fee', util: '15%', v: `−R$ ${(data.daily * 22 * 0.7 * 0.15).toFixed(0)}`, c: 'var(--fg-3)' },
                { l: 'Take-home', util: 'Paid via Pix', v: `R$ ${(data.daily * 22 * 0.7 * 0.85).toFixed(0)}`, c: 'var(--success)', big: true },
              ].map((r, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '8px 0', borderTop: i > 0 ? '1px solid var(--border)' : 'none' }}>
                  <div>
                    <div style={{ fontSize: r.big ? 14 : 13, fontWeight: r.big ? 600 : 500, color: r.big ? 'var(--fg)' : 'var(--fg-2)' }}>{r.l}</div>
                    <div className="mono" style={{ fontSize: 10, color: 'var(--fg-3)', marginTop: 2 }}>{r.util}</div>
                  </div>
                  <div className="mono" style={{ fontSize: r.big ? 22 : 14, fontWeight: 700, color: r.c || 'var(--fg)' }}>{r.v}</div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 16, padding: 12, borderRadius: 12, background: 'var(--surface)', border: '1px solid var(--border)', display: 'flex', gap: 10 }}>
              <Icon.shield style={{ color: 'var(--success)', flexShrink: 0, marginTop: 2 }}/>
              <div style={{ fontSize: 11, color: 'var(--fg-2)', lineHeight: 1.5 }}>
                Your hardware is fully insured by FlexCare while rented. We collect a R$ 1,500 deposit from every renter.
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Sticky CTA */}
      <div style={{
        padding: '12px 20px 8px',
        background: 'rgba(8,8,12,0.92)', backdropFilter: 'blur(20px)',
        borderTop: '1px solid var(--border)',
      }}>
        <button className="btn btn-primary btn-block" onClick={() => setStep(step + 1)}>
          {step === 2 ? 'Publish listing' : 'Continue'} <Icon.chevR/>
        </button>
      </div>
      <TabBar active="host" onChange={setTab}/>
      <HomeIndicator/>
    </div>
  );
}

function HostStepIntro({ estMo, setData, data }) {
  return (
    <>
      <div className="eyebrow" style={{ marginBottom: 8 }}>// GET STARTED</div>
      <h2 style={{ margin: '0 0 6px', fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em' }}>
        Turn your rig into income.
      </h2>
      <p style={{ margin: '0 0 18px', color: 'var(--fg-2)', fontSize: 14 }}>
        Average host earns <span className="mono" style={{ color: 'var(--success)', fontWeight: 600 }}>R$ {estMo.toLocaleString('pt-BR')}/mo</span> with a flagship rig.
      </p>

      {/* Quick mock listing */}
      <div className="card" style={{ overflow: 'hidden', marginBottom: 22, border: '1px solid var(--violet)' }}>
        <RigVisual hw={findHW('vortex-studio')} height={120}/>
        <div style={{ padding: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <div>
              <input value={data.nick} onChange={e => setData({...data, nick: e.target.value})} style={{
                background: 'transparent', border: 'none', color: 'var(--fg)',
                fontSize: 16, fontWeight: 600, letterSpacing: '-0.01em',
                outline: 'none', width: '100%', fontFamily: 'var(--font-ui)',
              }}/>
              <div style={{ fontSize: 11, color: 'var(--fg-3)', marginTop: 2 }}>Your listing nickname</div>
            </div>
            <div className="mono" style={{ fontSize: 16, fontWeight: 700, color: 'var(--violet-2)' }}>R$ {data.daily}<span style={{ fontSize: 10, color: 'var(--fg-3)' }}>/d</span></div>
          </div>
        </div>
      </div>

      <div className="eyebrow" style={{ marginBottom: 10 }}>// HOW IT WORKS</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {[
          { n: '01', t: 'List your rig', b: 'Photos + specs, takes ~3 min.' },
          { n: '02', t: 'We handle logistics', b: 'We pick up, deliver, and return your hardware. Free insurance included.' },
          { n: '03', t: 'Get paid via Pix', b: 'Weekly payouts, no minimums, no hidden fees.' },
        ].map(s => (
          <div key={s.n} className="card" style={{ padding: 14, display: 'flex', gap: 14, alignItems: 'flex-start' }}>
            <div className="mono" style={{
              fontSize: 22, fontWeight: 700, color: 'var(--violet-2)',
              letterSpacing: '-0.04em', minWidth: 32,
            }}>{s.n}</div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{s.t}</div>
              <div style={{ fontSize: 12, color: 'var(--fg-3)', marginTop: 2, lineHeight: 1.45 }}>{s.b}</div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function FieldRow({ icon, label, children }) {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6, color: 'var(--violet-2)' }}>
        {icon}
        <span className="eyebrow">{label}</span>
      </div>
      {children}
    </div>
  );
}

function HostSuccess({ onDone }) {
  return (
    <div className="fm-screen" style={{ position: 'relative', overflow: 'hidden' }}>
      <StatusBar/>
      <div className="fm-screen-scroll" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: 32, textAlign: 'center' }}>
        <div style={{
          position: 'absolute', inset: '20% 20%',
          background: 'radial-gradient(circle, rgba(124,92,255,0.3), transparent 65%)',
          filter: 'blur(30px)', pointerEvents: 'none',
        }}/>
        <div style={{
          width: 88, height: 88, borderRadius: 99,
          background: 'linear-gradient(135deg, var(--violet), var(--magenta))',
          display: 'grid', placeItems: 'center',
          boxShadow: '0 0 32px var(--violet-glow)',
          marginBottom: 24,
        }}>
          <Icon.check style={{ width: 40, height: 40, color: '#fff' }}/>
        </div>
        <div className="eyebrow" style={{ color: 'var(--violet-2)' }}>// LISTING LIVE</div>
        <h1 style={{ margin: '8px 0 8px', fontSize: 28, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.1 }}>
          You're a host now.
        </h1>
        <p style={{ margin: '0 0 24px', color: 'var(--fg-2)', fontSize: 14, lineHeight: 1.5 }}>
          Your rig is now visible to 14,200+ renters in your region. First booking usually within 48h.
        </p>
        <button className="btn btn-primary btn-block" onClick={onDone}>
          View my listing
        </button>
        <button className="btn btn-ghost btn-block" onClick={onDone}>
          Back to browse
        </button>
      </div>
      <HomeIndicator/>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Profile
// ─────────────────────────────────────────────────────────────
function ScreenProfile({ nav, setTab }) {
  return (
    <div className="fm-screen">
      <StatusBar/>
      <div className="fm-screen-scroll" style={{ paddingBottom: 16 }}>

        {/* Header */}
        <div style={{ padding: '12px 18px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ margin: 0, fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em' }}>Profile</h1>
          <button style={iconBtn}><Icon.bell/></button>
        </div>

        {/* User card */}
        <div style={{ padding: '0 18px 18px' }}>
          <div className="card" style={{ padding: 16, position: 'relative', overflow: 'hidden' }}>
            <div style={{
              position: 'absolute', top: -30, right: -30, width: 140, height: 140,
              background: 'radial-gradient(circle, rgba(124,92,255,0.25), transparent 70%)',
              filter: 'blur(20px)',
            }}/>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, position: 'relative' }}>
              <div style={{
                width: 64, height: 64, borderRadius: 16,
                background: 'linear-gradient(135deg, #7C5CFF, #FF45B5)',
                display: 'grid', placeItems: 'center',
                color: '#fff', fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 22,
                boxShadow: '0 0 16px var(--violet-glow)',
              }}>CL</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: '-0.01em' }}>Camila Lopes</div>
                <div className="mono" style={{ fontSize: 11, color: 'var(--fg-3)', marginTop: 2 }}>@camila.lps · BH</div>
                <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: 'var(--success)' }}>
                  <Icon.shield style={{ width: 12, height: 12 }}/>
                  <span style={{ fontWeight: 600 }}>Verified · Tier 2</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div style={{ padding: '0 18px 18px' }}>
          <div className="card" style={{ padding: 14, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 4 }}>
            {[
              { v: '11', l: 'Rentals' },
              { v: '4.9', l: 'Rating' },
              { v: '8.4k', l: 'Saved' },
            ].map((s, i) => (
              <div key={i} style={{ textAlign: 'center', padding: '4px 6px', borderLeft: i > 0 ? '1px solid var(--border)' : 'none' }}>
                <div className="mono" style={{ fontSize: 18, fontWeight: 700 }}>{s.v}</div>
                <div className="mono" style={{ fontSize: 9, color: 'var(--fg-3)', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 2 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Sections */}
        <SettingsGroup title="ACCOUNT">
          <SettingsRow icon={<Icon.profile/>} label="Personal info" sub="Name, email, phone"/>
          <SettingsRow icon={<Icon.shield/>} label="Identity & verification" badge="Tier 2"/>
          <SettingsRow icon={<Icon.card/>} label="Payment methods" sub="2 cards · Pix"/>
          <SettingsRow icon={<Icon.mapPin/>} label="Addresses" sub="Home, Office"/>
        </SettingsGroup>

        <SettingsGroup title="MARKETPLACE">
          <SettingsRow icon={<Icon.bolt/>} label="My listings" sub="0 active" onClick={() => setTab('host')}/>
          <SettingsRow icon={<Icon.heart/>} label="Saved rigs" sub="3 saved"/>
          <SettingsRow icon={<Icon.star/>} label="Reviews you wrote" sub="9 reviews"/>
        </SettingsGroup>

        <SettingsGroup title="SUPPORT">
          <SettingsRow icon={<Icon.shield/>} label="FlexCare protection"/>
          <SettingsRow icon={<Icon.bell/>} label="Help center & chat"/>
          <SettingsRow icon={<Icon.globe/>} label="Language" detail="English"/>
        </SettingsGroup>

        {/* Sign out */}
        <div style={{ padding: '8px 18px 24px' }}>
          <button className="btn btn-secondary btn-block" style={{ color: 'var(--danger)' }}>
            Sign out
          </button>
        </div>

        <div style={{ textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-4)', paddingBottom: 8 }}>
          FLEXMACHINE v1.0.0 · BUILD 2189
        </div>
      </div>
      <TabBar active="profile" onChange={setTab}/>
      <HomeIndicator/>
    </div>
  );
}

function SettingsGroup({ title, children }) {
  return (
    <div style={{ padding: '0 18px 16px' }}>
      <div className="eyebrow" style={{ padding: '0 4px 8px' }}>{title}</div>
      <div className="card" style={{ overflow: 'hidden' }}>
        {React.Children.map(children, (child, i) => (
          <>
            {i > 0 && <div className="hr"/>}
            {child}
          </>
        ))}
      </div>
    </div>
  );
}

function SettingsRow({ icon, label, sub, detail, badge, onClick }) {
  return (
    <button onClick={onClick} className="press" style={{
      width: '100%', padding: '14px 14px', display: 'flex', alignItems: 'center', gap: 12,
      background: 'transparent', border: 'none', color: 'var(--fg)',
      textAlign: 'left', cursor: 'pointer', fontFamily: 'var(--font-ui)',
    }}>
      <div style={{
        width: 34, height: 34, borderRadius: 9,
        background: 'var(--surface-2)', color: 'var(--violet-2)',
        display: 'grid', placeItems: 'center', flexShrink: 0,
      }}>{icon}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 500 }}>{label}</div>
        {sub && <div style={{ fontSize: 11, color: 'var(--fg-3)', marginTop: 2 }}>{sub}</div>}
      </div>
      {badge && (
        <span style={{
          padding: '3px 8px', borderRadius: 6,
          background: 'var(--violet-soft)', color: 'var(--violet-2)',
          fontSize: 10, fontFamily: 'var(--font-mono)', fontWeight: 600, letterSpacing: '0.05em',
        }}>{badge}</span>
      )}
      {detail && <span style={{ fontSize: 13, color: 'var(--fg-3)' }}>{detail}</span>}
      <Icon.chevR style={{ color: 'var(--fg-4)' }}/>
    </button>
  );
}

Object.assign(window, { ScreenRentals, ScreenHost, ScreenProfile });
