import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'

const projects = [
  {
    id: 1,
    seed: 'proj1studio',
    category: 'Branding',
    title: 'Renova Studio',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    tags: ['Identidad', 'Web', 'Motion'],
  },
  {
    id: 2,
    seed: 'proj2arch',
    category: 'Arquitectura Digital',
    title: 'Habitat 360',
    desc: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    tags: ['UX/UI', 'App', 'Research'],
  },
  {
    id: 3,
    seed: 'proj3food',
    category: 'E-commerce',
    title: 'Orgánica Market',
    desc: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    tags: ['Tienda', 'Branding', 'SEO'],
  },
  {
    id: 4,
    seed: 'proj4tech',
    category: 'SaaS',
    title: 'FlowMetrics',
    desc: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    tags: ['Dashboard', 'Data', 'React'],
  },
  {
    id: 5,
    seed: 'proj5fashion',
    category: 'Moda',
    title: 'Velour Collection',
    desc: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium totam rem.',
    tags: ['Fotografía', 'Web', 'Lookbook'],
  },
  {
    id: 6,
    seed: 'proj6health',
    category: 'Salud',
    title: 'MediCare Plus',
    desc: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores.',
    tags: ['App Móvil', 'UX', 'Accesibilidad'],
  },
]

export default function Projects() {
  return (
    <section id="proyectos" className="py-24 lg:py-32 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="text-brand-600 text-sm font-semibold tracking-widest uppercase mb-4 block">
              — Proyectos
            </span>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-stone-900">
              Nuestro trabajo
            </h2>
          </div>
          <p className="text-stone-500 max-w-sm leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque
            vehicula nisi vitae urna tempus incididunt.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <article
              key={project.id}
              className="project-card bg-white rounded-3xl overflow-hidden border border-stone-100 group"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={`https://picsum.photos/seed/${project.seed}/600/400`}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight size={14} className="text-stone-800" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="text-brand-600 text-xs font-semibold uppercase tracking-wider">
                  {project.category}
                </span>
                <h3 className="font-display font-bold text-stone-900 text-xl mt-1 mb-2">
                  {project.title}
                </h3>
                <p className="text-stone-500 text-sm leading-relaxed mb-4">
                  {project.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-stone-100 text-stone-600 px-2.5 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 border-2 border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-white font-medium px-8 py-3 rounded-full transition-colors"
          >
            Ver todos los proyectos
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
