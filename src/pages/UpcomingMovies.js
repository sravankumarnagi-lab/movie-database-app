import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { IMAGE_BASE_URL, upcomingMoviesURL as UPC_URL } from '../utils/constants'

function UpcomingMovies({ upcomingMoviesURL }) {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const url = upcomingMoviesURL || UPC_URL
        const res = await fetch(url)
        const data = await res.json()
        if (!cancelled) setMovies(Array.isArray(data?.results) ? data.results : [])
      } catch {
        if (!cancelled) setError('Failed to fetch data from the server.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => { cancelled = true }
  }, [upcomingMoviesURL])

  if (loading) return <div className="status">Loading…</div>
  if (error)   return <div className="status error" role="alert">{error}</div>

  return (
    <section>
      <h1>Upcoming</h1>
      <ul className="grid">
        {movies.map(m => (
          <li key={m.id} className="card">
            {m.poster_path && <img alt={m.title} src={`${IMAGE_BASE_URL}${m.poster_path}`} />}
            <h3>{m.title}</h3>
            <p>{m.vote_average}</p>
            <Link to={`/movie/${m.id}`}>
              <button type="button">View Details</button>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default UpcomingMovies