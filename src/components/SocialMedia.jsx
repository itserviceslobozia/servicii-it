import { Facebook, Instagram } from 'lucide-react'

export default function SocialMedia() {
  const socialLinks = [
    {
      name: 'Facebook',
      icon: Facebook,
      href: 'https://www.facebook.com/profile.php?id=61591033475592',
      color: 'bg-blue-600'
    },
    {
      name: 'Instagram',
      icon: Instagram,
      href: 'https://www.instagram.com/it.service_slobozia?igsh=MTVlZnZqNG5yaDZlbw==',
      color: 'bg-gradient-to-br from-purple-600 to-pink-500'
    }
  ]

  return (
    <section className="py-16 bg-secondary-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">
            Urmărește-ne pe Social Media
          </h2>
          <p className="text-secondary-300 max-w-2xl mx-auto">
            Rămâi conectat cu noi pentru noutăți, sfaturi IT și oferte speciale
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 max-w-2xl mx-auto">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center p-6 bg-secondary-800 rounded-2xl hover:bg-secondary-700 transition-all duration-300 hover:scale-105 border border-secondary-700 hover:border-secondary-600"
            >
              <div className={`w-16 h-16 ${social.color} rounded-xl flex items-center justify-center mb-4 group-hover:shadow-lg group-hover:shadow-${social.color}/30 transition-all`}>
                <social.icon className="w-8 h-8 text-white" />
              </div>
              <span className="text-white font-semibold">{social.name}</span>
            </a>
          ))}
        </div>

      </div>
    </section>
  )
}
