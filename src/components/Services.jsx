import { Thermometer, Wind, Cpu, ArrowRight } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: Thermometer,
      title: 'Schimb Pastă Termică',
      description: 'Înlocuirea pastei termice vechi cu pastă termică premium de calitate superioară pentru CPU și GPU. Reducem temperaturile și îmbunătățim performanța sistemului.',
      features: ['Pastă termică premium', 'Aplicare profesională', 'Garantie 6 luni']
    },
    {
      icon: Wind,
      title: 'Curățare Praful',
      description: 'Curățare completă și profesională a prafului din laptop-uri și PC-uri. Eliminăm praful din ventilatoare, radiator și toate componentele interne.',
      features: ['Curățare completă', 'Aer comprimat', 'Verificare ventilatoare']
    },
    {
      icon: Cpu,
      title: 'Testare Performanță',
      description: 'Verificarea temperaturilor înainte și după intervenție pentru a confirma eficiența serviciilor. Monitorizare completă a sistemului.',
      features: ['Test temperaturi', 'Monitorizare', 'Raport performanță']
    }
  ]

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary-900 mb-4">
            Serviciile Noastre
          </h2>
          <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
            Servicii specializate de mentenanță pentru laptop-uri și PC-uri la domiciliu
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-secondary-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 border border-secondary-100 hover:border-primary-200"
            >
              <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors">
                <service.icon className="w-7 h-7 text-primary-600 group-hover:text-white transition-colors" />
              </div>
              
              <h3 className="text-xl font-bold text-secondary-900 mb-3">
                {service.title}
              </h3>
              
              <p className="text-secondary-600 mb-6 leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-2 mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-secondary-700">
                    <div className="w-1.5 h-1.5 bg-primary-600 rounded-full mr-2"></div>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700 group-hover:translate-x-2 transition-transform"
              >
                Solicită serviciu
                <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
