import { useNavigate } from 'react-router-dom'

export default function Footer() {
  const navigate = useNavigate()

  return (
    <footer className="border-t border-[#869B7E]/30 bg-white text-[#3e2d26]">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* About */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-[#7F2020]">À propos de nous</h3>
            <p className="text-sm text-[#6f5d53]">
              Plateforme artisanale connectant clients et artisans professionnels pour des projets réussis.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-[#7F2020]">Liens rapides</h3>
            <ul className="space-y-2 text-sm text-[#6f5d53]">
              <li>
                <button
                  onClick={() => navigate('/client-dashboard')}
                  className="transition hover:text-[#7F2020]"
                >
                  Trouver un artisan
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/artisan-dashboard')}
                  className="transition hover:text-[#7F2020]"
                >
                  Espace artisan
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/browse-artisans')}
                  className="transition hover:text-[#7F2020]"
                >
                  Parcourir les catégories
                </button>
              </li>
              <li>
                <a href="#" className="transition hover:text-[#7F2020]">
                  À propos
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-[#7F2020]">Catégories</h3>
            <ul className="space-y-2 text-sm text-[#6f5d53]">
              <li>Plombiers 🚰</li>
              <li>Électriciens 💡</li>
              <li>Menuisiers 🪵</li>
              <li>Peintres 🎨</li>
              <li>Serruriers 🔐</li>
              <li>Carrelage & Revêtements 🏗️</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-[#7F2020]">Contact</h3>
            <ul className="space-y-2 text-sm text-[#6f5d53]">
              <li>
                📧{' '}
                <a href="mailto:support@plateforme-artisanale.fr" className="transition hover:text-[#7F2020]">
                  support@artisanale.fr
                </a>
              </li>
              <li>📞 +33 1 23 45 67 89</li>
              <li>📍 Paris, France</li>
              <li className="mt-4 flex gap-3">
                <a href="#" className="text-[#7F2020] transition hover:text-[#7F2020]/80">
                  f
                </a>
                <a href="#" className="text-[#7F2020] transition hover:text-[#7F2020]/80">
                  t
                </a>
                <a href="#" className="text-[#7F2020] transition hover:text-[#7F2020]/80">
                  in
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-[#869B7E]/30 pt-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-[#6f5d53]">
              © 2026 Plateforme Artisanale. Tous droits réservés.
            </p>
            <div className="flex gap-6 text-sm text-[#6f5d53]">
              <a href="#" className="transition hover:text-[#7F2020]">
                Conditions d'utilisation
              </a>
              <a href="#" className="transition hover:text-[#7F2020]">
                Politique de confidentialité
              </a>
              <a href="#" className="transition hover:text-[#7F2020]">
                CGU
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
