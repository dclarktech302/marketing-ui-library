export function ContentStats() {
  return (
    <section className="bg-white py-20 px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-sm font-semibold text-orange-600 uppercase tracking-wide mb-3">By the numbers</p>
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-gray-950 mb-4">
              Results that speak louder than roadmaps
            </h2>
            <p className="text-gray-500 leading-relaxed mb-6">
              We don't just promise outcomes — we measure them obsessively. Here's what our customers achieve within their first 6 months on the platform.
            </p>
            <a href="#" className="inline-flex items-center text-sm font-semibold text-orange-600 hover:text-orange-700 transition-colors">
              Read the full case study
              <svg className="ml-1.5 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
            </a>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {[
              { value: '340%', label: 'Average ROI', sub: 'within 12 months' },
              { value: '67%', label: 'Faster time-to-insight', sub: 'vs. previous tools' },
              { value: '4.9/5', label: 'Customer satisfaction', sub: 'across 2,400+ reviews' },
              { value: '$2.1M', label: 'Avg revenue recovered', sub: 'per enterprise customer' },
            ].map((stat, i) => (
              <div key={i} className="p-6 rounded-xl bg-gray-50 border border-gray-100">
                <p className="text-3xl font-bold text-gray-950 tabular-nums mb-1">{stat.value}</p>
                <p className="text-sm font-medium text-gray-700">{stat.label}</p>
                <p className="text-xs text-gray-400 mt-1">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function ContentSplitEditorial() {
  return (
    <section className="bg-[#fafaf9] py-20 px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="sticky top-24">
            <p className="text-sm font-semibold text-orange-600 uppercase tracking-wide mb-3">Our approach</p>
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-gray-950 leading-tight mb-6" style={{fontFamily: "'Instrument Serif', Georgia, serif"}}>
              We believe software should make decisions easier, not meetings longer.
            </h2>
            <p className="text-lg text-gray-500 leading-relaxed">
              Too many tools create noise. We built ours to cut through it.
            </p>
          </div>
          <div className="space-y-8">
            {[
              {
                num: '01',
                title: 'Clarity over features',
                desc: 'Every feature we ship has to pass one test: does this make our customer\'s next decision faster? If not, it doesn\'t ship. We\'ve said no to 400+ feature requests this year alone.',
              },
              {
                num: '02',
                title: 'Speed is a feature',
                desc: 'Our dashboards load in under 200ms. Queries return in under 50ms. We obsess over performance because your time is the most expensive resource in your company.',
              },
              {
                num: '03',
                title: 'Defaults that work',
                desc: 'You shouldn\'t need a 3-day onboarding to use analytics software. Our smart defaults get you to your first insight in under 5 minutes. Customize later if you want to.',
              },
              {
                num: '04',
                title: 'Honest pricing',
                desc: 'No per-seat traps. No surprise overages. No enterprise tax. You know exactly what you\'ll pay before you sign anything. We publish our pricing because we\'re proud of it.',
              },
            ].map((item) => (
              <div key={item.num} className="group">
                <div className="flex gap-6 p-6 rounded-xl hover:bg-white hover:shadow-sm transition-all">
                  <span className="text-sm font-mono font-semibold text-orange-400 shrink-0 mt-1">{item.num}</span>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-950 mb-2">{item.title}</h3>
                    <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
