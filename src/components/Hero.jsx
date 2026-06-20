import { ArrowRight, Shield, Clock, CheckCircle } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home" className="pt-16 min-h-screen flex items-center bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
              <Shield className="w-4 h-4 mr-2" />
              Servicii Profesioniste & De Încredere
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-secondary-900 leading-tight">
              Schimb Pastă Termică și{' '}
              <span className="text-primary-600">Curățare Praful</span>
            </h1>
            
            <p className="text-lg text-secondary-600 leading-relaxed">
              Servicii profesioniste de mentenanță pentru laptop-uri și PC-uri la domiciliu. 
              Schimb pastă termică de calitate și curățare completă a prafului pentru performanță optimă.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors shadow-lg shadow-primary-600/30"
              >
                Programează o vizită
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-secondary-900 font-semibold rounded-lg border-2 border-secondary-200 hover:border-primary-600 hover:text-primary-600 transition-colors"
              >
                Vezi serviciile
              </a>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-secondary-200">
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 mx-auto mb-3 bg-primary-100 rounded-full">
                  <Clock className="w-6 h-6 text-primary-600" />
                </div>
                <p className="font-semibold text-secondary-900">Rapid</p>
                <p className="text-sm text-secondary-600">Intervenție în 24h</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 mx-auto mb-3 bg-primary-100 rounded-full">
                  <CheckCircle className="w-6 h-6 text-primary-600" />
                </div>
                <p className="font-semibold text-secondary-900">Garantat</p>
                <p className="text-sm text-secondary-600">Garantie inclusă</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 mx-auto mb-3 bg-primary-100 rounded-full">
                  <Shield className="w-6 h-6 text-primary-600" />
                </div>
                <p className="font-semibold text-secondary-900">Profesional</p>
                <p className="text-sm text-secondary-600">Pastă premium</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-primary-600 rounded-3xl transform rotate-3 opacity-20"></div>
            <div className="relative bg-white rounded-3xl shadow-2xl p-8 border border-secondary-100">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center">
                    <span className="text-3xl">🌡️</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-secondary-900 text-lg">Schimb Pastă Termică</h3>
                    <p className="text-secondary-600">Pastă termică premium</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-secondary-500 to-secondary-700 rounded-2xl flex items-center justify-center">
                    <span className="text-3xl">�</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-secondary-900 text-lg">Curățare Praful</h3>
                    <p className="text-secondary-600">Curățare completă</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center">
                    <span className="text-3xl">📊</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-secondary-900 text-lg">Testare Performanță</h3>
                    <p className="text-secondary-600">Verificare temperaturi</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-secondary-500 to-secondary-700 rounded-2xl flex items-center justify-center">
                    <span className="text-3xl">🏠</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-secondary-900 text-lg">La Domiciliu</h3>
                    <p className="text-secondary-600">Confort total</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
