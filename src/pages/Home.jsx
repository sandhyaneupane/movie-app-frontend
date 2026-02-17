import MovieCard from "../components/MovieCard";
import { useState, useEffect } from "react";
import { searchMovies, getPopularMovies } from "../services/api";
import '../css/Home.css';


function Home() {
    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const loadPopularMovies = async () => {
            try {
                const popularMovies = await getPopularMovies()
                setMovies(popularMovies)
            } catch (err) {
                console.error("Error fetching popular movies:", err)
                setError("Failed to load popular movies. Please try again later.")

            }
            finally {
                setLoading(false)
                console.log("Finished loading popular movies")
            }
        }
        loadPopularMovies()

    }, [])


    const handleSearchSubmit = async (e) => {
        e.preventDefault();
        if(!searchQuery.trim()) return;
        if (loading) return; // Prevent multiple searches while loading
        
        setLoading(true)
        try {
            const searchedMovies = await searchMovies(searchQuery)
            setMovies(searchedMovies)
        } catch (err){
            console.log(err)
            setError("Failed to search movies..")
        } 
        finally{
            setLoading(false)
        }
    };

    return (
        <div className="home">
            <form onSubmit={handleSearchSubmit} className="search-form">
                <input
                    type="text"
                    placeholder="Search for movies..."
                    className="search-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="search-button">Search</button>
            </form>

                {error && <div className="error-message">{error}</div>}

            {loading ?(
                <div className="loading">loading...</div>
            ):(
            <div className="movies-grid">
                {movies.map(movie => (
                    <MovieCard movie={movie} key={movie.id} />
                ))}
            </div>
            )};
        </div>
    );

}
export default Home