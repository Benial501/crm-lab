import { Suspense, lazy, useEffect } from 'react'
import { Outlet, Route, Routes, useLocation } from 'react-router-dom'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Home } from './pages/Home'
const ProjectDetail = lazy(() => import('./pages/ProjectDetail').then((m) => ({ default: m.ProjectDetail })))
const Privacy = lazy(() => import('./pages/Privacy').then((m) => ({ default: m.Privacy })))
const NotFound = lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })))
const ServicePage = lazy(() => import('./pages/ServicePage').then((m) => ({ default: m.ServicePage })))
import { WhatsAppFloat } from './components/WhatsAppFloat'

/** Al cambio pagina si riparte dall'alto, salvo quando si punta a una sezione. */
function ScrollToTop() {
  const { pathname, state } = useLocation()

  useEffect(() => {
    if ((state as { scrollTo?: string } | null)?.scrollTo) return
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, state])

  return null
}

/** Il sito vero e proprio: intestazione, contenuto, piè di pagina. */
function SiteLayout() {
  return (
    <>
      <a className="skip-link" href="#main">
        Vai al contenuto
      </a>
      <Header />
      <main id="main">
        <Suspense fallback={<div className="board" role="status" aria-live="polite" style={{ paddingBlock: '8rem' }}>Caricamento…</div>}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/servizi/:slug" element={<ServicePage />} />
          <Route path="/progetti/:slug" element={<ProjectDetail />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
