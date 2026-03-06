import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { getGenres } from '../services/api'

export default function GenreFilter({ selectedGenre, onGenreSelect }) {
  const [genres, setGenres] = useState([])

  useEffect(() => {
    getGenres()
      .then(data => setGenres(data?.genres || []))
      .catch(() => {})
  }, [])

  return (
    <div className="flex gap-2 flex-wrap">
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => onGenreSelect(null)}
        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
          !selectedGenre
            ? 'bg-white text-black'
            : 'bg-[#2a2a2a] text-[#e5e5e5] hover:bg-[#3a3a3a] border border-gray-700'
        }`}
      >
        All
      </motion.button>
      {genres.map(genre => (
        <motion.button
          key={genre.id}
          whileTap={{ scale: 0.95 }}
          onClick={() => onGenreSelect(genre.id)}
          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
            selectedGenre === genre.id
              ? 'bg-[#E50914] text-white'
              : 'bg-[#2a2a2a] text-[#e5e5e5] hover:bg-[#3a3a3a] border border-gray-700'
          }`}
        >
          {genre.name}
        </motion.button>
      ))}
    </div>
  )
}
