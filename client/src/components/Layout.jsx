import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

export default function Layout() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#f3e8e3] text-[#3e2d26] px-6 py-8">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
