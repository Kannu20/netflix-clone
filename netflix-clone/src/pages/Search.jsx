import React, { useState, useEffect, useRef } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { searchMulti, getImageUrl } from '../services/api'
import { useDebounce } from '../hooks/useCustomHooks'
import MovieCard from '../components/MovieCard'
import LoadingSpinner from '../components/LoadingSpinner'
import TrailerModal from '../components/TrailerModal'

const RESULTS_PER_PAGE = 20

export default function Search() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const initialQuery = searchParams.get('q') || ''

  const [query, setQuery] = useState(initialQuery)
  const [results, setResults] = useState([])
  const [suggestions, setSuggestions] = useState([])
  const [loading, setLoading] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [totalResults, setTotalResults] = useState(0)
  const [error, setError] = useState(null)
  const [filter, setFilter] = useState('all') // all | movie | tv

  const debouncedQuery = useDebounce(query, 400)
  const inputRef = useRef(null)
  const suggestionsRef = useRef(null)

  // Auto-focus on mount
  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  // Fetch suggestions while typing (fast, lightweight)
  useEffect(() => {
    if (!debouncedQuery.trim() || debouncedQuery.length < 2) {
      setSuggestions([])
      return
    }
    searchMulti(debouncedQuery, 1)
      .then(data => {
        const filtered = (data?.results || [])
          .filter(r => r.media_type !== 'person' && (r.title || r.name))
          .slice(0, 6)
        setSuggestions(filtered)
      })
      .catch(() => {})
  }, [debouncedQuery])

  // Full search
  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setResults([])
      setTotalResults(0)
      return
    }
    setLoading(true)
    setError(null)
    searchMulti(debouncedQuery, 1)
      .then(data => {
        const allResults = (data?.results || []).filter(
          r => r.media_type !== 'person' && (r.poster_path || r.backdrop_path)
        )
        setResults(allResults)
        setTotalResults(data?.total_results || 0)
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [debouncedQuery])

  // Update URL param
  useEffect(() => {
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`, { replace: true })
    }
  }, [query, navigate])

  const handleInputChange = (e) => {
    setQuery(e.target.value)
    setShowSuggestions(true)
  }

  const handleSuggestionClick = (item) => {
    setQuery(item.title || item.name)
    setSuggestions([])
    setShowSuggestions(false)
  }

  const clearSearch = () => {
    setQuery('')
    setResults([])
    setTotalResults(0)
    setSuggestions([])
    inputRef.current?.focus()
  }

  const filteredResults = results.filter(r => {
    if (filter === 'movie') return r.media_type === 'movie'
    if (filter === 'tv') return r.media_type === 'tv'
    return true
  })

  return (
    <div className="min-h-screen bg-[#141414] pt-20 md:pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
        {/* Search Header */}
        <div className="mb-6 md:mb-8">
          <div className="relative max-w-2xl">
            {/* Search Input */}
            <div className="flex items-center bg-[#1a1a1a] border border-gray-700 focus-within:border-white/50 rounded-lg px-4 py-3 gap-3 transition-all">
              <svg className="w-5 h-5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={handleInputChange}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                onKeyDown={e => e.key === 'Escape' && setShowSuggestions(false)}
                placeholder="Search for movies, TV shows..."
                className="flex-1 bg-transparent text-white text-base md:text-lg placeholder-gray-500 outline-none"
              />
              {query && (
                <button onClick={clearSearch} className="text-gray-400 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>

            {/* Search Suggestions Dropdown */}
            <AnimatePresence>
              {showSuggestions && suggestions.length > 0 && (
                <motion.div
                  ref={suggestionsRef}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-0 right-0 mt-1 bg-[#1a1a1a] border border-gray-700 rounded-lg overflow-hidden z-50 shadow-2xl"
                >
                  {suggestions.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleSuggestionClick(item)}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[#2a2a2a] transition-colors text-left"
                    >
                      <div className="w-8 h-12 flex-shrink-0 rounded overflow-hidden bg-[#2a2a2a]">
                        {item.poster_path ? (
                          <img
                            src={getImageUrl(item.poster_path, '/w92')}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <svg className="w-4 h-4 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M18 4H6c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-2 10H8v-2h8v2zm0-4H8V8h8v2z"/>
                            </svg>
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm font-medium truncate">
                          {item.title || item.name}
                        </p>
                        <p className="text-gray-400 text-xs mt-0.5 flex items-center gap-1">
                          <span className={item.media_type === 'tv' ? 'text-[#E50914]' : 'text-blue-400'}>
                            {item.media_type === 'tv' ? 'TV Series' : 'Movie'}
                          </span>
                          {(item.release_date || item.first_air_date) && (
                            <>
                              <span className="text-gray-600">•</span>
                              <span>{(item.release_date || item.first_air_date).split('-')[0]}</span>
                            </>
                          )}
                        </p>
                      </div>
                      <svg className="w-4 h-4 text-gray-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Filter Tabs + Results Count */}
          {query && !loading && (
            <div className="flex items-center justify-between mt-5 gap-4 flex-wrap">
              <div className="flex gap-2">
                {['all', 'movie', 'tv'].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-all ${
                      filter === f
                        ? 'bg-white text-black'
                        : 'bg-[#2a2a2a] text-gray-300 hover:bg-[#3a3a3a]'
                    }`}
                  >
                    {f === 'all' ? 'All' : f === 'tv' ? 'TV Shows' : 'Movies'}
                  </button>
                ))}
              </div>
              {totalResults > 0 && (
                <p className="text-gray-400 text-sm">
                  <span className="text-white font-medium">{filteredResults.length}</span> results
                  {query && <> for <span className="text-white italic">"{query}"</span></>}
                </p>
              )}
            </div>
          )}
        </div>

        {/* States */}
        {!query.trim() && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-24 gap-4 text-center"
          >
            <div className="w-20 h-20 bg-[#1a1a1a] rounded-full flex items-center justify-center mb-2">
              <svg className="w-10 h-10 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white">Search Netflix</h3>
            <p className="text-gray-400 max-w-xs">
              Find your next favorite movie or TV show
            </p>
          </motion.div>
        )}

        {loading && <LoadingSpinner fullPage={false} />}

        {error && !loading && (
          <div className="flex flex-col items-center py-16 gap-3 text-center">
            <svg className="w-12 h-12 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <p className="text-white font-medium">Something went wrong</p>
            <p className="text-gray-400 text-sm">{error}</p>
          </div>
        )}

        {!loading && !error && query && filteredResults.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center py-16 gap-3 text-center"
          >
            <p className="text-white text-xl font-semibold">No results found</p>
            <p className="text-gray-400">
              Try different keywords or check the spelling
            </p>
          </motion.div>
        )}

        {/* Results Grid */}
        {!loading && filteredResults.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-2 md:gap-3"
          >
            {filteredResults.map((movie, index) => (
              <motion.div
                key={movie.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, delay: Math.min(index * 0.03, 0.5) }}
              >
                <MovieCard movie={movie} size="small" />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      <TrailerModal />
    </div>
  )
}
