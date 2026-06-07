import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'

import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import PlayersPage from './pages/PlayersPage'
import PlayerDetailPage from './pages/PlayerDetailPage'
import PlayerPublicViewPage from './pages/PlayerPublicViewPage'
import CreateEditPlayerPage from './pages/CreateEditPlayerPage'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/players" element={<PlayersPage />} />
              <Route path="/players/:id" element={<PlayerDetailPage />} />

              {/* Public link for players — no login required */}
              <Route path="/player-profile/:publicToken" element={<PlayerPublicViewPage />} />

              {/* Scout / Club management */}
              <Route
                path="/players/new"
                element={
                  <ProtectedRoute>
                    <CreateEditPlayerPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/players/:id/edit"
                element={
                  <ProtectedRoute>
                    <CreateEditPlayerPage />
                  </ProtectedRoute>
                }
              />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <footer className="border-t border-gray-100 py-6 text-center text-xs text-gray-400">
            © 2026 FootballTalent Platform — MVP
          </footer>
        </div>
      </BrowserRouter>
    </AuthProvider>
  )
}
