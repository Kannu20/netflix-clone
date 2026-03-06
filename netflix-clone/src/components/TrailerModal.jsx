import React, { useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../context/AppContext'
import { getMovieVideos, getTVVideos, getImageUrl } from '../services/api'
import { useKeyPress } from '../hooks/useCustomHooks'

export default function TrailerModal() {
  const { isTrailerOpen, trailerMovie, closeTrailer } = useApp()
  const [videoKey, setVideoKey] = useState(null)
  const [videoLoading, setVideoLoading] = useState(false)
  const [videoError, setVideoError] = useState(false)

  useKeyPress('Escape', closeTrailer)

  useEffect(() => {
    if (!trailerMovie || !isTrailerOpen) {
      setVideoKey(null)
      setVideoError(false)
      return
    }

    setVideoLoading(true)
    setVideoError(false)

    const fetchVideo = async () => {
      try {
        const mediaType = trailerMovie.media_type === 'tv' ? 'tv' : 'movie'
        const fetchFn = mediaType === 'tv' ? getTVVideos : getMovieVideos
        const data = await fetchFn(trailerMovie.id)
        const videos = data?.results || []

        // Priority: official trailer > teaser > any YouTube video
        const trailer = videos.find(
          v => v.site === 'YouTube' && v.type === 'Trailer' && v.official
        ) || videos.find(
          v => v.site === 'YouTube' && v.type === 'Trailer'
        ) || videos.find(
          v => v.site === 'YouTube' && v.type === 'Teaser'
        ) || videos.find(
          v => v.site === 'YouTube'
        )

        if (trailer) {
          setVideoKey(trailer.key)
        } else {
          setVideoError(true)
        }
      } catch {
        setVideoError(true)
      } finally {
        setVideoLoading(false)
      }
    }

    fetchVideo()
  }, [trailerMovie, isTrailerOpen])

  const handleBackdropClick = useCallback((e) => {
    if (e.target === e.currentTarget) closeTrailer()
  }, [closeTrailer])

  if (!trailerMovie) return null

  const title = trailerMovie.title || trailerMovie.name
  const backdropUrl = trailerMovie.backdrop_path
    ? getImageUrl(trailerMovie.backdrop_path, '/w780')
    : null

  return (
    <AnimatePresence>
      {isTrailerOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-8"
          onClick={handleBackdropClick}
        >
          {/* Backdrop blur overlay */}
          <div className="absolute inset-0 bg-black/85 backdrop-blur-sm" />

          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="relative bg-[#181818] rounded-xl overflow-hidden w-full max-w-3xl xl:max-w-4xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeTrailer}
              className="absolute top-3 right-3 z-20 w-9 h-9 bg-[#181818] hover:bg-[#2a2a2a] text-white rounded-full flex items-center justify-center transition-colors border border-gray-600/50"
              aria-label="Close trailer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Video Area */}
            <div className="relative w-full bg-black" style={{ paddingTop: '56.25%' }}>
              {videoLoading && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 border-4 border-[#E50914]/30 border-t-[#E50914] rounded-full animate-spin" />
                </div>
              )}

              {!videoLoading && videoKey && (
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${videoKey}?autoplay=1&rel=0&modestbranding=1&enablejsapi=1`}
                  title={`${title} Trailer`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}

              {!videoLoading && videoError && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                  {backdropUrl && (
                    <img
                      src={backdropUrl}
                      alt={title}
                      className="absolute inset-0 w-full h-full object-cover opacity-30"
                    />
                  )}
                  <div className="relative z-10 text-center px-6">
                    <div className="w-16 h-16 bg-[#E50914]/20 rounded-full flex items-center justify-center mx-auto mb-3">
                      <svg className="w-8 h-8 text-[#E50914]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                    <p className="text-white font-semibold text-lg">Trailer Not Available</p>
                    <p className="text-gray-400 text-sm mt-1">No trailer found for this title</p>
                  </div>
                </div>
              )}
            </div>

            {/* Movie Info */}
            <div className="p-4 md:p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h2 className="text-xl md:text-2xl font-bold text-white leading-tight truncate">{title}</h2>
                  <div className="flex flex-wrap items-center gap-2 mt-1.5">
                    <span className="text-green-400 font-semibold text-sm">
                      {Math.round((trailerMovie.vote_average || 0) * 10)}% Match
                    </span>
                    <span className="text-gray-400 text-sm">
                      {(trailerMovie.release_date || trailerMovie.first_air_date || '').split('-')[0]}
                    </span>
                    <span className="border border-gray-500 text-gray-300 text-xs px-1.5 py-0.5 rounded-sm">
                      {trailerMovie.adult ? '18+' : 'PG-13'}
                    </span>
                    <span className="border border-gray-500 text-gray-300 text-xs px-1.5 py-0.5 rounded-sm">HD</span>
                    {trailerMovie.media_type === 'tv' && (
                      <span className="bg-[#E50914]/20 text-[#E50914] text-xs font-medium px-2 py-0.5 rounded-sm">
                        Series
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-1 flex-shrink-0">
                  <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                  <span className="text-white font-bold text-sm">
                    {parseFloat(trailerMovie.vote_average || 0).toFixed(1)}
                  </span>
                </div>
              </div>

              {trailerMovie.overview && (
                <p className="text-gray-300 text-sm mt-3 leading-relaxed line-clamp-3">
                  {trailerMovie.overview}
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
