/* FlexMachine — App router + design canvas presentation */

// ─────────────────────────────────────────────────────────────
// Interactive prototype with stack-based navigation
// ─────────────────────────────────────────────────────────────
function PrototypeApp({ initial = 'onboarding', persistKey = 'fm-route' }) {
  // Persist current route so refresh keeps position
  const initRoute = React.useMemo(() => {
    try {
      const v = localStorage.getItem(persistKey);
      if (v) return JSON.parse(v);
    } catch {}
    return [{ screen: initial, data: {} }];
  }, [initial, persistKey]);

  const [stack, setStack] = React.useState(initRoute);
  const [tab, setTab] = React.useState('home');
  const [showFilters, setShowFilters] = React.useState(false);

  React.useEffect(() => {
    try { localStorage.setItem(persistKey, JSON.stringify(stack)); } catch {}
  }, [stack, persistKey]);

  const current = stack[stack.length - 1];
  const nav = (screen, data = {}) => setStack([...stack, { screen, data }]);
  const back = () => stack.length > 1 ? setStack(stack.slice(0, -1)) : null;
  const reset = (screen, data = {}) => setStack([{ screen, data }]);

  // Tab nav: replace current tab root
  const goTab = (t) => {
    setTab(t);
    if (t === 'home') reset('home');
    else if (t === 'rentals') reset('rentals');
    else if (t === 'host') reset('host');
    else if (t === 'profile') reset('profile');
  };

  // Reset entry
  const resetProto = () => {
    setStack([{ screen: 'onboarding', data: {} }]);
    setTab('home');
    try { localStorage.removeItem(persistKey); } catch {}
  };

  // Show tab bar only on main tab roots
  const isTabRoot = ['home', 'rentals', 'host', 'profile'].includes(current.screen);

  let body;
  switch (current.screen) {
    case 'onboarding':
      body = <ScreenOnboarding nav={reset}/>;
      break;
    case 'login':
      body = <ScreenLogin nav={reset}/>;
      break;
    case 'signup':
      body = <ScreenSignup nav={reset}/>;
      break;
    case 'home':
      body = <ScreenHome nav={nav} openFilters={() => setShowFilters(true)} setTab={goTab}/>;
      break;
    case 'detail':
      body = <ScreenDetail nav={nav} back={back} hwId={current.data.id}/>;
      break;
    case 'plan':
      body = <ScreenPlan nav={nav} back={back} hwId={current.data.id}/>;
      break;
    case 'checkout':
      body = <ScreenCheckout nav={nav} back={back} hwId={current.data.id} plan={current.data.plan} total={current.data.total}/>;
      break;
    case 'tracking':
      body = <ScreenTracking nav={nav} back={back} hwId={current.data.id} setTab={goTab}/>;
      break;
    case 'rentals':
      body = <ScreenRentals nav={nav} setTab={goTab}/>;
      break;
    case 'host':
      body = <ScreenHost nav={nav} setTab={goTab}/>;
      break;
    case 'profile':
      body = <ScreenProfile nav={nav} setTab={goTab}/>;
      break;
    default:
      body = <ScreenHome nav={nav} openFilters={() => setShowFilters(true)} setTab={goTab}/>;
  }

  // Inject persistent tab bar for tab roots that don't already render it
  const needsTabBar = current.screen === 'home';

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {/* Screen */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
          {body}
        </div>
        {needsTabBar && (
          <div style={{ flexShrink: 0 }}>
            <TabBar active={tab} onChange={goTab}/>
            <HomeIndicator/>
          </div>
        )}
      </div>

      {/* Filters bottom sheet (over home) */}
      {showFilters && (
        <div style={{
          position: 'absolute', inset: 0, zIndex: 30,
          background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)',
          display: 'flex', alignItems: 'flex-end',
        }} onClick={() => setShowFilters(false)}>
          <div style={{
            width: '100%', maxHeight: '92%',
            background: 'var(--bg-1)', borderRadius: '24px 24px 0 0',
            border: '1px solid var(--border)', borderBottom: 'none',
            display: 'flex', flexDirection: 'column', overflow: 'hidden',
          }} onClick={e => e.stopPropagation()}>
            {/* Grabber */}
            <div style={{ display: 'flex', justifyContent: 'center', padding: '8px 0' }}>
              <div style={{ width: 40, height: 4, background: 'var(--border-strong)', borderRadius: 99 }}/>
            </div>
            <ScreenFilters close={() => setShowFilters(false)}/>
          </div>
        </div>
      )}

      {/* Restart button — only inside interactive frame */}
      <button onClick={resetProto} className="proto-reset" style={{
        position: 'absolute', top: 16, right: -52, width: 40, height: 40, borderRadius: 12,
        background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)',
        color: '#fff', display: 'grid', placeItems: 'center', cursor: 'pointer',
        backdropFilter: 'blur(10px)', zIndex: 100,
      }} title="Reset prototype">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Static-render helpers for canvas (no router)
// Each renders a single screen with no real navigation
// ─────────────────────────────────────────────────────────────
const noop = () => {};
const screensForCanvas = [
  { label: '01 · Onboarding', el: () => <ScreenOnboarding nav={noop}/>, },
  { label: '02 · Login', el: () => <ScreenLogin nav={noop}/>, },
  { label: '03 · Signup', el: () => <ScreenSignup nav={noop}/>, },
  { label: '04 · Browse / Home', el: () => <HomeWithTabBar/>, },
  { label: '05 · Filters', el: () => <ScreenFilters close={noop}/>, },
  { label: '06 · Rig detail', el: () => <ScreenDetail nav={noop} back={noop} hwId="phantom-x"/>, },
  { label: '07 · Choose plan', el: () => <ScreenPlan nav={noop} back={noop} hwId="phantom-x"/>, },
  { label: '08 · Checkout', el: () => <ScreenCheckout nav={noop} back={noop} hwId="phantom-x" plan="weekly" total={890}/>, },
  { label: '09 · Live tracking', el: () => <ScreenTracking nav={noop} back={noop} hwId="phantom-x" setTab={noop}/>, },
  { label: '10 · My rentals', el: () => <RentalsWithTabBar/>, },
  { label: '11 · Become a host', el: () => <HostWithTabBar/>, },
  { label: '12 · Profile', el: () => <ProfileWithTabBar/>, },
];

function HomeWithTabBar() {
  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
        <ScreenHome nav={noop} openFilters={noop} setTab={noop}/>
      </div>
      <TabBar active="home" onChange={noop}/>
      <HomeIndicator/>
    </div>
  );
}
function RentalsWithTabBar() {
  return <ScreenRentals nav={noop} setTab={noop}/>;
}
function HostWithTabBar() {
  return <ScreenHost nav={noop} setTab={noop}/>;
}
function ProfileWithTabBar() {
  return <ScreenProfile nav={noop} setTab={noop}/>;
}

// ─────────────────────────────────────────────────────────────
// Root App
// ─────────────────────────────────────────────────────────────
function App() {
  return (
    <div className="canvas-host">
      <DesignCanvas
        title="FlexMachine · iOS app prototype"
        subtitle="Hardware rental marketplace · 12 screens · clickable demo"
      >
        {/* Interactive prototype — featured */}
        <DCSection id="interactive" title="Interactive prototype" subtitle="Tap through the full flow. Login → browse → detail → plan → checkout → tracking. Use the reset arrow to start over.">
          <DCArtboard id="interactive-phone" label="Live prototype · tap to navigate" width={460} height={920}>
            <div style={{
              width: '100%', height: '100%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: 'radial-gradient(60% 50% at 50% 30%, rgba(124,92,255,0.18), transparent 70%), #0A0A12',
              padding: 20, position: 'relative',
            }}>
              <IOSDevice width={402} height={874} dark={true}>
                <PrototypeApp/>
              </IOSDevice>
            </div>
          </DCArtboard>
        </DCSection>

        {/* All screens */}
        <DCSection id="all-screens" title="All screens" subtitle="Static renders of every screen in the app. Drag to reorder. Click any artboard to focus.">
          {screensForCanvas.map(s => {
            const El = s.el;
            return (
              <DCArtboard key={s.label} id={s.label} label={s.label} width={402} height={874}>
                <IOSDevice width={402} height={874} dark={true}>
                  <El/>
                </IOSDevice>
              </DCArtboard>
            );
          })}
        </DCSection>

        {/* Design system note */}
        <DCSection id="system" title="Design system" subtitle="Tokens used across the app — tech/gamer dark vibe with violet+magenta neon accents.">
          <DCArtboard id="ds-tokens" label="Tokens" width={720} height={560}>
            <DesignSystemCard/>
          </DCArtboard>
        </DCSection>
      </DesignCanvas>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Mini design-system card
// ─────────────────────────────────────────────────────────────
function DesignSystemCard() {
  return (
    <div style={{ width: '100%', height: '100%', padding: 36, background: '#0A0A12', color: '#F4F4F8', fontFamily: 'var(--font-ui)', overflow: 'hidden' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, height: '100%' }}>
        <div>
          <FlexLogo size={26}/>
          <div className="eyebrow" style={{ marginTop: 20, color: '#9D85FF' }}>// COLOR TOKENS</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8, marginTop: 10 }}>
            {[
              { c: '#08080C', l: 'bg' },
              { c: '#14141C', l: 'surf' },
              { c: '#7C5CFF', l: 'violet' },
              { c: '#FF45B5', l: 'magenta' },
              { c: '#2BE0F5', l: 'cyan' },
              { c: '#B7FF3D', l: 'lime' },
              { c: '#2BE090', l: 'success' },
              { c: '#FFB547', l: 'warn' },
              { c: '#FF5C6B', l: 'danger' },
              { c: '#F4F4F8', l: 'fg' },
            ].map(s => (
              <div key={s.l} style={{ textAlign: 'center' }}>
                <div style={{ width: '100%', aspectRatio: '1', borderRadius: 8, background: s.c, border: '1px solid rgba(255,255,255,0.08)' }}/>
                <div className="mono" style={{ fontSize: 9, color: '#7B7B92', marginTop: 4, letterSpacing: '0.05em' }}>{s.l}</div>
              </div>
            ))}
          </div>

          <div className="eyebrow" style={{ marginTop: 22, color: '#9D85FF' }}>// TYPE</div>
          <div style={{ marginTop: 10 }}>
            <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.05 }}>Plug in.<br/>Power up.</div>
            <div style={{ fontSize: 13, color: '#B6B6C8', marginTop: 6 }}>Space Grotesk · UI · 14–32px</div>
            <div className="mono" style={{ fontSize: 18, marginTop: 14, color: '#9D85FF', fontWeight: 600 }}>RTX 4090 / R$ 150 / day</div>
            <div className="mono" style={{ fontSize: 11, color: '#7B7B92', marginTop: 2 }}>JetBrains Mono · specs &amp; nums</div>
          </div>
        </div>

        <div>
          <div className="eyebrow" style={{ color: '#9D85FF' }}>// COMPONENTS</div>
          <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <button className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>Primary action <Icon.chevR/></button>
            <button className="btn btn-secondary" style={{ alignSelf: 'flex-start' }}>Secondary</button>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <span className="chip chip-on">RTX 4090</span>
              <span className="chip">Ryzen 9</span>
              <span className="chip">64GB</span>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <span className="spec-pill"><Icon.gpu/> RTX 4090 24GB</span>
              <span className="spec-pill"><Icon.cpu/> Ryzen 9</span>
            </div>
            <div style={{ width: '100%' }}>
              <RigVisual hw={HARDWARE[0]} height={140}/>
            </div>
          </div>

          <div className="eyebrow" style={{ marginTop: 18, color: '#9D85FF' }}>// PRINCIPLES</div>
          <ul style={{ margin: '8px 0 0', paddingLeft: 18, fontSize: 12, color: '#B6B6C8', lineHeight: 1.6 }}>
            <li>Mono fonts on numbers, specs, codes — UI in geometric sans.</li>
            <li>Violet → magenta gradients only on primary glows &amp; progress.</li>
            <li>Cards are dark surfaces w/ 1px borders. Glows do the lifting.</li>
            <li>Eyebrows use <span className="mono">// PREFIX</span> · ALL CAPS · letter-spacing.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Mount
// ─────────────────────────────────────────────────────────────
ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
