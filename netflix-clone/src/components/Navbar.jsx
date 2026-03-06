import React, { useState, useEffect, useRef } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollPosition } from '../hooks/useCustomHooks'
import { useApp } from '../context/AppContext'

const NetflixLogo = () => (
  <svg viewBox="0 0 111 30" className="h-7 md:h-8 fill-[#E50914]" xmlns="http://www.w3.org/2000/svg">
    <path d="M105.062 14.28L111 30c-1.75-.25-3.499-.563-5.28-.845l-3.345-8.686-3.437 7.969c-1.687-.282-3.344-.376-5.031-.595l6.031-13.75L94.468 0h5.063l3.062 7.874L105.875 0h5.124l-5.937 14.28zM90.47 0h-4.594v27.25c1.5.094 3.062.156 4.594.343V0zm-8.563 26.937c-4.187-.281-8.375-.53-12.656-.625V0h4.595v22.062c2.75.094 5.5.281 8.061.438v4.437zM64.25 10.657v4.25h-6.406V26H53.22V0H65.5v4.406h-7.656v6.25h6.406zm-18.906-6.25h-4.844V26.562c-1.5 0-3 0-4.469.062V4.406h-4.844V0H45.344v4.407zm-26.563 16.75c-1.5 0-3.031 0-4.5.125V10.188L9.937 26.5C6.688 26.625 3.5 26.844 0 27.25V0h4.281v16.438L9.438 0H14.5v21.156h.281z"/>
  </svg>
)

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'TV Shows', path: '/?genre=tv' },
  { label: 'Movies', path: '/?genre=movies' },
  { label: 'My List', path: '/my-list' },
]

export default function Navbar() {
  const scrollY = useScrollPosition()
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const searchRef = useRef(null)
  const navigate = useNavigate()
  const location = useLocation()
  const { myList } = useApp()

  const isScrolled = scrollY > 20

  useEffect(() => {
    if (searchOpen && searchRef.current) {
      searchRef.current.focus()
    }
  }, [searchOpen])

  useEffect(() => {
    setMobileMenuOpen(false)
    setSearchOpen(false)
    setSearchQuery('')
  }, [location.pathname])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchOpen(false)
      setSearchQuery('')
    }
  }

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Escape') {
      setSearchOpen(false)
      setSearchQuery('')
    }
  }

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled || mobileMenuOpen
          ? 'bg-[#141414] shadow-2xl'
          : 'bg-gradient-to-b from-black/90 via-black/50 to-transparent'
      }`}
    >
      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-[68px]">
          {/* Left: Logo + Nav Links */}
          <div className="flex items-center gap-6 lg:gap-8">
            <Link to="/" className="flex-shrink-0 hover:opacity-90 transition-opacity">
              <NetflixLogo />
            </Link>

            {/* Desktop Nav Links */}
            <ul className="hidden md:flex items-center gap-4 lg:gap-6">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className={`text-sm lg:text-[15px] transition-colors duration-200 relative group ${
                      location.pathname === link.path && !link.path.includes('?')
                        ? 'text-white font-semibold'
                        : 'text-[#e5e5e5] hover:text-white'
                    }`}
                  >
                    {link.label}
                    {link.path === '/my-list' && myList.length > 0 && (
                      <span className="absolute -top-1 -right-3 bg-[#E50914] text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                        {myList.length > 9 ? '9+' : myList.length}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex flex-col gap-[5px] p-2 -ml-2"
              aria-label="Toggle menu"
            >
              <motion.span
                animate={mobileMenuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                className="block w-5 h-[2px] bg-white rounded-full"
              />
              <motion.span
                animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block w-5 h-[2px] bg-white rounded-full"
              />
              <motion.span
                animate={mobileMenuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                className="block w-5 h-[2px] bg-white rounded-full"
              />
            </button>
          </div>

          {/* Right: Search + Profile */}
          <div className="flex items-center gap-3 md:gap-5">
            {/* Search */}
            <div className="flex items-center">
              <AnimatePresence>
                {searchOpen && (
                  <motion.form
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 'auto', opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    onSubmit={handleSearch}
                    className="overflow-hidden"
                  >
                    <div className="flex items-center border border-white/70 bg-black/80 backdrop-blur-sm px-3 py-1.5 rounded-sm mr-2">
                      <svg className="w-4 h-4 text-white mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                      <input
                        ref={searchRef}
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={handleSearchKeyDown}
                        placeholder="Titles, people, genres"
                        className="bg-transparent text-white text-sm placeholder-gray-400 outline-none w-40 md:w-56"
                      />
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
              <button
                onClick={() => {
                  if (searchOpen && searchQuery.trim()) {
                    handleSearch({ preventDefault: () => {} })
                  } else {
                    setSearchOpen(!searchOpen)
                  }
                }}
                className="text-white hover:text-gray-300 transition-colors p-1"
                aria-label="Search"
              >
                {searchOpen ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                )}
              </button>
            </div>

            {/* Notifications */}
            <button className="hidden md:flex text-white hover:text-gray-300 transition-colors relative p-1">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>
              </svg>
              <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-[#E50914] rounded-full" />
            </button>

            {/* Profile */}
            <div className="group relative cursor-pointer">
              <div className="w-8 h-8 rounded bg-[#E50914] flex items-center justify-center text-white font-bold text-sm overflow-hidden">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
                  alt="Profile"
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.style.display = 'none' }}
                />
                <span className="hidden group-hover:block">U</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#141414] border-t border-gray-800 overflow-hidden"
          >
            <ul className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className={`flex items-center justify-between w-full px-3 py-3 rounded-md text-[15px] transition-colors ${
                      location.pathname === link.path
                        ? 'bg-[#E50914]/10 text-white font-semibold'
                        : 'text-[#e5e5e5] hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {link.label}
                    {link.path === '/my-list' && myList.length > 0 && (
                      <span className="bg-[#E50914] text-white text-xs font-bold rounded-full px-2 py-0.5">
                        {myList.length}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
              {/* Mobile search */}
              <li className="pt-2">
                <form onSubmit={handleSearch}>
                  <div className="flex items-center border border-gray-600 bg-black/60 px-3 py-2.5 rounded-md gap-2">
                    <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search movies, shows..."
                      className="bg-transparent text-white text-sm placeholder-gray-500 outline-none flex-1"
                    />
                    {searchQuery && (
                      <button type="submit" className="text-[#E50914] text-sm font-medium">
                        Go
                      </button>
                    )}
                  </div>
                </form>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
