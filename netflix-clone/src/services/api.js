import axios from 'axios'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL || 'https://api.themoviedb.org/3'

export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p'
export const BACKDROP_SIZE = '/original'
export const POSTER_SIZE = '/w500'
export const POSTER_SIZE_SM = '/w342'

const tmdbApi = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
    language: 'en-US',
  },
  timeout: 10000,
})

// Request interceptor
tmdbApi.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
)

// Response interceptor
tmdbApi.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.status_message || error.message || 'Something went wrong'
    return Promise.reject(new Error(message))
  }
)

export const getImageUrl = (path, size = POSTER_SIZE) => {
  if (!path) return '/placeholder.svg'
  return `${IMAGE_BASE_URL}${size}${path}`
}

// ─── Movies ───────────────────────────────────────────────────────────────────

export const getTrending = (mediaType = 'all', timeWindow = 'week') =>
  tmdbApi.get(`/trending/${mediaType}/${timeWindow}`)

export const getTopRated = () =>
  tmdbApi.get('/movie/top_rated')

export const getPopular = () =>
  tmdbApi.get('/movie/popular')

export const getUpcoming = () =>
  tmdbApi.get('/movie/upcoming')

export const getNetflixOriginals = () =>
  tmdbApi.get('/discover/tv', { params: { with_networks: 213 } })

export const getActionMovies = () =>
  tmdbApi.get('/discover/movie', { params: { with_genres: 28 } })

export const getComedyMovies = () =>
  tmdbApi.get('/discover/movie', { params: { with_genres: 35 } })

export const getHorrorMovies = () =>
  tmdbApi.get('/discover/movie', { params: { with_genres: 27 } })

export const getRomanceMovies = () =>
  tmdbApi.get('/discover/movie', { params: { with_genres: 10749 } })

export const getDocumentaries = () =>
  tmdbApi.get('/discover/movie', { params: { with_genres: 99 } })

export const getSciFiMovies = () =>
  tmdbApi.get('/discover/movie', { params: { with_genres: 878 } })

// ─── Movie Details ────────────────────────────────────────────────────────────

export const getMovieDetails = (movieId) =>
  tmdbApi.get(`/movie/${movieId}`, {
    params: { append_to_response: 'credits,similar,videos' }
  })

export const getTVDetails = (tvId) =>
  tmdbApi.get(`/tv/${tvId}`, {
    params: { append_to_response: 'credits,similar,videos' }
  })

export const getMovieVideos = (movieId) =>
  tmdbApi.get(`/movie/${movieId}/videos`)

export const getTVVideos = (tvId) =>
  tmdbApi.get(`/tv/${tvId}/videos`)

export const getMovieCredits = (movieId) =>
  tmdbApi.get(`/movie/${movieId}/credits`)

export const getSimilarMovies = (movieId) =>
  tmdbApi.get(`/movie/${movieId}/similar`)

// ─── Search ───────────────────────────────────────────────────────────────────

export const searchMulti = (query, page = 1) =>
  tmdbApi.get('/search/multi', { params: { query, page } })

export const searchMovies = (query, page = 1) =>
  tmdbApi.get('/search/movie', { params: { query, page } })

export const searchTV = (query, page = 1) =>
  tmdbApi.get('/search/tv', { params: { query, page } })

// ─── Genres ───────────────────────────────────────────────────────────────────

export const getGenres = () =>
  tmdbApi.get('/genre/movie/list')

export const getTVGenres = () =>
  tmdbApi.get('/genre/tv/list')

export const getMoviesByGenre = (genreId, page = 1) =>
  tmdbApi.get('/discover/movie', { params: { with_genres: genreId, page } })

export default tmdbApi
