/* global React */
const { useState: useStateB, useEffect: useEffectB } = React;
const { Glass: GlassB, Pill: PillB, PrimaryBtn: PBtnB, GhostBtn: GBtnB, Gradient: GradB } = window.SectionsA;

// ============= AI SYMPTOM CHECKER =============
const SymptomChecker = () => {
  const symptoms = ["Fever","Headache","Cough","Sore throat","Fatigue","Nausea","Chest pain","Dizziness","Rash","Insomnia"];
  const [picked, setPicked] = useStateB(["Fever","Headache","Fatigue"]);
  const [typing, setTyping] = useStateB(true);
  const [shown, setShown] = useStateB("");
  const full = "Based on your symptoms, this looks consistent with a viral upper respiratory infection. I'd recommend a video consult with a primary care physician within 24 hours.";
  useEffectB(() => {
    setShown(""); setTyping(true);
    let i = 0;
    const t = setInterval(() => {
      if (i >= full.length) { clearInterval(t); setTyping(false); return; }
      i += 2; setShown(full.slice(0, i));
    }, 22);
    return () => clearInterval(t);
  }, [picked.length]);

  const toggle = s => setPicked(p => p.includes(s) ? p.filter(x=>x!==s) : [...p, s]);

  return (
    <section className="relative overflow-hidden py-28" data-screen-label="AI">
      <div className="absolute inset-0 -z-10 bg-slate-950"/>
      <div className="absolute inset-0 -z-10 opacity-50" style={{background:"radial-gradient(ellipse at 20% 10%, #4338ca44 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, #7c3aed44 0%, transparent 50%)"}}/>
      {/* Neural net deco */}
      <svg className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-20" viewBox="0 0 1200 600" preserveAspectRatio="none">
        {Array.from({length:30}).map((_,i)=>{
          const x1 = (i*53)%1200, y1=(i*97)%600, x2=((i+7)*61)%1200, y2=((i+5)*89)%600;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#a5b4fc" strokeWidth="0.5"/>;
        })}
        {Array.from({length:40}).map((_,i)=>(
          <circle key={i} cx={(i*113)%1200} cy={(i*71)%600} r="2" fill="#a5b4fc"/>
        ))}
      </svg>

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <PillB tone="violet"><span className="!text-violet-200">AI symptom checker</span></PillB>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-white" style={{fontFamily:"'Space Grotesk',sans-serif"}}>
              Triage in 60 seconds.<br/>
              <span className="bg-gradient-to-r from-indigo-300 via-violet-300 to-cyan-300 bg-clip-text text-transparent">Trained on 14M cases.</span>
            </h2>
            <p className="mt-4 text-lg text-slate-300">A quiet, careful AI assistant — fine-tuned with attending physicians — that asks the right questions and routes you to the right care. Not a replacement for clinicians. A bridge to them.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
                <div className="text-xs text-slate-400">Avg. accuracy</div>
                <div className="text-2xl font-semibold text-white" style={{fontFamily:"'Space Grotesk',sans-serif"}}>94.2%</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
                <div className="text-xs text-slate-400">Median response</div>
                <div className="text-2xl font-semibold text-white" style={{fontFamily:"'Space Grotesk',sans-serif"}}>1.8s</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
                <div className="text-xs text-slate-400">Languages</div>
                <div className="text-2xl font-semibold text-white" style={{fontFamily:"'Space Grotesk',sans-serif"}}>42</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-2 backdrop-blur-xl"
                 style={{boxShadow:"0 30px 80px -20px rgba(99,102,241,0.4)"}}>
              <div className="rounded-[20px] bg-slate-950/80 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="relative h-8 w-8 rounded-xl" style={{background:"linear-gradient(135deg,#6366f1,#a855f7)"}}>
                      <div className="absolute inset-0 flex items-center justify-center text-[11px] font-bold text-white">AI</div>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-white">Lumina Triage</div>
                      <div className="text-[11px] text-emerald-400">● Online · clinician supervised</div>
                    </div>
                  </div>
                  <div className="text-[11px] text-slate-500">Session · #LM-849221</div>
                </div>

                {/* Question */}
                <div className="mt-6 rounded-2xl bg-white/5 p-4">
                  <div className="text-[11px] font-medium uppercase tracking-wider text-indigo-300">Question 2 of 4</div>
                  <div className="mt-1 text-base text-white">Which symptoms are you experiencing?</div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {symptoms.map(s=>{
                      const active = picked.includes(s);
                      return (
                        <button key={s} onClick={()=>toggle(s)}
                          className={"rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all " + (active
                            ? "border-transparent text-white"
                            : "border-white/20 bg-white/5 text-slate-300 hover:border-white/40 hover:bg-white/10")}
                          style={active ? {background:"linear-gradient(135deg,#6366f1,#a855f7)"} : {}}>
                          {s}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* AI thinking + response */}
                <div className="mt-4 flex gap-3">
                  <div className="h-7 w-7 flex-none rounded-xl" style={{background:"linear-gradient(135deg,#6366f1,#a855f7)"}}/>
                  <div className="flex-1 rounded-2xl rounded-tl-sm bg-white/5 p-3.5">
                    <div className="text-[13px] leading-relaxed text-slate-200">
                      {shown}
                      {typing && <span className="ml-0.5 inline-block h-3 w-0.5 animate-pulse bg-indigo-300 align-middle"/>}
                    </div>
                    {!typing && (
                      <div className="mt-3 grid grid-cols-3 gap-2">
                        <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
                          <div className="text-[10px] uppercase tracking-wider text-slate-400">Match</div>
                          <div className="text-sm font-semibold text-white">Viral URI</div>
                          <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full" style={{width:"78%",background:"linear-gradient(90deg,#6366f1,#06b6d4)"}}/></div>
                        </div>
                        <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
                          <div className="text-[10px] uppercase tracking-wider text-slate-400">Match</div>
                          <div className="text-sm font-semibold text-white">Sinusitis</div>
                          <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full" style={{width:"42%",background:"linear-gradient(90deg,#a855f7,#06b6d4)"}}/></div>
                        </div>
                        <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
                          <div className="text-[10px] uppercase tracking-wider text-slate-400">Match</div>
                          <div className="text-sm font-semibold text-white">Influenza</div>
                          <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full" style={{width:"31%",background:"linear-gradient(90deg,#ec4899,#a855f7)"}}/></div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Suggested doctor */}
                {!typing && (
                  <div className="mt-4 flex items-center justify-between rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-3.5">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-xl" style={{background:"linear-gradient(135deg,#86efac,#bbf7d0)"}}/>
                      <div>
                        <div className="text-sm font-medium text-white">Dr. Priya Shah · Internal Medicine</div>
                        <div className="text-xs text-slate-400">Available in 8 min · 4.9 ★</div>
                      </div>
                    </div>
                    <button className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-slate-900 hover:bg-slate-100">Book now</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============= BOOKING =============
const Booking = () => {
  const [day, setDay] = useStateB(15);
  const [slot, setSlot] = useStateB("10:30");
  const slots = ["09:00","09:30","10:00","10:30","11:00","11:30","13:00","14:30"];
  const days = Array.from({length: 35}, (_,i)=>i-2);
  const dayName = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

  return (
    <section className="relative py-28" data-screen-label="Booking">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 max-w-3xl">
          <PillB tone="indigo">Appointments</PillB>
          <h2 className="mt-4 text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-slate-900" style={{fontFamily:"'Space Grotesk',sans-serif"}}>
            Book in 12 seconds. <span className="text-slate-400">Reschedule with one tap.</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Doctor list */}
          <div className="lg:col-span-4">
            <GlassB className="p-5">
              <div className="text-xs font-medium uppercase tracking-wider text-slate-400">Available now</div>
              <div className="mt-3 space-y-2">
                {[
                  {n:"Dr. Mira Chen", s:"Cardiology", a:"4.9", c:"#fda4af", on:true, p:"$80"},
                  {n:"Dr. Hiro Tanaka", s:"Dermatology", a:"4.8", c:"#a5b4fc", on:true, p:"$65"},
                  {n:"Dr. Lina Hassan", s:"Pediatrics", a:"4.95", c:"#86efac", on:false, p:"$70"},
                  {n:"Dr. Ben Cohen", s:"General", a:"4.7", c:"#fcd34d", on:true, p:"$55"},
                ].map((d,i)=>(
                  <div key={i} className={"flex items-center gap-3 rounded-2xl p-3 transition " + (i===0 ? "bg-indigo-50 ring-1 ring-indigo-200" : "hover:bg-slate-50")}>
                    <div className="relative">
                      <div className="h-10 w-10 rounded-2xl" style={{background:`linear-gradient(135deg,${d.c},${d.c}aa)`}}/>
                      {d.on && <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-500"/>}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium text-slate-900">{d.n}</div>
                      <div className="truncate text-xs text-slate-500">{d.s} · {d.a} ★</div>
                    </div>
                    <div className="text-sm font-semibold text-slate-900">{d.p}</div>
                  </div>
                ))}
              </div>
            </GlassB>
          </div>

          {/* Calendar */}
          <div className="lg:col-span-5">
            <GlassB className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold text-slate-900">May 2026</div>
                  <div className="text-xs text-slate-500">Dr. Mira Chen</div>
                </div>
                <div className="flex items-center gap-1">
                  <button className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-slate-100"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg></button>
                  <button className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-slate-100"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg></button>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-7 gap-1.5 text-center">
                {dayName.map(d=><div key={d} className="text-[11px] font-medium text-slate-400">{d}</div>)}
                {days.map((d,i)=>{
                  const valid = d>=1 && d<=31;
                  const isToday = d===9;
                  const sel = d===day;
                  return (
                    <button key={i} disabled={!valid} onClick={()=>valid&&setDay(d)}
                      className={"flex aspect-square items-center justify-center rounded-xl text-sm transition " +
                        (!valid ? "text-slate-300" :
                          sel ? "text-white shadow-md" :
                          isToday ? "border border-indigo-200 text-indigo-600" :
                          "text-slate-700 hover:bg-slate-100")}
                      style={sel ? {background:"linear-gradient(135deg,#2540d4,#7c3aed)"} : {}}>
                      {valid?d:""}
                    </button>
                  );
                })}
              </div>
              <div className="mt-6 grid grid-cols-4 gap-2">
                {slots.map(s=>(
                  <button key={s} onClick={()=>setSlot(s)}
                    className={"rounded-xl border py-2 text-xs font-medium transition " + (slot===s ? "border-transparent bg-slate-900 text-white" : "border-slate-200 text-slate-700 hover:border-slate-300")}>
                    {s}
                  </button>
                ))}
              </div>
            </GlassB>
          </div>

          {/* Confirm */}
          <div className="lg:col-span-3">
            <GlassB className="p-5" style={{background:"linear-gradient(160deg,#eef2ff 0%,#fae8ff 100%)"}}>
              <div className="text-xs font-medium uppercase tracking-wider text-slate-500">Confirmation</div>
              <div className="mt-3 text-sm text-slate-700"><span className="font-medium text-slate-900">Dr. Mira Chen</span> · Cardiology</div>
              <div className="mt-1 text-sm text-slate-700">Mon, May {day} · {slot}</div>
              <div className="mt-1 text-sm text-slate-700">Video consultation</div>
              <div className="my-4 h-px bg-slate-300/50"/>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600">Consultation</span>
                <span className="font-medium text-slate-900">$80.00</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600">Insurance (Aetna)</span>
                <span className="font-medium text-emerald-600">−$60.00</span>
              </div>
              <div className="mt-3 flex items-center justify-between text-base font-semibold">
                <span className="text-slate-900">Total</span>
                <span className="text-slate-900">$20.00</span>
              </div>
              <PBtnB className="mt-5 w-full !justify-center">Confirm booking →</PBtnB>
              <div className="mt-3 text-center text-[11px] text-slate-500">Free cancellation up to 4 hours before</div>
            </GlassB>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============= HEALTH DASHBOARD =============
const HealthDash = () => (
  <section className="relative overflow-hidden py-28" data-screen-label="HealthDashboard">
    <div className="absolute inset-0 -z-10" style={{background:"linear-gradient(180deg,#ffffff 0%,#f5f3ff 100%)"}}/>
    <div className="mx-auto max-w-7xl px-6">
      <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2">
        <div>
          <PillB tone="cyan">Health dashboard</PillB>
          <h2 className="mt-4 text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-slate-900" style={{fontFamily:"'Space Grotesk',sans-serif"}}>
            Every metric.<br/>One serene view.
          </h2>
        </div>
        <p className="text-lg text-slate-600">Heart, sleep, glucose, BP, weight — pulled from 200+ devices and rendered with restraint. The numbers that matter, exactly when they matter.</p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Big chart */}
        <div className="lg:col-span-8">
          <GlassB className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-xs font-medium uppercase tracking-wider text-slate-400">Blood pressure · 30 days</div>
                <div className="mt-1 text-3xl font-semibold tracking-tight text-slate-900" style={{fontFamily:"'Space Grotesk',sans-serif"}}>
                  121<span className="text-slate-300">/</span>78 <span className="text-base font-normal text-slate-500">mmHg</span>
                </div>
              </div>
              <div className="flex gap-1 rounded-full bg-slate-100 p-1 text-xs">
                {["7d","30d","90d","1y"].map((p,i)=>(
                  <button key={p} className={"rounded-full px-3 py-1 transition " + (i===1?"bg-white shadow-sm font-medium":"text-slate-500")}>{p}</button>
                ))}
              </div>
            </div>
            <svg viewBox="0 0 700 220" className="mt-4 h-56 w-full">
              <defs>
                <linearGradient id="bpa" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#6366f1" stopOpacity="0.25"/><stop offset="1" stopColor="#6366f1" stopOpacity="0"/></linearGradient>
                <linearGradient id="bpb" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#06b6d4" stopOpacity="0.18"/><stop offset="1" stopColor="#06b6d4" stopOpacity="0"/></linearGradient>
              </defs>
              {/* grid */}
              {[40,80,120,160].map(y=><line key={y} x1="0" x2="700" y1={y} y2={y} stroke="#e2e8f0" strokeDasharray="2 4"/>)}
              <path d="M0,60 C50,55 100,80 150,70 C200,60 250,90 300,75 C350,60 400,85 450,68 C500,55 550,75 600,62 C640,55 680,68 700,60 L700,220 L0,220 Z" fill="url(#bpa)"/>
              <path d="M0,60 C50,55 100,80 150,70 C200,60 250,90 300,75 C350,60 400,85 450,68 C500,55 550,75 600,62 C640,55 680,68 700,60" stroke="#6366f1" strokeWidth="2.5" fill="none"/>
              <path d="M0,140 C50,135 100,150 150,142 C200,135 250,155 300,148 C350,140 400,150 450,142 C500,135 550,148 600,140 C640,135 680,142 700,138 L700,220 L0,220 Z" fill="url(#bpb)"/>
              <path d="M0,140 C50,135 100,150 150,142 C200,135 250,155 300,148 C350,140 400,150 450,142 C500,135 550,148 600,140 C640,135 680,142 700,138" stroke="#06b6d4" strokeWidth="2.5" fill="none"/>
              <circle cx="450" cy="68" r="5" fill="#6366f1"/>
              <circle cx="450" cy="142" r="5" fill="#06b6d4"/>
            </svg>
            <div className="mt-2 flex items-center gap-5 text-xs text-slate-500">
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-indigo-500"/>Systolic</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-cyan-500"/>Diastolic</span>
            </div>
          </GlassB>
        </div>
        {/* Side stats */}
        <div className="grid grid-cols-2 gap-4 lg:col-span-4 lg:grid-cols-1">
          <GlassB className="p-5">
            <div className="text-xs font-medium uppercase tracking-wider text-slate-400">Sleep</div>
            <div className="mt-2 flex items-baseline gap-2">
              <div className="text-3xl font-semibold tracking-tight text-slate-900" style={{fontFamily:"'Space Grotesk',sans-serif"}}>7h 42m</div>
              <PillB tone="emerald" className="!py-0.5">↑ 18m</PillB>
            </div>
            <div className="mt-3 flex h-3 gap-0.5 overflow-hidden rounded-full">
              <div className="h-full" style={{width:"22%",background:"#1e1b4b"}}/>
              <div className="h-full" style={{width:"38%",background:"#4338ca"}}/>
              <div className="h-full" style={{width:"24%",background:"#6366f1"}}/>
              <div className="h-full" style={{width:"16%",background:"#a5b4fc"}}/>
            </div>
            <div className="mt-2 flex justify-between text-[10px] text-slate-500"><span>Deep</span><span>Core</span><span>REM</span><span>Awake</span></div>
          </GlassB>
          <GlassB className="p-5">
            <div className="text-xs font-medium uppercase tracking-wider text-slate-400">Glucose</div>
            <div className="mt-2 text-3xl font-semibold tracking-tight text-slate-900" style={{fontFamily:"'Space Grotesk',sans-serif"}}>94 <span className="text-base font-normal text-slate-500">mg/dL</span></div>
            <svg viewBox="0 0 200 50" className="mt-2 w-full">
              <path d="M0,30 Q25,15 50,25 T100,20 T150,28 T200,22" stroke="#10b981" strokeWidth="2" fill="none"/>
            </svg>
            <div className="mt-1 text-xs text-emerald-600">In range · 96% today</div>
          </GlassB>
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-2 gap-4 lg:col-span-12 lg:grid-cols-4">
          {[
            {l:"Resting HR", v:"62", u:"bpm", t:"-3 bpm", c:"#ef4444"},
            {l:"Weight", v:"168.4", u:"lb", t:"-1.2", c:"#f59e0b"},
            {l:"VO₂ max", v:"42.1", u:"ml/kg", t:"+0.4", c:"#06b6d4"},
            {l:"Steps", v:"8,420", u:"today", t:"on track", c:"#a855f7"},
          ].map((s,i)=>(
            <GlassB key={i} className="p-5">
              <div className="flex items-center justify-between">
                <div className="text-xs font-medium uppercase tracking-wider text-slate-400">{s.l}</div>
                <span className="h-2 w-2 rounded-full" style={{background:s.c}}/>
              </div>
              <div className="mt-2 text-2xl font-semibold tracking-tight text-slate-900" style={{fontFamily:"'Space Grotesk',sans-serif"}}>{s.v} <span className="text-sm font-normal text-slate-500">{s.u}</span></div>
              <div className="mt-1 text-xs text-slate-500">{s.t}</div>
            </GlassB>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// ============= DOCTOR DASHBOARD =============
const DoctorDash = () => (
  <section id="doctors" className="relative py-28" data-screen-label="DoctorDashboard">
    <div className="mx-auto max-w-7xl px-6">
      <div className="mb-14 max-w-3xl">
        <PillB tone="violet">Doctor dashboard</PillB>
        <h2 className="mt-4 text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-slate-900" style={{fontFamily:"'Space Grotesk',sans-serif"}}>
          Built by clinicians, <span className="text-slate-400">for clinicians.</span>
        </h2>
        <p className="mt-4 text-lg text-slate-600">A workflow that respects your time. Charting, prescribing, billing, and analytics — woven into one calm canvas.</p>
      </div>

      <GlassB className="overflow-hidden p-2">
        <div className="grid grid-cols-12 gap-2">
          {/* Sidebar */}
          <div className="col-span-2 rounded-2xl bg-slate-50 p-3">
            <div className="flex items-center gap-2 px-2 pb-3">
              <div className="h-7 w-7 rounded-lg" style={{background:"linear-gradient(135deg,#2540d4,#7c3aed)"}}/>
              <span className="text-xs font-semibold text-slate-900">Lumina</span>
            </div>
            {[
              ["Today","calendar",true],
              ["Patients","users"],
              ["Records","file"],
              ["Prescribe","pill"],
              ["Inbox","bell"],
              ["Billing","card"],
              ["Analytics","chart"],
            ].map(([t,i,a])=>(
              <div key={t} className={"mt-1 flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs " + (a?"bg-white font-medium text-slate-900 shadow-sm":"text-slate-500")}>
                <div className="h-1.5 w-1.5 rounded-full" style={{background:a?"#6366f1":"#cbd5e1"}}/>
                {t}
              </div>
            ))}
          </div>

          {/* Main */}
          <div className="col-span-7 p-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-slate-500">Saturday, May 9</div>
                <div className="text-lg font-semibold text-slate-900">Good morning, Dr. Chen</div>
              </div>
              <div className="flex items-center gap-2">
                <div className="rounded-full bg-slate-100 px-3 py-1.5 text-xs text-slate-700">⌘K Search</div>
                <div className="h-7 w-7 rounded-full" style={{background:"linear-gradient(135deg,#fda4af,#f9a8d4)"}}/>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {[
                ["Today","12","appts","#6366f1"],
                ["This week","$8,420","revenue","#10b981"],
                ["Avg. rating","4.94","this month","#f59e0b"],
              ].map(([l,v,s,c])=>(
                <div key={l} className="rounded-xl border border-slate-100 p-3">
                  <div className="text-[10px] font-medium uppercase tracking-wider text-slate-400">{l}</div>
                  <div className="mt-1 text-lg font-semibold text-slate-900" style={{fontFamily:"'Space Grotesk',sans-serif"}}>{v}</div>
                  <div className="text-[11px]" style={{color:c}}>{s}</div>
                </div>
              ))}
            </div>

            <div className="mt-3 rounded-xl border border-slate-100 p-3">
              <div className="flex items-center justify-between">
                <div className="text-xs font-medium text-slate-700">Upcoming appointments</div>
                <div className="text-[11px] text-indigo-600">View all</div>
              </div>
              <div className="mt-2 space-y-1.5">
                {[
                  {t:"09:00", n:"Aaron Walsh", r:"Follow-up · hypertension", c:"#fbbf24", live:true},
                  {t:"09:30", n:"Mei Lin",      r:"New · chest pain workup", c:"#86efac"},
                  {t:"10:00", n:"Joaquín R.",   r:"Lab review · A1C",        c:"#a5b4fc"},
                  {t:"10:30", n:"Priya Patel",  r:"Refill · lisinopril",     c:"#fda4af"},
                ].map((a,i)=>(
                  <div key={i} className="flex items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-slate-50">
                    <div className="text-xs font-mono text-slate-500">{a.t}</div>
                    <div className="h-7 w-7 rounded-lg" style={{background:`linear-gradient(135deg,${a.c},${a.c}aa)`}}/>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium text-slate-900">{a.n}</div>
                      <div className="text-[11px] text-slate-500 truncate">{a.r}</div>
                    </div>
                    {a.live && <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-medium text-rose-700">● LIVE</span>}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-xl border border-slate-100 p-3">
                <div className="text-[11px] font-medium text-slate-700">Revenue · 30d</div>
                <svg viewBox="0 0 200 60" className="mt-2 w-full">
                  {[20,25,18,32,28,40,35,48,42,55,50,58].map((h,i)=>(
                    <rect key={i} x={i*16} y={60-h} width="10" height={h} rx="2" fill="url(#barg)"/>
                  ))}
                  <defs><linearGradient id="barg" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#6366f1"/><stop offset="1" stopColor="#a855f7"/></linearGradient></defs>
                </svg>
              </div>
              <div className="rounded-xl border border-slate-100 p-3">
                <div className="text-[11px] font-medium text-slate-700">Patient mix</div>
                <div className="mt-2 flex h-3 overflow-hidden rounded-full">
                  <div style={{width:"42%",background:"#6366f1"}}/>
                  <div style={{width:"28%",background:"#a855f7"}}/>
                  <div style={{width:"18%",background:"#06b6d4"}}/>
                  <div style={{width:"12%",background:"#10b981"}}/>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-1 text-[10px] text-slate-500">
                  <span>● Follow-up 42%</span><span>● New 28%</span>
                  <span>● Acute 18%</span><span>● Refill 12%</span>
                </div>
              </div>
            </div>
          </div>

          {/* AI assistant panel */}
          <div className="col-span-3 rounded-2xl p-3" style={{background:"linear-gradient(160deg,#1e1b4b,#312e81)"}}>
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-lg" style={{background:"linear-gradient(135deg,#a5b4fc,#c4b5fd)"}}/>
              <div>
                <div className="text-xs font-medium text-white">AI scribe</div>
                <div className="text-[10px] text-indigo-300">● Listening</div>
              </div>
            </div>
            <div className="mt-3 rounded-xl bg-white/10 p-2.5 text-[11px] leading-relaxed text-indigo-100">
              <span className="text-indigo-300">SOAP draft:</span> Patient reports improved sleep on lisinopril 10mg. BP today 122/78. Continue current regimen…
            </div>
            <div className="mt-2 space-y-1.5">
              <div className="rounded-lg bg-white/5 p-2 text-[11px] text-indigo-100"><span className="text-emerald-300">✓</span> Auto-charted vitals</div>
              <div className="rounded-lg bg-white/5 p-2 text-[11px] text-indigo-100"><span className="text-emerald-300">✓</span> Coded ICD-10 I10</div>
              <div className="rounded-lg bg-white/5 p-2 text-[11px] text-indigo-100"><span className="text-amber-300">⚠</span> Flag: BP trend up 4w</div>
            </div>
            <button className="mt-3 w-full rounded-lg bg-white py-1.5 text-[11px] font-semibold text-slate-900">Approve & sign</button>
          </div>
        </div>
      </GlassB>
    </div>
  </section>
);

window.SectionsB = { SymptomChecker, Booking, HealthDash, DoctorDash };
