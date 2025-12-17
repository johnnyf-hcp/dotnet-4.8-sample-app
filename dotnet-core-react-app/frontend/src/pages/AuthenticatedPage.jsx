import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { sdk } from '../services/descopeService'

function AuthenticatedPage() {
  const navigate = useNavigate()
  const [apiResponse, setApiResponse] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // Check if user is authenticated
    const sessionToken = sdk.getSessionToken()
    const currentPath = window.location.pathname

    if (!sessionToken || sdk.isJwtExpired(sessionToken)) {
      if (currentPath !== '/login') {
        navigate('/login')
      }
    }
  }, [navigate])

  const testSampleAPI = async (event) => {
    event.preventDefault()
    setLoading(true)
    setError(null)
    setApiResponse(null)

    const sessionToken = sdk.getSessionToken()

    if (sessionToken && !sdk.isJwtExpired(sessionToken)) {
      try {
        const response = await fetch('/api/sample', {
          headers: {
            'Authorization': `Bearer ${sessionToken}`
          }
        })

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const responseData = await response.json()
        console.log(responseData)
        setApiResponse({ status: response.status, data: responseData })
      } catch (err) {
        console.error('Request failed:', err.message)
        setError(err.message)
      }
    } else {
      navigate('/login')
    }

    setLoading(false)
  }

  return (
    <main>
      <section className="row">
        <h1>Authenticated Page</h1>
        <p>Welcome to the Authenticated Page!</p>
        <button onClick={testSampleAPI} disabled={loading}>
          {loading ? 'Loading...' : 'Click here to test Sample API'}
        </button>

        <div id="apiResponse">
          {error && (
            <div className="error">
              <p>Error: {error}</p>
            </div>
          )}
          {apiResponse && (
            <div className="success">
              <p>Status Code: {apiResponse.status}</p>
              <pre>{JSON.stringify(apiResponse.data, null, 2)}</pre>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}

export default AuthenticatedPage
