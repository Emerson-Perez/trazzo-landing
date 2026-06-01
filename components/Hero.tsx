import { ArrowDown, Sparkles } from 'lucide-react'
import Image from 'next/image'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden bg-stone-50"
    >
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://picsum.photos/seed/hero2024/1600/900"
          alt="Hero background"
          fill
          className="object-cover opacity-10"
          priority
        />
        {/* Gradient mesh */}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-50/80 via-stone-50/60 to-white/80" />
      </div>

      {/* Decorative circle */}
      <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-brand-100/50 blur-3xl pointer-events-none" />
      <div className="absolute bottom-40 left-0 w-48 h-48 rounded-full bg-brand-200/30 blur-2xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 bg-brand-100 text-brand-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
              <Sparkles size={12} />
              Estudio de Diseño & Estrategia Digital
            </span>

            <h1 className="font-display text-5xl lg:text-7xl font-bold text-stone-900 leading-[1.05] tracking-tight mb-6">
              Creamos{' '}
              <span className="text-brand-600 italic">experiencias</span>
              <br />
              que perduran
            </h1>

            <p className="text-stone-500 text-lg leading-relaxed mb-8 max-w-lg">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque
              vehicula nisi vitae urna tempus, vel dictum felis suscipit.
              Transformamos ideas en soluciones digitales memorables.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#proyectos"
                className="inline-flex items-center gap-2 bg-stone-900 hover:bg-stone-800 text-white font-medium px-6 py-3 rounded-full transition-colors"
              >
                Ver proyectos
              </a>
              <a
                href="#nosotros"
                className="inline-flex items-center gap-2 border border-stone-300 hover:border-stone-500 text-stone-700 font-medium px-6 py-3 rounded-full transition-colors"
              >
                Conócenos
              </a>
            </div>

            {/* Stats */}
            <div className="mt-12 flex gap-8">
              {[
                { value: '120+', label: 'Proyectos' },
                { value: '8 años', label: 'Experiencia' },
                { value: '40+', label: 'Clientes' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-2xl font-bold text-stone-900">{stat.value}</div>
                  <div className="text-xs text-stone-500 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right image collage */}
          <div className="hidden lg:grid grid-cols-2 gap-4 animate-fade-in">
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden h-48">
                <Image
                  src="https://picsum.photos/seed/hero1/400/300"
                  alt="Proyecto destacado"
                  width={400} height={300}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="rounded-2xl overflow-hidden h-64">
                <Image
                  src="https://picsum.photos/seed/hero3/400/380"
                  alt="Proyecto creativo"
                  width={400} height={380}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
            <div className="space-y-4 mt-8">
              <div className="rounded-2xl overflow-hidden h-64">
                <Image
                  src="https://picsum.photos/seed/hero4/400/380"
                  alt="Diseño innovador"
                  width={400} height={380}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="rounded-2xl overflow-hidden h-48">
                <Image
                  src="https://picsum.photos/seed/hero5/400/300"
                  alt="Experiencia digital"
                  width={400} height={300}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#nosotros"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-stone-400 hover:text-brand-600 transition-colors animate-bounce"
      >
        <span className="text-xs font-medium">Scroll</span>
        <ArrowDown size={16} />
      </a>
    </section>
  )
}
