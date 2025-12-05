import { useState, useEffect } from 'react'
import './App.css'
import api from './api/api' // Import the Axios instance from api.ts

function App() {
  const [response, setResponse] = useState<string>('')
  const [error, setError] = useState<string>('')
  const [loading, setLoading] = useState(false)

  const fetchLogin = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await api.get('/login.php') // Use the Axios instance to fetch data
      setResponse(res.data)
    } catch (e: any) {
      setError(e?.message ?? 'Fetch failed')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchLogin() }, [])

  return (
    <>
      <div className="App">
        <h1>Backend response</h1>
        {loading ? <p>Loading…</p> : <pre>{response}</pre>}
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <button onClick={fetchLogin}>Refetch</button>
      </div>
    </>
  )
}

export default App
