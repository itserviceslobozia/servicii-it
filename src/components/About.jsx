import { Award, Users, Clock, HeartHandshake } from 'lucide-react'

export default function About() {
  const values = [
    {
      icon: Award,
      title: 'Profesionalism',
      description: 'Tehnici specializați în mentenanță hardware și aplicare pastă termică'
    },
    {
      icon: HeartHandshake,
      title: 'Transparență',
      description: 'Prețuri clare, fără costuri ascunse și comunicare onestă'
    },
    {
      icon: Clock,
      title: 'Rapiditate',
      description: 'Intervenție promptă la domiciliu, fără așteptare lungă'
    },
    {
      icon: Users,
      title: 'Orientare spre Client',
      description: 'Servicii personalizate adaptate tipului de dispozitiv'
    }
  ]

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-secondary-50 to-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-secondary-900 mb-4">
                De Ce să Ne Alegi?
              </h2>
              <p className="text-lg text-secondary-600 leading-relaxed">
                Specializați în servicii de mentenanță pentru laptop-uri și PC-uri, ne concentrăm pe 
                schimbul pastei termice și curățarea prafului pentru a prelungi viața dispozitivelor tale 
                și a îmbunătăți performanța. Credem în munca dreaptă și în relațiile de lungă durată cu clienții noștri.
              </p>
            </div>

            <div className="space-y-6">
              {values.map((value, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <value.icon className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-secondary-900 mb-1">{value.title}</h3>
                    <p className="text-secondary-600">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-400 to-primary-600 rounded-3xl transform -rotate-2 opacity-10"></div>
            <div className="relative bg-white rounded-3xl shadow-xl p-8 border border-secondary-100">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-6 bg-secondary-50 rounded-2xl">
                  <div className="text-4xl font-bold text-primary-600 mb-2">500+</div>
                  <p className="text-secondary-600 font-medium">Dispozitive Servite</p>
                </div>
                <div className="text-center p-6 bg-secondary-50 rounded-2xl">
                  <div className="text-4xl font-bold text-primary-600 mb-2">100%</div>
                  <p className="text-secondary-600 font-medium">Satisfacție</p>
                </div>
                <div className="text-center p-6 bg-secondary-50 rounded-2xl">
                  <div className="text-4xl font-bold text-primary-600 mb-2">15°C</div>
                  <p className="text-secondary-600 font-medium">Reducere Temp.</p>
                </div>
                <div className="text-center p-6 bg-secondary-50 rounded-2xl">
                  <div className="text-4xl font-bold text-primary-600 mb-2">6Luni</div>
                  <p className="text-secondary-600 font-medium">Garantie</p>
                </div>
              </div>

              <div className="mt-8 p-6 bg-primary-50 rounded-2xl border border-primary-100">
                <p className="text-secondary-700 italic text-center">
                  "Munca dreaptă și onestă este fundația succesului nostru. 
                  Fiecare client este tratat cu respect și profesionalism."
                </p>
                <p className="text-primary-600 font-semibold text-center mt-3">
                  — Echipa ITService
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
