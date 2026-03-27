import { useState } from 'react'

export function PricingTiered() {
  const [annual, setAnnual] = useState(true)

  const plans = [
    {
      name: 'Starter',
      desc: 'For early-stage teams finding product-market fit.',
      price: annual ? 29 : 39,
      features: ['Up to 5 team members', '10,000 events/mo', '7-day data retention', 'Email support', 'Core analytics'],
      cta: 'Start free trial',
      popular: false,
    },
    {
      name: 'Growth',
      desc: 'For scaling teams that need deeper insights.',
      price: annual ? 79 : 99,
      features: ['Up to 25 team members', '500,000 events/mo', '12-month data retention', 'Priority support', 'Advanced analytics', 'Custom dashboards', 'API access'],
      cta: 'Start free trial',
      popular: true,
    },
    {
      name: 'Enterprise',
      desc: 'For organizations with complex requirements.',
      price: null,
      features: ['Unlimited team members', 'Unlimited events', 'Unlimited retention', 'Dedicated CSM', 'Custom integrations', 'SSO & SAML', 'SLA guarantee', 'On-premise option'],
      cta: 'Talk to sales',
      popular: false,
    },
  ]

  return (
    <section className="bg-white py-20 px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-gray-950 mb-4">
            Simple pricing that scales with you
          </h2>
          <p className="text-lg text-gray-500 max-w-lg mx-auto mb-8">
            Start free. Upgrade when you're ready. No surprises on your invoice.
          </p>
          <div className="inline-flex items-center gap-3 p-1 rounded-full bg-gray-100">
            <button
              onClick={() => setAnnual(false)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${!annual ? 'bg-white shadow-sm text-gray-950' : 'text-gray-500'}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${annual ? 'bg-white shadow-sm text-gray-950' : 'text-gray-500'}`}
            >
              Annual <span className="text-emerald-600 text-xs font-semibold ml-1">Save 25%</span>
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 flex flex-col ${
                plan.popular
                  ? 'bg-gray-950 text-white ring-2 ring-gray-950'
                  : 'bg-white border border-gray-200'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-semibold bg-orange-500 text-white px-3 py-1 rounded-full">
                  Most popular
                </span>
              )}
              <div className="mb-6">
                <h3 className={`text-lg font-semibold mb-1 ${plan.popular ? 'text-white' : 'text-gray-950'}`}>{plan.name}</h3>
                <p className={`text-sm ${plan.popular ? 'text-gray-400' : 'text-gray-500'}`}>{plan.desc}</p>
              </div>
              <div className="mb-6">
                {plan.price !== null ? (
                  <div className="flex items-baseline gap-1">
                    <span className={`text-4xl font-bold tabular-nums ${plan.popular ? 'text-white' : 'text-gray-950'}`}>
                      ${plan.price}
                    </span>
                    <span className={`text-sm ${plan.popular ? 'text-gray-400' : 'text-gray-500'}`}>/mo</span>
                  </div>
                ) : (
                  <p className={`text-4xl font-bold ${plan.popular ? 'text-white' : 'text-gray-950'}`}>Custom</p>
                )}
              </div>
              <a
                href="#"
                className={`flex items-center justify-center h-11 rounded-lg text-sm font-semibold transition-colors mb-8 ${
                  plan.popular
                    ? 'bg-white text-gray-950 hover:bg-gray-100'
                    : 'bg-gray-950 text-white hover:bg-gray-800'
                }`}
              >
                {plan.cta}
              </a>
              <ul className="space-y-3 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className={`flex items-start gap-2.5 text-sm ${plan.popular ? 'text-gray-300' : 'text-gray-600'}`}>
                    <svg className={`w-4 h-4 mt-0.5 shrink-0 ${plan.popular ? 'text-emerald-400' : 'text-emerald-600'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-gray-400 mt-8">
          All plans include a 14-day free trial · No credit card required · Cancel anytime
        </p>
      </div>
    </section>
  )
}

export function PricingCompact() {
  return (
    <section className="bg-[#fafaf9] py-20 px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-gray-950 mb-3">Two plans. Zero complexity.</h2>
          <p className="text-gray-500">Pick the one that fits. Switch anytime.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white border border-gray-200 p-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-950">Pro</h3>
              <span className="text-xs text-gray-400 font-medium">For individuals</span>
            </div>
            <div className="flex items-baseline gap-1 mb-2">
              <span className="text-5xl font-bold text-gray-950 tabular-nums">$19</span>
              <span className="text-gray-400">/mo</span>
            </div>
            <p className="text-sm text-gray-500 mb-8">Everything you need to ship faster as a solo operator.</p>
            <a href="#" className="flex items-center justify-center h-11 rounded-lg border-2 border-gray-950 text-sm font-semibold text-gray-950 hover:bg-gray-950 hover:text-white transition-colors mb-8">
              Get started
            </a>
            <ul className="space-y-3">
              {['Unlimited projects', '50GB storage', 'Priority email support', 'All core features', 'Weekly reports'].map(f => (
                <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="text-emerald-500">✓</span> {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-gray-950 p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/20 rounded-full blur-3xl" />
            <div className="relative">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold">Team</h3>
                <span className="text-xs text-orange-400 font-medium bg-orange-400/10 px-2 py-0.5 rounded-full">Best value</span>
              </div>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-5xl font-bold tabular-nums">$49</span>
                <span className="text-gray-400">/mo</span>
              </div>
              <p className="text-sm text-gray-400 mb-8">Scale your team without scaling your costs.</p>
              <a href="#" className="flex items-center justify-center h-11 rounded-lg bg-white text-gray-950 text-sm font-semibold hover:bg-gray-100 transition-colors mb-8">
                Start 14-day trial
              </a>
              <ul className="space-y-3">
                {['Everything in Pro', 'Up to 20 members', '500GB storage', 'Dedicated support', 'Advanced analytics', 'Custom branding', 'API access'].map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-300">
                    <span className="text-emerald-400">✓</span> {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
