import axios from "axios";

/**
 * Aggregates audience feedback from multiple upstream sources for deep sentiment analysis.
 * 
 * Aggregation Strategy:
 * 1. RapidAPI (IMDb8): Direct extraction of high-fidelity user reviews.
 * 2. TMDB: Fallback source for international audience feedback.
 * 3. AI Synthesis: Fail-soft mechanism that triggers 'Zero-Review Knowledge Synthesis' 
 *    mode if external data retrieval is throttled or metadata is restricted.
 * 
 * @param imdbId - Standard IMDb identifier (e.g., tt0133093).
 * @param movieTitle - Used for contextual synthesis in knowledge-only mode.
 * @param year - Used to calibrate the AI knowledge horizon.
 * @returns An array of review strings or a specialized synthesis marker.
 */
export async function getAudienceReviews(imdbId: string, movieTitle: string = "Unknown", year: string = "N/A"): Promise<string[]> {
    const tmdbKey = process.env.TMDB_API_KEY;
    const rapidApiKey = process.env.RAPIDAPI_KEY;

    // Define the sources
    const fetchFromRapid = async (): Promise<string[]> => {
        if (!rapidApiKey) throw new Error("No RapidAPI Key");
        const options = {
            method: 'GET',
            url: 'https://imdb8.p.rapidapi.com/title/get-user-reviews',
            params: { tconst: imdbId },
            headers: {
                'x-rapidapi-key': rapidApiKey,
                'x-rapidapi-host': 'imdb8.p.rapidapi.com'
            },
            timeout: 5000 // 5s timeout
        };
        const response = await axios.request(options);
        const reviews = response.data.reviews?.map((r: any) => r.reviewText) || [];
        if (reviews.length === 0) throw new Error("No reviews found");
        return reviews.slice(0, 10);
    };

    const fetchFromTMDB = async (): Promise<string[]> => {
        if (!tmdbKey) throw new Error("No TMDB Key");
        const findRes = await axios.get(`https://api.themoviedb.org/3/find/${imdbId}`, {
            params: { api_key: tmdbKey, external_source: "imdb_id" },
            timeout: 5000
        });

        const movie = findRes.data.movie_results[0];
        if (!movie) throw new Error("Movie not found in TMDB");

        const reviewRes = await axios.get(`https://api.themoviedb.org/3/movie/${movie.id}/reviews`, {
            params: { api_key: tmdbKey },
            timeout: 5000
        });

        const reviews = reviewRes.data.results.map((r: any) => r.content);
        if (reviews.length === 0) throw new Error("No reviews found");
        return reviews;
    };

    try {
        // Try both in parallel, return the first one that succeeds
        // Using Promise.any if available, or a custom race that ignores failures
        const reviews = await Promise.any([
            fetchFromRapid(),
            fetchFromTMDB(),
            // Add a hard timeout to ensure we don't wait too long
            new Promise<string[]>((_, reject) => setTimeout(() => reject(new Error("Timeout")), 8000))
        ]);
        return reviews;
    } catch (e) {
        // If all fail or timeout, use AI Knowledge Synthesis
        console.warn("External review fetching failed or timed out. Falling back to AI Synthesis.");
        return [`PERSISTENT_KNOWLEDGE_REQUEST: ${movieTitle} (${year})`];
    }
}
