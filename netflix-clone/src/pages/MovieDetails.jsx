import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  getMovieDetails,
  getTVDetails,
  getImageUrl,
} from '../services/api'
import { useApp } from '../context/AppContext'
import MovieCard from '../components/MovieCard'
import TrailerModal from '../components/TrailerModal'
import LoadingSpinner from '../components/LoadingSpinner'
import { SkeletonRow } from '../components/SkeletonCard'

const GENRE_MAP = {
  28: 'Action', 12: 'Adventure', 16: 'Animation', 35: 'Comedy',
  80: 'Crime', 99: 'Documentary', 18: 'Drama', 10751: 'Family',
  14: 'Fantasy', 36: 'History', 27: 'Horror', 10402: 'Music',
  9648: 'Mystery', 10749: 'Romance', 878: 'Sci-Fi', 10770: 'TV Movie',
  53: 'Thriller', 10752: 'War', 37: 'Western',
  10759: 'Action & Adventure', 10762: 'Kids', 10763: 'News',
  10764: 'Reality', 10765: 'Sci-Fi & Fantasy', 10766: 'Soap',
  10767: 'Talk', 10768: 'War & Politics',
}

const formatRuntime = (minutes) => {
  if (!minutes) return null
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return h > 0 ? `${h}h ${m}m` : `${m}m`
}

const formatMoney = (amount) => {
  if (!amount || amount === 0) return null
  if (amount >= 1e9) return `$${(amount / 1e9).toFixed(1)}B`
  if (amount >= 1e6) return `$${(amount / 1e6).toFixed(0)}M`
  return `$${amount.toLocaleString()}`
}

export default function MovieDetails({ type = 'movie' }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const { toggleMyList, isInMyList, openTrailer } = useApp()

  const [details, setDetails] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    setLoading(true)
    setError(null)
    const fetchFn = type === 'tv' ? getTVDetails : getMovieDetails

    fetchFn(id)
      .then(setDetails)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [id, type])

  if (loading) return <LoadingSpinner />
  if (error) {
    return (
      <div className="min-h-screen bg-[#141414] flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-white text-xl font-bold">Oops!</p>
          <p className="text-gray-400">{error}</p>
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-2 bg-[#E50914] text-white rounded-md hover:bg-[#b20710] transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    )
  }
  if (!details) return null

  const title = details.title || details.name
  const year = (details.release_date || details.first_air_date || '').split('-')[0]
  const runtime = type === 'movie'
    ? formatRuntime(details.runtime)
    : details.number_of_seasons ? `${details.number_of_seasons} Season${details.number_of_seasons > 1 ? 's' : ''}` : null

  const genres = details.genres || []
  const cast = details.credits?.cast?.slice(0, 12) || []
  const similarMovies = details.similar?.results?.slice(0, 16) || []
  const inList = isInMyList(details.id)

  const backdropUrl = getImageUrl(details.backdrop_path, '/original')
  const posterUrl = getImageUrl(details.poster_path, '/w500')

  const tabs = ['overview', 'cast', 'similar']

  return (
    <div className="min-h-screen bg-[#141414]">
      {/* Hero Backdrop */}
      <div className="relative h-[50vh] sm:h-[60vh] md:h-[70vh] overflow-hidden">
        {details.backdrop_path && (
          <img
            src={backdropUrl}
            alt={title}
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
        )}
        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-[#141414]/40" />

        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-20 left-4 md:left-8 lg:left-12 z-10 flex items-center gap-2 text-white bg-black/50 hover:bg-black/70 px-3 py-2 rounded-full transition-all text-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span>Back</span>
        </button>

        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="absolute bottom-0 left-0 px-4 md:px-8 lg:px-12 pb-8 md:pb-12 max-w-3xl"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-2">
            {title}
          </h1>

          <div className="flex flex-wrap items-center gap-2 md:gap-3 text-sm mb-5">
            <span className="text-green-400 font-bold">
              {Math.round((details.vote_average || 0) * 10)}% Match
            </span>
            {year && <span className="text-[#e5e5e5]">{year}</span>}
            {runtime && <span className="text-[#e5e5e5]">{runtime}</span>}
            <span className="border border-gray-500 text-gray-300 text-xs px-1.5 py-0.5 rounded-sm">
              {details.adult ? '18+' : 'PG-13'}
            </span>
            <span className="border border-gray-500 text-gray-300 text-xs px-1.5 py-0.5 rounded-sm">HD</span>
          </div>

          <div className="flex flex-wrap gap-3">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => openTrailer(details)}
              className="flex items-center gap-2 bg-white text-black font-bold px-6 py-2.5 rounded-md hover:bg-gray-200 transition-colors text-sm md:text-base"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
              Play
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => toggleMyList(details)}
              className={`flex items-center gap-2 font-bold px-5 py-2.5 rounded-md transition-all text-sm md:text-base ${
                inList
                  ? 'bg-white text-black'
                  : 'bg-[rgba(109,109,110,0.7)] hover:bg-[rgba(109,109,110,0.5)] text-white'
              }`}
            >
              {inList ? (
                <>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                  In My List
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                  </svg>
                  My List
                </>
              )}
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Details Section */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 -mt-4 relative z-10">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Left: Poster (hidden on mobile) */}
          <div className="hidden lg:block flex-shrink-0 w-48 xl:w-56 -mt-16">
            {details.poster_path && (
              <motion.img
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                src={posterUrl}
                alt={title}
                className="w-full rounded-lg shadow-2xl border border-gray-700/30"
              />
            )}
          </div>

          {/* Right: Info */}
          <div className="flex-1 pt-4">
            {/* Genre Tags */}
            <div className="flex flex-wrap gap-2 mb-5">
              {genres.map(g => (
                <span key={g.id} className="px-2.5 py-1 bg-[#E50914]/15 text-[#E50914] border border-[#E50914]/30 rounded-full text-xs font-medium">
                  {g.name}
                </span>
              ))}
            </div>

            {/* Tabs */}
            <div className="flex gap-1 border-b border-gray-800 mb-6">
              {tabs.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2.5 text-sm font-medium capitalize transition-all relative ${
                    activeTab === tab
                      ? 'text-white'
                      : 'text-gray-500 hover:text-gray-300'
                  }`}
                >
                  {tab}
                  {activeTab === tab && (
                    <motion.div
                      layoutId="tabIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E50914] rounded-full"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <p className="text-[#e5e5e5] text-sm md:text-base leading-relaxed">
                  {details.overview || 'No overview available.'}
                </p>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <div className="bg-[#1a1a1a] rounded-lg p-3.5">
                    <p className="text-gray-400 text-xs mb-1">Rating</p>
                    <div className="flex items-center gap-1.5">
                      <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                      <span className="text-white font-bold">{parseFloat(details.vote_average || 0).toFixed(1)}</span>
                      <span className="text-gray-400 text-xs">({(details.vote_count || 0).toLocaleString()})</span>
                    </div>
                  </div>

                  {year && (
                    <div className="bg-[#1a1a1a] rounded-lg p-3.5">
                      <p className="text-gray-400 text-xs mb-1">Year</p>
                      <p className="text-white font-semibold">{year}</p>
                    </div>
                  )}

                  {runtime && (
                    <div className="bg-[#1a1a1a] rounded-lg p-3.5">
                      <p className="text-gray-400 text-xs mb-1">
                        {type === 'tv' ? 'Seasons' : 'Runtime'}
                      </p>
                      <p className="text-white font-semibold">{runtime}</p>
                    </div>
                  )}

                  {details.status && (
                    <div className="bg-[#1a1a1a] rounded-lg p-3.5">
                      <p className="text-gray-400 text-xs mb-1">Status</p>
                      <p className="text-white font-semibold text-sm">{details.status}</p>
                    </div>
                  )}

                  {formatMoney(details.budget) && (
                    <div className="bg-[#1a1a1a] rounded-lg p-3.5">
                      <p className="text-gray-400 text-xs mb-1">Budget</p>
                      <p className="text-white font-semibold">{formatMoney(details.budget)}</p>
                    </div>
                  )}

                  {formatMoney(details.revenue) && (
                    <div className="bg-[#1a1a1a] rounded-lg p-3.5">
                      <p className="text-gray-400 text-xs mb-1">Revenue</p>
                      <p className="text-green-400 font-semibold">{formatMoney(details.revenue)}</p>
                    </div>
                  )}
                </div>

                {/* Tagline */}
                {details.tagline && (
                  <p className="text-gray-500 italic text-sm border-l-2 border-[#E50914] pl-3">
                    "{details.tagline}"
                  </p>
                )}
              </motion.div>
            )}

            {/* Cast Tab */}
            {activeTab === 'cast' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                {cast.length === 0 ? (
                  <p className="text-gray-400">No cast information available.</p>
                ) : (
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 md:gap-4">
                    {cast.map((person) => (
                      <div key={person.id} className="text-center">
                        <div className="w-full aspect-square rounded-full overflow-hidden bg-[#1a1a1a] mb-1.5 mx-auto max-w-[80px]">
                          {person.profile_path ? (
                            <img
                              src={getImageUrl(person.profile_path, '/w185')}
                              alt={person.name}
                              loading="lazy"
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <svg className="w-8 h-8 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                              </svg>
                            </div>
                          )}
                        </div>
                        <p className="text-white text-xs font-medium leading-tight truncate">{person.name}</p>
                        <p className="text-gray-500 text-[10px] mt-0.5 truncate">{person.character}</p>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* Similar Tab */}
            {activeTab === 'similar' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                {similarMovies.length === 0 ? (
                  <p className="text-gray-400">No similar titles found.</p>
                ) : (
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-2 md:gap-3">
                    {similarMovies.map((movie) => (
                      <MovieCard
                        key={movie.id}
                        movie={{ ...movie, media_type: type }}
                        size="small"
                      />
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </div>

        {/* Production Companies */}
        {details.production_companies?.length > 0 && (
          <div className="mt-12 pb-16 border-t border-gray-800 pt-8">
            <h3 className="text-gray-400 text-sm font-medium mb-4 uppercase tracking-wider">Production</h3>
            <div className="flex flex-wrap gap-4 items-center">
              {details.production_companies.filter(c => c.logo_path).slice(0, 6).map(company => (
                <div key={company.id} className="bg-[#1a1a1a] rounded-lg p-3 h-12 flex items-center">
                  <img
                    src={getImageUrl(company.logo_path, '/w200')}
                    alt={company.name}
                    className="h-full w-auto object-contain opacity-70 hover:opacity-100 transition-opacity max-w-[100px]"
                    style={{ filter: 'invert(1) brightness(0.8)' }}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <TrailerModal />
    </div>
  )
}
