export function HeroSplitNarrative() {
  return (
    <section className="bg-[#fafaf9] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 min-h-[640px]">
          <div className="flex flex-col justify-center px-8 lg:px-16 py-16">
            <div className="flex items-center gap-2 mb-6">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-medium tracking-wide text-emerald-700 uppercase">Now available in 40+ countries</span>
            </div>
            <h1 className="text-4xl lg:text-[3.5rem] font-bold leading-[1.1] tracking-tight text-gray-950 mb-6">
              Stop losing customers to<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-500">slow, broken checkout.</span>
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed max-w-lg mb-8">
              Companies using Ramp see a 34% increase in conversion within 90 days. One line of code. Zero maintenance. Full control.
            </p>
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <a href="#" className="inline-flex items-center justify-center h-12 px-7 rounded-lg bg-gray-950 text-white text-sm font-semibold hover:bg-gray-800 transition-colors">
                Start free trial
                <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
              </a>
              <a href="#" className="inline-flex items-center h-12 px-7 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                Book a demo
              </a>
            </div>
            <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
              <div className="flex -space-x-2">
                {['bg-amber-400', 'bg-blue-400', 'bg-violet-400', 'bg-emerald-400'].map((c, i) => (
                  <div key={i} className={`w-8 h-8 rounded-full ${c} border-2 border-white`} />
                ))}
              </div>
              <div className="text-sm text-gray-500">
                <span className="font-semibold text-gray-900">2,400+ teams</span> shipped faster checkout this month
              </div>
            </div>
          </div>
          <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 hidden lg:block">
            <div className="absolute inset-0 flex items-center justify-center p-12">
              <div className="w-full max-w-md space-y-4">
                <div className="rounded-2xl bg-white shadow-xl shadow-gray-200/50 p-6 border border-gray-100">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-semibold text-gray-900">Checkout conversion</span>
                    <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">+34%</span>
                  </div>
                  <div className="h-32 flex items-end gap-1.5">
                    {[40, 55, 35, 60, 50, 72, 65, 80, 75, 92, 88, 96].map((h, i) => (
                      <div key={i} className="flex-1 rounded-t-sm bg-gradient-to-t from-orange-500 to-amber-400 transition-all" style={{height: `${h}%`}} />
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-white shadow-lg shadow-gray-200/50 p-4 border border-gray-100">
                    <p className="text-2xl font-bold text-gray-900">$4.2M</p>
                    <p className="text-xs text-gray-500 mt-1">Revenue recovered</p>
                  </div>
                  <div className="rounded-xl bg-white shadow-lg shadow-gray-200/50 p-4 border border-gray-100">
                    <p className="text-2xl font-bold text-gray-900">0.8s</p>
                    <p className="text-xs text-gray-500 mt-1">Avg load time</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function HeroMetricLed() {
  return (
    <section className="bg-gray-950 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 py-20 lg:py-28">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gray-700 text-xs text-gray-400 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Trusted by YC-backed startups and Fortune 500s
          </div>
          <h1 className="text-4xl lg:text-6xl font-bold tracking-tight leading-[1.08] mb-6">
            Ship products that<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">users actually love.</span>
          </h1>
          <p className="text-lg text-gray-400 leading-relaxed max-w-xl mx-auto mb-10">
            The analytics platform that tells you what to build, not just what happened. Make decisions in minutes, not meetings.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#" className="inline-flex items-center h-12 px-8 rounded-full bg-white text-gray-950 text-sm font-semibold hover:bg-gray-100 transition-colors">
              Get started free
            </a>
            <a href="#" className="inline-flex items-center h-12 px-8 rounded-full border border-gray-700 text-sm font-medium text-gray-300 hover:border-gray-500 transition-colors">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              Watch demo (2 min)
            </a>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-gray-800 rounded-2xl overflow-hidden">
          {[
            { metric: '50M+', label: 'Events tracked daily', emphasis: false },
            { metric: '99.99%', label: 'Uptime SLA guaranteed', emphasis: true },
            { metric: '<50ms', label: 'Query response time', emphasis: false },
            { metric: '340%', label: 'Avg ROI in year one', emphasis: true },
          ].map((item, i) => (
            <div key={i} className="bg-gray-900 p-8 text-center">
              <p className={`text-3xl lg:text-4xl font-bold tabular-nums mb-2 ${item.emphasis ? 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-400' : 'text-white'}`}>
                {item.metric}
              </p>
              <p className="text-sm text-gray-500">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HeroEditorial() {
  return (
    <section className="bg-[#f5f0eb] overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 pt-16 pb-0">
        <div className="flex flex-col items-center text-center mb-12">
          <div className="flex items-center gap-3 mb-8">
            {['Forbes', 'TechCrunch', 'Wired', 'Fast Co'].map((name) => (
              <span key={name} className="text-xs font-medium text-gray-400 tracking-wide uppercase">{name}</span>
            ))}
          </div>
          <h1 className="font-serif text-5xl lg:text-7xl tracking-tight text-gray-950 leading-[1.05] mb-6" style={{fontFamily: "'Instrument Serif', Georgia, serif"}}>
            The future of work<br />isn't a place.
            <span className="italic text-orange-600"> It's a platform.</span>
          </h1>
          <p className="text-lg text-gray-500 max-w-xl leading-relaxed mb-8">
            Replace 6 tools with one. Project management, docs, chat, and analytics — designed for teams that move fast and think clearly.
          </p>
          <div className="flex items-center gap-3 mb-2">
            <a href="#" className="inline-flex items-center h-11 px-6 rounded-full bg-gray-950 text-white text-sm font-semibold hover:bg-gray-800 transition-colors">
              Try for free — no card needed
            </a>
          </div>
          <p className="text-xs text-gray-400 mb-12">Setup in 2 minutes · Cancel anytime · Free for up to 5 users</p>
        </div>
        <div className="relative max-w-5xl mx-auto">
          <div className="rounded-t-2xl bg-white shadow-2xl shadow-gray-300/40 border border-gray-200 border-b-0 overflow-hidden">
            <div className="flex items-center gap-2 px-5 py-3 bg-gray-50 border-b border-gray-200">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-400" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="h-6 w-60 rounded-md bg-gray-200" />
              </div>
            </div>
            <div className="p-6 grid grid-cols-4 gap-4 min-h-[260px]">
              <div className="col-span-1 space-y-3">
                {[1,2,3,4,5].map(i => <div key={i} className="h-8 rounded bg-gray-100" />)}
              </div>
              <div className="col-span-3 space-y-3">
                <div className="h-10 rounded bg-gray-100 w-2/3" />
                <div className="grid grid-cols-3 gap-3">
                  {[1,2,3,4,5,6].map(i => <div key={i} className="h-24 rounded-lg bg-gray-50 border border-gray-100" />)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
