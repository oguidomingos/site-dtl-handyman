import { Phone, ArrowRight } from 'lucide-react'

export default function CTA() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-brand-700 via-brand-600 to-brand-700" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,0,0,0)_0%,_rgba(0,0,0,0.3)_100%)]" />
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.2) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="animate-fade-in-up text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
          Ready to Get Started?
        </h2>
        <p className="animate-fade-in-up delay-100 mt-6 text-xl text-white/80 max-w-2xl mx-auto">
          Get a free estimate from Boston's dependable handyman. Call Dylan today or send us a message.
        </p>
        <div className="animate-fade-in-up delay-200 mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:8574178147"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white hover:bg-gray-100 text-brand-700 font-bold text-lg rounded-2xl transition-all duration-200 shadow-xl hover:-translate-y-0.5"
          >
            <Phone className="w-5 h-5" />
            (857) 417-8147
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold text-lg rounded-2xl border border-white/20 hover:border-white/40 transition-all duration-200 backdrop-blur-sm hover:-translate-y-0.5"
          >
            Send a Message
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  )
}
