import Image from 'next/image'
import { Target, Eye } from 'lucide-react'

export default function MissionVision() {
  return (
    <section id="mision" className="py-24 lg:py-32 bg-stone-900 text-white overflow-hidden relative">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://picsum.photos/seed/mision2024/1600/700"
          alt="Misión y Visión background"
          fill
          className="object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900 via-stone-900/95 to-stone-900/80" />
      </div>

      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-brand-600/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-brand-400/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section title */}
        <div className="text-center mb-16">
          <span className="text-brand-400 text-sm font-semibold tracking-widest uppercase mb-4 block">
            — Nuestros Pilares
          </span>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white">
            Misión & Visión
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Misión */}
          <div className="relative bg-white/5 backdrop-blur-sm rounded-3xl p-8 lg:p-10 border border-white/10 hover:border-brand-500/40 transition-colors group">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-brand-600 flex items-center justify-center flex-shrink-0">
                <Target size={22} className="text-white" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white">Nuestra Misión</h3>
            </div>

            <p className="text-stone-300 text-base leading-relaxed mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
              tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
              veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
              commodo consequat.
            </p>
            <p className="text-stone-400 text-sm leading-relaxed">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
              dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
              proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>

            {/* Metrics */}
            <div className="mt-8 grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
              {[
                { v: '98%', l: 'Satisfacción' },
                { v: '120+', l: 'Proyectos' },
                { v: '15', l: 'Países' },
              ].map((m) => (
                <div key={m.l} className="text-center">
                  <div className="font-display text-xl font-bold text-brand-400">{m.v}</div>
                  <div className="text-xs text-stone-400 mt-0.5">{m.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Visión */}
          <div className="relative bg-white/5 backdrop-blur-sm rounded-3xl p-8 lg:p-10 border border-white/10 hover:border-brand-500/40 transition-colors group">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-brand-600 flex items-center justify-center flex-shrink-0">
                <Eye size={22} className="text-white" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white">Nuestra Visión</h3>
            </div>

            <p className="text-stone-300 text-base leading-relaxed mb-6">
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem
              accusantium doloremque laudantium, totam rem aperiam eaque ipsa quae ab
              illo inventore veritatis et quasi architecto beatae vitae dicta sunt.
            </p>
            <p className="text-stone-400 text-sm leading-relaxed">
              Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut
              fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem
              sequi nesciunt. Neque porro quisquam est qui dolorem.
            </p>

            {/* Values pills */}
            <div className="mt-8 flex flex-wrap gap-2 pt-6 border-t border-white/10">
              {['Innovación', 'Sostenibilidad', 'Impacto', 'Colaboración', 'Excelencia'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="text-xs bg-brand-600/20 text-brand-300 border border-brand-600/30 px-3 py-1.5 rounded-full"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        {/* Bottom quote */}
        <blockquote className="mt-16 text-center max-w-3xl mx-auto">
          <p className="font-display text-2xl lg:text-3xl text-stone-300 italic leading-relaxed">
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
            tempor incididunt ut labore et dolore magna aliqua."
          </p>
          <footer className="mt-4 text-brand-400 text-sm font-medium">
            — Carlos Mendoza, CEO & Fundador
          </footer>
        </blockquote>
      </div>
    </section>
  )
}
