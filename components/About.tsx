import Image from 'next/image'
import { Users, Award, Globe, TrendingUp } from 'lucide-react'

const values = [
  {
    icon: Users,
    title: 'Equipo Humano',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.',
  },
  {
    icon: Award,
    title: 'Excelencia',
    desc: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.',
  },
  {
    icon: Globe,
    title: 'Visión Global',
    desc: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
  },
  {
    icon: TrendingUp,
    title: 'Resultados',
    desc: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim.',
  },
]

export default function About() {
  return (
    <section id="nosotros" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left text */}
          <div>
            <span className="text-brand-600 text-sm font-semibold tracking-widest uppercase mb-4 block">
              — Nosotros
            </span>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-stone-900 leading-tight mb-6 line-accent">
              Somos un estudio con propósito
            </h2>
            <p className="text-stone-500 text-base leading-relaxed mb-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
              tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
              veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
              commodo consequat.
            </p>
            <p className="text-stone-500 text-base leading-relaxed mb-8">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
              dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
              proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
            <div className="flex items-center gap-4">
              <div className="flex -space-x-2">
                {[10, 20, 30, 40].map((seed) => (
                  <div
                    key={seed}
                    className="w-10 h-10 rounded-full border-2 border-white overflow-hidden"
                  >
                    <Image
                      src={`https://picsum.photos/seed/team${seed}/80/80`}
                      alt="Team member"
                      width={40} height={40}
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
              <span className="text-sm text-stone-500">
                +25 profesionales especializados
              </span>
            </div>
          </div>

          {/* Right image */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden h-96">
              <Image
                src="https://picsum.photos/seed/about2024/700/500"
                alt="Equipo Trazzo"
                width={700} height={500}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 border border-stone-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center">
                  <Award size={18} className="text-brand-600" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-stone-900">Premio Nacional</div>
                  <div className="text-xs text-stone-400">Mejor agencia 2023</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Values grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v) => (
            <div
              key={v.title}
              className="bg-stone-50 rounded-2xl p-6 border border-stone-100 hover:border-brand-200 hover:bg-brand-50/30 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center mb-4">
                <v.icon size={18} className="text-brand-600" />
              </div>
              <h3 className="font-display font-semibold text-stone-900 mb-2">{v.title}</h3>
              <p className="text-stone-500 text-sm leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
