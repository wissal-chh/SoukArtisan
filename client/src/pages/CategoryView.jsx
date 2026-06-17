import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getCategoryById } from '../data/artisanData'
import { fetchArtisansByCategory } from '../api'

export default function CategoryView() {
  const { id } = useParams()
  const navigate = useNavigate()
  const categoryData = getCategoryById(id)
  const [artisans, setArtisans] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!categoryData) {
      setLoading(false)
      return
    }

    const loadArtisans = async () => {
      try {
        const data = await fetchArtisansByCategory(categoryData.name)
        setArtisans(data)
      } catch (err) {
        setError(err.message || 'Impossible de charger les artisans')
      } finally {
        setLoading(false)
      }
    }

    loadArtisans()
  }, [categoryData])

  if (!categoryData) {
    return (
      <div className="mx-auto max-w-7xl text-center">
        <div className="rounded-3xl border border-[#869B7E] bg-white/90 p-12 shadow-2xl shadow-[#d9c7be]/40">
          <h1 className="text-3xl font-semibold text-[#3e2d26]">Catégorie non trouvée</h1>
          <p className="mt-3 text-[#6f5d53]">Cette catégorie n'existe pas ou a été déplacée.</p>
          <button
            onClick={() => navigate('/browse-artisans')}
            className="mt-6 rounded-2xl bg-[#7F2020] px-6 py-3 text-white transition hover:bg-[#a12a2a]"
          >
            Retour aux catégories
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="text-5xl">{categoryData.emoji}</div>
          <div>
            <h1 className="text-4xl font-semibold text-[#3e2d26]">{categoryData.name}</h1>
            <p className="mt-2 text-[#6f5d53]">{categoryData.description}</p>
          </div>
        </div>
        <button
          onClick={() => navigate('/browse-artisans')}
          className="rounded-2xl bg-[#f8f0eb] px-4 py-2 text-sm text-[#3e2d26] transition hover:bg-[#e8d4cd]"
        >
          ← Retour
        </button>
      </div>

      {loading ? (
        <div className="rounded-3xl border border-[#869B7E] bg-white/90 p-8 text-center shadow-2xl shadow-[#d9c7be]/40">
          <p className="text-[#6f5d53]">Chargement des artisans...</p>
        </div>
      ) : error ? (
        <div className="rounded-3xl border border-[#869B7E] bg-white/90 p-8 text-center shadow-2xl shadow-[#d9c7be]/40">
          <p className="text-rose-500">{error}</p>
        </div>
      ) : artisans.length === 0 ? (
        <div className="rounded-3xl border border-[#869B7E] bg-white/90 p-8 text-center shadow-2xl shadow-[#d9c7be]/40">
          <p className="text-[#6f5d53]">Aucun artisan disponible pour cette catégorie.</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2">
          {artisans.map((artisan) => (
            <div
              key={artisan._id || artisan.id}
              className="rounded-3xl border border-[#869B7E] bg-white/90 p-6 shadow-2xl shadow-[#d9c7be]/40 transition hover:border-[#869B7E]/40"
            >
              <div className="flex items-start justify-between mb-4 gap-4">
                <div>
                  <h2 className="text-2xl font-semibold text-[#3e2d26]">{artisan.name}</h2>
                  <p className="text-[#7F2020]">{artisan.profession || artisan.category}</p>
                </div>
                <div className="text-right">
                  <div className="text-yellow-400 text-lg">⭐ {artisan.rating || 0}</div>
                  <div className="text-sm text-[#6f5d53]">{artisan.projects || 0} projets</div>
                </div>
              </div>

              <div className="mb-4 flex flex-wrap gap-4 text-sm text-[#6f5d53]">
                <div>📅 {artisan.experience || 'Expérience non renseignée'}</div>
                <div>📍 {artisan.zone || 'Zone non renseignée'}</div>
              </div>

              <p className="text-[#6f5d53] mb-4">{artisan.description || artisan.bio || 'Aucune description disponible.'}</p>

              <div className="mb-4">
                <p className="font-semibold text-[#3e2d26] mb-2">Services:</p>
                <div className="flex flex-wrap gap-2">
                  {(artisan.services || []).slice(0, 4).map((service, index) => (
                    <span key={index} className="rounded-full bg-[#7F2020]/10 px-3 py-1 text-xs text-[#7F2020]">
                      {service}
                    </span>
                  ))}
                  {(artisan.services || []).length === 0 && (
                    <span className="rounded-full bg-[#7F2020]/10 px-3 py-1 text-xs text-[#7F2020]">
                      Aucun service renseigné
                    </span>
                  )}
                </div>
              </div>

              <div className="mb-4 rounded-2xl bg-[#f8f0eb] p-3">
                <p className="text-[#7F2020] font-semibold">{artisan.price || 'Tarif sur demande'}</p>
              </div>

              <div className="flex gap-2 flex-col sm:flex-row">
                <button
                  onClick={() => navigate(`/artisan/${artisan._id || artisan.id}`)}
                  className="flex-1 rounded-2xl bg-[#7F2020] px-4 py-2 font-semibold text-white transition hover:bg-[#a12a2a]"
                >
                  Voir le profil
                </button>
                <button className="flex-1 rounded-2xl border border-[#869B7E] px-4 py-2 font-semibold text-[#7F2020] transition hover:border-[#869B7E]/70">
                  Demander un devis
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

