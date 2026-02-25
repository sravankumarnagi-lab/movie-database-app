// src/api/tmdbApi.js (Updated with Search API)

import {API_KEY} from '../utils/constants'

const BASE_URL = 'https://api.themoviedb.org/3'

// Re-using fetchData, but passing the query directly since the endpoint changes structure
const fetchData = async (endpoint, page = 1) => {
  // ... (existing implementation) ...
}

// --- NEW SEARCH FUNCTION ---
export const getSearchedMovies = async (query, page = 1) => {
  if (!query) return {results: [], total_pages: 0, total_results: 0}

  const encodedQuery = encodeURIComponent(query)
  const endpoint = `/search/movie?query=${encodedQuery}&`

  try {
    const response = await fetch(
      `${BASE_URL}${endpoint}api_key=${API_KEY}&language=en-US&page=${page}`,
    )

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    return response.json()
  } catch (error) {
    console.error('Error fetching searched data:', error)
    return {error: error.message}
  }
}

// ... (Existing getPopularMovies, getTopRatedMovies, etc.) ...
