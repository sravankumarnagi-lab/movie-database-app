// src/pages/MovieDetails.js

import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { getMovieDetails, getMovieCast } from '../api/tmdbApi';
import { IMAGE_BASE_URL } from '../utils/constants';
import CastCard from '../components/CastCard';

function MovieDetails() {
  const { movieId } = useParams(); // Get the ID from the URL path /movies/:movieId
  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDetails = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      // Fetch details and cast simultaneously for efficiency
      const [detailsData, castData] = await Promise.all([
        getMovieDetails(id),
        getMovieCast(id),
      ]);

      if (detailsData.error || castData.error) {
        setError(detailsData.error || castData.error || 'Failed to fetch details.');
        setMovie(null);
        setCast([]);
      } else {
        setMovie(detailsData);
        // Cast array is inside the 'cast' key of the response
        setCast(castData.cast.slice(0, 10)); // Display top 10 cast members
      }
    } catch (err) {
      setError('An unexpected error occurred while fetching movie details.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Only run fetch if movieId is available
    if (movieId) {
      fetchDetails(movieId);
      window.scrollTo(0, 0); 
    }
  }, [movieId, fetchDetails]);

  const formatDuration = (minutes) => {
    if (!minutes) return 'N/A';
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return `${h}h ${m}m`;
  };

  if (loading) {
    return <div className="loading-message">Loading Movie Details...</div>;
  }

  if (error || !movie) {
    return <div className="error-message">Error: {error || "Movie details not found."}</div>;
  }
  
  const posterUrl = movie.poster_path 
    ? `${IMAGE_BASE_URL}${movie.poster_path}` 
    : '/placeholder-movie.png';

  const genres = movie.genres.map(g => g.name).join(', ') || 'N/A';

  return (
    <div className="page-container movie-details-page">
      
      {/* --- 1. Movie Details Section --- */}
      <div className="details-section">
        <img src={posterUrl} alt={movie.title} className="details-poster" />
        
        <div className="details-info">
          <h1 className="details-title">{movie.title}</h1>
          
          <p className="details-tagline">{movie.tagline}</p>

          <div className="details-meta">
            <p>⭐ **Rating:** {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}</p>
            <p>⏱️ **Duration:** {formatDuration(movie.runtime)}</p>
            <p>🎬 **Genre:** {genres}</p>
            <p>🗓️ **Release Date:** {movie.release_date || 'N/A'}</p>
          </div>
          
          <div className="details-overview">
            <h3>Overview</h3>
            <p>{movie.overview || "No overview available."}</p>
          </div>
        </div>
      </div>

      <hr className="details-divider" />

      {/* --- 2. Cast Details Section --- */}
      <h2 className="cast-title">Top Billed Cast</h2>
      <div className="cast-grid">
        {cast.length > 0 ? (
          cast.map(member => (
            <CastCard key={member.credit_id} castMember={member} />
          ))
        ) : (
          <p className="no-cast-message">Cast information is unavailable.</p>
        )}
      </div>
    </div>
  );
}

export default MovieDetails;