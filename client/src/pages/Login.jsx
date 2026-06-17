import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { loginUser, registerUser } from '../api'

const userTypes = [
  { value: 'client', label: 'Client', description: 'Trouve des artisans pour tes projets.' },
  { value: 'artisan', label: 'Artisan', description: 'Propose tes services et gère tes demandes.' }
]

export default function Login() {
  const [authMode, setAuthMode] = useState('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('client')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { login } = useAuth()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setMessage('')
    setError('')
    setLoading(true)

    try {
      if (authMode === 'register') {
        const data = await registerUser({ name, email, password, role })
        login(data.token, data.user)
        setMessage('Inscription réussie. Vous êtes maintenant connecté.')
        setTimeout(() => {
          navigate(data.user.role === 'artisan' ? '/artisan-dashboard' : '/client-dashboard')
        }, 500)
      } else {
        const data = await loginUser({ email, password })
        login(data.token, data.user)
        setMessage(`Connexion réussie en tant que ${data.user.role}.`)
        setTimeout(() => {
          navigate(data.user.role === 'artisan' ? '/artisan-dashboard' : '/client-dashboard')
        }, 500)
      }
    } catch (err) {
      setError(err.message || "Erreur lors de l'authentification")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-6xl">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <main className="rounded-3xl border border-[#869B7E] bg-white/90 p-8 shadow-2xl shadow-[#d9c7be]/40">
          <div className="mb-8">
            <p className="text-sm uppercase tracking-[0.3em] text-[#7F2020]/80">Plateforme artisanale</p>
            <h1 className="mt-4 text-4xl font-semibold text-[#3e2d26] sm:text-5xl">
              {authMode === 'register' ? 'Crée ton compte artisan ou client' : 'Connecte-toi à ton espace'}
            </h1>
            <p className="mt-4 max-w-2xl text-[#6f5d53]">
              {authMode === 'register'
                ? 'Inscris-toi pour accéder aux fonctionnalités du portail artisan.'
                : 'Connecte-toi pour retrouver tes artisans, gérer tes demandes ou suivre tes services.'}
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {userTypes.map((type) => (
              <article key={type.value} className="rounded-3xl border border-[#869B7E] bg-[#f8f0eb] p-6 transition hover:-translate-y-1 hover:border-[#869B7E]/40 hover:bg-[#f3e8e3]">
                <p className="text-sm uppercase tracking-[0.3em] text-[#7F2020]/80">{type.label}</p>
                <p className="mt-4 text-sm text-[#6f5d53]">{type.description}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-3xl border border-[#869B7E] bg-[#f8f0eb] p-6">
            <h3 className="text-lg font-semibold text-[#3e2d26] mb-3">À propos de notre plateforme</h3>
            <p className="text-sm text-[#6f5d53] leading-relaxed">
              Notre plateforme artisanale connecte les particuliers et professionnels aux meilleurs artisans locaux.
              Que vous soyez à la recherche d'un plombier, électricien, menuisier, peintre ou serrurier,
              trouvez des professionnels qualifiés et vérifiés près de chez vous.
              Les artisans peuvent présenter leurs services, gérer leurs demandes et développer leur activité.
            </p>
          </div>
        </main>

        <aside className="rounded-3xl border border-[#869B7E] bg-[#f8f0eb] p-8 shadow-2xl shadow-[#d9c7be]/40">
          <div className="mb-6 rounded-3xl bg-white p-6 text-center shadow-lg shadow-[#d9c7be]/30">
            <p className="text-sm uppercase tracking-[0.3em] text-[#7F2020]/80">{authMode === 'register' ? 'Inscription' : 'Connexion'}</p>
            <h2 className="mt-3 text-2xl font-semibold text-[#3e2d26]">Choisis ton profil</h2>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {authMode === 'register' && (
              <label className="block text-sm text-[#6f5d53]">
                Nom complet
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Ton nom complet"
                  className="mt-2 w-full rounded-2xl border border-[#869B7E] bg-white px-4 py-3 text-[#3e2d26] outline-none transition focus:border-[#7F2020] focus:ring-2 focus:ring-[#7F2020]/20"
                />
              </label>
            )}

            <fieldset className="space-y-3 rounded-3xl border border-[#869B7E] bg-[#f8f0eb] p-4">
              <legend className="px-2 text-sm uppercase tracking-[0.3em] text-[#7F2020]/80">Type d'utilisateur</legend>
              <div className="space-y-3">
                {userTypes.map((type) => (
                  <label key={type.value} className="flex cursor-pointer items-center gap-3 rounded-2xl border border-[#869B7E] bg-white p-3 transition hover:border-[#869B7E]/40">
                    <input
                      type="radio"
                      name="role"
                      value={type.value}
                      checked={role === type.value}
                      onChange={() => setRole(type.value)}
                      className="h-4 w-4 accent-[#7F2020]"
                    />
                    <span className="text-sm text-[#3e2d26]">{type.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="block text-sm text-[#6f5d53]">
              Email
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="exemple@domaine.com"
                className="mt-2 w-full rounded-2xl border border-[#869B7E] bg-white px-4 py-3 text-[#3e2d26] outline-none transition focus:border-[#7F2020] focus:ring-2 focus:ring-[#7F2020]/20"
              />
            </label>

            <label className="block text-sm text-[#6f5d53]">
              Mot de passe
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="mt-2 w-full rounded-2xl border border-[#869B7E] bg-white px-4 py-3 text-[#3e2d26] outline-none transition focus:border-[#7F2020] focus:ring-2 focus:ring-[#7F2020]/20"
              />
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-[#7F2020] px-4 py-3 text-base font-semibold text-white transition hover:bg-[#a12a2a] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Traitement...' : (authMode === 'register' ? 'Créer un compte' : 'Se connecter')}
            </button>
          </form>

          <button
            type="button"
            onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
            className="mt-4 w-full rounded-2xl border border-[#869B7E] bg-white px-4 py-3 text-sm font-semibold text-[#3e2d26] transition hover:border-[#869B7E]/40 hover:text-[#7F2020]"
          >
            {authMode === 'login' ? "Je n'ai pas de compte" : "J'ai déjà un compte"}
          </button>

          {message && (
            <p className="mt-5 rounded-2xl bg-[#869B7E]/15 px-4 py-3 text-sm text-[#3e6b3e]">{message}</p>
          )}
          {error && (
            <p className="mt-5 rounded-2xl bg-rose-500/10 px-4 py-3 text-sm text-rose-600">{error}</p>
          )}
        </aside>
      </div>
    </div>
  )
}
