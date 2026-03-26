import { Phone, ArrowRight, Award } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-dark-950">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--color-brand-600)_0%,_transparent_50%)] opacity-15" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--color-brand-800)_0%,_transparent_50%)] opacity-10" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40">
        <div className="max-w-3xl">
          <div className="animate-fade-in-up inline-flex items-center gap-2 px-4 py-2 bg-brand-600/10 border border-brand-600/20 rounded-full mb-8">
            <Award className="w-4 h-4 text-brand-500" />
            <span className="text-sm font-medium text-brand-400">Since 2016 &middot; Boston, MA</span>
          </div>

          <h1 className="animate-fade-in-up delay-100 text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1]">
            <span className="text-white">Boston's Reliable</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-600">
              Handyman Experts
            </span>
          </h1>

          <p className="animate-fade-in-up delay-200 mt-6 text-lg sm:text-xl text-dark-300 max-w-2xl leading-relaxed">
            From home repairs and renovations to carpentry, landscaping, and snow removal &mdash;
            DTL Handyman Construction Services delivers dependable craftsmanship
            for homeowners across the greater Boston area.
          </p>

          <div className="animate-fade-in-up delay-300 mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href="tel:8574178147"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-600 hover:bg-brand-500 text-white font-bold text-lg rounded-2xl transition-all duration-200 shadow-xl shadow-brand-600/30 hover:shadow-brand-500/40 hover:-translate-y-0.5"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-dark-800 hover:bg-dark-700 text-white font-semibold text-lg rounded-2xl border border-dark-600 hover:border-dark-500 transition-all duration-200 hover:-translate-y-0.5"
            >
              Our Services
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>

          <div className="animate-fade-in-up delay-400 mt-16 flex flex-wrap gap-8 text-sm text-dark-400">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-brand-500 rounded-full" />
              10+ Years Experience
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-brand-500 rounded-full" />
              Licensed & Insured
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-brand-500 rounded-full" />
              Free Estimates
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-950 to-transparent" />
    </section>
  )
}
