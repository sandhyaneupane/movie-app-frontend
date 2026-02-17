# Movie App

A React movie discovery app that lets you browse popular movies, search for films, and save favorites. Built with React 19, Vite, and the TMDB API.

## Features

- **Popular Movies** – Browse trending movies on the home page
- **Search** – Find movies by title
- **Favorites** – Save movies to a favorites list
- **Responsive UI** – Clean layout with navigation

## Tech Stack

- React 19
- Vite 7
- React Router DOM
- TMDB API

## Getting Started

### Prerequisites

- Node.js (v18 or newer recommended)

### Installation

```bash
npm install
```

### API Setup

1. Create a `.env` file in the project root
2. Get a free API key from [TMDB](https://www.themoviedb.org/settings/api)
3. Add your key to `.env`:
   ```
   VITE_API_KEY=your_api_key_here
   ```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/     # Reusable components (NavBar, MovieCard)
├── contexts/      # React context (MovieContext)
├── pages/         # Route pages (Home, Favorites)
├── services/      # API service (TMDB)
└── css/           # Styles
```

## API

This app uses the [TMDB API](https://www.themoviedb.org/documentation/api). API keys are loaded from `.env` and never committed to version control.
