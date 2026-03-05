import axios from "axios";
import { Movie } from "@/types/movie";

const OMDB_URL = "http://www.omdbapi.com/";

export async function fetchMovieMetadata(imdbId: string): Promise<Movie> {
    const apiKey = process.env.OMDB_API_KEY;

    // Safety Fallback for missing key
    if (!apiKey) {
        console.warn("OMDB API: OMDB_API_KEY is missing. Using metadata fallback.");
        return {
            title: `Movie Entry (${imdbId})`,
            year: "N/A",
            poster: "https://images.unsplash.com/photo-1485846234645-a62644ef7467?q=80&w=2000&auto=format&fit=crop",
            rating: "N/A",
            plot: "Detailed metadata is temporarily unavailable, but our AI is still analyzing the cinematic profile for this title.",
            cast: ["Cast Information Unavailable"],
        };
    }

    try {
        const { data } = await axios.get(OMDB_URL, {
            params: {
                i: imdbId,
                apikey: apiKey,
            },
        });

        if (data.Response === "False") {
            throw new Error(data.Error || "Movie not found");
        }

        return {
            title: data.Title,
            year: data.Year,
            poster: data.Poster !== "N/A" ? data.Poster : "https://images.unsplash.com/photo-1485846234645-a62644ef7467?q=80&w=2000&auto=format&fit=crop",
            rating: data.imdbRating,
            plot: data.Plot,
            cast: data.Actors.split(", ").map((actor: string) => actor.trim()),
        };
    } catch (error: any) {
        console.error("OMDB API Error:", error.message);
        return {
            title: `ID: ${imdbId}`,
            year: "Metadata Loading...",
            poster: "https://images.unsplash.com/photo-1485846234645-a62644ef7467?q=80&w=2000&auto=format&fit=crop",
            rating: "—",
            plot: "Direct metadata link failed, however, you can still proceed with AI sentiment synthesis below.",
            cast: ["Sync Error"],
        };
    }
}
