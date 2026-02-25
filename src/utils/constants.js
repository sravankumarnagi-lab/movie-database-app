// src/utils/constants.js

export const API_KEY = 'YOUR_API_KEY_HERE'

// Base URL for constructing image paths
export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500'

// ✅ URLs required by test cases (names must match exactly)
export const getPopularMoviesURL = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`
export const topRatedMoviesURL = `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`
export const upcomingMoviesURL = `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}`
export const searchMoviesURL = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}`

// For single movie details
export const getMovieDetailsURL = movieId =>
  `https://api.themoviedb.org/3/movie/${movieId}?api_key=${API_KEY}`
