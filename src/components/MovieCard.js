// src/components/MovieCard.js

import React from 'react'
import {Link} from 'react-router-dom'
import {IMAGE_BASE_URL} from '../utils/constants'

function MovieCard({movie}) {
  const {id, title, poster_path, vote_average} = movie

  // Construct the full image URL
  const imageUrl = poster_path
    ? `${IMAGE_BASE_URL}${poster_path}`
    : '/placeholder-movie.png' // Use a local placeholder image if poster is missing

  const ratingColor =
    vote_average >= 7
      ? 'rating-high'
      : vote_average >= 5
      ? 'rating-medium'
      : 'rating-low'

  return (
    <div className="movie-card">
      <img src={imageUrl} alt={title} className="movie-poster" />
      <div className="movie-info">
        <h3 className="movie-title">{title}</h3>
        <p className={`movie-rating ${ratingColor}`}>
          ⭐ {vote_average.toFixed(1)}
        </p>

        {/* Navigation to Single Movie Details Page */}
        <Link to={`/movies/${id}`}>
          <button className="view-details-button">View Details</button>
        </Link>
      </div>
    </div>
  )
}

export default MovieCard
