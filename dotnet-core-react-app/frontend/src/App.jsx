import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Login from './pages/Login'
import AuthenticatedPage from './pages/AuthenticatedPage'
import './App.css'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/authenticated" element={<AuthenticatedPage />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
