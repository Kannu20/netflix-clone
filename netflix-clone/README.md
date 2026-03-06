# 🎬 Netflix Clone

A premium Netflix-inspired streaming platform frontend built with **React + Vite + Tailwind CSS**. Features a stunning dark UI, smooth Framer Motion animations, TMDB movie data, trailer playback, and more.

![Netflix Clone Preview](https://via.placeholder.com/1200x600/141414/E50914?text=Netflix+Clone)

---

## ✨ Features

- 🎨 **Premium Netflix Dark UI** — pixel-perfect Netflix-style design
- 🎬 **Live Movie Data** — powered by The Movie Database (TMDB) API
- 🎥 **Trailer Playback** — YouTube trailer modal on click
- 🔍 **Smart Search** — debounced search with live suggestions dropdown
- 📋 **My List** — save movies with localStorage persistence
- 🏠 **Hero Banner** — auto-cycling featured movies with smooth transitions
- 📱 **Fully Responsive** — optimized for mobile, tablet, and desktop
- ⚡ **Lazy Loading** — code splitting & lazy loaded pages
- 💀 **Skeleton Loaders** — smooth loading states
- 🎭 **Framer Motion** — fluid animations throughout
- 🏷️ **Genre Filters** — browse by genre categories
- 🔢 **Multiple Rows** — Trending, Top Rated, Action, Comedy, Sci-Fi, Horror, etc.

---

## 🚀 Quick Start

### 1. Get a TMDB API Key

1. Visit [https://www.themoviedb.org/](https://www.themoviedb.org/) and create a free account
2. Go to Settings → API → Request an API key (free)
3. Copy your API key (v3 auth)

### 2. Clone & Install

```bash
# Clone the repository
git clone <your-repo-url>
cd netflix-clone

# Install dependencies
npm install
```

### 3. Setup Environment Variables

```bash
# Copy the example env file
cp .env.example .env

# Edit .env and add your TMDB API key
VITE_TMDB_API_KEY=your_actual_api_key_here
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) 🎉

---

## 🏗️ Build for Production

```bash
npm run build
```

The optimized build will be in the `dist/` folder.

```bash
# Preview production build locally
npm run preview
```

---

## 📁 Project Structure

```
netflix-clone/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Sticky navbar with search & mobile menu
│   │   ├── Banner.jsx          # Hero banner with auto-cycling movies
│   │   ├── Row.jsx             # Horizontal scrollable movie row
│   │   ├── MovieCard.jsx       # Movie card with hover animations
│   │   ├── TrailerModal.jsx    # YouTube trailer modal
│   │   ├── SkeletonCard.jsx    # Skeleton loading placeholders
│   │   ├── GenreFilter.jsx     # Genre filter buttons
│   │   ├── LoadingSpinner.jsx  # Full-page loading spinner
│   │   └── ScrollToTop.jsx     # Auto scroll on route change
│   ├── pages/
│   │   ├── Home.jsx            # Main home page with all rows
│   │   ├── Search.jsx          # Search page with suggestions
│   │   ├── MovieDetails.jsx    # Full movie/TV detail page
│   │   └── MyList.jsx          # Saved movies list
│   ├── services/
│   │   └── api.js              # Axios API client & all endpoints
│   ├── utils/
│   │   └── requests.js         # TMDB URL constants
│   ├── context/
│   │   └── AppContext.jsx      # Global state (My List, Trailer)
│   ├── hooks/
│   │   └── useCustomHooks.js   # useFetch, useDebounce, useScrollPosition
│   ├── App.jsx                 # Router & lazy loading setup
│   ├── main.jsx                # React entry point
│   └── index.css               # Global styles & Tailwind
├── .env.example
├── .gitignore
├── index.html
├── netlify.toml                # Netlify deployment config
├── vercel.json                 # Vercel deployment config
├── vite.config.js
├── tailwind.config.js
└── package.json
```

---

## 🚢 Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variable in Vercel dashboard:
# VITE_TMDB_API_KEY = your_api_key
```

Or connect your GitHub repo to [vercel.com](https://vercel.com) and add the env variable in Settings.

### Deploy to Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build & deploy
npm run build
netlify deploy --prod --dir=dist
```

Or drag & drop the `dist/` folder to [app.netlify.com](https://app.netlify.com).

> ⚠️ **Important**: Always set `VITE_TMDB_API_KEY` as an environment variable in your deployment platform dashboard. Never commit your `.env` file!

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 18** | UI framework |
| **Vite** | Build tool & dev server |
| **Tailwind CSS** | Styling |
| **React Router v6** | Client-side routing |
| **Axios** | HTTP requests |
| **Framer Motion** | Animations |
| **TMDB API** | Movie data |

---

## 📱 Pages & Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Banner + all movie rows |
| `/search?q=query` | Search | Search results with suggestions |
| `/movie/:id` | Movie Details | Full movie info + trailer |
| `/tv/:id` | TV Details | Full TV show info + trailer |
| `/my-list` | My List | Saved movies |

---

## 🔑 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_TMDB_API_KEY` | TMDB v3 API key | ✅ Yes |
| `VITE_TMDB_BASE_URL` | TMDB base URL (optional) | ❌ No |
| `VITE_TMDB_IMAGE_BASE_URL` | TMDB image base URL (optional) | ❌ No |

---

## 📜 License

MIT License — free to use for personal and commercial projects.

---

**Built with ❤️ using React, Vite, and TMDB API**
