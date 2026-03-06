import React from 'react'
import Banner from '../components/Banner'
import Row from '../components/Row'
import TrailerModal from '../components/TrailerModal'
import {
  getTrending,
  getNetflixOriginals,
  getTopRated,
  getActionMovies,
  getComedyMovies,
  getHorrorMovies,
  getRomanceMovies,
  getDocumentaries,
  getSciFiMovies,
  getPopular,
} from '../services/api'

const rows = [
  {
    id: 'trending',
    title: '🔥 Trending Now',
    fetchFn: getTrending,
    size: 'default',
  },
  {
    id: 'netflix-originals',
    title: 'Netflix Originals',
    fetchFn: getNetflixOriginals,
    size: 'large',
    isNetflixOriginal: true,
  },
  {
    id: 'top-rated',
    title: '⭐ Top Rated',
    fetchFn: getTopRated,
    size: 'default',
  },
  {
    id: 'popular',
    title: 'Popular on Netflix',
    fetchFn: getPopular,
    size: 'default',
  },
  {
    id: 'action',
    title: '💥 Action & Adventure',
    fetchFn: getActionMovies,
    size: 'default',
  },
  {
    id: 'comedy',
    title: '😂 Comedy',
    fetchFn: getComedyMovies,
    size: 'default',
  },
  {
    id: 'scifi',
    title: '🚀 Sci-Fi & Fantasy',
    fetchFn: getSciFiMovies,
    size: 'default',
  },
  {
    id: 'horror',
    title: '👻 Horror',
    fetchFn: getHorrorMovies,
    size: 'default',
  },
  {
    id: 'romance',
    title: '💕 Romance',
    fetchFn: getRomanceMovies,
    size: 'default',
  },
  {
    id: 'documentaries',
    title: '🎬 Documentaries',
    fetchFn: getDocumentaries,
    size: 'default',
  },
]

export default function Home() {
  return (
    <main className="bg-[#141414] min-h-screen">
      <Banner />

      {/* Movie Rows - with negative margin to overlap banner bottom gradient */}
      <div className="relative z-10 -mt-16 md:-mt-24 pb-16">
        {rows.map((row) => (
          <Row
            key={row.id}
            title={row.title}
            fetchFn={row.fetchFn}
            size={row.size}
            isNetflixOriginal={row.isNetflixOriginal}
          />
        ))}
      </div>

      <TrailerModal />
    </main>
  )
}
