import { useState, useRef } from 'react'
import { CATEGORIES } from './data/categories'
import Sidebar from './components/Sidebar'
import BlockPreview from './components/BlockPreview'

function App() {
  const [activeCategory, setActiveCategory] = useState('hero')
  const mainRef = useRef(null)

  const category = CATEGORIES.find(c => c.id === activeCategory)

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        categories={CATEGORIES}
        active={activeCategory}
        onSelect={(id) => {
          setActiveCategory(id)
          if (mainRef.current) mainRef.current.scrollTop = 0
        }}
      />

      <main ref={mainRef} className="flex-1 overflow-y-auto">
        <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-surface)]/80 backdrop-blur-xl">
          <div className="flex items-center justify-between px-8 py-4">
            <div>
              <h1 className="text-lg font-semibold tracking-tight">{category?.label}</h1>
              <p className="text-sm text-[var(--color-text-secondary)]">{category?.description}</p>
            </div>
            <span className="rounded-full bg-[var(--color-brand-soft)] px-3 py-1 text-xs font-medium text-[var(--color-brand)]">
              {category?.blocks.length} block{category?.blocks.length !== 1 ? 's' : ''}
            </span>
          </div>
        </header>

        <div className="p-8 space-y-12">
          {category?.blocks.map((block, i) => (
            <BlockPreview key={`${activeCategory}-${i}`} block={block} index={i} />
          ))}
        </div>
      </main>
    </div>
  )
}

export default App
