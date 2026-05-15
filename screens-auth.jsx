/* FlexMachine — Auth screens (Onboarding, Login, Signup) */

// ─────────────────────────────────────────────────────────────
// Onboarding
// ─────────────────────────────────────────────────────────────
function ScreenOnboarding({ nav }) {
  const [step, setStep] = React.useState(0);
  const slides = [
    {
      eyebrow: '01 / Welcome',
      title: 'Top-tier hardware,\ndelivered to your door.',
      body: 'Skip the R$ 10k purchase. Rent flagship rigs by the day, week, or month — entrega e retirada inclusas.',
      visual: 'tower',
    },
    {
      eyebrow: '02 / Flexible plans',
      title: 'Pay for what\nyou actually use.',
      body: 'Daily for a tournament. Weekly for a deadline. Monthly for a project. No contracts, no penalties.',
      visual: 'plans',
    },
    {
      eyebrow: '03 / Earn',
      title: 'Got idle hardware?\nList it. Earn.',
      body: 'Turn your unused PC into income. Set your price, choose your dates, we handle logistics & insurance.',
      visual: 'earn',
    },
  ];
  const s = slides[step];

  return (
    <div className="fm-screen" style={{ background: '#08080C' }}>
      <StatusBar/>

      {/* Hero visual */}
      <div style={{ position: 'relative', height: 320, overflow: 'hidden' }}>
        <div className="grid-bg" style={{ position: 'absolute', inset: 0, opacity: 0.6 }}/>
        <div style={{
          position: 'absolute', inset: 'auto -20% -40% -20%', height: '70%',
          background: 'radial-gradient(closest-side, rgba(124,92,255,0.35), transparent 70%)',
          filter: 'blur(20px)',
        }}/>

        {/* Top nav */}
        <div style={{ position: 'absolute', top: 12, left: 18, right: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <FlexLogo/>
          <button onClick={() => nav('login')} style={{
            background: 'none', border: 'none', color: 'var(--fg-2)', fontSize: 13, fontWeight: 500,
            fontFamily: 'var(--font-ui)', cursor: 'pointer',
          }}>Skip →</button>
        </div>

        {/* Visual content */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 24 }}>
          {s.visual === 'tower' && <TowerVisual/>}
          {s.visual === 'plans' && <PlansVisual/>}
          {s.visual === 'earn' && <EarnVisual/>}
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: '28px 24px 0', display: 'flex', flexDirection: 'column' }}>
        <div className="eyebrow" style={{ color: 'var(--violet-2)' }}>{s.eyebrow}</div>
        <h1 style={{
          margin: '12px 0 14px', fontSize: 30, fontWeight: 700, letterSpacing: '-0.03em',
          lineHeight: 1.1, whiteSpace: 'pre-line',
        }}>{s.title}</h1>
        <p style={{ margin: 0, color: 'var(--fg-2)', fontSize: 15, lineHeight: 1.5 }}>{s.body}</p>

        {/* Dots */}
        <div style={{ display: 'flex', gap: 6, marginTop: 22 }}>
          {slides.map((_, i) => (
            <div key={i} style={{
              height: 3,
              flex: i === step ? 3 : 1,
              background: i === step ? 'var(--violet)' : 'var(--border)',
              borderRadius: 99,
              transition: 'all .25s ease',
            }}/>
          ))}
        </div>

        {/* Actions */}
        <div style={{ marginTop: 'auto', paddingBottom: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {step < slides.length - 1 ? (
            <button className="btn btn-primary btn-block" onClick={() => setStep(step + 1)}>
              Continue
              <Icon.chevR/>
            </button>
          ) : (
            <button className="btn btn-primary btn-block" onClick={() => nav('signup')}>
              Get started
              <Icon.chevR/>
            </button>
          )}
          <button className="btn btn-ghost btn-block" onClick={() => nav('login')} style={{ fontSize: 14 }}>
            I already have an account
          </button>
        </div>
      </div>
      <HomeIndicator/>
    </div>
  );
}

function TowerVisual() {
  return (
    <div style={{ position: 'relative' }}>
      <svg width="200" height="240" viewBox="0 0 200 240">
        <defs>
          <linearGradient id="ob-glow" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#9D85FF" stopOpacity=".5"/>
            <stop offset="100%" stopColor="#FF45B5" stopOpacity=".4"/>
          </linearGradient>
        </defs>
        {/* Glow halo */}
        <ellipse cx="100" cy="200" rx="80" ry="14" fill="url(#ob-glow)" opacity="0.5"/>
        {/* Case body */}
        <rect x="55" y="40" width="90" height="160" rx="10" fill="#15151F" stroke="#3A3A4A" strokeWidth="1"/>
        {/* Glass front */}
        <rect x="65" y="50" width="70" height="140" rx="6" fill="#08080C" stroke="#26263A"/>
        {/* GPU */}
        <rect x="72" y="100" width="56" height="22" rx="3" fill="#1B1B26" stroke="#7C5CFF" strokeOpacity=".6"/>
        <rect x="72" y="118" width="56" height="4" rx="1" fill="#7C5CFF" opacity="0.5"/>
        <text x="100" y="113" textAnchor="middle" fill="#9D85FF" fontFamily="JetBrains Mono" fontSize="6" letterSpacing="1">RTX 4090</text>
        {/* CPU heatsink */}
        <rect x="80" y="70" width="40" height="22" rx="2" fill="#26263A"/>
        <g stroke="#1B1B26" strokeWidth="0.5">
          {[0,4,8,12,16,20,24,28,32,36].map(o => <line key={o} x1={82+o} x2={82+o} y1="72" y2="90"/>)}
        </g>
        {/* Fans */}
        {[140, 165].map((y, i) => (
          <g key={i} transform={`translate(100 ${y})`}>
            <circle r="11" fill="#0C0C14" stroke="#2A2A38"/>
            <circle r="2.5" fill={i === 0 ? '#7C5CFF' : '#FF45B5'}/>
            {[0,60,120,180,240,300].map(a => (
              <ellipse key={a} cx="0" cy="-6" rx="1.2" ry="4" fill="#3A3A4A" transform={`rotate(${a})`}/>
            ))}
          </g>
        ))}
        {/* RGB strips */}
        <rect x="65" y="60" width="70" height="2" fill="url(#ob-glow)" opacity="0.95"/>
        <rect x="65" y="186" width="70" height="2" fill="url(#ob-glow)" opacity="0.7"/>
        {/* Power LED */}
        <circle cx="100" cy="208" r="2" fill="#2BE090"/>
      </svg>
      {/* spec stamps */}
      <div style={{
        position: 'absolute', top: 16, left: -40,
        background: 'var(--surface)', border: '1px solid var(--border)',
        padding: '6px 10px', borderRadius: 8, fontFamily: 'var(--font-mono)', fontSize: 9,
        color: 'var(--fg-2)', letterSpacing: '0.06em',
      }}>RTX 4090 · 24GB</div>
      <div style={{
        position: 'absolute', bottom: 50, right: -32,
        background: 'var(--surface)', border: '1px solid var(--border)',
        padding: '6px 10px', borderRadius: 8, fontFamily: 'var(--font-mono)', fontSize: 9,
        color: 'var(--fg-2)', letterSpacing: '0.06em',
      }}>64GB · DDR5</div>
    </div>
  );
}

function PlansVisual() {
  const plans = [
    { l: 'Daily', p: 'R$ 150', c: 'var(--cyan)' },
    { l: 'Weekly', p: 'R$ 890', c: 'var(--violet-2)' },
    { l: 'Monthly', p: 'R$ 2.9k', c: 'var(--magenta)' },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, transform: 'rotate(-2deg)' }}>
      {plans.map((p, i) => (
        <div key={p.l} style={{
          width: 240, padding: '12px 16px',
          background: 'var(--surface)', border: `1px solid ${i === 1 ? p.c : 'var(--border)'}`,
          borderRadius: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          boxShadow: i === 1 ? `0 0 20px ${p.c}40` : 'none',
          transform: i === 1 ? 'translateX(20px) scale(1.04)' : `translateX(${i*8}px)`,
        }}>
          <div>
            <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--fg-3)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{p.l} plan</div>
            <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.02em', marginTop: 2 }}>Phantom X</div>
          </div>
          <div className="mono" style={{ fontSize: 16, fontWeight: 600, color: p.c }}>{p.p}</div>
        </div>
      ))}
    </div>
  );
}

function EarnVisual() {
  return (
    <div style={{ position: 'relative', width: 260, height: 220, display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center' }}>
      <div style={{
        width: 240, padding: 14, borderRadius: 14,
        background: 'linear-gradient(180deg, #1B1B26 0%, #14141C 100%)',
        border: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{
          width: 44, height: 44, borderRadius: 10,
          background: 'radial-gradient(circle, rgba(43,224,144,0.3), transparent 70%)',
          border: '1px solid var(--success)',
          display: 'grid', placeItems: 'center', color: 'var(--success)',
          fontFamily: 'var(--font-mono)', fontWeight: 700,
        }}>R$</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--fg-3)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>This month</div>
          <div className="mono" style={{ fontSize: 22, fontWeight: 700, color: 'var(--success)' }}>+ R$ 2,840</div>
        </div>
        <Icon.bolt style={{ color: 'var(--success)' }}/>
      </div>
      <div style={{
        width: 240, padding: 12, borderRadius: 14,
        background: 'var(--surface)', border: '1px solid var(--border)',
        display: 'flex', flexDirection: 'column', gap: 8,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--fg-2)' }}>
          <span>My Vortex Studio</span>
          <span style={{ color: 'var(--success)' }}><span className="dot dot-success"/> Rented</span>
        </div>
        <div style={{ height: 6, background: 'var(--surface-3)', borderRadius: 99, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: '72%', background: 'linear-gradient(90deg, var(--violet), var(--magenta))' }}/>
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-3)' }}>22 / 30 days · 73% utilization</div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Login
// ─────────────────────────────────────────────────────────────
function ScreenLogin({ nav }) {
  const [email, setEmail] = React.useState('user@flexmachine.app');
  const [pwd, setPwd] = React.useState('••••••••');

  return (
    <div className="fm-screen">
      <StatusBar/>
      <div className="fm-screen-scroll" style={{ padding: '0 24px' }}>
        <div style={{ paddingTop: 16, marginBottom: 32, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button onClick={() => nav('onboarding')} style={{
            width: 36, height: 36, borderRadius: 12, border: '1px solid var(--border)',
            background: 'var(--surface)', color: 'var(--fg)', display: 'grid', placeItems: 'center', cursor: 'pointer',
          }}><Icon.back/></button>
          <FlexLogo size={20}/>
          <div style={{ width: 36 }}/>
        </div>

        <div className="eyebrow" style={{ color: 'var(--violet-2)' }}>// Welcome back</div>
        <h1 style={{ margin: '10px 0 8px', fontSize: 30, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.05 }}>
          Plug in.<br/>Power up.
        </h1>
        <p style={{ margin: '0 0 28px', color: 'var(--fg-2)', fontSize: 14 }}>
          Sign in to keep renting the best hardware on the network.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <label className="eyebrow" style={{ display: 'block', marginBottom: 6 }}>Email</label>
            <div className="input-wrap">
              <span className="input-icon">@</span>
              <input className="input" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com"/>
            </div>
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <label className="eyebrow">Password</label>
              <button style={{ background: 'none', border: 'none', color: 'var(--violet-2)', fontSize: 11, fontFamily: 'var(--font-mono)', cursor: 'pointer' }}>FORGOT?</button>
            </div>
            <input className="input" type="password" value={pwd} onChange={e => setPwd(e.target.value)} placeholder="••••••••"/>
          </div>
        </div>

        <button className="btn btn-primary btn-block" style={{ marginTop: 22 }} onClick={() => nav('home')}>
          Sign in <Icon.chevR/>
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '24px 0' }}>
          <div className="hr" style={{ flex: 1 }}/>
          <span className="eyebrow">OR CONTINUE WITH</span>
          <div className="hr" style={{ flex: 1 }}/>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button className="btn btn-secondary btn-block" onClick={() => nav('home')}>
            <Icon.apple/> Sign in with Apple
          </button>
          <button className="btn btn-secondary btn-block" onClick={() => nav('home')}>
            <Icon.google/> Continue with Google
          </button>
        </div>

        <div style={{ textAlign: 'center', marginTop: 28, fontSize: 13, color: 'var(--fg-3)' }}>
          Don't have an account?{' '}
          <button onClick={() => nav('signup')} style={{ background: 'none', border: 'none', color: 'var(--violet-2)', fontWeight: 600, fontSize: 13, cursor: 'pointer', fontFamily: 'var(--font-ui)' }}>Sign up</button>
        </div>
      </div>
      <HomeIndicator/>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Signup
// ─────────────────────────────────────────────────────────────
function ScreenSignup({ nav }) {
  const [step, setStep] = React.useState(0);
  const [name, setName] = React.useState('Camila Lopes');
  const [email, setEmail] = React.useState('camila@email.com');
  const [pwd, setPwd] = React.useState('');
  const [role, setRole] = React.useState('renter');

  return (
    <div className="fm-screen">
      <StatusBar/>
      <TopBar
        title={step === 0 ? 'Create account' : 'About you'}
        onBack={() => step === 0 ? nav('login') : setStep(step - 1)}
      />
      <div className="fm-screen-scroll" style={{ padding: '20px 24px 24px' }}>
        {/* Progress */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 24 }}>
          <div style={{ flex: 1, height: 3, background: 'var(--violet)', borderRadius: 99 }}/>
          <div style={{ flex: 1, height: 3, background: step >= 1 ? 'var(--violet)' : 'var(--border)', borderRadius: 99 }}/>
        </div>

        {step === 0 ? (
          <>
            <h2 style={{ margin: '0 0 6px', fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em' }}>
              Let's get you set up.
            </h2>
            <p style={{ margin: '0 0 24px', color: 'var(--fg-2)', fontSize: 14 }}>
              30 seconds, no credit card needed.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label className="eyebrow" style={{ display: 'block', marginBottom: 6 }}>Full name</label>
                <input className="input" value={name} onChange={e => setName(e.target.value)} placeholder="Your name"/>
              </div>
              <div>
                <label className="eyebrow" style={{ display: 'block', marginBottom: 6 }}>Email</label>
                <input className="input" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com"/>
              </div>
              <div>
                <label className="eyebrow" style={{ display: 'block', marginBottom: 6 }}>Password</label>
                <input className="input" type="password" value={pwd} onChange={e => setPwd(e.target.value)} placeholder="At least 8 characters"/>
                <div style={{ display: 'flex', gap: 4, marginTop: 8 }}>
                  {[0,1,2,3].map(i => (
                    <div key={i} style={{
                      flex: 1, height: 3, borderRadius: 99,
                      background: i < Math.min(4, pwd.length / 2) ? 'var(--violet)' : 'var(--border)',
                    }}/>
                  ))}
                </div>
              </div>
            </div>
            <button className="btn btn-primary btn-block" style={{ marginTop: 22 }} onClick={() => setStep(1)}>
              Continue <Icon.chevR/>
            </button>
          </>
        ) : (
          <>
            <h2 style={{ margin: '0 0 6px', fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em' }}>
              How will you use FlexMachine?
            </h2>
            <p style={{ margin: '0 0 22px', color: 'var(--fg-2)', fontSize: 14 }}>
              You can change this anytime.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { id: 'renter', title: 'Rent hardware', body: 'Pick a rig, get it delivered, return when you\'re done.', icon: Icon.gpu },
                { id: 'host', title: 'Rent out my hardware', body: 'Earn passive income from your idle PC.', icon: Icon.bolt },
                { id: 'both', title: 'Both — I\'m a power user', body: 'Get full access to renter & host tools.', icon: Icon.shield },
              ].map(opt => {
                const I = opt.icon;
                const on = role === opt.id;
                return (
                  <button key={opt.id} onClick={() => setRole(opt.id)} style={{
                    textAlign: 'left', padding: 16, borderRadius: 14,
                    background: on ? 'var(--violet-soft)' : 'var(--surface)',
                    border: `1px solid ${on ? 'var(--violet)' : 'var(--border)'}`,
                    color: 'var(--fg)', cursor: 'pointer',
                    display: 'flex', alignItems: 'flex-start', gap: 12,
                    fontFamily: 'var(--font-ui)',
                  }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                      background: on ? 'var(--violet)' : 'var(--surface-3)',
                      color: on ? '#fff' : 'var(--fg-2)',
                      display: 'grid', placeItems: 'center',
                    }}><I/></div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em' }}>{opt.title}</div>
                      <div style={{ fontSize: 12, color: 'var(--fg-3)', marginTop: 2 }}>{opt.body}</div>
                    </div>
                    <div style={{
                      width: 20, height: 20, borderRadius: 99,
                      border: `1.5px solid ${on ? 'var(--violet)' : 'var(--border-strong)'}`,
                      background: on ? 'var(--violet)' : 'transparent',
                      display: 'grid', placeItems: 'center', color: '#fff',
                    }}>{on && <Icon.check style={{ width: 12, height: 12 }}/>}</div>
                  </button>
                );
              })}
            </div>

            <div style={{ marginTop: 22, padding: 14, borderRadius: 12, background: 'var(--surface)', border: '1px solid var(--border)', fontSize: 12, color: 'var(--fg-3)', lineHeight: 1.5 }}>
              By continuing you agree to our <span style={{ color: 'var(--violet-2)' }}>Terms</span> and <span style={{ color: 'var(--violet-2)' }}>Privacy Policy</span>. Identity verification required to rent.
            </div>

            <button className="btn btn-primary btn-block" style={{ marginTop: 16 }} onClick={() => nav('home')}>
              Create account <Icon.chevR/>
            </button>
          </>
        )}
      </div>
      <HomeIndicator/>
    </div>
  );
}

Object.assign(window, { ScreenOnboarding, ScreenLogin, ScreenSignup });
