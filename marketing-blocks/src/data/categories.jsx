import { HeroSplitNarrative, HeroMetricLed, HeroEditorial } from '../blocks/HeroBlocks'
import { FeatureBentoGrid, FeatureAlternating, FeatureCompactGrid } from '../blocks/FeatureBlocks'
import { PricingTiered, PricingCompact } from '../blocks/PricingBlocks'
import { TestimonialFeatured, TestimonialWall } from '../blocks/TestimonialBlocks'
import { CTAValueStack, CTAMinimal } from '../blocks/CTABlocks'
import { ContentStats, ContentSplitEditorial } from '../blocks/ContentBlocks'
import { LogoTrustBar, LogoBanner } from '../blocks/LogoBlocks'

export const CATEGORIES = [
  {
    id: 'hero',
    label: 'Hero Sections',
    description: 'Above-the-fold sections with benefit-led headlines and clear CTAs.',
    blocks: [
      {
        name: 'Split Narrative',
        tag: 'conversion',
        component: HeroSplitNarrative,
        code: `<!-- Hero: Split Narrative -->
<!-- Marketing principle: Benefit-led headline, social proof near CTA, specific metrics -->
<section class="bg-[#fafaf9]">
  <div class="max-w-7xl mx-auto">
    <div class="grid lg:grid-cols-2 min-h-[640px]">
      <div class="flex flex-col justify-center px-16 py-16">
        <div class="flex items-center gap-2 mb-6">
          <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span class="text-xs font-medium text-emerald-700 uppercase">Now available</span>
        </div>
        <h1 class="text-[3.5rem] font-bold leading-[1.1] text-gray-950 mb-6">
          Stop losing customers to
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-500">
            slow, broken checkout.
          </span>
        </h1>
        <p class="text-lg text-gray-500 max-w-lg mb-8">
          Companies using Ramp see a 34% increase in conversion within 90 days.
        </p>
        <div class="flex gap-4">
          <a href="#" class="h-12 px-7 rounded-lg bg-gray-950 text-white text-sm font-semibold">
            Start free trial →
          </a>
          <a href="#" class="h-12 px-7 rounded-lg border border-gray-200 text-sm text-gray-700">
            Book a demo
          </a>
        </div>
        <!-- Social proof: specific number + action verb -->
        <div class="flex items-center gap-4 pt-6 mt-10 border-t border-gray-200">
          <div class="flex -space-x-2"><!-- Avatar stack --></div>
          <span class="text-sm text-gray-500">
            <strong>2,400+ teams</strong> shipped faster checkout this month
          </span>
        </div>
      </div>
      <div class="bg-gradient-to-br from-gray-100 to-gray-200">
        <!-- Dashboard visual with key metrics -->
      </div>
    </div>
  </div>
</section>`,
      },
      {
        name: 'Metric-Led Dark',
        tag: 'authority',
        component: HeroMetricLed,
        code: `<!-- Hero: Metric-Led Dark -->
<!-- Marketing principle: Lead with credibility, social proof badge, specific metrics bar -->
<section class="bg-gray-950 text-white">
  <div class="max-w-7xl mx-auto px-8 py-28">
    <div class="text-center max-w-3xl mx-auto mb-16">
      <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gray-700 text-xs text-gray-400 mb-6">
        Trusted by YC-backed startups and Fortune 500s
      </div>
      <h1 class="text-6xl font-bold tracking-tight leading-[1.08] mb-6">
        Ship products that
        <span class="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">
          users actually love.
        </span>
      </h1>
      <p class="text-lg text-gray-400 max-w-xl mx-auto mb-10">
        The analytics platform that tells you what to build, not just what happened.
      </p>
      <div class="flex justify-center gap-4">
        <a href="#" class="h-12 px-8 rounded-full bg-white text-gray-950 font-semibold">Get started free</a>
        <a href="#" class="h-12 px-8 rounded-full border border-gray-700 text-gray-300">Watch demo (2 min)</a>
      </div>
    </div>
    <!-- Metrics bar: specific numbers build trust -->
    <div class="grid grid-cols-4 gap-px bg-gray-800 rounded-2xl overflow-hidden">
      <div class="bg-gray-900 p-8 text-center">
        <p class="text-4xl font-bold">50M+</p>
        <p class="text-sm text-gray-500">Events tracked daily</p>
      </div>
      <!-- ... more metrics -->
    </div>
  </div>
</section>`,
      },
      {
        name: 'Editorial Serif',
        tag: 'brand',
        component: HeroEditorial,
        code: `<!-- Hero: Editorial Serif -->
<!-- Marketing principle: Press logos as trust signals, serif font for authority, friction-reducing microcopy -->
<section class="bg-[#f5f0eb]">
  <div class="max-w-7xl mx-auto px-8 pt-16">
    <div class="flex flex-col items-center text-center mb-12">
      <!-- Press logos as instant credibility -->
      <div class="flex items-center gap-3 mb-8">
        <span class="text-xs text-gray-400 uppercase">Forbes</span>
        <span class="text-xs text-gray-400 uppercase">TechCrunch</span>
        <span class="text-xs text-gray-400 uppercase">Wired</span>
      </div>
      <h1 class="font-serif text-7xl tracking-tight text-gray-950 leading-[1.05] mb-6">
        The future of work isn't a place.
        <em class="text-orange-600">It's a platform.</em>
      </h1>
      <p class="text-lg text-gray-500 max-w-xl mb-8">
        Replace 6 tools with one. Project management, docs, chat, and analytics.
      </p>
      <a href="#" class="h-11 px-6 rounded-full bg-gray-950 text-white font-semibold">
        Try for free — no card needed
      </a>
      <!-- Friction-reducing microcopy -->
      <p class="text-xs text-gray-400 mt-3">Setup in 2 minutes · Cancel anytime · Free for up to 5 users</p>
    </div>
    <!-- Product screenshot / mockup -->
  </div>
</section>`,
      },
    ],
  },
  {
    id: 'features',
    label: 'Features',
    description: 'Showcase capabilities with benefit-first framing and visual hierarchy.',
    blocks: [
      {
        name: 'Bento Grid',
        tag: 'visual',
        component: FeatureBentoGrid,
        code: `<!-- Features: Bento Grid -->
<!-- Marketing principle: Benefit-led section header, varied card sizes for hierarchy -->
<section class="bg-white py-20 px-8">
  <div class="max-w-7xl mx-auto">
    <div class="max-w-2xl mb-14">
      <p class="text-sm font-semibold text-orange-600 uppercase mb-3">Why teams switch</p>
      <h2 class="text-4xl font-bold text-gray-950 mb-4">Everything you need. Nothing you don't.</h2>
      <p class="text-lg text-gray-500">Built for operators who value clarity over complexity.</p>
    </div>
    <div class="grid lg:grid-cols-3 gap-4">
      <!-- Hero card: larger, dark bg for emphasis -->
      <div class="lg:col-span-2 rounded-2xl bg-gray-950 p-10 min-h-[320px]">
        <h3 class="text-xl font-semibold text-white mb-2">Real-time analytics</h3>
        <p class="text-gray-400">See exactly what's happening, as it happens.</p>
        <!-- Inline chart visualization -->
      </div>
      <!-- Supporting cards: lighter treatment -->
      <div class="rounded-2xl bg-[#f7f5f2] p-8 min-h-[320px]">
        <h3 class="text-xl font-semibold text-gray-950 mb-2">SOC 2 compliant</h3>
        <p class="text-gray-500">Enterprise-grade security from day one.</p>
        <!-- Trust badges: SOC 2, GDPR, HIPAA -->
      </div>
    </div>
  </div>
</section>`,
      },
      {
        name: 'Alternating Sections',
        tag: 'storytelling',
        component: FeatureAlternating,
        code: `<!-- Features: Alternating Sections -->
<!-- Marketing principle: Zigzag reading pattern, specific metrics per feature, visual proof -->
<section class="bg-white py-20 px-8">
  <div class="max-w-6xl mx-auto space-y-24">
    <div class="flex lg:flex-row gap-20 items-center">
      <div class="flex-1">
        <span class="text-xs font-semibold uppercase text-orange-600 bg-orange-50 px-3 py-1 rounded-full">Workflow</span>
        <h3 class="text-3xl font-bold text-gray-950 mt-4 mb-4">
          Automate the busywork so you can focus on the real work.
        </h3>
        <p class="text-gray-500 mb-6">Set up triggers and actions that run in the background...</p>
        <div class="flex gap-8">
          <div>
            <p class="text-2xl font-bold text-gray-950">6hrs</p>
            <p class="text-sm text-gray-400">saved per week per rep</p>
          </div>
          <div>
            <p class="text-2xl font-bold text-gray-950">91%</p>
            <p class="text-sm text-gray-400">tasks fully automated</p>
          </div>
        </div>
      </div>
      <div class="flex-1"><!-- Visual: workflow diagram --></div>
    </div>
  </div>
</section>`,
      },
      {
        name: 'Compact Grid Dark',
        tag: 'scannable',
        component: FeatureCompactGrid,
        code: `<!-- Features: Compact Grid Dark -->
<!-- Marketing principle: Emoji icons for personality, specific claims, scannable layout -->
<section class="bg-gray-950 py-20 px-8">
  <div class="max-w-6xl mx-auto">
    <div class="text-center mb-14">
      <p class="text-sm font-semibold text-orange-400 mb-3">The details matter</p>
      <h2 class="text-4xl font-bold text-white">Built different. On purpose.</h2>
    </div>
    <div class="grid lg:grid-cols-3 gap-px bg-gray-800 rounded-2xl overflow-hidden">
      <div class="bg-gray-900 p-8 hover:bg-gray-800/50 transition-colors">
        <span class="text-2xl mb-4 block">⚡</span>
        <h3 class="text-lg font-semibold text-white mb-2">Instant setup</h3>
        <p class="text-sm text-gray-400">Go live in under 5 minutes with one snippet.</p>
      </div>
      <!-- ... more feature cells -->
    </div>
  </div>
</section>`,
      },
    ],
  },
  {
    id: 'pricing',
    label: 'Pricing',
    description: 'Conversion-optimized pricing with anchoring and trust signals.',
    blocks: [
      {
        name: 'Three-Tier',
        tag: 'conversion',
        component: PricingTiered,
        code: `<!-- Pricing: Three-Tier -->
<!-- Marketing principle: Annual/monthly toggle with savings callout, "Most popular" anchor, trust microcopy -->
<section class="bg-white py-20 px-8">
  <div class="max-w-6xl mx-auto">
    <div class="text-center mb-12">
      <h2 class="text-4xl font-bold text-gray-950 mb-4">Simple pricing that scales with you</h2>
      <p class="text-lg text-gray-500 mb-8">Start free. Upgrade when you're ready. No surprises.</p>
      <!-- Toggle with savings anchor -->
      <div class="inline-flex p-1 rounded-full bg-gray-100">
        <button class="px-4 py-2 rounded-full text-sm">Monthly</button>
        <button class="px-4 py-2 rounded-full bg-white shadow-sm text-sm font-medium">
          Annual <span class="text-emerald-600 text-xs font-semibold">Save 25%</span>
        </button>
      </div>
    </div>
    <div class="grid lg:grid-cols-3 gap-6">
      <!-- Middle plan: dark bg + "Most popular" badge for anchoring -->
      <div class="rounded-2xl bg-gray-950 text-white ring-2 ring-gray-950 p-8">
        <span class="absolute -top-3 left-1/2 -translate-x-1/2 text-xs bg-orange-500 text-white px-3 py-1 rounded-full">
          Most popular
        </span>
        <!-- Plan details with checkmark features -->
      </div>
    </div>
    <!-- Trust microcopy below -->
    <p class="text-center text-sm text-gray-400 mt-8">
      14-day free trial · No credit card required · Cancel anytime
    </p>
  </div>
</section>`,
      },
      {
        name: 'Two-Plan Compact',
        tag: 'simple',
        component: PricingCompact,
        code: `<!-- Pricing: Two-Plan Compact -->
<!-- Marketing principle: Reduce choice paralysis, "Best value" tag, large price anchoring -->
<section class="bg-[#fafaf9] py-20 px-8">
  <div class="max-w-4xl mx-auto">
    <div class="text-center mb-12">
      <h2 class="text-3xl font-bold text-gray-950">Two plans. Zero complexity.</h2>
      <p class="text-gray-500">Pick the one that fits. Switch anytime.</p>
    </div>
    <div class="grid md:grid-cols-2 gap-6">
      <div class="rounded-2xl bg-white border border-gray-200 p-8">
        <h3 class="text-lg font-semibold">Pro</h3>
        <p class="text-5xl font-bold">$19<span class="text-gray-400 text-base">/mo</span></p>
        <a href="#" class="border-2 border-gray-950 rounded-lg">Get started</a>
      </div>
      <!-- Highlighted plan with dark bg and glow effect -->
      <div class="rounded-2xl bg-gray-950 p-8 text-white relative overflow-hidden">
        <div class="absolute top-0 right-0 w-32 h-32 bg-orange-500/20 rounded-full blur-3xl"></div>
        <span class="text-xs text-orange-400 bg-orange-400/10 px-2 py-0.5 rounded-full">Best value</span>
        <p class="text-5xl font-bold">$49<span class="text-gray-400 text-base">/mo</span></p>
        <a href="#" class="bg-white text-gray-950 rounded-lg">Start 14-day trial</a>
      </div>
    </div>
  </div>
</section>`,
      },
    ],
  },
  {
    id: 'testimonials',
    label: 'Testimonials',
    description: 'Social proof blocks with real-feeling quotes and credibility signals.',
    blocks: [
      {
        name: 'Featured Quote',
        tag: 'trust',
        component: TestimonialFeatured,
        code: `<!-- Testimonials: Featured Quote -->
<!-- Marketing principle: One hero quote with specific result + supporting quotes for volume -->
<section class="bg-white py-20 px-8">
  <div class="max-w-6xl mx-auto">
    <div class="grid lg:grid-cols-5 gap-10">
      <div class="lg:col-span-3">
        <p class="text-sm font-semibold text-orange-600 uppercase mb-6">What our customers say</p>
        <!-- Hero quote with specific, measurable result -->
        <blockquote class="text-3xl font-medium text-gray-950 leading-snug mb-8">
          "We replaced three tools and saw a 40% reduction in churn within the first quarter."
        </blockquote>
        <div class="flex items-center gap-4">
          <img class="w-12 h-12 rounded-full" src="..." alt="">
          <div>
            <p class="font-semibold text-gray-950">Sarah Chen</p>
            <p class="text-sm text-gray-500">VP of Growth · Lattice</p>
          </div>
        </div>
      </div>
      <!-- Supporting testimonials column -->
      <div class="lg:col-span-2 space-y-6">
        <!-- Cards with star ratings, short quotes, name + title + company -->
      </div>
    </div>
  </div>
</section>`,
      },
      {
        name: 'Review Wall Dark',
        tag: 'volume',
        component: TestimonialWall,
        code: `<!-- Testimonials: Review Wall Dark -->
<!-- Marketing principle: Volume of proof (6 cards), star ratings, company badges, G2 rating -->
<section class="bg-gray-950 py-20 px-8">
  <div class="max-w-6xl mx-auto">
    <div class="text-center mb-14">
      <h2 class="text-4xl font-bold text-white">Trusted by the teams building the future</h2>
      <p class="text-gray-400">4.9/5 average rating across 2,400+ reviews on G2</p>
    </div>
    <div class="grid lg:grid-cols-3 gap-4">
      <div class="rounded-xl bg-gray-900 border border-gray-800 p-6">
        <div class="flex gap-0.5 mb-4"><!-- 5 star icons --></div>
        <p class="text-sm text-gray-300 mb-5">"Specific, results-oriented quote..."</p>
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-white">Name</p>
            <p class="text-xs text-gray-500">Title</p>
          </div>
          <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-violet-100 text-violet-700">Company</span>
        </div>
      </div>
    </div>
  </div>
</section>`,
      },
    ],
  },
  {
    id: 'cta',
    label: 'Call to Action',
    description: 'Final conversion blocks with value stacking and urgency.',
    blocks: [
      {
        name: 'Value Stack Dark',
        tag: 'conversion',
        component: CTAValueStack,
        code: `<!-- CTA: Value Stack Dark -->
<!-- Marketing principle: Stack benefits before the button, dual CTAs, ambient glow for premium feel -->
<section class="bg-white py-20 px-8">
  <div class="max-w-4xl mx-auto">
    <div class="rounded-3xl bg-gray-950 relative overflow-hidden">
      <!-- Ambient glow effects -->
      <div class="absolute top-0 right-0 w-80 h-80 bg-orange-500/10 rounded-full blur-[100px]"></div>
      <div class="relative p-16 text-center">
        <p class="text-sm text-orange-400 uppercase mb-4">Limited time offer</p>
        <h2 class="text-4xl font-bold text-white mb-4">Start building better products today</h2>
        <p class="text-lg text-gray-400 mb-8">Join 2,400+ teams who shipped faster this quarter.</p>
        <!-- Value checklist before CTA -->
        <div class="flex flex-wrap justify-center gap-x-8 mb-10">
          <span class="text-sm text-gray-300">✓ 14-day free trial</span>
          <span class="text-sm text-gray-300">✓ No credit card needed</span>
          <span class="text-sm text-gray-300">✓ Cancel anytime</span>
          <span class="text-sm text-gray-300">✓ Full feature access</span>
        </div>
        <div class="flex justify-center gap-4">
          <a href="#" class="h-12 px-8 rounded-full bg-white text-gray-950 font-semibold">Get started free →</a>
          <a href="#" class="h-12 px-8 rounded-full border border-gray-600 text-gray-300">Talk to sales</a>
        </div>
      </div>
    </div>
  </div>
</section>`,
      },
      {
        name: 'Minimal Inline',
        tag: 'subtle',
        component: CTAMinimal,
        code: `<!-- CTA: Minimal Inline -->
<!-- Marketing principle: Low-commitment feel, speed-focused microcopy, clear outcome promise -->
<section class="bg-[#fafaf9] py-20 px-8">
  <div class="max-w-6xl mx-auto">
    <div class="flex items-center justify-between py-12 border-t border-b border-gray-200">
      <div>
        <h2 class="text-3xl font-bold text-gray-950 mb-2">Ready to move faster?</h2>
        <p class="text-gray-500">Set up in 2 minutes. See results by end of day.</p>
      </div>
      <div class="flex gap-4">
        <a href="#" class="h-11 px-6 rounded-lg bg-gray-950 text-white font-semibold">Start free trial</a>
        <a href="#" class="h-11 px-6 rounded-lg border border-gray-300 text-gray-700">Schedule demo</a>
      </div>
    </div>
  </div>
</section>`,
      },
    ],
  },
  {
    id: 'content',
    label: 'Content',
    description: 'Stats, editorial layouts, and storytelling sections.',
    blocks: [
      {
        name: 'Stats with Context',
        tag: 'credibility',
        component: ContentStats,
        code: `<!-- Content: Stats with Context -->
<!-- Marketing principle: Specific numbers with supporting context, case study CTA -->
<section class="bg-white py-20 px-8">
  <div class="max-w-6xl mx-auto">
    <div class="grid lg:grid-cols-2 gap-16 items-center">
      <div>
        <p class="text-sm text-orange-600 uppercase mb-3">By the numbers</p>
        <h2 class="text-4xl font-bold text-gray-950 mb-4">Results that speak louder than roadmaps</h2>
        <p class="text-gray-500 mb-6">Here's what customers achieve within 6 months.</p>
        <a href="#" class="text-sm font-semibold text-orange-600">Read the full case study →</a>
      </div>
      <div class="grid grid-cols-2 gap-6">
        <!-- Each stat has value + label + supporting context -->
        <div class="p-6 rounded-xl bg-gray-50 border border-gray-100">
          <p class="text-3xl font-bold text-gray-950">340%</p>
          <p class="text-sm font-medium text-gray-700">Average ROI</p>
          <p class="text-xs text-gray-400">within 12 months</p>
        </div>
      </div>
    </div>
  </div>
</section>`,
      },
      {
        name: 'Split Editorial',
        tag: 'brand',
        component: ContentSplitEditorial,
        code: `<!-- Content: Split Editorial -->
<!-- Marketing principle: Sticky headline, numbered philosophy points, serif for editorial feel -->
<section class="bg-[#fafaf9] py-20 px-8">
  <div class="max-w-6xl mx-auto">
    <div class="grid lg:grid-cols-2 gap-12 items-start">
      <div class="sticky top-24">
        <h2 class="font-serif text-4xl font-bold text-gray-950 leading-tight mb-6">
          We believe software should make decisions easier, not meetings longer.
        </h2>
        <p class="text-lg text-gray-500">Too many tools create noise. We built ours to cut through it.</p>
      </div>
      <div class="space-y-8">
        <div class="flex gap-6 p-6 rounded-xl hover:bg-white hover:shadow-sm transition-all">
          <span class="text-sm font-mono text-orange-400">01</span>
          <div>
            <h3 class="text-lg font-semibold text-gray-950 mb-2">Clarity over features</h3>
            <p class="text-gray-500">Every feature we ship has to pass one test...</p>
          </div>
        </div>
        <!-- More numbered philosophy items -->
      </div>
    </div>
  </div>
</section>`,
      },
    ],
  },
  {
    id: 'logos',
    label: 'Logo Clouds',
    description: 'Trust-building logo bars and social proof banners.',
    blocks: [
      {
        name: 'Trust Bar Light',
        component: LogoTrustBar,
        code: `<!-- Logo Cloud: Trust Bar Light -->
<!-- Marketing principle: Subdued logos (not competing with content), "powering" verb implies scale -->
<section class="bg-white py-16 px-8">
  <div class="max-w-6xl mx-auto">
    <p class="text-center text-sm text-gray-400 font-medium mb-10">
      Powering growth at the world's most ambitious companies
    </p>
    <div class="flex flex-wrap justify-center items-center gap-12">
      <!-- Logos at 40% opacity, hover to 70% — draws eye without overwhelming -->
      <div class="flex items-center gap-2 opacity-40 hover:opacity-70 transition-opacity">
        <span class="text-lg font-semibold text-gray-400">CompanyName</span>
      </div>
    </div>
  </div>
</section>`,
      },
      {
        name: 'Trust Banner Dark',
        component: LogoBanner,
        code: `<!-- Logo Cloud: Trust Banner Dark -->
<!-- Marketing principle: Combines logo proof + review rating + specific team count in one bar -->
<section class="bg-gray-950 py-12 px-8">
  <div class="max-w-6xl mx-auto">
    <div class="flex items-center gap-8">
      <p class="text-sm text-gray-400">
        Trusted by <strong class="text-white">2,400+</strong> teams
      </p>
      <div class="w-px h-8 bg-gray-800"></div>
      <!-- Company name logos in a row -->
      <div class="flex items-center gap-10 flex-1">
        <span class="text-sm font-semibold text-gray-600 uppercase">Acme Corp</span>
        <!-- ... more logos -->
      </div>
      <!-- G2 rating for third-party credibility -->
      <div class="flex items-center gap-1">
        <!-- 5 star icons --> <span class="text-sm text-gray-400">4.9 on G2</span>
      </div>
    </div>
  </div>
</section>`,
      },
    ],
  },
]
