import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const requests = [
  { id: 1, client: 'Assia Bennani', project: 'Installation plomberie', status: 'En attente', date: '09/04/2026' },
  { id: 2, client: 'Brahim Hassan', project: 'Réparation électrique', status: 'Accepté', date: '08/04/2026' },
  { id: 3, client: 'Carla Mansouri', project: 'Menuiserie cuisine', status: 'En attente', date: '07/04/2026' },
]

export default function ArtisanDashboard() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('requests')

  return (
    <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-semibold text-[#7F2020]">Tableau de bord Artisan</h1>
            <p className="mt-2 text-[#6f5d53]">Gérez vos demandes et projets</p>
          </div>
          <button
            onClick={() => navigate('/')}
            className="rounded-2xl bg-[#7F2020] px-4 py-2 text-sm text-white transition hover:bg-[#a12a2a]"
          >
            Déconnexion
          </button>
        </div>

        {/* Stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl border border-[#869B7E] bg-white/95 p-6 text-center shadow-2xl shadow-[#d9c7be]/40">
            <div className="text-3xl font-bold text-[#7F2020]">12</div>
            <div className="text-sm text-[#6f5d53] mt-2">Demandes reçues</div>
          </div>
          <div className="rounded-3xl border border-[#869B7E] bg-white/95 p-6 text-center shadow-2xl shadow-[#d9c7be]/40">
            <div className="text-3xl font-bold text-[#7F2020]">8</div>
            <div className="text-sm text-[#6f5d53] mt-2">Projets acceptés</div>
          </div>
          <div className="rounded-3xl border border-[#869B7E] bg-white/95 p-6 text-center shadow-2xl shadow-[#d9c7be]/40">
            <div className="text-3xl font-bold text-[#7F2020]">4.8</div>
            <div className="text-sm text-[#6f5d53] mt-2">Note moyenne ⭐</div>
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

        {/* Portfolio */}
        {activeTab === 'portfolio' && (
          <div className="rounded-3xl border border-[#869B7E] bg-[#f8f0eb] p-8 shadow-2xl shadow-[#d9c7be]/40">
            <h2 className="text-2xl font-semibold text-[#7F2020] mb-4">Mon profil</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-[#6f5d53] mb-2">Nom</label>
                <input
                  type="text"
                  defaultValue="Jean Dupont"
                  className="w-full rounded-2xl border border-[#869B7E] bg-white/95 px-4 py-2 text-[#3e2d26] outline-none transition focus:border-[#7F2020]"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#6f5d53] mb-2">Profession</label>
                <input
                  type="text"
                  defaultValue="Plombier"
                  className="w-full rounded-2xl border border-[#869B7E] bg-white/95 px-4 py-2 text-[#3e2d26] outline-none transition focus:border-[#7F2020]"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#6f5d53] mb-2">Description</label>
                <textarea
                  defaultValue="Plombier expérimenté avec 15 ans d'expérience"
                  className="w-full rounded-2xl border border-[#869B7E] bg-white/95 px-4 py-2 text-[#3e2d26] outline-none transition focus:border-[#7F2020]"
                  rows="4"
                />
              </div>
              <button className="rounded-2xl bg-[#7F2020] px-6 py-2 font-semibold text-white transition hover:bg-[#a12a2a]">
                Sauvegarder le profil
              </button>
            </div>
          </div>
        )}
    </div>
  )
}
