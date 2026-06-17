import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { artisanHighlights } from '../data/artisanData'
import { fetchArtisans } from '../api'

export default function Home() {
  const navigate = useNavigate()
  const [featuredArtisans, setFeaturedArtisans] = useState([])
  const [loadingArtisans, setLoadingArtisans] = useState(true)

  // Fetch featured artisans from backend
  useEffect(() => {
    const loadFeatured = async () => {
      try {
        const data = await fetchArtisans()
        // Show up to 3 top-rated artisans
        const sorted = data
          .sort((a, b) => (b.rating || 0) - (a.rating || 0))
          .slice(0, 3)
        setFeaturedArtisans(sorted)
      } catch {
        // Fallback: no featured artisans if backend is down
        setFeaturedArtisans([])
      } finally {
        setLoadingArtisans(false)
      }
    }

    loadFeatured()
  }, [])

  return (
      <div className="bg-gradient-to-br from-[#869B7E]/10 via-[#7F2020]/5 to-[#869B7E]/20 text-[#7F2020]">
        <div className="mx-auto max-w-7xl px-6 py-8">
          {/* Hero Section */}
          <section className="grid gap-12 lg:grid-cols-2 items-center mb-20">
            <div className="space-y-8">
              <div>
              <p className="text-sm uppercase tracking-wider text-[#7F2020] font-medium">Votre espace des artisans</p>
              <h1 className="mt-4 text-5xl font-bold text-[#7F2020] leading-tight">
                Découvrez des artisans qualifiés pour tous vos projets
              </h1>
              <p className="mt-6 text-lg text-[#869B7E] leading-relaxed max-w-xl">
                  SoukArtisan met en avant des professionnels fiables et expérimentés.
                  Que vous cherchiez un plombier, un électricien, un menuisier ou un peintre,
                  trouvez rapidement le bon artisan et suivez votre projet de A à Z.
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row">
                <button
                  onClick={() => navigate('/browse-artisans')}
                  className="bg-[#7F2020] hover:bg-[#7F2020]/90 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Explorer les artisans
                </button>
                <button
                  onClick={() => navigate('/login')}
                  className="border-2 border-[#7F2020] text-[#7F2020] hover:bg-[#7F2020] hover:text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300"
                >
                  Connexion / Inscription
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white rounded-3xl shadow-2xl p-8 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <img
                  src="https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=600&h=400&fit=crop&crop=center"
                  alt="Artisan au travail"
                  className="w-full h-64 object-cover rounded-2xl mb-6"
                />
                <h3 className="text-2xl font-bold text-[#7F2020] mb-2">Qualité garantie</h3>
                <p className="text-[#869B7E]">Tous nos artisans sont vérifiés et assurés pour votre tranquillité d'esprit.</p>
              </div>
            </div>
          </section>

          {/* Services Section */}
          <section className="mb-20">
            <div className="text-center mb-12">
              <p className="text-sm uppercase tracking-wider text-[#7F2020] font-medium">Nos services</p>
              <h2 className="mt-3 text-4xl font-bold text-[#7F2020]">Des métiers d'excellence</h2>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {artisanHighlights.map((item) => (
                <article key={item.id} className="bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
                  <div className="h-48 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-3xl">{item.emoji}</span>
                      <h3 className="text-xl font-bold text-[#7F2020]">{item.name}</h3>
                    </div>
                    <p className="text-[#869B7E] leading-relaxed">{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Featured Artisans — from Backend */}
          <section>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-12">
              <div>
                <p className="text-sm uppercase tracking-wider text-[#7F2020] font-medium">Artisans en vedette</p>
                <h2 className="mt-3 text-4xl font-bold text-[#7F2020]">Nos talents du moment</h2>
              </div>
              <button
                onClick={() => navigate('/browse-artisans')}
                className="bg-[#869B7E]/20 hover:bg-[#869B7E]/30 text-[#7F2020] px-6 py-3 rounded-2xl font-semibold transition-all duration-300"
              >
                Voir toutes les catégories →
              </button>
            </div>

            {loadingArtisans ? (
              <div className="text-center py-12">
                <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#869B7E] border-t-[#7F2020]"></div>
                <p className="text-[#6f5d53]">Chargement des artisans...</p>
              </div>
            ) : featuredArtisans.length === 0 ? (
              <div className="text-center py-12 bg-white/80 rounded-3xl">
                <p className="text-[#6f5d53] text-lg">Aucun artisan disponible pour le moment.</p>
                <p className="text-[#869B7E] mt-2">Inscrivez-vous comme artisan pour apparaître ici !</p>
              </div>
            ) : (
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {featuredArtisans.map((artisan) => (
                  <div key={artisan._id} className="bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
                    <div className="h-48 overflow-hidden bg-gradient-to-br from-[#7F2020]/10 to-[#869B7E]/10 flex items-center justify-center">
                      {artisan.image ? (
                        <img
                          src={artisan.image}
                          alt={artisan.name}
                          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                        />
                      ) : (
                        <span className="text-6xl">🔧</span>
                      )}
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <p className="text-xl font-bold text-[#7F2020]">{artisan.name}</p>
                          <p className="text-[#869B7E] font-medium">{artisan.profession || artisan.category || 'Artisan'}</p>
                        </div>
                        <span className="bg-[#7F2020]/10 text-[#7F2020] px-3 py-1 rounded-full text-sm font-semibold">⭐ Top</span>
                      </div>
                      <div className="space-y-2 mb-6">
                        <p className="text-[#869B7E]">Expérience : <span className="font-semibold">{artisan.experience || 'Non renseignée'}</span></p>
                        <p className="text-[#869B7E]">Note : <span className="font-semibold text-[#7F2020]">{artisan.rating || 0}/5</span></p>
                      </div>
                      <button
                        onClick={() => navigate(`/artisan/${artisan._id}`)}
                        className="w-full bg-[#7F2020] hover:bg-[#7F2020]/90 text-white py-3 rounded-2xl font-semibold transition-all duration-300"
                      >
                        Consulter
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
  )
}
