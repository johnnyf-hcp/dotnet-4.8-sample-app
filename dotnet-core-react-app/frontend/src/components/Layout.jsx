import React from 'react'
import { Link } from 'react-router-dom'
import './Layout.css'

function Layout({ children }) {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="container">
          <div className="navbar-header">
            <Link to="/" className="navbar-brand">Application name</Link>
          </div>
          <div className="navbar-collapse">
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link to="/" className="nav-link">Home</Link>
              </li>
              <li className="nav-item">
                <Link to="/authenticated" className="nav-link">Authenticated Page</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container body-content">
        {children}
        <hr />
        <footer>
          <p>&copy; {new Date().getFullYear()} - My ASP.NET Application</p>
        </footer>
      </div>
    </div>
  )
}

export default Layout
