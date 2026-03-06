import React, { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { getTrending, getImageUrl } from '../services/api'
import { useApp } from '../context/AppContext'

const truncate = (str, n) => str?.length > n ? str.substr(0, n - 1) + '...' : str

export default function Banner() {
  const [movies, setMovies] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [loading, setLoading] = useState(true)
  const { toggleMyList, isInMyList, openTrailer } = useApp()
  const navigate = useNavigate()

  useEffect(() => {
    getTrending('movie', 'week')
      .then((data) => {
        const filtered = data.results?.filter(m => m.backdrop_path) || []
        setMovies(filtered.slice(0, 8))
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  // Auto-cycle every 7 seconds
  useEffect(() => {
    if (movies.length <= 1) return
    const timer = setInterval(() => {
      setCurrentIndex(i => (i + 1) % movies.length)
    }, 7000)
    return () => clearInterval(timer)
  }, [movies.length])

  const movie = movies[currentIndex]
  const isListed = movie ? isInMyList(movie.id) : false

  const handleInfo = () => {
    if (!movie) return
    const type = movie.media_type === 'tv' ? 'tv' : 'movie'
    navigate(`/${type}/${movie.id}`)
  }

  const handlePlay = () => {
    if (!movie) return
    openTrailer(movie)
  }

  if (loading) {
    return (
      <div className="relative h-[80vh] md:h-[90vh] bg-gradient-to-r from-[#1a1a1a] to-[#0a0a0a] animate-pulse">
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 p-8 md:p-16 space-y-4">
          <div className="h-10 md:h-16 w-64 md:w-96 bg-gray-700/50 rounded skeleton" />
          <div className="h-4 w-80 md:w-[500px] bg-gray-700/40 rounded skeleton" />
          <div className="h-4 w-64 md:w-[400px] bg-gray-700/40 rounded skeleton" />
          <div className="flex gap-3">
            <div className="h-11 w-28 bg-gray-700/50 rounded skeleton" />
            <div className="h-11 w-32 bg-gray-700/50 rounded skeleton" />
          </div>
        </div>
      </div>
    )
  }

  if (!movie) return null

  return (
    <div className="relative h-[80vh] md:h-[90vh] min-h-[500px] overflow-hidden">
      {/* Backdrop Images */}
      <AnimatePresence mode="wait">
        <motion.div
          key={movie.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <img
            src={getImageUrl(movie.backdrop_path, '/original')}
            alt={movie.title || movie.name}
            className="absolute inset-0 w-full h-full object-cover object-center"
            loading="eager"
          />
        </motion.div>
      </AnimatePresence>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#141414]/30 via-transparent to-transparent" />

      {/* Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`content-${movie.id}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="absolute bottom-0 left-0 right-0 pb-16 md:pb-24 px-6 md:px-12 lg:px-16 max-w-2xl"
        >
          {/* Media Type Badge */}
          {movie.media_type === 'tv' && (
            <span className="inline-block bg-[#E50914] text-white text-xs font-bold px-2 py-0.5 rounded mb-3 tracking-wider uppercase">
              Series
            </span>
          )}

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-3 md:mb-4 leading-[1.05] text-shadow-lg">
            {movie.title || movie.name}
          </h1>

          {/* Meta info */}
          <div className="flex items-center gap-3 mb-3 text-sm md:text-base">
            <span className="text-green-400 font-bold">
              {Math.round((movie.vote_average || 0) * 10)}% Match
            </span>
            <span className="text-[#e5e5e5]">
              {(movie.release_date || movie.first_air_date || '').split('-')[0]}
            </span>
            <span className="border border-gray-500 text-gray-300 text-xs px-1.5 py-0.5 rounded-sm">
              HD
            </span>
          </div>

          {/* Overview */}
          <p className="text-sm md:text-base lg:text-lg text-[#e5e5e5] mb-5 md:mb-7 leading-relaxed max-w-xl text-shadow">
            {truncate(movie.overview, 180)}
          </p>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={handlePlay}
              className="flex items-center gap-2 bg-white text-black font-bold text-base md:text-lg px-5 md:px-8 py-2 md:py-3 rounded-md hover:bg-gray-200 transition-colors"
            >
              <svg className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
              <span>Play</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleInfo}
              className="flex items-center gap-2 bg-[rgba(109,109,110,0.7)] hover:bg-[rgba(109,109,110,0.5)] text-white font-bold text-base md:text-lg px-5 md:px-7 py-2 md:py-3 rounded-md transition-colors backdrop-blur-sm"
            >
              <svg className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
              </svg>
              <span>More Info</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => toggleMyList(movie)}
              className={`hidden sm:flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full border-2 transition-all ${
                isListed
                  ? 'bg-white border-white text-[#141414]'
                  : 'bg-transparent border-gray-400 text-white hover:border-white'
              }`}
              title={isListed ? 'Remove from My List' : 'Add to My List'}
            >
              {isListed ? (
                <svg className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                </svg>
              ) : (
                <svg className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                </svg>
              )}
            </motion.button>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Slide Indicators */}
      {movies.length > 1 && (
        <div className="absolute bottom-5 md:bottom-8 right-4 md:right-12 flex gap-1.5">
          {movies.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`transition-all duration-300 rounded-full ${
                idx === currentIndex
                  ? 'w-6 h-1.5 bg-white'
                  : 'w-1.5 h-1.5 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      )}

      {/* Age Rating */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 border-l-4 border-[#808080] bg-black/40 px-3 py-2 hidden md:block">
        <span className="text-[#e5e5e5] text-sm font-medium">
          {movie.adult ? '18+' : 'PG-13'}
        </span>
      </div>
    </div>
  )
}
