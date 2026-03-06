import React from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../context/AppContext'
import MovieCard from '../components/MovieCard'
import TrailerModal from '../components/TrailerModal'

export default function MyList() {
  const { myList } = useApp()

  return (
    <div className="min-h-screen bg-[#141414] pt-20 md:pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-black text-white">My List</h1>
          {myList.length > 0 && (
            <p className="text-gray-400 mt-1">
              {myList.length} title{myList.length !== 1 ? 's' : ''}
            </p>
          )}
        </motion.div>

        {/* Empty State */}
        {myList.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center justify-center py-24 gap-5 text-center"
          >
            <div className="w-24 h-24 bg-[#1a1a1a] rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Your list is empty</h3>
              <p className="text-gray-400 max-w-sm">
                Add movies and TV shows to your list to watch them later
              </p>
            </div>
            <Link
              to="/"
              className="mt-2 flex items-center gap-2 bg-[#E50914] hover:bg-[#b20710] text-white font-bold px-6 py-3 rounded-md transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Browse Netflix
            </Link>
          </motion.div>
        )}

        {/* Grid */}
        <AnimatePresence>
          {myList.length > 0 && (
            <motion.div
              layout
              className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-2 md:gap-3"
            >
              <AnimatePresence>
                {myList.map((movie, index) => (
                  <motion.div
                    key={movie.id}
                    layout
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={{ duration: 0.25, delay: index * 0.03 }}
                  >
                    <MovieCard movie={movie} size="small" />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <TrailerModal />
    </div>
  )
}
