import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { updateArtisanProfile, getCurrentUser } from '../api'

export default function ArtisanDashboard() {
  const navigate = useNavigate()
  const { user, logout, login } = useAuth()
  const [activeTab, setActiveTab] = useState('requests')

  // Profile form state
  const [profileName, setProfileName] = useState('')
  const [profileProfession, setProfileProfession] = useState('')
  const [profileCategory, setProfileCategory] = useState('')
  const [profileDescription, setProfileDescription] = useState('')
  const [profileExperience, setProfileExperience] = useState('')
  const [profilePrice, setProfilePrice] = useState('')
  const [profileZone, setProfileZone] = useState('')
  const [profilePhone, setProfilePhone] = useState('')
  const [profileSkills, setProfileSkills] = useState('')
  const [profileServices, setProfileServices] = useState('')
  const [saving, setSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState('')
  const [saveError, setSaveError] = useState('')

  // Load user data into form
  useEffect(() => {
    if (user) {
      setProfileName(user.name || '')
      setProfileProfession(user.profession || '')
      setProfileCategory(user.category || '')
      setProfileDescription(user.description || user.bio || '')
      setProfileExperience(user.experience || '')
      setProfilePrice(user.price || '')
      setProfileZone(user.zone || '')
      setProfilePhone(user.phone || '')
      setProfileSkills((user.skills || []).join(', '))
      setProfileServices((user.services || []).join(', '))
    }
  }, [user])

  const handleSaveProfile = async () => {
    setSaving(true)
    setSaveMessage('')
    setSaveError('')

    try {
      const profileData = {
        name: profileName,
        profession: profileProfession,
        category: profileCategory,
        description: profileDescription,
        experience: profileExperience,
        price: profilePrice,
        zone: profileZone,
        phone: profilePhone,
        skills: profileSkills.split(',').map((s) => s.trim()).filter(Boolean),
        services: profileServices.split(',').map((s) => s.trim()).filter(Boolean)
      }

      await updateArtisanProfile(profileData)

      // Refresh user data
      const updatedUser = await getCurrentUser()
      const token = localStorage.getItem('authToken')
      login(token, updatedUser)

      setSaveMessage('Profil mis à jour avec succès !')
    } catch (err) {
      setSaveError(err.message || 'Erreur lors de la sauvegarde')
    } finally {
      setSaving(false)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  // Placeholder requests — these would come from a requests API in production
  const requests = [
    { id: 1, client: 'Assia Bennani', project: 'Installation plomberie', status: 'En attente', date: '09/04/2026' },
    { id: 2, client: 'Brahim Hassan', project: 'Réparation électrique', status: 'Accepté', date: '08/04/2026' },
    { id: 3, client: 'Carla Mansouri', project: 'Menuiserie cuisine', status: 'En attente', date: '07/04/2026' },
  ]

  return (
    <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-semibold text-[#7F2020]">
              Tableau de bord — {user?.name || 'Artisan'}
            </h1>
            <p className="mt-2 text-[#6f5d53]">Gérez vos demandes et projets</p>
          </div>
          <button
            onClick={handleLogout}
            className="rounded-2xl bg-[#7F2020] px-4 py-2 text-sm text-white transition hover:bg-[#a12a2a]"
          >
            Déconnexion
          </button>
        </div>

        {/* Stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl border border-[#869B7E] bg-white/95 p-6 text-center shadow-2xl shadow-[#d9c7be]/40">
            <div className="text-3xl font-bold text-[#7F2020]">{user?.projects || 0}</div>
            <div className="text-sm text-[#6f5d53] mt-2">Projets réalisés</div>
          </div>
          <div className="rounded-3xl border border-[#869B7E] bg-white/95 p-6 text-center shadow-2xl shadow-[#d9c7be]/40">
            <div className="text-3xl font-bold text-[#7F2020]">{user?.rating || 0}</div>
            <div className="text-sm text-[#6f5d53] mt-2">Note moyenne ⭐</div>
          </div>
          <div className="rounded-3xl border border-[#869B7E] bg-white/95 p-6 text-center shadow-2xl shadow-[#d9c7be]/40">
            <div className="text-3xl font-bold text-[#7F2020]">{user?.zone || '—'}</div>
            <div className="text-sm text-[#6f5d53] mt-2">Zone d'intervention</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6 flex gap-4">
          <button
            onClick={() => setActiveTab('requests')}
            className={`rounded-2xl px-4 py-2 font-semibold transition ${
              activeTab === 'requests'
                ? 'bg-[#7F2020] text-white'
                : 'bg-[#f8f0eb] text-[#3e2d26] hover:bg-[#e8d4cd]'
            }`}
          >
            Demandes
          </button>
          <button
            onClick={() => setActiveTab('portfolio')}
            className={`rounded-2xl px-4 py-2 font-semibold transition ${
              activeTab === 'portfolio'
                ? 'bg-[#7F2020] text-white'
                : 'bg-[#f8f0eb] text-[#3e2d26] hover:bg-[#e8d4cd]'
            }`}
          >
            Mon profil
          </button>
        </div>

        {/* Requests */}
        {activeTab === 'requests' && (
          <div className="space-y-4">
            {requests.map((request) => (
              <div
                key={request.id}
                className="rounded-3xl border border-[#869B7E] bg-white/95 p-6 shadow-2xl shadow-[#d9c7be]/40"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-[#3e2d26]">{request.project}</h3>
                    <p className="mt-1 text-sm text-[#6f5d53]">De {request.client}</p>
                    <p className="mt-1 text-sm text-[#8a7a6e]">{request.date}</p>
                  </div>
                  <span className={
                    'rounded-full px-3 py-1 text-sm font-semibold ' +
                    (request.status === 'Accepté'
                      ? 'bg-[#869B7E]/20 text-[#3e2d26]'
                      : 'bg-[#7F2020]/20 text-[#7F2020]')
                  }>
                    {request.status}
                  </span>
                </div>
                <div className="mt-4 flex gap-2">
                  {request.status === 'En attente' && (
                    <>
                      <button className="rounded-2xl bg-[#7F2020] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#a12a2a]">
                        Accepter
                      </button>
                      <button className="rounded-2xl border border-[#869B7E] px-4 py-2 text-sm font-semibold text-[#3e2d26] transition hover:border-[#7F2020]">
                        Refuser
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Profile Edit */}
        {activeTab === 'portfolio' && (
          <div className="rounded-3xl border border-[#869B7E] bg-[#f8f0eb] p-8 shadow-2xl shadow-[#d9c7be]/40">
            <h2 className="text-2xl font-semibold text-[#7F2020] mb-6">Modifier mon profil</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold text-[#6f5d53] mb-2">Nom</label>
                <input
                  type="text"
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="w-full rounded-2xl border border-[#869B7E] bg-white/95 px-4 py-2 text-[#3e2d26] outline-none transition focus:border-[#7F2020]"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#6f5d53] mb-2">Profession</label>
                <input
                  type="text"
                  value={profileProfession}
                  onChange={(e) => setProfileProfession(e.target.value)}
                  placeholder="Ex: Plombier, Électricien..."
                  className="w-full rounded-2xl border border-[#869B7E] bg-white/95 px-4 py-2 text-[#3e2d26] outline-none transition focus:border-[#7F2020]"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#6f5d53] mb-2">Catégorie</label>
                <select
                  value={profileCategory}
                  onChange={(e) => setProfileCategory(e.target.value)}
                  className="w-full rounded-2xl border border-[#869B7E] bg-white/95 px-4 py-2 text-[#3e2d26] outline-none transition focus:border-[#7F2020]"
                >
                  <option value="">Choisir une catégorie</option>
                  <option value="Plombiers">Plombiers</option>
                  <option value="Électriciens">Électriciens</option>
                  <option value="Menuisiers">Menuisiers</option>
                  <option value="Peintres">Peintres</option>
                  <option value="Serruriers">Serruriers</option>
                  <option value="Carrelage & Revêtements">Carrelage & Revêtements</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#6f5d53] mb-2">Expérience</label>
                <input
                  type="text"
                  value={profileExperience}
                  onChange={(e) => setProfileExperience(e.target.value)}
                  placeholder="Ex: 15 ans"
                  className="w-full rounded-2xl border border-[#869B7E] bg-white/95 px-4 py-2 text-[#3e2d26] outline-none transition focus:border-[#7F2020]"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#6f5d53] mb-2">Tarif</label>
                <input
                  type="text"
                  value={profilePrice}
                  onChange={(e) => setProfilePrice(e.target.value)}
                  placeholder="Ex: 45€/heure"
                  className="w-full rounded-2xl border border-[#869B7E] bg-white/95 px-4 py-2 text-[#3e2d26] outline-none transition focus:border-[#7F2020]"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#6f5d53] mb-2">Zone d'intervention</label>
                <input
                  type="text"
                  value={profileZone}
                  onChange={(e) => setProfileZone(e.target.value)}
                  placeholder="Ex: Casablanca et banlieue"
                  className="w-full rounded-2xl border border-[#869B7E] bg-white/95 px-4 py-2 text-[#3e2d26] outline-none transition focus:border-[#7F2020]"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#6f5d53] mb-2">Téléphone</label>
                <input
                  type="tel"
                  value={profilePhone}
                  onChange={(e) => setProfilePhone(e.target.value)}
                  placeholder="Ex: +212 6 00 00 00 00"
                  className="w-full rounded-2xl border border-[#869B7E] bg-white/95 px-4 py-2 text-[#3e2d26] outline-none transition focus:border-[#7F2020]"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-[#6f5d53] mb-2">Description</label>
                <textarea
                  value={profileDescription}
                  onChange={(e) => setProfileDescription(e.target.value)}
                  placeholder="Décrivez votre expérience et vos spécialités..."
                  className="w-full rounded-2xl border border-[#869B7E] bg-white/95 px-4 py-2 text-[#3e2d26] outline-none transition focus:border-[#7F2020]"
                  rows="4"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#6f5d53] mb-2">Compétences (séparées par des virgules)</label>
                <input
                  type="text"
                  value={profileSkills}
                  onChange={(e) => setProfileSkills(e.target.value)}
                  placeholder="Ex: Installation, Réparation, Maintenance"
                  className="w-full rounded-2xl border border-[#869B7E] bg-white/95 px-4 py-2 text-[#3e2d26] outline-none transition focus:border-[#7F2020]"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#6f5d53] mb-2">Services (séparés par des virgules)</label>
                <input
                  type="text"
                  value={profileServices}
                  onChange={(e) => setProfileServices(e.target.value)}
                  placeholder="Ex: Dépannage d'urgence, Installation sanitaire"
                  className="w-full rounded-2xl border border-[#869B7E] bg-white/95 px-4 py-2 text-[#3e2d26] outline-none transition focus:border-[#7F2020]"
                />
              </div>
            </div>

            <div className="mt-6 flex items-center gap-4">
              <button
                onClick={handleSaveProfile}
                disabled={saving}
                className="rounded-2xl bg-[#7F2020] px-6 py-2 font-semibold text-white transition hover:bg-[#a12a2a] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? 'Sauvegarde...' : 'Sauvegarder le profil'}
              </button>
            </div>

            {saveMessage && (
              <p className="mt-4 rounded-2xl bg-[#869B7E]/15 px-4 py-3 text-sm text-[#3e6b3e]">{saveMessage}</p>
            )}
            {saveError && (
              <p className="mt-4 rounded-2xl bg-rose-500/10 px-4 py-3 text-sm text-rose-600">{saveError}</p>
            )}
          </div>
        )}
    </div>
  )
}
