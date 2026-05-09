/* global React */
const { useState: useStateC } = React;
const { Glass: GlassC, Pill: PillC, PrimaryBtn: PBtnC, GhostBtn: GBtnC } = window.SectionsA;

// ============= TESTIMONIALS =============
const Testimonials = () => {
  const items = [
    { n: "Dr. Anika Rao", r: "Family Medicine, Atlas Clinics", q: "I reclaimed two hours every evening. The AI scribe is the first piece of clinical software I've ever wanted to thank.", c: "#fda4af" },
    { n: "Marcus Hill", r: "Patient · Brooklyn, NY", q: "I was diagnosed and treated for shingles before my partner finished making coffee. This shouldn't have been so easy.", c: "#a5b4fc" },
    { n: "Dr. Yusuf El-Amin", r: "CMO, Northwell Care", q: "We replaced four vendors with Lumina. NPS jumped 38 points in one quarter.", c: "#86efac" },
    { n: "Sara Lindqvist", r: "Patient · Stockholm", q: "Real-time translation made me feel heard for the first time in 9 years.", c: "#fcd34d" },
  ];
  const [i, setI] = useStateC(0);
  return (
    <section className="relative py-28" data-screen-label="Testimonials">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <PillC tone="rose">Loved by 3.2M patients & 12k clinicians</PillC>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-slate-900" style={{fontFamily:"'Space Grotesk',sans-serif"}}>
              The reviews <span className="text-slate-400">we couldn't make up.</span>
            </h2>
          </div>
          <div className="flex gap-1.5">
            <button onClick={()=>setI((i-1+items.length)%items.length)} className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 hover:bg-slate-50">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <button onClick={()=>setI((i+1)%items.length)} className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 hover:bg-slate-50">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {items.map((t, idx) => (
            <div key={idx}
                 className={"group relative rounded-3xl border border-slate-200 bg-white p-6 transition-all duration-500 " + (idx===i ? "lg:scale-[1.02] lg:shadow-[0_20px_50px_-15px_rgba(36,57,151,0.25)]" : "")}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="#e0e7ff" className="absolute right-5 top-5"><path d="M9 7H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v3l3-3h.5A2.5 2.5 0 0 0 13 12.5V9a2 2 0 0 0-2-2H9zm10 0h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v3l3-3h.5A2.5 2.5 0 0 0 23 12.5V9a2 2 0 0 0-2-2h-2z"/></svg>
              <p className="text-[15px] leading-relaxed text-slate-700" style={{textWrap:"pretty"}}>"{t.q}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full" style={{background:`linear-gradient(135deg,${t.c},${t.c}aa)`}}/>
                <div>
                  <div className="text-sm font-semibold text-slate-900">{t.n}</div>
                  <div className="text-xs text-slate-500">{t.r}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============= PRICING =============
const Pricing = () => {
  const [yearly, setYearly] = useStateC(true);
  const plans = [
    { name: "Starter", price: yearly?29:39, sub:"For solo practitioners getting started.", features:["Up to 200 visits/mo","AI symptom checker","E-prescriptions","Patient portal","Email support"], cta:"Start free" },
    { name: "Professional", price: yearly?89:119, sub:"For growing clinics ready to scale.", features:["Unlimited visits","AI scribe + coding","Multi-provider scheduling","Custom branding","Priority support","Insurance & split-pay"], cta:"Start 14-day trial", featured:true },
    { name: "Enterprise", price: null, sub:"Hospital networks & health systems.", features:["Everything in Pro","SSO + SAML","Custom AI training","FHIR integrations","Dedicated success team","99.99% SLA"], cta:"Talk to sales" },
  ];
  return (
    <section id="pricing" className="relative py-28" data-screen-label="Pricing">
      <div className="absolute inset-0 -z-10" style={{background:"linear-gradient(180deg,#f5f3ff 0%,#ffffff 100%)"}}/>
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <PillC tone="indigo">Pricing</PillC>
          <h2 className="mt-4 text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-slate-900" style={{fontFamily:"'Space Grotesk',sans-serif"}}>
            Simple, transparent, fair.
          </h2>
          <div className="mx-auto mt-6 inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white p-1">
            <button onClick={()=>setYearly(false)} className={"rounded-full px-4 py-1.5 text-sm transition " + (!yearly?"bg-slate-900 text-white":"text-slate-600")}>Monthly</button>
            <button onClick={()=>setYearly(true)} className={"flex items-center gap-2 rounded-full px-4 py-1.5 text-sm transition " + (yearly?"bg-slate-900 text-white":"text-slate-600")}>
              Yearly <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-medium text-emerald-700">−25%</span>
            </button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {plans.map(p => (
            <div key={p.name} className={"relative rounded-3xl p-7 transition-all hover:-translate-y-1 " + (p.featured ? "border-2 border-transparent" : "border border-slate-200 bg-white")}
                 style={p.featured ? {background:"linear-gradient(white,white) padding-box, linear-gradient(135deg,#2540d4,#7c3aed) border-box", boxShadow:"0 30px 60px -20px rgba(99,102,241,0.45)"} : {}}>
              {p.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-[11px] font-semibold text-white" style={{background:"linear-gradient(135deg,#2540d4,#7c3aed)"}}>
                  Most popular
                </div>
              )}
              <div className="text-sm font-semibold text-slate-900">{p.name}</div>
              <div className="mt-1 text-sm text-slate-500">{p.sub}</div>
              <div className="mt-6 flex items-baseline gap-1">
                {p.price !== null ? (
                  <>
                    <span className="text-5xl font-semibold tracking-tight text-slate-900" style={{fontFamily:"'Space Grotesk',sans-serif"}}>${p.price}</span>
                    <span className="text-sm text-slate-500">/mo</span>
                  </>
                ) : (
                  <span className="text-4xl font-semibold tracking-tight text-slate-900" style={{fontFamily:"'Space Grotesk',sans-serif"}}>Custom</span>
                )}
              </div>
              {p.featured ? (
                <PBtnC className="mt-6 w-full !justify-center">{p.cta}</PBtnC>
              ) : (
                <GBtnC className="mt-6 w-full !justify-center">{p.cta}</GBtnC>
              )}
              <div className="my-6 h-px bg-slate-100"/>
              <ul className="space-y-3">
                {p.features.map(f=>(
                  <li key={f} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round" className="mt-0.5 flex-none"><path d="M4 12l5 5L20 6"/></svg>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============= SECURITY =============
const Security = () => (
  <section id="security" className="relative overflow-hidden py-28" data-screen-label="Security">
    <div className="absolute inset-0 -z-10 bg-slate-950"/>
    <div className="absolute inset-0 -z-10 opacity-40" style={{background:"radial-gradient(ellipse at 50% 0%, #4338ca44 0%, transparent 60%)"}}/>
    <div className="mx-auto max-w-7xl px-6">
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <PillC tone="cyan"><span className="!text-cyan-200">Security & privacy</span></PillC>
          <h2 className="mt-4 text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-white" style={{fontFamily:"'Space Grotesk',sans-serif"}}>
            Privacy-first.<br/>By architecture.
          </h2>
          <p className="mt-4 text-lg text-slate-400">Your records belong to you. Encryption at rest and in transit. Zero-knowledge backups. Audit logs for every access. Independently certified, every year.</p>
        </div>
        <div className="lg:col-span-7">
          <div className="grid grid-cols-2 gap-3">
            {[
              {t:"AES-256 at rest", d:"Encrypted on disk with per-tenant keys"},
              {t:"TLS 1.3 in transit", d:"Forward secrecy on every connection"},
              {t:"Passkey + OTP login", d:"Phishing-resistant, FIDO2 standard"},
              {t:"HIPAA · SOC 2 · GDPR", d:"Audited annually, BAAs available"},
              {t:"Zero-knowledge backups", d:"We never see your raw data"},
              {t:"Regional data residency", d:"US, EU, APAC — your choice"},
            ].map((s,i)=>(
              <div key={i} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur transition hover:border-white/20 hover:bg-white/[0.06]">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl" style={{background:"linear-gradient(135deg,#06b6d4,#6366f1)"}}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-4z"/></svg>
                </div>
                <div className="mt-3 text-sm font-semibold text-white">{s.t}</div>
                <div className="mt-1 text-xs text-slate-400">{s.d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

// ============= FINAL CTA =============
const FinalCTA = () => (
  <section className="relative overflow-hidden py-28" data-screen-label="FinalCTA">
    <div className="absolute inset-0 -z-10" style={{background:"linear-gradient(135deg,#1e1b4b 0%,#4c1d95 50%, #0c4a6e 100%)"}}/>
    {/* particles */}
    <div className="pointer-events-none absolute inset-0 -z-10">
      {Array.from({length:30}).map((_,i)=>(
        <span key={i} className="absolute rounded-full bg-white/30"
              style={{
                width:Math.random()*4+1, height:Math.random()*4+1,
                top:`${Math.random()*100}%`, left:`${Math.random()*100}%`,
                animation:`float ${4+Math.random()*6}s ease-in-out infinite ${Math.random()*4}s`
              }}/>
      ))}
    </div>
    <div className="mx-auto max-w-5xl px-6 text-center">
      <PillC tone="violet"><span className="!text-violet-200">The future of healthcare</span></PillC>
      <h2 className="mt-6 text-[clamp(2.4rem,5.5vw,4.6rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-white" style={{fontFamily:"'Space Grotesk',sans-serif"}}>
        Care beyond clinics.<br/>
        <span className="bg-gradient-to-r from-indigo-300 via-violet-300 to-cyan-300 bg-clip-text text-transparent">Care that travels with you.</span>
      </h2>
      <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300" style={{textWrap:"pretty"}}>
        Join 12,000+ clinicians and 3.2M patients who refuse to wait. Free for 14 days. No card. No setup fees.
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <button className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-7 py-4 text-sm font-semibold text-slate-900 transition hover:scale-[1.02]"
                style={{boxShadow:"0 20px 60px -10px rgba(255,255,255,0.4)"}}>
          Start free trial
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>
        </button>
        <button className="rounded-full border border-white/30 bg-white/10 px-7 py-4 text-sm font-medium text-white backdrop-blur hover:bg-white/15">Talk to sales</button>
      </div>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
        <span>✓ HIPAA · SOC 2 · GDPR</span>
        <span>✓ 99.99% uptime SLA</span>
        <span>✓ Cancel anytime</span>
      </div>
    </div>
  </section>
);

// ============= FOOTER =============
const Footer = () => (
  <footer className="relative bg-slate-950 pt-20 pb-10" data-screen-label="Footer">
    <div className="mx-auto max-w-7xl px-6">
      <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
        <div className="col-span-2">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-xl" style={{background:"linear-gradient(135deg,#2540d4,#7c3aed)"}}/>
            <span className="text-base font-semibold text-white">Lumina<span className="text-indigo-400">.health</span></span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-slate-400">The clinical platform for the next generation of healthcare. Built with restraint. Trusted globally.</p>
          <div className="mt-6 flex gap-2">
            <button className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white hover:bg-white/10">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M17.5 12.5c0-2.5 2-3.7 2.1-3.8-1.1-1.7-2.9-1.9-3.5-2-1.5-.2-2.9.9-3.7.9-.8 0-2-.9-3.3-.9-1.7 0-3.3 1-4.2 2.5-1.8 3.1-.5 7.7 1.3 10.3.9 1.2 1.9 2.6 3.3 2.6 1.3 0 1.8-.9 3.4-.9 1.6 0 2.1.9 3.5.8 1.4 0 2.4-1.3 3.3-2.5 1-1.4 1.5-2.8 1.5-2.9-.1 0-2.7-1-2.7-4.1zM15.4 5c.7-.9 1.2-2.1 1-3.4-1 .1-2.3.7-3 1.6-.7.8-1.3 2-1.1 3.2 1.1.1 2.3-.6 3.1-1.4z"/></svg>
              App Store
            </button>
            <button className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white hover:bg-white/10">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M3 2v20l11-10L3 2z"/></svg>
              Google Play
            </button>
          </div>
        </div>
        {[
          ["Product",["Platform","Features","Pricing","Security","Changelog"]],
          ["For",["Patients","Doctors","Clinics","Hospitals"]],
          ["Company",["About","Careers","Press","Contact"]],
          ["Resources",["Docs","Blog","Status","Help center"]],
        ].map(([h,items])=>(
          <div key={h}>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">{h}</div>
            <ul className="mt-4 space-y-2.5">
              {items.map(i=><li key={i}><a href="#" className="text-sm text-slate-400 hover:text-white">{i}</a></li>)}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-16 rounded-3xl border border-white/10 bg-white/[0.03] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-sm font-semibold text-white">Get the dispatch.</div>
            <div className="text-xs text-slate-400">Monthly notes on healthcare, AI, and what we're shipping. No fluff.</div>
          </div>
          <div className="flex w-full max-w-md items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1.5">
            <input placeholder="you@hospital.com" className="flex-1 bg-transparent px-3 text-sm text-white placeholder:text-slate-500 focus:outline-none"/>
            <button className="rounded-full px-4 py-2 text-xs font-semibold text-white" style={{background:"linear-gradient(135deg,#2540d4,#7c3aed)"}}>Subscribe</button>
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/5 pt-6 text-xs text-slate-500">
        <div>© 2026 Lumina Health, Inc. All rights reserved.</div>
        <div className="flex gap-5">
          <a href="#" className="hover:text-slate-300">Privacy</a>
          <a href="#" className="hover:text-slate-300">Terms</a>
          <a href="#" className="hover:text-slate-300">DPA</a>
          <a href="#" className="hover:text-slate-300">Cookies</a>
        </div>
      </div>
    </div>
  </footer>
);

window.SectionsC = { Testimonials, Pricing, Security, FinalCTA, Footer };
