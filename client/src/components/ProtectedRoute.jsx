import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

/**
 * ProtectedRoute — wraps routes that require authentication.
 * @param {string[]} [allowedRoles] - Optional array of roles allowed (e.g. ['client', 'artisan'])
 * @param {React.ReactNode} children - The page component to render
 */
export default function ProtectedRoute({ allowedRoles, children }) {
  const { user, loading } = useAuth()

  // Still checking auth state — show nothing while loading
  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#869B7E] border-t-[#7F2020]"></div>
          <p className="text-[#6f5d53]">Chargement...</p>
        </div>
      </div>
    )
  }

  // Not authenticated → redirect to login
  if (!user) {
    return <Navigate to="/login" replace />
  }

  // Role check — if roles specified, user must have one of them
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Wrong role → redirect to their proper dashboard
    const redirect = user.role === 'artisan' ? '/artisan-dashboard' : '/client-dashboard'
    return <Navigate to={redirect} replace />
  }

  return children
}
