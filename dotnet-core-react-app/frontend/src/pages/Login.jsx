import React, { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import '@descope/web-component'
import './Login.css'

function Login() {
  const navigate = useNavigate()
  const descopeRef = useRef(null)

  useEffect(() => {
    const handleSuccess = () => {
      navigate('/')
    }

    const handleError = (err) => {
      console.error('Descope error:', err)
    }

    const wcElement = descopeRef.current
    if (wcElement) {
      wcElement.addEventListener('success', handleSuccess)
      wcElement.addEventListener('error', handleError)

      return () => {
        wcElement.removeEventListener('success', handleSuccess)
        wcElement.removeEventListener('error', handleError)
      }
    }
  }, [navigate])

  return (
    <div className="login-container">
      <h1>Login</h1>
      <descope-wc
        ref={descopeRef}
        project-id="P2dI0leWLEC45BDmfxeOCSSOWiCt"
        flow-id="sign-up-or-in"
      ></descope-wc>
    </div>
  )
}

export default Login
