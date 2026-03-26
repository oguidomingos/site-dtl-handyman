import { Phone, Mail, MapPin, Clock } from 'lucide-react'

const contactInfo = [
  {
    icon: Phone,
    label: 'Phone',
    value: '(857) 417-8147',
    href: 'tel:8574178147',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'landrydylan86@gmail.com',
    href: 'mailto:landrydylan86@gmail.com',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Boston, MA',
    href: 'https://maps.google.com/?q=Boston+MA',
  },
  {
    icon: Clock,
    label: 'Hours',
    value: 'Mon\u2013Sat: 7AM\u20136PM',
    href: undefined,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="animate-slide-left">
            <span className="text-brand-500 font-semibold text-sm uppercase tracking-widest">Contact Us</span>
            <h2 className="mt-4 text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
              Get in Touch
            </h2>
            <p className="mt-6 text-dark-300 text-lg leading-relaxed">
              Have a project in mind? Reach out for a free estimate. We're happy to discuss your
              needs and provide honest, upfront pricing.
            </p>

            <div className="mt-10 space-y-6">
              {contactInfo.map((info) => (
                <div key={info.label} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-600/10 border border-brand-600/20 rounded-xl flex items-center justify-center shrink-0">
                    <info.icon className="w-5 h-5 text-brand-500" />
                  </div>
                  <div>
                    <p className="text-dark-400 text-sm font-medium">{info.label}</p>
                    {info.href ? (
                      <a href={info.href} className="text-white font-semibold hover:text-brand-400 transition-colors">
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-white font-semibold">{info.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="animate-slide-right">
            <form
              className="p-8 bg-dark-900 rounded-2xl border border-dark-700/50 space-y-6"
              onSubmit={(e) => {
                e.preventDefault()
                window.location.href = 'mailto:landrydylan86@gmail.com?subject=Project%20Inquiry%20from%20Website'
              }}
            >
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-dark-200 mb-2">Name</label>
                <input
                  type="text"
                  id="name"
                  placeholder="Your full name"
                  className="w-full px-4 py-3 bg-dark-800 border border-dark-600 rounded-xl text-white placeholder:text-dark-500 focus:outline-none focus:border-brand-600 focus:ring-1 focus:ring-brand-600 transition-colors"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-dark-200 mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 bg-dark-800 border border-dark-600 rounded-xl text-white placeholder:text-dark-500 focus:outline-none focus:border-brand-600 focus:ring-1 focus:ring-brand-600 transition-colors"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-dark-200 mb-2">Phone</label>
                <input
                  type="tel"
                  id="phone"
                  placeholder="(857) 555-0000"
                  className="w-full px-4 py-3 bg-dark-800 border border-dark-600 rounded-xl text-white placeholder:text-dark-500 focus:outline-none focus:border-brand-600 focus:ring-1 focus:ring-brand-600 transition-colors"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-dark-200 mb-2">Project Details</label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Tell us about your project..."
                  className="w-full px-4 py-3 bg-dark-800 border border-dark-600 rounded-xl text-white placeholder:text-dark-500 focus:outline-none focus:border-brand-600 focus:ring-1 focus:ring-brand-600 transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-brand-600 hover:bg-brand-500 text-white font-bold text-lg rounded-xl transition-all duration-200 shadow-lg shadow-brand-600/25 hover:shadow-brand-500/40"
              >
                Send Message
              </button>
              <p className="text-center text-dark-500 text-xs">
                We'll get back to you within 24 hours.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
