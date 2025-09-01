import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Projects from './pages/Projects'
import Papers from './pages/Papers'
import Simulations from './pages/Simulations'
import Reports from './pages/Reports'

function App() {
  return (
    <AppProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/papers" element={<Papers />} />
          <Route path="/simulations" element={<Simulations />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </Layout>
    </AppProvider>
  )
}

export default App