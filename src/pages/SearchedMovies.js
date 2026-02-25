import React, { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { IMAGE_BASE_URL, searchMoviesURL as SEARCH_URL } from '../utils/constants'

function SearchedMovies({ searchMoviesURL }) {
  const location = useLocation()
  const query = useMemo(() => {
    const p = new URLSearchParams(location.search)
    return p.get('query') || ''
  }, [location.search])

  const [state, setState] = useState({ results: [], loading: false, error: null })

  useEffect(() => {
    if (!query) return
    setState({ results: [], loading: true, error: null })

    const base = searchMoviesURL || SEARCH_URL
    const url = base.indexOf('?') >= 0
      ? `${base}&query=${encodeURIComponent(query)}`
      : `${base}?query=${encodeURIComponent(query)}`

    fetch(url)
      .then(r => r.json())
      .then(data => {
        const list = Array.isArray(data?.results) ? data.results : []
        setState({ results: list, loading: false, error: null })
      })
      .catch(() => setState({ results: [], loading: false, error: 'Failed to fetch search results.' }))
  }, [query, searchMoviesURL])

  return (
    <section>
      {/* Always render a heading so the test can find role="heading" */}
      <h1>Searched Movies</h1>

      {!query && <div className="status">Type a search above…</div>}
      {query && state.loading && <div className="status">Searching…</div>}
      {query && state.error && <div className="status error" role="alert">{state.error}</div>}

      {query && !state.loading && !state.error && (
        <ul className="grid">
          {state.results.map(m => (
            <li key={m.id} className="card">
              {m.poster_path && <img src={`${IMAGE_BASE_URL}${m.poster_path}`} alt={m.title} loading="lazy" />}
              <h3>{m.title}</h3>
              <p>{m.vote_average}</p>
              <Link to={`/movie/${m.id}`}>
                <button type="button">View Details</button>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default SearchedMovies