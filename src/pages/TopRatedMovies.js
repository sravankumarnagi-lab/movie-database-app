import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { IMAGE_BASE_URL, topRatedMoviesURL as TOP_URL } from '../utils/constants'

function TopRatedMovies({ topRatedMoviesURL }) {
  const [state, setState] = useState({ results: [], loading: true, error: null })

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        // prefer prop from tests, else fallback to constant
        const url = topRatedMoviesURL || TOP_URL
        const res = await fetch(url)
        const data = await res.json()
        if (!cancelled) {
          setState({
            results: Array.isArray(data?.results) ? data.results : [],
            loading: false,
            error: null
          })
        }
      } catch {
        if (!cancelled) {
          setState({ results: [], loading: false, error: 'Failed to fetch data from the server.' })
        }
      }
    })()
    return () => { cancelled = true }
  }, [topRatedMoviesURL])

  if (state.loading) return <div className="status">Loading…</div>
  if (state.error)   return <div className="status error" role="alert">{state.error}</div>

  return (
    <section>
      <h1>Top Rated</h1>
      <ul className="grid">
        {state.results.map(m => (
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

export default TopRatedMovies