import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getImageUrl } from '../services/api'
import { useApp } from '../context/AppContext'

const GENRE_MAP = {
  28: 'Action', 12: 'Adventure', 16: 'Animation', 35: 'Comedy',
  80: 'Crime', 99: 'Documentary', 18: 'Drama', 10751: 'Family',
  14: 'Fantasy', 36: 'History', 27: 'Horror', 10402: 'Music',
  9648: 'Mystery', 10749: 'Romance', 878: 'Sci-Fi', 10770: 'TV Movie',
  53: 'Thriller', 10752: 'War', 37: 'Western',
}

const formatVoteAverage = (vote) => {
  if (!vote) return '0.0'
  return parseFloat(vote).toFixed(1)
}

export default function MovieCard({ movie, size = 'default' }) {
  const [imgError, setImgError] = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)
  const { toggleMyList, isInMyList, openTrailer } = useApp()
  const navigate = useNavigate()

  const title = movie.title || movie.name || 'Untitled'
  const inList = isInMyList(movie.id)
  const year = (movie.release_date || movie.first_air_date || '').split('-')[0]
  const genres = (movie.genre_ids || []).slice(0, 2).map(id => GENRE_MAP[id]).filter(Boolean)
  const rating = formatVoteAverage(movie.vote_average)
  const mediaType = movie.media_type === 'tv' ? 'tv' : 'movie'

  const sizeClasses = {
    small: 'w-[120px] sm:w-[140px] md:w-[160px]',
    default: 'w-[140px] sm:w-[160px] md:w-[180px] lg:w-[200px]',
    large: 'w-[160px] sm:w-[180px] md:w-[210px] lg:w-[240px]',
  }

  const handleClick = () => {
    navigate(`/${mediaType}/${movie.id}`)
  }

  const handlePlayClick = (e) => {
    e.stopPropagation()
    openTrailer(movie)
  }

  const handleListClick = (e) => {
    e.stopPropagation()
    toggleMyList(movie)
  }

  const posterSrc = imgError
    ? `https://via.placeholder.com/200x300/1a1a1a/666?text=${encodeURIComponent(title)}`
    : getImageUrl(movie.poster_path, '/w342')

  return (
    <motion.div
      className={`${sizeClasses[size]} flex-shrink-0 relative group cursor-pointer`}
      whileHover={{ scale: 1.05, zIndex: 10 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      onClick={handleClick}
    >
      {/* Poster Image */}
      <div className="relative w-full aspect-[2/3] rounded-md overflow-hidden bg-[#1a1a1a]">
        {!imgLoaded && (
          <div
            className="absolute inset-0 rounded-md"
            style={{
              background: 'linear-gradient(90deg, #1a1a1a 25%, #2a2a2a 50%, #1a1a1a 75%)',
              backgroundSize: '200% 100%',
              animation: 'shimmer 1.5s infinite',
            }}
          />
        )}
        <img
          src={posterSrc}
          alt={title}
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          onError={() => { setImgError(true); setImgLoaded(true) }}
          className={`w-full h-full object-cover transition-all duration-300 group-hover:brightness-50 ${
            imgLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Hover Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 flex flex-col justify-between p-2 md:p-3"
        >
          {/* Top - Rating */}
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-1 bg-black/70 rounded px-1.5 py-0.5">
              <svg className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
              <span className="text-white text-[10px] md:text-xs font-bold">{rating}</span>
            </div>
            {year && (
              <span className="text-white/80 text-[10px] md:text-xs bg-black/60 rounded px-1.5 py-0.5">
                {year}
              </span>
            )}
          </div>

          {/* Bottom - Actions */}
          <div>
            {/* Genre tags */}
            {genres.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-2">
                {genres.map(g => (
                  <span key={g} className="text-[9px] md:text-[10px] bg-[#E50914]/80 text-white rounded px-1.5 py-0.5">
                    {g}
                  </span>
                ))}
              </div>
            )}

            {/* Action buttons */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={handlePlayClick}
                className="flex-1 flex items-center justify-center gap-1 bg-white text-black text-[11px] md:text-xs font-bold py-1.5 rounded hover:bg-gray-200 transition-colors"
              >
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
                <span className="hidden sm:inline">Play</span>
              </button>
              <button
                onClick={handleListClick}
                className={`w-7 h-7 md:w-8 md:h-8 flex items-center justify-center rounded-full border transition-all ${
                  inList
                    ? 'bg-white border-white text-[#141414]'
                    : 'bg-black/60 border-gray-400 text-white hover:border-white'
                }`}
                title={inList ? 'Remove from list' : 'Add to list'}
              >
                {inList ? (
                  <svg className="w-3 h-3 md:w-4 md:h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                ) : (
                  <svg className="w-3 h-3 md:w-4 md:h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                  </svg>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Title below card */}
      <p className="mt-1.5 text-[11px] md:text-xs text-[#e5e5e5] group-hover:text-white transition-colors truncate px-0.5 leading-snug">
        {title}
      </p>
    </motion.div>
  )
}
