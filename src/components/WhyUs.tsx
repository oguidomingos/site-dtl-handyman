import { Award, Clock, Star, MapPin } from 'lucide-react'

const reasons = [
  {
    icon: Award,
    title: '10+ Years Experience',
    description: 'Over a decade of hands-on experience tackling every kind of home repair and construction challenge.',
  },
  {
    icon: Clock,
    title: 'Quick Response',
    description: 'Fast, dependable service. We show up on time and get the job done right the first time.',
  },
  {
    icon: Star,
    title: 'Quality Craftsmanship',
    description: 'Pride in every project, big or small. Meticulous attention to detail and lasting results.',
  },
  {
    icon: MapPin,
    title: 'Boston Local',
    description: 'Proudly serving the greater Boston area. We know the homes, the weather, and the building codes.',
  },
]

export default function WhyUs() {
  return (
    <section id="why-us" className="relative py-24 lg:py-32 bg-dark-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-in-up">
          <span className="text-brand-500 font-semibold text-sm uppercase tracking-widest">Why Choose Us</span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Built on Trust
          </h2>
          <p className="mt-4 text-dark-300 text-lg">
            When you hire DTL Handyman, you're getting a dedicated professional who treats your home like his own.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, i) => (
            <div
              key={reason.title}
              className={`animate-fade-in-up delay-${(i + 1) * 100} text-center p-8 bg-dark-800/50 rounded-2xl border border-dark-700/30 hover:border-brand-600/30 transition-all duration-300`}
            >
              <div className="w-16 h-16 mx-auto bg-brand-600/10 border border-brand-600/20 rounded-2xl flex items-center justify-center mb-6">
                <reason.icon className="w-8 h-8 text-brand-500" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{reason.title}</h3>
              <p className="text-dark-300 text-sm leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
