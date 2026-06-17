import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { fetchArtisanById } from '../api'

export default function ArtisanProfile() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [artisan, setArtisan] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadArtisan = async () => {
      try {
        const data = await fetchArtisanById(id)
        setArtisan(data)
      } catch (err) {
        setError(err.message || 'Impossible de charger l’artisan')
      } finally {
        setLoading(false)
      }
    }

    loadArtisan()
  }, [id])

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl text-center py-24">
        <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#869B7E] border-t-[#7F2020]"></div>
        <p className="text-lg text-[#6f5d53]">Chargement de l'artisan...</p>
      </div>
    )
  }

  if (error || !artisan) {
    return (
      <div className="mx-auto max-w-4xl text-center">
        <div className="rounded-3xl border border-[#869B7E] bg-white/90 p-12 shadow-2xl shadow-[#d9c7be]/40">
          <h1 className="text-3xl font-semibold text-[#3e2d26]">Artisan non trouvé</h1>
          <p className="mt-3 text-[#6f5d53]">{error || "Cette fiche n'existe pas encore ou a été supprimée."}</p>
          <button
            onClick={() => navigate('/browse-artisans')}
            className="mt-6 rounded-2xl bg-[#7F2020] px-6 py-3 text-white transition hover:bg-[#a12a2a]"
          >
            Retour aux artisans
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl">
      <button
        onClick={() => navigate('/browse-artisans')}
        className="mb-6 rounded-2xl bg-[#f8f0eb] px-4 py-2 text-sm text-[#3e2d26] transition hover:bg-[#e8d4cd]"
      >
        ← Retour aux artisans
      </button>

      <div className="mb-8 rounded-3xl border border-[#869B7E] bg-white/90 p-8 shadow-2xl shadow-[#d9c7be]/40">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          <div className="h-32 w-32 flex-shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-[#7F2020]/10 to-[#869B7E]/10 flex items-center justify-center text-6xl shadow-inner">
            {artisan.image ? (
              <img src={artisan.image} alt={artisan.name} className="h-full w-full object-cover" />
            ) : '🔧'}
          </div>
          <div className="flex-1">
            <h1 className="text-4xl font-semibold text-[#3e2d26]">{artisan.name}</h1>
            <p className="mt-2 text-2xl text-[#7F2020]">{artisan.profession || artisan.category || 'Artisan'}</p>
            <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2">
                <span className="text-2xl">⭐</span>
                <span className="text-lg text-[#6f5d53]">{artisan.rating || 0} ({artisan.projects || 0} projets)</span>
              </div>
              <div className="text-lg text-[#6f5d53]">{artisan.price || 'Tarif sur demande'}</div>
            </div>
          </div>
          <button className="rounded-2xl bg-[#7F2020] px-6 py-3 font-semibold text-white transition hover:bg-[#a12a2a] shadow-lg shadow-[#7F2020]/20">
            Demander une mission
          </button>
        </div>
      </div>

      <div className="space-y-8">
        <div className="rounded-3xl border border-[#869B7E] bg-[#f8f0eb] p-6 shadow-2xl shadow-[#d9c7be]/40">
          <h2 className="text-2xl font-semibold text-[#3e2d26] mb-3">À propos</h2>
          <p className="text-[#6f5d53] leading-relaxed">{artisan.description || artisan.bio || 'Aucune description disponible.'}</p>
        </div>

        <div className="rounded-3xl border border-[#869B7E] bg-[#f8f0eb] p-6 shadow-2xl shadow-[#d9c7be]/40">
          <h2 className="text-2xl font-semibold text-[#3e2d26] mb-4">Compétences & Services</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-lg font-medium text-[#7F2020] mb-3">Compétences</h3>
              <div className="flex flex-wrap gap-2">
                {(artisan.skills || []).map((skill, index) => (
                  <span key={index} className="rounded-full border border-[#869B7E]/30 bg-white px-3 py-1 text-sm text-[#3e2d26]">
                    {skill}
                  </span>
                ))}
                {(!artisan.skills || artisan.skills.length === 0) && (
                  <span className="text-sm text-[#6f5d53]">Aucune compétence renseignée</span>
                )}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-medium text-[#7F2020] mb-3">Services proposés</h3>
              <div className="flex flex-wrap gap-2">
                {(artisan.services || []).map((service, index) => (
                  <span key={index} className="rounded-full bg-[#7F2020]/10 px-3 py-1 text-sm text-[#7F2020]">
                    {service}
                  </span>
                ))}
                {(!artisan.services || artisan.services.length === 0) && (
                  <span className="text-sm text-[#6f5d53]">Aucun service renseigné</span>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-[#869B7E] bg-white/90 p-6 shadow-2xl shadow-[#d9c7be]/40">
          <h2 className="text-2xl font-semibold text-[#3e2d26] mb-4">Avis clients</h2>
          <div className="space-y-4">
            {(artisan.reviews || []).map((review, index) => (
              <div key={index} className="rounded-2xl border border-[#869B7E]/40 bg-[#f8f0eb] p-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-semibold text-[#3e2d26]">{review.author || 'Client'}</p>
                  <span className="text-[#7F2020]">{'⭐'.repeat(Math.round(review.rating || 0))}</span>
                </div>
                <p className="text-[#6f5d53]">{review.comment || 'Aucun commentaire'}</p>
              </div>
            ))}
            {(!artisan.reviews || artisan.reviews.length === 0) && (
              <div className="text-center py-6">
                <p className="text-[#6f5d53]">Aucun avis pour le moment.</p>
                <p className="text-sm text-[#8a7a6e] mt-1">Soyez le premier à laisser un avis après une prestation !</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
