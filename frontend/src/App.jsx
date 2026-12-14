import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import LoginPage from './pages/LoginPage'
import TopPage from './pages/TopPage'

const fetchUser = async () => {
  try {
    const res = await fetch('/api/me')
    if (!res.ok) return null
    const data = await res.json()
    return data.username
  } catch {
    return null
  }
}

function App() {
  const [user, setUser] = useState(undefined)

  useEffect(() => {
    fetchUser().then(setUser)
  }, [])

  const handleLogin = async () => {
    setUser(await fetchUser())
  }

  const handleLogout = async () => {
    await fetch('/api/logout', { method: 'POST' })
    setUser(null)
  }

  if (user === undefined) {
    return <p>読み込み中...</p>
  }

  return (
      <BrowserRouter>
        <Routes>
          <Route
              path="/login"
              element={user ? <Navigate to="/" replace /> : <LoginPage onLogin={handleLogin} />}
          />
          <Route
              path="/"
              element={user ? <TopPage onLogout={handleLogout} /> : <Navigate to="/login" replace />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
  )
}

export default App