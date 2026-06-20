import { Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-secondary-950 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              IT<span className="text-primary-400">Service</span>
            </h3>
            <p className="text-secondary-400 leading-relaxed">
              Servicii profesioniste de mentenanță IT la domiciliu. 
              Profesionalism, transparență și prețuri corecte.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-lg">Link-uri Utile</h4>
            <ul className="space-y-2 text-secondary-400">
              <li>
                <a href="#home" className="hover:text-primary-400 transition-colors">
                  Acasă
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary-400 transition-colors">
                  Servicii
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-primary-400 transition-colors">
                  Despre Noi
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-primary-400 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-lg">Contact</h4>
            <ul className="space-y-3 text-secondary-400">
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-primary-400" />
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=it.service.slobozia@gmail.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary-400 transition-colors">
                  it.service.slobozia@gmail.com
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-primary-400" />
                <span>Slobozia, România</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-800 pt-8 text-center text-secondary-500 text-sm">
          <p>&copy; {new Date().getFullYear()} ITService. Toate drepturile rezervate.</p>
        </div>
      </div>
    </footer>
  )
}
