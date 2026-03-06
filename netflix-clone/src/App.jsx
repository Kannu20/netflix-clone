import React, { Suspense, lazy } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Navbar from './components/Navbar'
import LoadingSpinner from './components/LoadingSpinner'
import ScrollToTop from './components/ScrollToTop'

const Home = lazy(() => import('./pages/Home'))
const Search = lazy(() => import('./pages/Search'))
const MovieDetails = lazy(() => import('./pages/MovieDetails'))
const MyList = lazy(() => import('./pages/MyList'))

function App() {
  return (
    <AppProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen bg-[#141414] text-white">
          <Navbar />
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<Search />} />
              <Route path="/movie/:id" element={<MovieDetails type="movie" />} />
              <Route path="/tv/:id" element={<MovieDetails type="tv" />} />
              <Route path="/my-list" element={<MyList />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </div>
      </Router>
    </AppProvider>
  )
}

export default App
