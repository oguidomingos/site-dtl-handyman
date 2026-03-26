import { CheckCircle } from 'lucide-react'

const highlights = [
  'Operating since 2016',
  'Full-service home repairs',
  'Renovations & carpentry',
  'Landscaping & tree work',
  'Licensed & fully insured',
  'Free project estimates',
]

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="animate-slide-left relative">
            <div className="aspect-square max-w-md mx-auto lg:mx-0 bg-dark-900 rounded-3xl border border-dark-700/50 overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-600/20 to-transparent" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-10 text-center">
                <div className="w-24 h-24 bg-brand-600/20 border border-brand-600/30 rounded-full flex items-center justify-center mb-6">
                  <span className="text-4xl font-extrabold text-brand-500">DL</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">Dylan Landry</h3>
                <p className="text-brand-400 font-medium">Owner & Lead Contractor</p>
                <p className="text-dark-400 text-sm mt-2">DTL Handyman Construction Services</p>
              </div>
              <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-brand-600/30 rounded-tl-xl" />
              <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-brand-600/30 rounded-br-xl" />
            </div>
          </div>

          <div className="animate-slide-right">
            <span className="text-brand-500 font-semibold text-sm uppercase tracking-widest">About Us</span>
            <h2 className="mt-4 text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
              Meet the Expert
            </h2>
            <p className="mt-6 text-dark-300 text-lg leading-relaxed">
              DTL Handyman Construction Services is led by <strong className="text-white">Dylan Landry</strong>,
              a Boston-based contractor with over a decade of experience in home repairs, renovations,
              carpentry, and outdoor services. Dylan's hands-on approach and commitment to quality
              mean your project is done right &mdash; the first time.
            </p>
            <p className="mt-4 text-dark-300 text-lg leading-relaxed">
              From a quick drywall patch to a full kitchen renovation, DTL brings the same level of
              professionalism, honesty, and craftsmanship to every job across Boston and beyond.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-brand-500 shrink-0" />
                  <span className="text-dark-200 text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
