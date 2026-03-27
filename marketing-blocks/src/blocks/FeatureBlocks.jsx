export function FeatureBentoGrid() {
  return (
    <section className="bg-white py-20 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-semibold text-orange-600 tracking-wide uppercase mb-3">Why teams switch</p>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-gray-950 mb-4">
            Everything you need. Nothing you don't.
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            Built for operators who value clarity over complexity. Every feature earns its place.
          </p>
        </div>
        <div className="grid lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 rounded-2xl bg-gray-950 p-8 lg:p-10 flex flex-col justify-between min-h-[320px]">
            <div>
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center mb-5">
                <svg className="w-5 h-5 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" /></svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Real-time analytics</h3>
              <p className="text-gray-400 max-w-md leading-relaxed">See exactly what's happening, as it happens. No more waiting hours for dashboards to refresh or exports to generate.</p>
            </div>
            <div className="mt-6 flex items-end gap-1 h-20">
              {[30, 45, 35, 60, 55, 70, 50, 80, 65, 90, 85, 95, 75, 88, 92].map((h, i) => (
                <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-orange-600 to-amber-400 opacity-80" style={{height: `${h}%`}} />
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-[#f7f5f2] p-8 flex flex-col justify-between min-h-[320px]">
            <div>
              <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center mb-5">
                <svg className="w-5 h-5 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-950 mb-2">SOC 2 compliant</h3>
              <p className="text-gray-500 leading-relaxed">Enterprise-grade security from day one. Your data is encrypted at rest and in transit.</p>
            </div>
            <div className="mt-6 flex gap-2">
              {['SOC 2', 'GDPR', 'HIPAA'].map(badge => (
                <span key={badge} className="text-xs font-medium px-3 py-1.5 rounded-full border border-gray-300 text-gray-600">{badge}</span>
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-[#f7f5f2] p-8 min-h-[260px]">
            <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center mb-5">
              <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" /></svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-950 mb-2">Team collaboration</h3>
            <p className="text-gray-500 leading-relaxed">Share dashboards, annotate charts, and set alerts. Everyone stays on the same page.</p>
          </div>
          <div className="rounded-2xl bg-[#f7f5f2] p-8 min-h-[260px]">
            <div className="w-10 h-10 rounded-lg bg-violet-100 flex items-center justify-center mb-5">
              <svg className="w-5 h-5 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-950 mb-2">200+ integrations</h3>
            <p className="text-gray-500 leading-relaxed">Connect your existing stack in minutes. Slack, Salesforce, HubSpot, and everything in between.</p>
          </div>
          <div className="rounded-2xl bg-[#f7f5f2] p-8 min-h-[260px]">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center mb-5">
              <svg className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" /></svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-950 mb-2">Custom reports</h3>
            <p className="text-gray-500 leading-relaxed">Build the exact reports you need with drag-and-drop. Schedule automated delivery to stakeholders.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function FeatureAlternating() {
  const features = [
    {
      tag: 'Workflow',
      title: 'Automate the busywork so you can focus on the real work.',
      desc: 'Set up triggers and actions that run in the background. When a deal closes in your CRM, invoices generate automatically, Slack channels get created, and onboarding sequences kick off — all without you lifting a finger.',
      stats: [{ value: '6hrs', label: 'saved per week per rep' }, { value: '91%', label: 'tasks fully automated' }],
      visual: 'workflow',
    },
    {
      tag: 'Intelligence',
      title: 'Know what\'s working before your competitors do.',
      desc: 'AI-powered pattern recognition surfaces insights from your data that humans miss. Get proactive alerts when metrics deviate, not retrospective reports explaining what went wrong.',
      stats: [{ value: '3.2x', label: 'faster anomaly detection' }, { value: '24hr', label: 'earlier trend warnings' }],
      visual: 'intelligence',
    },
  ]

  return (
    <section className="bg-white py-20 px-8">
      <div className="max-w-6xl mx-auto space-y-24">
        {features.map((f, i) => (
          <div key={i} className={`flex flex-col ${i % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-20 items-center`}>
            <div className="flex-1">
              <span className="inline-block text-xs font-semibold tracking-wider uppercase text-orange-600 bg-orange-50 px-3 py-1 rounded-full mb-4">{f.tag}</span>
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-950 tracking-tight leading-tight mb-4">{f.title}</h3>
              <p className="text-gray-500 leading-relaxed mb-6">{f.desc}</p>
              <div className="flex gap-8">
                {f.stats.map((s, j) => (
                  <div key={j}>
                    <p className="text-2xl font-bold text-gray-950">{s.value}</p>
                    <p className="text-sm text-gray-400">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 w-full">
              <div className="rounded-2xl bg-gray-50 border border-gray-100 p-8 aspect-[4/3] flex items-center justify-center">
                {f.visual === 'workflow' ? (
                  <div className="space-y-3 w-full max-w-xs">
                    {['Deal closed', 'Generate invoice', 'Create channel', 'Start onboarding'].map((step, k) => (
                      <div key={k} className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${k === 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-400'}`}>
                          {k === 0 ? '✓' : k + 1}
                        </div>
                        <div className={`flex-1 h-10 rounded-lg border flex items-center px-3 text-sm ${k === 0 ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-gray-200 bg-white text-gray-600'}`}>
                          {step}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="w-full max-w-xs">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-semibold text-gray-700">Anomaly detected</span>
                      <span className="text-xs text-orange-600 font-medium bg-orange-50 px-2 py-0.5 rounded-full">Alert</span>
                    </div>
                    <div className="h-32 flex items-end gap-1">
                      {[40, 42, 38, 45, 43, 41, 44, 42, 40, 78, 82, 75].map((h, k) => (
                        <div key={k} className={`flex-1 rounded-t transition-all ${k >= 9 ? 'bg-orange-400' : 'bg-gray-200'}`} style={{height: `${h}%`}} />
                      ))}
                    </div>
                    <p className="text-xs text-gray-400 mt-2">Spike detected 24hrs before industry average</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export function FeatureCompactGrid() {
  const items = [
    { icon: '⚡', title: 'Instant setup', desc: 'Go live in under 5 minutes with one snippet.' },
    { icon: '🔒', title: 'Bank-grade security', desc: 'SOC 2 Type II certified. Your data stays yours.' },
    { icon: '📊', title: 'Smart dashboards', desc: 'Auto-generated insights that surface what matters.' },
    { icon: '🔗', title: 'API-first', desc: 'RESTful and GraphQL APIs with full documentation.' },
    { icon: '🌍', title: 'Global CDN', desc: 'Sub-100ms response times from 200+ edge nodes.' },
    { icon: '🤝', title: 'White-glove support', desc: 'Dedicated CSM for teams. 15min avg response time.' },
  ]

  return (
    <section className="bg-gray-950 py-20 px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold text-orange-400 mb-3">The details matter</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-white tracking-tight">Built different. On purpose.</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-800 rounded-2xl overflow-hidden">
          {items.map((item, i) => (
            <div key={i} className="bg-gray-900 p-8 hover:bg-gray-800/50 transition-colors">
              <span className="text-2xl mb-4 block">{item.icon}</span>
              <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
