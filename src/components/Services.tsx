import { Wrench, HardHat, Hammer, SquareStack, Droplets, Trees, TreePine, Snowflake } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface Service {
  icon: LucideIcon
  title: string
  description: string
}

const services: Service[] = [
  {
    icon: Wrench,
    title: 'Home Repairs',
    description: 'From leaky faucets to broken fixtures, we handle all general home repairs quickly and affordably. No job is too small.',
  },
  {
    icon: HardHat,
    title: 'Renovations',
    description: 'Kitchen updates, bathroom remodels, basement finishing, and more. Transform your living space with quality craftsmanship.',
  },
  {
    icon: Hammer,
    title: 'Carpentry',
    description: 'Custom shelving, trim work, framing, deck builds, and wood repairs. Precision carpentry for every project.',
  },
  {
    icon: SquareStack,
    title: 'Drywall',
    description: 'Drywall installation, patching, mudding, taping, and finishing. Clean, smooth walls and ceilings every time.',
  },
  {
    icon: Droplets,
    title: 'Light Plumbing',
    description: 'Faucet installs, toilet repairs, drain clearing, and pipe fixes. Fast, reliable plumbing solutions for your home.',
  },
  {
    icon: Trees,
    title: 'Landscaping',
    description: 'Lawn care, garden beds, mulching, hardscaping, and outdoor beautification. Boost your curb appeal year-round.',
  },
  {
    icon: TreePine,
    title: 'Tree Work',
    description: 'Tree trimming, pruning, removal, and stump grinding. Keep your property safe and looking its best.',
  },
  {
    icon: Snowflake,
    title: 'Snow Removal',
    description: 'Residential and commercial snow plowing, shoveling, and de-icing. Reliable winter service when you need it most.',
  },
]

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-in-up">
          <span className="text-brand-500 font-semibold text-sm uppercase tracking-widest">What We Do</span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Our Services
          </h2>
          <p className="mt-4 text-dark-300 text-lg">
            Comprehensive handyman and construction services for homes and businesses throughout Boston and the surrounding area.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`animate-fade-in-up delay-${(i % 4 + 1) * 100} group relative p-8 bg-dark-900 rounded-2xl border border-dark-700/50 hover:border-brand-600/50 transition-all duration-300 hover:-translate-y-1`}
            >
              <div className="w-14 h-14 bg-brand-600/10 border border-brand-600/20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-600/20 transition-colors">
                <service.icon className="w-7 h-7 text-brand-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-dark-300 leading-relaxed text-sm">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
