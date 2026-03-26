import { Hammer } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-dark-900 border-t border-dark-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-brand-600 rounded-xl flex items-center justify-center">
              <Hammer className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="text-lg font-bold text-white">DTL</span>
              <span className="text-brand-500 font-extrabold ml-1">Handyman</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-dark-400">
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#why-us" className="hover:text-white transition-colors">Why Us</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>

          <p className="text-dark-500 text-sm">
            &copy; {new Date().getFullYear()} DTL Handyman Construction Services
          </p>
        </div>
      </div>
    </footer>
  )
}
