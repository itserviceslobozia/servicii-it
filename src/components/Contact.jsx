import { Mail, MapPin, Send } from 'lucide-react'
import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Mulțumim pentru mesaj! Vă vom contacta în curând.')
    setFormData({ name: '', email: '', service: '', message: '' })
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary-900 mb-4">
            Contactează-ne
          </h2>
          <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
            Contactează-ne pentru a programa o vizită de schimb pastă termică sau curățare praful la domiciliu.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-secondary-900 mb-6">
                Informații de Contact
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                    <Mail className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-secondary-900">Email</p>
                    <a href="https://mail.google.com/mail/?view=cm&fs=1&to=it.service.slobozia@gmail.com" target="_blank" rel="noopener noreferrer" className="text-secondary-600 hover:text-primary-600 transition-colors">
                      it.service.slobozia@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-secondary-900">Locație</p>
                    <p className="text-secondary-600">Slobozia, România</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-secondary-50 rounded-2xl p-6 border border-secondary-100">
              <h4 className="font-bold text-secondary-900 mb-4">Program de Lucru</h4>
              <div className="space-y-2 text-secondary-600">
                <div className="flex justify-between">
                  <span>Luni - Vineri</span>
                  <span className="font-medium">09:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Sâmbătă</span>
                  <span className="font-medium">10:00 - 14:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Duminică</span>
                  <span className="font-medium text-red-600">Închis</span>
                </div>
              </div>
              <p className="text-sm text-secondary-500 mt-4">
                * Pentru urgențe, suntem disponibili non-stop
              </p>
            </div>
          </div>

          <div className="bg-secondary-50 rounded-2xl p-8 border border-secondary-100">
            <h3 className="text-2xl font-bold text-secondary-900 mb-6">
              Trimite-ne un Mesaj
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-secondary-700 mb-2">
                  Nume Complet
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-secondary-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                  placeholder="Ion Popescu"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-secondary-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-secondary-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                  placeholder="email@exemplu.ro"
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-medium text-secondary-700 mb-2">
                  Serviciu Dorit
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-secondary-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                >
                  <option value="">Selectează un serviciu</option>
                  <option value="pasta-termica">Schimb Pastă Termică</option>
                  <option value="curatare-praf">Curățare Praful</option>
                  <option value="ambele">Ambele Servicii</option>
                  <option value="intrebari">Întrebări Generale</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-secondary-700 mb-2">
                  Mesaj
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-secondary-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors resize-none"
                  placeholder="Descrie tipul de dispozitiv (laptop/PC) și orice detalii relevante..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center px-8 py-4 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors shadow-lg shadow-primary-600/30"
              >
                Trimite Mesajul
                <Send className="ml-2 w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
