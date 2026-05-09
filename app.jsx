/* global React, ReactDOM */
const { useState, useEffect, useRef, useMemo } = React;

// ============= SHARED PRIMITIVES =============
const Gradient = ({ className = "" }) => (
  <div className={"pointer-events-none absolute inset-0 overflow-hidden " + className}>
    <div className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full opacity-40 blur-3xl"
         style={{ background: "radial-gradient(circle, #6366f1 0%, transparent 60%)" }} />
    <div className="absolute top-20 right-0 h-[500px] w-[500px] rounded-full opacity-30 blur-3xl"
         style={{ background: "radial-gradient(circle, #a855f7 0%, transparent 60%)" }} />
    <div className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full opacity-25 blur-3xl"
         style={{ background: "radial-gradient(circle, #06b6d4 0%, transparent 60%)" }} />
  </div>
);

const Glass = ({ children, className = "", style = {} }) => (
  <div className={"relative rounded-3xl border border-white/60 bg-white/70 backdrop-blur-xl shadow-[0_8px_40px_-12px_rgba(36,57,151,0.18)] " + className}
       style={style}>
    {children}
  </div>
);

const PrimaryBtn = ({ children, className = "", onClick }) => (
  <button onClick={onClick}
    className={"group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-medium text-white transition-all hover:scale-[1.02] active:scale-[0.98] " + className}
    style={{
      background: "linear-gradient(135deg, #2540d4 0%, #7c3aed 100%)",
      boxShadow: "0 10px 30px -10px rgba(37,64,212,0.55), inset 0 1px 0 rgba(255,255,255,0.3)"
    }}>
    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
    {children}
  </button>
);

const GhostBtn = ({ children, className = "", onClick }) => (
  <button onClick={onClick}
    className={"inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/60 px-6 py-3 text-sm font-medium text-slate-700 backdrop-blur transition-all hover:border-slate-300 hover:bg-white " + className}>
    {children}
  </button>
);

const Pill = ({ children, tone = "indigo", className = "" }) => {
  const tones = {
    indigo: "bg-indigo-50 text-indigo-700 border-indigo-100",
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
    violet: "bg-violet-50 text-violet-700 border-violet-100",
    cyan: "bg-cyan-50 text-cyan-700 border-cyan-100",
    rose: "bg-rose-50 text-rose-700 border-rose-100",
    slate: "bg-slate-100 text-slate-700 border-slate-200",
  };
  return (
    <span className={"inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium " + tones[tone] + " " + className}>
      {children}
    </span>
  );
};

// ============= NAVBAR =============
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <nav className={"fixed top-4 left-1/2 z-50 -translate-x-1/2 transition-all duration-500 " + (scrolled ? "w-[min(1100px,calc(100%-2rem))]" : "w-[min(1180px,calc(100%-2rem))]")}>
      <div className="flex items-center justify-between gap-6 rounded-full border border-white/70 bg-white/70 px-3 py-2 pl-6 backdrop-blur-2xl"
           style={{ boxShadow: "0 12px 40px -12px rgba(36,57,151,0.18)" }}>
        <a href="#" className="flex items-center gap-2.5">
          <div className="relative h-8 w-8 rounded-xl" style={{ background: "linear-gradient(135deg,#2540d4,#7c3aed)" }}>
            <div className="absolute inset-0 flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M12 2v20M2 12h20" stroke="white" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>
          </div>
          <span className="text-[15px] font-semibold tracking-tight text-slate-900">Lumina<span className="text-indigo-600">.health</span></span>
        </a>
        <div className="hidden items-center gap-1 lg:flex">
          {["Platform", "Patients", "Doctors", "Clinics", "Pricing", "Security"].map(item => (
            <a key={item} href={"#" + item.toLowerCase()} className="rounded-full px-3.5 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900">{item}</a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <a href="#" className="hidden text-sm font-medium text-slate-600 hover:text-slate-900 sm:inline-block">Sign in</a>
          <PrimaryBtn className="!px-5 !py-2 !text-[13px]">
            Start free
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </PrimaryBtn>
        </div>
      </div>
    </nav>
  );
};

// ============= HERO =============
const Hero = () => {
  const [pulse, setPulse] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setPulse(p => p + 1), 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="relative min-h-screen overflow-hidden pt-32 pb-24" data-screen-label="Hero">
      <Gradient />
      {/* mesh dots */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.4]"
           style={{ backgroundImage: "radial-gradient(circle, #c7d2fe 1px, transparent 1px)", backgroundSize: "32px 32px", maskImage: "radial-gradient(ellipse 80% 60% at 50% 40%, black 30%, transparent 80%)" }} />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Copy */}
          <div className="lg:col-span-6">
            <Pill tone="indigo">
              <span className="relative flex h-1.5 w-1.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" /><span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-indigo-500" /></span>
              <span>FDA-aware · HIPAA-grade · SOC 2 Type II</span>
            </Pill>
            <h1 className="mt-6 text-[clamp(2.6rem,5.6vw,4.8rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-slate-900" style={{ fontFamily: "'Space Grotesk', Inter, sans-serif"}}>
              Healthcare without<br />
              <span className="relative inline-block">
                <span className="bg-gradient-to-br from-indigo-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent">waiting rooms.</span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none" preserveAspectRatio="none">
                  <path d="M2 8C70 2 140 2 298 6" stroke="url(#g)" strokeWidth="3" strokeLinecap="round"/>
                  <defs><linearGradient id="g" x1="0" x2="1"><stop stopColor="#6366f1"/><stop offset="1" stopColor="#06b6d4"/></linearGradient></defs>
                </svg>
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-slate-600 leading-relaxed" style={{textWrap: "pretty"}}>
              The end-to-end clinical platform for video visits, AI triage, e-prescriptions, and population health — built for patients, doctors, and clinics who refuse to wait.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <PrimaryBtn>
                Book consultation
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </PrimaryBtn>
              <GhostBtn>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                Watch 90-sec demo
              </GhostBtn>
            </div>
            <div className="mt-10 flex items-center gap-6">
              <div className="flex -space-x-2">
                {["#fda4af","#fcd34d","#86efac","#7dd3fc","#c4b5fd"].map((c,i)=>(
                  <div key={i} className="h-9 w-9 rounded-full border-2 border-white" style={{background:`linear-gradient(135deg,${c},${c}aa)`}}/>
                ))}
              </div>
              <div className="text-sm text-slate-600">
                <div className="font-medium text-slate-900">12,400+ clinicians</div>
                <div className="flex items-center gap-1 text-xs">
                  {[1,2,3,4,5].map(i=>(<svg key={i} width="12" height="12" viewBox="0 0 24 24" fill="#fbbf24"><path d="M12 2l3 7 7 .5-5.5 4.5 2 7L12 17l-6.5 4 2-7L2 9.5 9 9z"/></svg>))}
                  <span className="ml-1">4.96 average rating</span>
                </div>
              </div>
            </div>
          </div>

          {/* Visual: dashboard composition */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto aspect-[5/4.6] w-full max-w-[640px]">
              {/* Main dashboard */}
              <Glass className="absolute inset-0 overflow-hidden p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-medium uppercase tracking-wider text-slate-400">Clinic OS</div>
                    <div className="mt-1 text-base font-semibold text-slate-900">Today, May 9</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="flex h-2 w-2 rounded-full bg-emerald-500"/>
                    <span className="text-xs font-medium text-slate-700">All systems normal</span>
                  </div>
                </div>
                {/* Big metric */}
                <div className="mt-5 rounded-2xl p-5" style={{background:"linear-gradient(135deg,#eef2ff,#faf5ff)"}}>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs text-slate-500">Live consultations</div>
                      <div className="mt-1 flex items-baseline gap-2">
                        <span className="text-4xl font-semibold tracking-tight text-slate-900" style={{fontFamily:"'Space Grotesk',sans-serif"}}>1,284</span>
                        <Pill tone="emerald" className="!py-0.5">↑ 12.4%</Pill>
                      </div>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="2" y="6" width="14" height="12" rx="3" stroke="#6366f1" strokeWidth="2"/><path d="M16 10l5-3v10l-5-3z" stroke="#6366f1" strokeWidth="2" strokeLinejoin="round"/></svg>
                    </div>
                  </div>
                  {/* Sparkline */}
                  <svg viewBox="0 0 280 60" className="mt-3 w-full" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="sp" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0" stopColor="#6366f1" stopOpacity="0.4"/>
                        <stop offset="1" stopColor="#6366f1" stopOpacity="0"/>
                      </linearGradient>
                    </defs>
                    <path d="M0,40 C30,35 50,20 80,28 C110,36 140,12 170,18 C200,24 230,8 280,15 L280,60 L0,60 Z" fill="url(#sp)"/>
                    <path d="M0,40 C30,35 50,20 80,28 C110,36 140,12 170,18 C200,24 230,8 280,15" stroke="#6366f1" strokeWidth="2" fill="none"/>
                  </svg>
                </div>
                {/* Heart rate row */}
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-slate-100 p-4">
                    <div className="flex items-center justify-between">
                      <div className="text-xs text-slate-500">Heart rate</div>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="#ef4444"><path d="M12 21s-8-5.5-8-11a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 5.5-8 11-8 11h-2z"/></svg>
                    </div>
                    <div className="mt-1 text-xl font-semibold text-slate-900">72 <span className="text-xs font-normal text-slate-500">bpm</span></div>
                    <svg viewBox="0 0 100 24" className="mt-1 h-6 w-full">
                      <path d="M0,12 L20,12 L25,4 L30,20 L35,12 L55,12 L60,4 L65,20 L70,12 L100,12" stroke="#ef4444" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <div className="rounded-2xl border border-slate-100 p-4">
                    <div className="flex items-center justify-between">
                      <div className="text-xs text-slate-500">SpO₂</div>
                      <span className="text-[10px] font-medium text-emerald-600">Normal</span>
                    </div>
                    <div className="mt-1 text-xl font-semibold text-slate-900">98<span className="text-xs font-normal text-slate-500">%</span></div>
                    <div className="mt-2 flex h-2 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full rounded-full" style={{width:"82%", background:"linear-gradient(90deg,#06b6d4,#6366f1)"}}/>
                    </div>
                  </div>
                </div>
              </Glass>

              {/* Floating doctor card */}
              <div className="absolute -left-6 top-32 w-[230px] animate-[float_6s_ease-in-out_infinite]">
                <Glass className="p-3.5">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="h-11 w-11 rounded-2xl" style={{background:"linear-gradient(135deg,#fed7aa,#fdba74)"}}/>
                      <span className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3 items-center justify-center rounded-full bg-white">
                        <span className="h-2 w-2 rounded-full bg-emerald-500"/>
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-slate-900">Dr. Amara Okafor</div>
                      <div className="truncate text-xs text-slate-500">Cardiology · Available</div>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-xs">
                    <span className="text-slate-500">Next slot</span>
                    <span className="font-medium text-slate-900">in 4 min</span>
                  </div>
                </Glass>
              </div>

              {/* Floating notification */}
              <div className="absolute -right-4 top-12 w-[240px] animate-[float_7s_ease-in-out_infinite_0.5s]">
                <Glass className="p-3.5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 flex-none items-center justify-center rounded-2xl" style={{background:"linear-gradient(135deg,#dbeafe,#bfdbfe)"}}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2v6m0 0 3-3m-3 3-3-3m9 7v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-9" stroke="#2540d4" strokeWidth="2" strokeLinecap="round"/></svg>
                    </div>
                    <div>
                      <div className="text-[13px] font-semibold text-slate-900">Prescription ready</div>
                      <div className="text-xs text-slate-500">Lisinopril 10mg · 30 days</div>
                    </div>
                  </div>
                </Glass>
              </div>

              {/* Floating AI bubble */}
              <div className="absolute -bottom-2 -right-4 w-[260px] animate-[float_8s_ease-in-out_infinite_1s]">
                <Glass className="p-4" style={{background:"linear-gradient(135deg, rgba(99,102,241,0.12), rgba(168,85,247,0.08))"}}>
                  <div className="flex items-center gap-2">
                    <div className="relative h-7 w-7 rounded-xl" style={{background:"linear-gradient(135deg,#6366f1,#a855f7)"}}>
                      <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white">AI</div>
                    </div>
                    <div className="text-xs font-medium text-slate-900">Lumina Assistant</div>
                  </div>
                  <div className="mt-2 text-[13px] leading-relaxed text-slate-700">
                    Based on your symptoms, I'd recommend booking a tele-cardio visit. Want me to find a slot?
                  </div>
                  <div className="mt-2 flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-indigo-500"/>
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-indigo-500" style={{animationDelay:"0.2s"}}/>
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-indigo-500" style={{animationDelay:"0.4s"}}/>
                  </div>
                </Glass>
              </div>

              {/* Live consult chip */}
              <div key={pulse} className="absolute -left-2 -bottom-2 animate-[float_9s_ease-in-out_infinite_0.3s]">
                <Glass className="flex items-center gap-2 px-3 py-2">
                  <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75"/><span className="relative inline-flex h-2 w-2 rounded-full bg-rose-500"/></span>
                  <span className="text-xs font-medium text-slate-700">Live: 348 visits in progress</span>
                </Glass>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============= TRUST =============
const useCounter = (target, duration = 1800) => {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setVal(target * eased);
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        obs.disconnect();
      }
    }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);
  return [val, ref];
};

const TrustStat = ({ value, suffix, label, decimals = 0 }) => {
  const [v, ref] = useCounter(value);
  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl" style={{fontFamily:"'Space Grotesk',sans-serif"}}>
        {decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString()}{suffix}
      </div>
      <div className="mt-1 text-sm text-slate-500">{label}</div>
    </div>
  );
};

const Trust = () => (
  <section className="relative border-y border-slate-100 bg-white/50 py-16 backdrop-blur-sm" data-screen-label="Trust">
    <div className="mx-auto max-w-7xl px-6">
      <div className="text-center text-xs font-medium uppercase tracking-[0.2em] text-slate-400">Trusted by leading hospitals & startups worldwide</div>
      <div className="mt-8 grid grid-cols-2 gap-8 sm:grid-cols-4">
        <TrustStat value={12400} suffix="+" label="Verified clinicians" />
        <TrustStat value={3.2} suffix="M" label="Patient consultations" decimals={1}/>
        <TrustStat value={847} suffix="" label="Partner hospitals" />
        <TrustStat value={99.99} suffix="%" label="Platform uptime" decimals={2}/>
      </div>
      <div className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-60">
        {["MERIDIAN HEALTH","NORTHWELL CARE","ATLAS CLINICS","HELIX MEDICAL","CARETIDE","VANTA HOSPITAL"].map(n=>(
          <div key={n} className="text-sm font-semibold tracking-[0.15em] text-slate-400">{n}</div>
        ))}
      </div>
    </div>
  </section>
);

// ============= FEATURES =============
const FEATURES = [
  { t:"Video consultation", d:"HD video with AI noise cancellation.", i:"video", c:"#6366f1" },
  { t:"Audio calls", d:"Crystal-clear secure voice anywhere.", i:"phone", c:"#06b6d4" },
  { t:"AI symptom checker", d:"Triage in 60 seconds, clinician-grade.", i:"sparkle", c:"#a855f7" },
  { t:"Appointment booking", d:"Real-time slots across all providers.", i:"calendar", c:"#6366f1" },
  { t:"Digital prescriptions", d:"e-Rx routed to any local pharmacy.", i:"pill", c:"#10b981" },
  { t:"Medical records", d:"FHIR-native, portable, patient-owned.", i:"file", c:"#f59e0b" },
  { t:"Medicine reminders", d:"Smart adherence with caregiver pings.", i:"bell", c:"#ec4899" },
  { t:"Emergency SOS", d:"One-tap dispatch with vitals shared.", i:"sos", c:"#ef4444" },
  { t:"Health dashboard", d:"All your numbers, beautifully organized.", i:"chart", c:"#8b5cf6" },
  { t:"Nearby labs & hospitals", d:"Geo-search with live wait times.", i:"map", c:"#0ea5e9" },
  { t:"Multi-language", d:"42 languages with medical context.", i:"globe", c:"#14b8a6" },
  { t:"Secure payments", d:"PCI-DSS · insurance · split-pay.", i:"card", c:"#22c55e" },
  { t:"Doctor dashboard", d:"Workflows that respect your time.", i:"stetho", c:"#6366f1" },
  { t:"Real-time alerts", d:"Push, SMS, in-app — never miss.", i:"zap", c:"#facc15" },
  { t:"Health analytics", d:"Population insights, drill-down ready.", i:"analytics", c:"#a855f7" },
];

const FeatureIcon = ({ name, color }) => {
  const props = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: color, strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };
  const map = {
    video: <svg {...props}><rect x="2" y="6" width="14" height="12" rx="3"/><path d="M16 10l5-3v10l-5-3z"/></svg>,
    phone: <svg {...props}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92z"/></svg>,
    sparkle: <svg {...props}><path d="M12 3l1.9 5.5L19 10l-5.1 1.5L12 17l-1.9-5.5L5 10l5.1-1.5z"/><path d="M19 3l.6 1.7L21 5l-1.4.3L19 7l-.6-1.7L17 5l1.4-.3z"/></svg>,
    calendar: <svg {...props}><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>,
    pill: <svg {...props}><rect x="3" y="9" width="18" height="6" rx="3" transform="rotate(-45 12 12)"/><path d="M9 9l6 6" /></svg>,
    file: <svg {...props}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 13h6M9 17h4"/></svg>,
    bell: <svg {...props}><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>,
    sos: <svg {...props}><path d="M12 2a9 9 0 1 0 9 9"/><path d="M9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0z"/></svg>,
    chart: <svg {...props}><path d="M3 3v18h18"/><path d="M7 14l4-4 4 4 5-7"/></svg>,
    map: <svg {...props}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
    globe: <svg {...props}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>,
    card: <svg {...props}><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20"/></svg>,
    stetho: <svg {...props}><path d="M5 3v6a4 4 0 0 0 8 0V3M9 13v3a5 5 0 0 0 10 0v-2"/><circle cx="19" cy="11" r="2"/></svg>,
    zap: <svg {...props}><path d="M13 2L3 14h7l-1 8 10-12h-7z"/></svg>,
    analytics: <svg {...props}><path d="M3 12c4-8 14-8 18 0M3 12c4 8 14 8 18 0"/><circle cx="12" cy="12" r="2"/></svg>,
  };
  return map[name] || map.sparkle;
};

const Features = () => (
  <section id="platform" className="relative py-28" data-screen-label="Features">
    <div className="mx-auto max-w-7xl px-6">
      <div className="mb-14 max-w-3xl">
        <Pill tone="violet">The platform</Pill>
        <h2 className="mt-4 text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-slate-900" style={{fontFamily:"'Space Grotesk',sans-serif"}}>
          Fifteen products. <span className="text-slate-400">One quietly powerful</span> platform.
        </h2>
        <p className="mt-4 text-lg text-slate-600">Replace seven legacy tools with a single calm, composable system that scales from solo practice to hospital network.</p>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {FEATURES.map((f, idx) => (
          <div key={f.t}
               className="group relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-[0_20px_50px_-15px_rgba(36,57,151,0.25)]"
               style={{ minHeight: 168 }}>
            <div className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                 style={{ background: `radial-gradient(circle at 30% 0%, ${f.c}22, transparent 70%)` }}/>
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110"
                 style={{ background: f.c + "18", color: f.c }}>
              <FeatureIcon name={f.i} color={f.c}/>
            </div>
            <div className="mt-4 text-[15px] font-semibold text-slate-900">{f.t}</div>
            <div className="mt-1 text-[13px] leading-relaxed text-slate-500">{f.d}</div>
            <div className="absolute right-4 top-4 opacity-0 transition-opacity group-hover:opacity-100">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={f.c} strokeWidth="2" strokeLinecap="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ============= LIVE CONSULT =============
const LiveConsult = () => {
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);
  const [camOn, setCamOn] = useState(true);
  useEffect(() => {
    const t = setInterval(() => setDuration(d => d + 1), 1000);
    return () => clearInterval(t);
  }, []);
  const fmt = s => `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
  const [bars, setBars] = useState(Array(24).fill(8));
  useEffect(() => {
    const t = setInterval(() => {
      setBars(Array.from({length:24}, () => 4 + Math.random()*28));
    }, 220);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="patients" className="relative overflow-hidden py-28" data-screen-label="LiveConsult">
      <div className="absolute inset-0 -z-10" style={{background:"linear-gradient(180deg,#fafbff 0%,#f0eefb 100%)"}}/>
      <Gradient className="opacity-50"/>
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Pill tone="cyan">Live video consultation</Pill>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-slate-900" style={{fontFamily:"'Space Grotesk',sans-serif"}}>
              Your doctor. <br/>One tap away.
            </h2>
            <p className="mt-4 text-lg text-slate-600">Studio-quality video, AI live captions in 42 languages, and real-time clinical recommendations rendered alongside the call — no separate window, no friction.</p>
            <ul className="mt-6 space-y-3">
              {[
                ["AI live captions & translation","Subtitles in patient's preferred language"],
                ["End-to-end encrypted","Never recorded without explicit consent"],
                ["In-call e-prescribe","Send Rx to pharmacy without leaving the call"],
              ].map(([t,d])=>(
                <li key={t} className="flex gap-3">
                  <div className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-emerald-100">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round"><path d="M4 12l5 5L20 6"/></svg>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-slate-900">{t}</div>
                    <div className="text-sm text-slate-500">{d}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Mock call window */}
          <div className="lg:col-span-7">
            <Glass className="overflow-hidden p-3">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl"
                   style={{background:"linear-gradient(135deg,#1e1b4b,#312e81)"}}>
                {/* Doctor "video" placeholder */}
                <div className="absolute inset-0" style={{background:"radial-gradient(ellipse at 30% 40%,#6366f1aa 0%,#1e1b4b 60%)"}}/>
                <svg viewBox="0 0 200 200" className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-[55%] opacity-90">
                  <defs><linearGradient id="dr" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#fbcfe8"/><stop offset="1" stopColor="#e0e7ff"/></linearGradient></defs>
                  <circle cx="100" cy="80" r="36" fill="url(#dr)"/>
                  <path d="M40 200 C40 140 70 120 100 120 C130 120 160 140 160 200 Z" fill="url(#dr)"/>
                </svg>

                {/* Top bar */}
                <div className="absolute left-0 right-0 top-0 flex items-center justify-between p-4">
                  <div className="flex items-center gap-2 rounded-full bg-black/30 px-3 py-1.5 backdrop-blur">
                    <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75"/><span className="relative inline-flex h-2 w-2 rounded-full bg-rose-500"/></span>
                    <span className="text-xs font-medium text-white">REC · {fmt(duration)}</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-full bg-black/30 px-3 py-1.5 text-xs text-white backdrop-blur">
                    <div className="flex items-end gap-0.5">
                      {[6,10,14,8].map((h,i)=>(<span key={i} className="w-0.5 rounded-sm bg-emerald-400" style={{height:h}}/>))}
                    </div>
                    Network HD · 42 ms
                  </div>
                </div>

                {/* Patient PiP */}
                <div className="absolute right-4 top-16 h-24 w-32 overflow-hidden rounded-xl border-2 border-white/30"
                     style={{background:"linear-gradient(135deg,#1e293b,#334155)"}}>
                  <div className="absolute inset-0" style={{background:"radial-gradient(circle at 50% 40%,#fbbf24aa,#1e293b 70%)"}}/>
                  <div className="absolute bottom-1 left-1.5 text-[10px] font-medium text-white">You</div>
                </div>

                {/* AI subtitle */}
                <div className="absolute bottom-24 left-1/2 max-w-[80%] -translate-x-1/2 rounded-2xl bg-black/55 px-4 py-2.5 text-center text-sm text-white backdrop-blur">
                  <span className="text-[10px] font-medium uppercase tracking-wider text-indigo-300">AI subtitle · EN→ES</span>
                  <div>"Tu presión arterial está estable. Continúa con la medicación actual."</div>
                </div>

                {/* Floating chat */}
                <div className="absolute left-4 top-20 w-[220px] space-y-2">
                  <div className="rounded-2xl rounded-bl-sm bg-white/95 px-3 py-2 text-xs text-slate-800 backdrop-blur">
                    Hi! How are the new meds working?
                  </div>
                  <div className="ml-6 rounded-2xl rounded-br-sm px-3 py-2 text-xs text-white" style={{background:"linear-gradient(135deg,#6366f1,#7c3aed)"}}>
                    Much better — sleeping through the night now.
                  </div>
                </div>

                {/* Waveform */}
                <div className="absolute bottom-4 left-1/2 flex h-10 w-[180px] -translate-x-1/2 items-center justify-center gap-1 rounded-full bg-black/30 px-3 backdrop-blur">
                  {bars.map((h,i)=>(
                    <span key={i} className="w-0.5 rounded-full transition-all duration-200" style={{height:h, background:"linear-gradient(180deg,#a5b4fc,#06b6d4)"}}/>
                  ))}
                </div>

                {/* Controls */}
                <div className="absolute bottom-4 right-4 flex items-center gap-2">
                  <button onClick={()=>setMuted(!muted)} className={"flex h-11 w-11 items-center justify-center rounded-full backdrop-blur transition " + (muted?"bg-rose-500 text-white":"bg-white/20 text-white hover:bg-white/30")}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">{muted?<path d="M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM3 3l18 18-1.4 1.4L17 19.8A8 8 0 0 1 13 22v3h-2v-3a8 8 0 0 1-7-7.9L1.6 4.4z"/>:<path d="M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zm6 9a6 6 0 0 1-12 0H4a8 8 0 0 0 7 7.9V22h2v-3.1A8 8 0 0 0 20 11z"/>}</svg>
                  </button>
                  <button onClick={()=>setCamOn(!camOn)} className={"flex h-11 w-11 items-center justify-center rounded-full backdrop-blur transition " + (camOn?"bg-white/20 text-white hover:bg-white/30":"bg-rose-500 text-white")}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17 10.5V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3.5l5 4v-11l-5 4z"/></svg>
                  </button>
                  <button className="flex h-11 w-14 items-center justify-center rounded-full bg-rose-500 text-white shadow-lg shadow-rose-500/40 hover:bg-rose-600">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92z" transform="rotate(135 12 12)"/></svg>
                  </button>
                </div>
              </div>

              {/* Sidecar: AI recommendation */}
              <div className="mt-3 grid grid-cols-3 gap-3">
                <div className="rounded-2xl border border-slate-100 p-3">
                  <div className="text-[10px] font-medium uppercase tracking-wider text-slate-400">AI suggestion</div>
                  <div className="mt-1 text-sm font-medium text-slate-900">Order a lipid panel</div>
                  <div className="text-xs text-slate-500">87% confidence · cardio</div>
                </div>
                <div className="rounded-2xl border border-slate-100 p-3">
                  <div className="text-[10px] font-medium uppercase tracking-wider text-slate-400">Vitals (live)</div>
                  <div className="mt-1 text-sm font-medium text-slate-900">BP 122/78 · HR 71</div>
                  <div className="text-xs text-emerald-600">Within range</div>
                </div>
                <div className="rounded-2xl p-3" style={{background:"linear-gradient(135deg,#eef2ff,#fae8ff)"}}>
                  <div className="text-[10px] font-medium uppercase tracking-wider text-slate-500">Next step</div>
                  <div className="mt-1 text-sm font-medium text-slate-900">Send e-Rx</div>
                  <div className="text-xs text-slate-500">CVS · 0.4 mi away</div>
                </div>
              </div>
            </Glass>
          </div>
        </div>
      </div>
    </section>
  );
};

window.SectionsA = { Navbar, Hero, Trust, Features, LiveConsult, Glass, Pill, PrimaryBtn, GhostBtn, Gradient };
