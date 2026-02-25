// src/components/MovieGrid.js

import React from 'react'
import MovieCard from './MovieCard'

function MovieGrid({movies}) {
  return (
    <div className="movie-grid">
      {movies.map(movie => (
        // Key is essential for lists in React
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  )
}

export default MovieGrid
