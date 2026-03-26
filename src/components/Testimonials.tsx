import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah M.',
    location: 'South Boston',
    text: 'Dylan renovated our kitchen and the results are incredible. He was on time every day, kept the workspace clean, and the craftsmanship speaks for itself. Highly recommend DTL for any home project.',
    rating: 5,
  },
  {
    name: 'James P.',
    location: 'Dorchester',
    text: 'Had a bunch of drywall repairs and carpentry work that I\'d been putting off for months. Dylan knocked it all out in two days. Fair pricing, great quality, and super professional.',
    rating: 5,
  },
  {
    name: 'Karen L.',
    location: 'Brighton',
    text: 'DTL handled our landscaping and tree trimming last fall, then came back for snow removal all winter. Reliable, responsive, and always does a thorough job. Our go-to handyman now.',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 lg:py-32 bg-dark-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-in-up">
          <span className="text-brand-500 font-semibold text-sm uppercase tracking-widest">Testimonials</span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            What Clients Say
          </h2>
          <p className="mt-4 text-dark-300 text-lg">
            Hear from Boston homeowners who trust DTL Handyman Construction Services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`animate-fade-in-up delay-${(i + 1) * 100} relative p-8 bg-dark-800/50 rounded-2xl border border-dark-700/30 hover:border-brand-600/30 transition-all duration-300`}
            >
              <Quote className="w-10 h-10 text-brand-600/20 mb-4" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-brand-500 fill-brand-500" />
                ))}
              </div>
              <p className="text-dark-200 leading-relaxed mb-6">&ldquo;{t.text}&rdquo;</p>
              <div>
                <p className="text-white font-semibold">{t.name}</p>
                <p className="text-dark-400 text-sm">{t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
