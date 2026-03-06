import React, { useState, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import MovieCard from './MovieCard'
import SkeletonCard from './SkeletonCard'
import { useFetch } from '../hooks/useCustomHooks'

export default function Row({ title, fetchFn, size = 'default', isNetflixOriginal = false }) {
  const [scrollPosition, setScrollPosition] = useState(0)
  const rowRef = useRef(null)
  const { data, loading, error } = useFetch(fetchFn)

  const movies = data?.results || []

  const scroll = useCallback((direction) => {
    const row = rowRef.current
    if (!row) return
    const scrollAmount = row.offsetWidth * 0.75
    const newPosition = direction === 'left'
      ? row.scrollLeft - scrollAmount
      : row.scrollLeft + scrollAmount

    row.scrollTo({ left: newPosition, behavior: 'smooth' })
  }, [])

  const handleScroll = useCallback(() => {
    if (rowRef.current) {
      setScrollPosition(rowRef.current.scrollLeft)
    }
  }, [])

  const canScrollLeft = scrollPosition > 0
  const canScrollRight = rowRef.current
    ? rowRef.current.scrollLeft < (rowRef.current.scrollWidth - rowRef.current.offsetWidth - 10)
    : true

  if (error) return null

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      className="relative mb-8 md:mb-10 group/row"
    >
      {/* Row Title */}
      <div className="px-4 md:px-8 lg:px-12 mb-2 md:mb-3 flex items-center gap-3">
        <h2 className={`text-sm sm:text-base md:text-lg lg:text-xl font-bold ${
          isNetflixOriginal ? 'text-[#E50914]' : 'text-white'
        }`}>
          {title}
        </h2>
        {isNetflixOriginal && (
          <div className="flex items-center gap-1">
            <div className="w-1 h-1 rounded-full bg-[#E50914]" />
            <span className="text-[#E50914] text-xs font-medium hidden sm:inline">NETFLIX ORIGINALS</span>
          </div>
        )}
        {/* View All link */}
        <button className="ml-auto text-xs text-[#54b9c5] hover:text-white transition-colors opacity-0 group-hover/row:opacity-100 flex items-center gap-1">
          <span>Explore All</span>
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Scroll Container */}
      <div className="relative">
        {/* Left Arrow */}
        {canScrollLeft && (
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-0 bottom-0 z-10 w-10 md:w-12 flex items-center justify-center bg-gradient-to-r from-[#141414] to-transparent opacity-0 group-hover/row:opacity-100 transition-opacity"
            aria-label="Scroll left"
          >
            <div className="w-8 h-8 md:w-10 md:h-10 bg-black/70 rounded-full flex items-center justify-center hover:bg-black/90 transition-colors border border-gray-600/50">
              <svg className="w-4 h-4 md:w-5 md:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </div>
          </button>
        )}

        {/* Movies List */}
        <div
          ref={rowRef}
          onScroll={handleScroll}
          className="flex gap-2 md:gap-3 overflow-x-scroll hide-scrollbar px-4 md:px-8 lg:px-12 pb-2"
        >
          {loading
            ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
            : movies.map((movie, index) => (
              <motion.div
                key={movie.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
              >
                <MovieCard movie={movie} size={size} />
              </motion.div>
            ))
          }
        </div>

        {/* Right Arrow */}
        {(loading || canScrollRight) && (
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-0 bottom-0 z-10 w-10 md:w-12 flex items-center justify-center bg-gradient-to-l from-[#141414] to-transparent opacity-0 group-hover/row:opacity-100 transition-opacity"
            aria-label="Scroll right"
          >
            <div className="w-8 h-8 md:w-10 md:h-10 bg-black/70 rounded-full flex items-center justify-center hover:bg-black/90 transition-colors border border-gray-600/50">
              <svg className="w-4 h-4 md:w-5 md:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </button>
        )}
      </div>
    </motion.section>
  )
}
