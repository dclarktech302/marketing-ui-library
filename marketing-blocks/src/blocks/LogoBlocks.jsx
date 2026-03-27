export function LogoTrustBar() {
  const logos = [
    { name: 'Stripe', letter: 'S' },
    { name: 'Vercel', letter: 'V' },
    { name: 'Linear', letter: 'L' },
    { name: 'Notion', letter: 'N' },
    { name: 'Figma', letter: 'F' },
    { name: 'Loom', letter: 'L' },
    { name: 'Retool', letter: 'R' },
    { name: 'Runway', letter: 'R' },
  ]

  return (
    <section className="bg-white py-16 px-8">
      <div className="max-w-6xl mx-auto">
        <p className="text-center text-sm text-gray-400 font-medium mb-10">
          Powering growth at the world's most ambitious companies
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6">
          {logos.map((logo, i) => (
            <div key={i} className="flex items-center gap-2 opacity-40 hover:opacity-70 transition-opacity">
              <div className="w-8 h-8 rounded bg-gray-200 flex items-center justify-center text-sm font-bold text-gray-500">
                {logo.letter}
              </div>
              <span className="text-lg font-semibold text-gray-400 tracking-tight">{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function LogoBanner() {
  return (
    <section className="bg-gray-950 py-12 px-8 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-8">
          <div className="shrink-0">
            <p className="text-sm font-medium text-gray-400 whitespace-nowrap">
              Trusted by <span className="text-white font-semibold">2,400+</span> teams
            </p>
          </div>
          <div className="w-px h-8 bg-gray-800 hidden lg:block" />
          <div className="flex flex-wrap justify-center lg:justify-start items-center gap-x-10 gap-y-4 flex-1">
            {['Acme Corp', 'Globex', 'Initech', 'Hooli', 'Pied Piper', 'Aviato'].map((name, i) => (
              <span key={i} className="text-sm font-semibold text-gray-600 tracking-wide uppercase hover:text-gray-400 transition-colors">
                {name}
              </span>
            ))}
          </div>
          <div className="shrink-0">
            <div className="flex items-center gap-1">
              {Array(5).fill(0).map((_, i) => (
                <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
              <span className="ml-2 text-sm text-gray-400">4.9 on G2</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
