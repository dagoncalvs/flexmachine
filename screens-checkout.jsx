/* FlexMachine — Checkout flow & Tracking */

// ─────────────────────────────────────────────────────────────
// Checkout
// ─────────────────────────────────────────────────────────────
function ScreenCheckout({ nav, back, hwId, plan = 'weekly', total = 890 }) {
  const hw = findHW(hwId);
  const [pay, setPay] = React.useState('card');
  const [address, setAddress] = React.useState({
    label: 'Home',
    street: 'Av. Afonso Pena 1500, apt 802',
    city: 'Belo Horizonte · MG · 30130-005',
  });

  const fees = { sub: total, delivery: 0, service: Math.round(total * 0.05), insurance: 30 };
  const grand = fees.sub + fees.delivery + fees.service + fees.insurance;

  return (
    <div className="fm-screen">
      <StatusBar/>
      <TopBar title="Checkout" onBack={back}/>

      <div className="fm-screen-scroll" style={{ padding: '8px 20px 130px' }}>
        {/* Rig summary */}
        <div className="card" style={{ padding: 12, display: 'flex', alignItems: 'center', gap: 12, marginBottom: 22 }}>
          <div style={{ width: 56, height: 56, borderRadius: 10, overflow: 'hidden', flexShrink: 0 }}>
            <RigVisual hw={hw} height={56}/>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 600 }}>{hw.name}</div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--fg-3)', marginTop: 2 }}>
              {plan.toUpperCase()} · 7 DAYS · {hw.gpu.split(' ').slice(0,2).join(' ')}
            </div>
          </div>
          <div className="mono" style={{ fontSize: 13, fontWeight: 600, color: 'var(--violet-2)' }}>R$ {total}</div>
        </div>

        {/* Delivery address */}
        <div className="eyebrow" style={{ marginBottom: 10 }}>// DELIVERY ADDRESS</div>
        <button className="card press" style={{ width: '100%', textAlign: 'left', padding: 14, marginBottom: 22, color: 'var(--fg)', cursor: 'pointer', display: 'flex', gap: 12, alignItems: 'flex-start', background: 'var(--surface)', fontFamily: 'var(--font-ui)' }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10, flexShrink: 0,
            background: 'var(--violet-soft)', color: 'var(--violet-2)',
            display: 'grid', placeItems: 'center',
          }}><Icon.mapPin/></div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 14, fontWeight: 600 }}>{address.label}</span>
              <span style={{ padding: '2px 6px', borderRadius: 4, background: 'var(--success)', color: '#08080C', fontSize: 9, fontWeight: 700, fontFamily: 'var(--font-mono)' }}>DEFAULT</span>
            </div>
            <div style={{ fontSize: 12, color: 'var(--fg-2)', marginTop: 4, lineHeight: 1.4 }}>
              {address.street}<br/>
              {address.city}
            </div>
          </div>
          <Icon.chevR style={{ color: 'var(--fg-3)' }}/>
        </button>

        {/* Delivery window */}
        <div className="eyebrow" style={{ marginBottom: 10 }}>// DELIVERY WINDOW</div>
        <div style={{ display: 'flex', gap: 8, marginBottom: 22 }}>
          {[
            { l: 'Morning', t: '08-12h', on: false },
            { l: 'Afternoon', t: '12-18h', on: true, badge: 'Free' },
            { l: 'Evening', t: '18-22h', on: false, badge: '+R$15' },
          ].map((w, i) => (
            <button key={i} className={`card press`} style={{
              flex: 1, padding: '12px 10px', textAlign: 'center',
              borderColor: w.on ? 'var(--violet)' : 'var(--border)',
              background: w.on ? 'var(--violet-soft)' : 'var(--surface)',
              cursor: 'pointer', color: 'var(--fg)',
            }}>
              <div style={{ fontSize: 12, fontWeight: 600 }}>{w.l}</div>
              <div className="mono" style={{ fontSize: 10, color: 'var(--fg-3)', marginTop: 2 }}>{w.t}</div>
              {w.badge && <div className="mono" style={{ fontSize: 9, color: w.badge === 'Free' ? 'var(--success)' : 'var(--fg-2)', marginTop: 4, fontWeight: 600 }}>{w.badge}</div>}
            </button>
          ))}
        </div>

        {/* Payment */}
        <div className="eyebrow" style={{ marginBottom: 10 }}>// PAYMENT METHOD</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 22 }}>
          {[
            { id: 'card', label: '•••• 4827', sub: 'Mastercard · expires 09/27', icon: Icon.card },
            { id: 'pix', label: 'Pix instantâneo', sub: '5% off on first rental', icon: Icon.pix, deal: true },
            { id: 'apple', label: 'Apple Pay', sub: 'Touch ID required', icon: Icon.apple },
          ].map(m => {
            const on = pay === m.id;
            const I = m.icon;
            return (
              <button key={m.id} onClick={() => setPay(m.id)} style={{
                textAlign: 'left', padding: 14, borderRadius: 14,
                background: on ? 'var(--violet-soft)' : 'var(--surface)',
                border: `1px solid ${on ? 'var(--violet)' : 'var(--border)'}`,
                color: 'var(--fg)', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 12,
                fontFamily: 'var(--font-ui)',
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                  background: on ? 'var(--violet)' : 'var(--surface-3)',
                  color: on ? '#fff' : 'var(--fg-2)',
                  display: 'grid', placeItems: 'center',
                }}><I/></div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
                    {m.label}
                    {m.deal && <span style={{ padding: '2px 6px', borderRadius: 4, background: 'var(--success)', color: '#08080C', fontSize: 9, fontWeight: 700, fontFamily: 'var(--font-mono)' }}>-5%</span>}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--fg-3)', marginTop: 2 }}>{m.sub}</div>
                </div>
                <div style={{
                  width: 20, height: 20, borderRadius: 99,
                  border: `1.5px solid ${on ? 'var(--violet)' : 'var(--border-strong)'}`,
                  background: on ? 'var(--violet)' : 'transparent',
                  display: 'grid', placeItems: 'center',
                }}>{on && <div style={{ width: 8, height: 8, background: '#fff', borderRadius: 99 }}/>}</div>
              </button>
            );
          })}
        </div>

        {/* Price breakdown */}
        <div className="eyebrow" style={{ marginBottom: 10 }}>// SUMMARY</div>
        <div className="card" style={{ padding: 14 }}>
          {[
            { l: `Rental (7 days)`, v: `R$ ${fees.sub}` },
            { l: 'Delivery & pickup', v: 'Free', c: 'var(--success)' },
            { l: 'Service fee (5%)', v: `R$ ${fees.service}` },
            { l: 'Insurance', v: `R$ ${fees.insurance}` },
          ].map((r, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '7px 0', color: 'var(--fg-2)' }}>
              <span>{r.l}</span>
              <span className="mono" style={{ color: r.c || 'var(--fg)', fontWeight: 500 }}>{r.v}</span>
            </div>
          ))}
          <div className="hr" style={{ margin: '8px -14px' }}/>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '8px 0 0' }}>
            <span style={{ fontSize: 13, color: 'var(--fg-2)' }}>Total</span>
            <span className="mono" style={{ fontSize: 22, fontWeight: 700, color: 'var(--violet-2)' }}>R$ {grand}</span>
          </div>
        </div>

        {/* Trust strip */}
        <div style={{ marginTop: 14, padding: 12, borderRadius: 12, background: 'var(--surface)', border: '1px solid var(--border)', display: 'flex', alignItems: 'flex-start', gap: 10 }}>
          <Icon.shield style={{ color: 'var(--success)', flexShrink: 0, marginTop: 2 }}/>
          <div style={{ fontSize: 11, color: 'var(--fg-2)', lineHeight: 1.5 }}>
            Your rental is protected by <span style={{ color: 'var(--fg)', fontWeight: 600 }}>FlexCare</span> — full coverage for damage, theft, and downtime. Authorization hold of R$ 800 will be temporarily placed.
          </div>
        </div>
      </div>

      {/* Sticky CTA */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        background: 'rgba(8,8,12,0.92)', backdropFilter: 'blur(20px)',
        borderTop: '1px solid var(--border)',
        padding: '14px 20px 8px',
      }}>
        <button className="btn btn-primary btn-block" onClick={() => nav('tracking', { id: hw.id })}>
          Confirm & pay R$ {grand}
        </button>
        <div style={{ textAlign: 'center', fontSize: 10, color: 'var(--fg-3)', marginTop: 6, fontFamily: 'var(--font-mono)' }}>
          🔒 ENCRYPTED · PCI-DSS · LGPD
        </div>
      </div>
      <HomeIndicator/>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Tracking (post-purchase)
// ─────────────────────────────────────────────────────────────
function ScreenTracking({ nav, back, hwId, setTab }) {
  const hw = findHW(hwId);
  const [step, setStep] = React.useState(2);

  const stages = [
    { id: 'confirmed', label: 'Order confirmed', sub: 'May 15 · 14:32', icon: Icon.check },
    { id: 'prepping', label: 'Preparing hardware', sub: 'Stress-test + clean install', icon: Icon.cpu },
    { id: 'transit', label: 'Out for delivery', sub: 'ETA 16:30 — 18:00', icon: Icon.truck, active: true },
    { id: 'delivered', label: 'Delivered & set up', sub: 'Tech support on standby', icon: Icon.home },
  ];

  return (
    <div className="fm-screen">
      <StatusBar/>
      <TopBar title="Track your rental" right={
        <button style={iconBtn} onClick={() => setTab && setTab('rentals')}><Icon.x/></button>
      }/>

      <div className="fm-screen-scroll" style={{ padding: '8px 20px 120px' }}>
        {/* Map placeholder */}
        <div style={{
          position: 'relative', height: 200, borderRadius: 16, overflow: 'hidden',
          background:
            `radial-gradient(60% 60% at 50% 60%, rgba(124,92,255,0.2), transparent 70%),` +
            `linear-gradient(180deg, #14141C 0%, #08080C 100%)`,
          border: '1px solid var(--border)', marginBottom: 20,
        }}>
          {/* Street grid */}
          <svg viewBox="0 0 320 200" width="100%" height="100%" style={{ position: 'absolute', inset: 0 }} preserveAspectRatio="none">
            <g stroke="#26263A" strokeWidth="0.5" fill="none">
              <path d="M0 50 L320 80"/>
              <path d="M0 120 L320 150"/>
              <path d="M50 0 L80 200"/>
              <path d="M200 0 L230 200"/>
              <path d="M0 30 L320 30" strokeDasharray="2 4"/>
              <path d="M0 180 L320 180" strokeDasharray="2 4"/>
            </g>
            {/* Route */}
            <path d="M40 170 C 80 130, 140 100, 200 80 S 280 60, 280 40" stroke="#7C5CFF" strokeWidth="2" fill="none" strokeDasharray="4 4"/>
            {/* Pickup pin */}
            <g transform="translate(40 170)">
              <circle r="8" fill="#7C5CFF" opacity="0.3"/>
              <circle r="4" fill="#7C5CFF"/>
            </g>
            {/* Truck location */}
            <g transform="translate(160 110)" className="pulse" style={{ borderRadius: 99 }}>
              <circle r="12" fill="rgba(124,92,255,0.2)"/>
              <circle r="6" fill="#fff" stroke="#7C5CFF" strokeWidth="2"/>
            </g>
            {/* Home pin */}
            <g transform="translate(280 40)">
              <path d="M-7 0 L0 -10 L7 0 L7 6 L-7 6 Z" fill="#FF45B5"/>
              <circle cy="-1" r="2" fill="#08080C"/>
            </g>
          </svg>

          {/* ETA overlay */}
          <div style={{
            position: 'absolute', top: 14, left: 14, right: 14,
            background: 'rgba(8,8,12,0.85)', backdropFilter: 'blur(20px)',
            border: '1px solid var(--border)',
            borderRadius: 12, padding: '10px 14px',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          }}>
            <div>
              <div className="mono" style={{ fontSize: 9, color: 'var(--fg-3)', letterSpacing: '0.12em' }}>ETA</div>
              <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: '-0.02em' }}>~42 min</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="mono" style={{ fontSize: 9, color: 'var(--fg-3)', letterSpacing: '0.12em' }}>COURIER</div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>Bruno · ⭐ 4.9</div>
            </div>
          </div>
        </div>

        {/* Order info */}
        <div className="card" style={{ padding: 14, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 50, height: 50, borderRadius: 10, overflow: 'hidden', flexShrink: 0 }}>
            <RigVisual hw={hw} height={50}/>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 600 }}>{hw.name}</div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--fg-3)', marginTop: 2 }}>
              Order #FX-{hw.id.slice(0,4).toUpperCase()}-2189 · 7 DAYS
            </div>
          </div>
          <button style={{
            padding: '8px 12px', borderRadius: 10, background: 'var(--surface-2)',
            border: '1px solid var(--border)', color: 'var(--fg)', fontSize: 12, cursor: 'pointer',
            fontFamily: 'var(--font-ui)', fontWeight: 500,
          }}>Receipt</button>
        </div>

        {/* Stages */}
        <div className="eyebrow" style={{ marginBottom: 14 }}>// PROGRESS</div>
        <div style={{ position: 'relative', paddingLeft: 14 }}>
          {/* Spine */}
          <div style={{
            position: 'absolute', left: 23, top: 12, bottom: 12, width: 2,
            background: 'var(--border)',
          }}/>
          <div style={{
            position: 'absolute', left: 23, top: 12, width: 2,
            height: `calc(${(step / (stages.length - 1)) * 100}% - 24px)`,
            background: 'linear-gradient(180deg, var(--violet), var(--magenta))',
            boxShadow: '0 0 8px var(--violet-glow)',
          }}/>
          {stages.map((s, i) => {
            const done = i < step;
            const active = i === step;
            const Ic = s.icon;
            return (
              <div key={s.id} style={{ display: 'flex', gap: 16, paddingBottom: 18, position: 'relative' }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 99, flexShrink: 0,
                  background: done ? 'var(--violet)' : active ? 'var(--surface)' : 'var(--surface)',
                  border: `2px solid ${done || active ? 'var(--violet)' : 'var(--border)'}`,
                  color: done ? '#fff' : active ? 'var(--violet-2)' : 'var(--fg-3)',
                  display: 'grid', placeItems: 'center', zIndex: 1,
                  boxShadow: active ? '0 0 14px var(--violet-glow)' : 'none',
                }} className={active ? 'pulse' : ''}>
                  {done ? <Icon.check/> : <Ic/>}
                </div>
                <div style={{ flex: 1, paddingTop: 3 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: active || done ? 'var(--fg)' : 'var(--fg-3)' }}>{s.label}</div>
                  <div className="mono" style={{ fontSize: 10, color: 'var(--fg-3)', marginTop: 2, letterSpacing: '0.04em' }}>{s.sub}</div>
                </div>
                {active && <div className="mono" style={{ fontSize: 10, color: 'var(--violet-2)', fontWeight: 600, alignSelf: 'flex-start', marginTop: 8 }}>NOW</div>}
              </div>
            );
          })}
        </div>

        {/* Tips */}
        <div style={{
          marginTop: 8, padding: 14, borderRadius: 12,
          background: 'var(--violet-soft)', border: '1px solid var(--violet)',
          display: 'flex', gap: 10,
        }}>
          <div style={{ flexShrink: 0, marginTop: 2 }}>
            <Icon.bolt style={{ color: 'var(--violet-2)' }}/>
          </div>
          <div style={{ fontSize: 12, color: 'var(--fg-2)', lineHeight: 1.5 }}>
            <span style={{ fontWeight: 600, color: 'var(--fg)' }}>While you wait:</span> have your power outlet & desk space ready. Our tech will set up the rig and run a 10-min walkthrough on arrival.
          </div>
        </div>
      </div>

      {/* Sticky CTA */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        background: 'rgba(8,8,12,0.92)', backdropFilter: 'blur(20px)',
        borderTop: '1px solid var(--border)',
        padding: '12px 20px 8px',
        display: 'flex', gap: 8,
      }}>
        <button className="btn btn-secondary" style={{ flex: 1 }}>
          Message courier
        </button>
        <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => setTab && setTab('rentals')}>
          My rentals
        </button>
      </div>
      <HomeIndicator/>
    </div>
  );
}

Object.assign(window, { ScreenCheckout, ScreenTracking });
