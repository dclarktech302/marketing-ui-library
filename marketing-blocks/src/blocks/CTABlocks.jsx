export function CTAValueStack() {
  return (
    <section className="bg-white py-20 px-8">
      <div className="max-w-4xl mx-auto">
        <div className="rounded-3xl bg-gray-950 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-60 h-60 bg-blue-500/10 rounded-full blur-[80px]" />
          <div className="relative p-10 lg:p-16 text-center">
            <p className="text-sm font-semibold text-orange-400 uppercase tracking-wider mb-4">Limited time offer</p>
            <h2 className="text-3xl lg:text-4xl font-bold text-white tracking-tight mb-4">
              Start building better products today
            </h2>
            <p className="text-lg text-gray-400 max-w-xl mx-auto mb-8">
              Join 2,400+ teams who shipped faster this quarter.
            </p>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 mb-10">
              {['14-day free trial', 'No credit card needed', 'Cancel anytime', 'Full feature access'].map(item => (
                <span key={item} className="flex items-center gap-2 text-sm text-gray-300">
                  <svg className="w-4 h-4 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  {item}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#" className="inline-flex items-center h-12 px-8 rounded-full bg-white text-gray-950 text-sm font-semibold hover:bg-gray-100 transition-colors">
                Get started free
                <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
              </a>
              <a href="#" className="inline-flex items-center h-12 px-8 rounded-full border border-gray-600 text-sm font-medium text-gray-300 hover:border-gray-400 transition-colors">
                Talk to sales
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function CTAMinimal() {
  return (
    <section className="bg-[#fafaf9] py-20 px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 py-12 border-t border-b border-gray-200">
          <div>
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-950 tracking-tight mb-2">
              Ready to move faster?
            </h2>
            <p className="text-gray-500">
              Set up in 2 minutes. See results by end of day.
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <a href="#" className="inline-flex items-center h-11 px-6 rounded-lg bg-gray-950 text-white text-sm font-semibold hover:bg-gray-800 transition-colors">
              Start free trial
            </a>
            <a href="#" className="inline-flex items-center h-11 px-6 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
              Schedule demo
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
