// src/pages/PopularMovies.js
import React, {useState, useEffect} from 'react'
import {IMAGE_BASE_URL, getPopularMoviesURL} from '../utils/constants'
import { Link } from 'react-router-dom'

function PopularMovies() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    const load = async () => {
      setLoading(true)
      setError(null)
      try {
        const url =
          typeof getPopularMoviesURL === 'function'
            ? getPopularMoviesURL()
            : getPopularMoviesURL

        const res = await fetch(url)
        const data = await res.json()
        if (cancelled) return
        setMovies(Array.isArray(data?.results) ? data.results : [])
      } catch {
        if (!cancelled) setError('Failed to fetch data from the server.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [])

  if (loading) return <p>Loading...</p>
  if (error) return <p role="alert">{error}</p>

  return (
    <section>
      <h1>Popular</h1>

      <div className="movie-grid">
        {movies.map(movie => (
          <article key={movie.id} className="movie-card">
            {movie.poster_path && (
              <img
                src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                alt={movie.title}
              />
            )}
            <h3>{movie.title}</h3>
            <p>{movie.vote_average}</p>
            <Link to={`/movie/${movie.id}`}>
              <button type="button">View Details</button>
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}

export default PopularMovies