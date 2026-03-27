export function TestimonialFeatured() {
  return (
    <section className="bg-white py-20 px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-3">
            <p className="text-sm font-semibold text-orange-600 uppercase tracking-wide mb-6">What our customers say</p>
            <blockquote className="text-2xl lg:text-3xl font-medium text-gray-950 leading-snug tracking-tight mb-8">
              "We replaced three tools with this one platform and saw a 40% reduction in churn within the first quarter. The ROI conversation with our board lasted about 30 seconds."
            </blockquote>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-orange-500" />
              <div>
                <p className="font-semibold text-gray-950">Sarah Chen</p>
                <p className="text-sm text-gray-500">VP of Growth · Lattice</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-2 space-y-6">
            {[
              {
                quote: "Finally, analytics that my entire team actually uses. Not just the data people.",
                name: 'Marcus Webb',
                role: 'CTO · Notion',
                stars: 5,
              },
              {
                quote: "Cut our onboarding time from 2 weeks to 2 days. That's not a typo.",
                name: 'Priya Sharma',
                role: 'Head of Ops · Linear',
                stars: 5,
              },
              {
                quote: "The only tool where I've never had to open a support ticket. It just works.",
                name: 'James Ko',
                role: 'Eng Lead · Vercel',
                stars: 5,
              },
            ].map((t, i) => (
              <div key={i} className="rounded-xl bg-gray-50 border border-gray-100 p-6">
                <div className="flex gap-0.5 mb-3">
                  {Array(t.stars).fill(0).map((_, j) => (
                    <svg key={j} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-gray-700 leading-relaxed mb-4">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-200" />
                  <div>
                    <p className="text-sm font-medium text-gray-950">{t.name}</p>
                    <p className="text-xs text-gray-400">{t.role}</p>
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

export function TestimonialWall() {
  const testimonials = [
    { quote: "Migrated our entire analytics stack in a weekend. Production-ready on Monday.", name: "Alex Rivera", role: "CTO", company: "Runway", color: "bg-violet-100 text-violet-700" },
    { quote: "We went from guessing to knowing. Revenue up 28% in Q3.", name: "Nina Patel", role: "VP Revenue", company: "Figma", color: "bg-emerald-100 text-emerald-700" },
    { quote: "The API is a dream. Our engineers actually enjoy the integration work.", name: "Tom Zhang", role: "Staff Eng", company: "Stripe", color: "bg-blue-100 text-blue-700" },
    { quote: "Support responded in 4 minutes. On a Sunday. At 2am. Unreal.", name: "Rachel Kim", role: "Ops Lead", company: "Linear", color: "bg-amber-100 text-amber-700" },
    { quote: "Replaced Mixpanel, Amplitude, and Heap. One tool, one source of truth.", name: "Dev Gupta", role: "PM", company: "Notion", color: "bg-rose-100 text-rose-700" },
    { quote: "The ROI was clear within 30 days. Board approved expansion unanimously.", name: "Lisa Chen", role: "CFO", company: "Loom", color: "bg-cyan-100 text-cyan-700" },
  ]

  return (
    <section className="bg-gray-950 py-20 px-8 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold text-orange-400 mb-3">Social proof</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-white tracking-tight mb-3">Trusted by the teams building the future</h2>
          <p className="text-gray-400">4.9/5 average rating across 2,400+ reviews on G2</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <div key={i} className="rounded-xl bg-gray-900 border border-gray-800 p-6 hover:border-gray-700 transition-colors">
              <div className="flex gap-0.5 mb-4">
                {Array(5).fill(0).map((_, j) => (
                  <svg key={j} className="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm text-gray-300 leading-relaxed mb-5">"{t.quote}"</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-gray-800" />
                  <div>
                    <p className="text-sm font-medium text-white">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${t.color}`}>{t.company}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
