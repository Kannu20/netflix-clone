import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'

const AppContext = createContext()

export function AppProvider({ children }) {
  const [myList, setMyList] = useState(() => {
    try {
      const saved = localStorage.getItem('netflix-my-list')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const [trailerMovie, setTrailerMovie] = useState(null)
  const [isTrailerOpen, setIsTrailerOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem('netflix-my-list', JSON.stringify(myList))
    } catch {
      // Storage might be full or unavailable
    }
  }, [myList])

  const addToMyList = useCallback((movie) => {
    setMyList(prev => {
      const exists = prev.find(m => m.id === movie.id)
      if (exists) return prev
      return [...prev, movie]
    })
  }, [])

  const removeFromMyList = useCallback((movieId) => {
    setMyList(prev => prev.filter(m => m.id !== movieId))
  }, [])

  const isInMyList = useCallback((movieId) => {
    return myList.some(m => m.id === movieId)
  }, [myList])

  const toggleMyList = useCallback((movie) => {
    if (isInMyList(movie.id)) {
      removeFromMyList(movie.id)
    } else {
      addToMyList(movie)
    }
  }, [isInMyList, addToMyList, removeFromMyList])

  const openTrailer = useCallback((movie) => {
    setTrailerMovie(movie)
    setIsTrailerOpen(true)
    document.body.style.overflow = 'hidden'
  }, [])

  const closeTrailer = useCallback(() => {
    setIsTrailerOpen(false)
    setTrailerMovie(null)
    document.body.style.overflow = ''
  }, [])

  return (
    <AppContext.Provider value={{
      myList,
      addToMyList,
      removeFromMyList,
      isInMyList,
      toggleMyList,
      trailerMovie,
      isTrailerOpen,
      openTrailer,
      closeTrailer,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp must be used within AppProvider')
  return context
}

export default AppContext
