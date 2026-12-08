import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

const PerformancePage = lazy(() => import('./pages/PerformancePage.jsx'))
const ServicesPage = lazy(() => import('./pages/ServicesPage.jsx'))

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/performance"
          element={(
            <Suspense fallback={<p>Loading performance...</p>}>
              <PerformancePage />
            </Suspense>
          )}
        />
        <Route
          path="/services"
          element={(
            <Suspense fallback={<p>Loading services...</p>}>
              <ServicesPage />
            </Suspense>
          )}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
