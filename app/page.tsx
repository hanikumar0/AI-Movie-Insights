"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Image from "next/image";
import { InsightResponse, WatchlistItem } from "@/types/movie";
import MovieInput from "@/components/movie/MovieInput";
import MovieCard from "@/components/movie/MovieCard";
import SentimentDisplay from "@/components/movie/SentimentDisplay";
import SkeletonLoader from "@/components/movie/SkeletonLoader";
import { motion, AnimatePresence } from "framer-motion";
import { Clapperboard, History, Bookmark, Trash2, Plus } from "lucide-react";

export default function Home() {
    const [data, setData] = useState<InsightResponse | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);
    const [recentSearches, setRecentSearches] = useState<InsightResponse[]>([]);

    // Load data from localStorage
    useEffect(() => {
        const savedWatchlist = localStorage.getItem("watchlist");
        const savedHistory = localStorage.getItem("history");
        if (savedWatchlist) setWatchlist(JSON.parse(savedWatchlist));
        if (savedHistory) setRecentSearches(JSON.parse(savedHistory));
    }, []);

    // Save data to localStorage
    useEffect(() => {
        localStorage.setItem("watchlist", JSON.stringify(watchlist));
        localStorage.setItem("history", JSON.stringify(recentSearches));
    }, [watchlist, recentSearches]);

    const handleSearch = async (imdbId: string) => {
        setLoading(true);
        setError("");
        setData(null);

        try {
            const { data } = await axios.post("/api/insights", { imdbId });
            setData(data);
            addToHistory(data);
        } catch (err: any) {
            setError(
                err.response?.data?.message || "Something went wrong while fetching insights."
            );
        } finally {
            setLoading(false);
        }
    };

    const addToHistory = (movie: InsightResponse) => {
        setRecentSearches(prev => {
            const filtered = prev.filter(m => m.title !== movie.title);
            return [movie, ...filtered].slice(0, 5);
        });
    };

    const toggleWatchlist = (movie: InsightResponse) => {
        setWatchlist(prev => {
            const exists = prev.find(m => m.title === movie.title);
            if (exists) {
                return prev.filter(m => m.title !== movie.title);
            }
            return [{ ...movie, savedAt: Date.now() }, ...prev];
        });
    };

    const clearHistory = () => {
        setRecentSearches([]);
        localStorage.removeItem("history");
    };

    const isInWatchlist = (title: string) => watchlist.some(m => m.title === title);

    return (
        <main className="min-h-screen px-6 py-12 md:px-12 lg:px-24 bg-[#0a0a0c] text-white">
            {/* Dynamic Mood Background */}
            {data && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.15 }}
                    className="fixed inset-0 pointer-events-none z-0 backdrop-blur-3xl"
                    style={{
                        background: `radial-gradient(circle at 50% 50%, ${data.aiInsights.moodColors.primary} 0%, transparent 70%)`
                    }}
                />
            )}
            <div className="fixed inset-0 bg-[#0a0a0c] -z-10" />
            <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_0%,_rgba(59,130,246,0.03)_0%,_transparent_50%)] pointer-events-none z-0" />

            {/* Header / Hero Section */}
            <header className="max-w-4xl mx-auto text-center mb-16 pt-12 relative z-10">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex items-center justify-center gap-3 mb-6"
                >
                    <div className="p-2 bg-blue-500/10 rounded-xl border border-blue-500/20">
                        <Clapperboard className="h-8 w-8 text-blue-500" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500/80">
                        Cinema Intelligence v2.0
                    </span>
                </motion.div>
                <motion.h1
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="text-5xl md:text-8xl font-black text-white mb-6 tracking-tighter"
                >
                    AI Movie <span className="movie-gradient-text">Insights</span>
                </motion.h1>
                <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto font-medium"
                >
                    Instant sentiment analysis, granular breakdowns, and your personal watchlist.
                </motion.p>
            </header>

            {/* Input Section */}
            <section className="mb-20 relative z-10">
                <MovieInput onSearch={handleSearch} isLoading={loading} />
            </section>

            {/* Results Section */}
            <AnimatePresence mode="popLayout">
                {loading && (
                    <motion.div
                        key="loading"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="py-12"
                    >
                        <SkeletonLoader />
                        <div className="mt-8 text-center py-4 relative group">
                            <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
                            <p className="text-blue-400 text-[10px] font-black uppercase tracking-[0.5em] animate-pulse">
                                Analyzing Cinematic Profile...
                            </p>
                            <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
                        </div>
                    </motion.div>
                )}

                {error && (
                    <motion.div
                        key="error"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="max-w-md mx-auto p-6 bg-red-500/5 border border-red-500/20 rounded-3xl text-center"
                    >
                        <p className="text-red-500 text-sm font-bold uppercase tracking-wider">{error}</p>
                    </motion.div>
                )}

                {data && !loading && (
                    <motion.div
                        key="results"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-6xl mx-auto pb-20"
                    >
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-2xl font-black uppercase tracking-tighter flex items-center gap-3">
                                <span className="w-8 h-1 bg-blue-500 rounded-full" />
                                Analysis Report
                            </h2>
                            <button
                                onClick={() => toggleWatchlist(data)}
                                className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300 border ${isInWatchlist(data.title)
                                    ? "bg-blue-500 text-white border-blue-400"
                                    : "bg-white/5 text-gray-400 border-white/10 hover:bg-white/10"
                                    }`}
                            >
                                {isInWatchlist(data.title) ? <Trash2 className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                                {isInWatchlist(data.title) ? "Remove from Watchlist" : "Save to Watchlist"}
                            </button>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                            <div className="lg:col-span-4 sticky top-12">
                                <MovieCard movie={data} />
                            </div>
                            <div className="lg:col-span-8">
                                <SentimentDisplay insight={data.aiInsights} />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Dashboard Sections */}
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12 pt-12 border-t border-white/5">
                {/* Recent History */}
                <section>
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-sm font-black uppercase tracking-[0.3em] flex items-center gap-2 text-gray-500">
                            <History className="h-4 w-4" />
                            Recent History
                        </h3>
                        {recentSearches.length > 0 && (
                            <button onClick={clearHistory} className="text-[10px] font-bold text-gray-600 hover:text-red-500 uppercase tracking-widest transition-colors">
                                Clear All
                            </button>
                        )}
                    </div>

                    <div className="space-y-3">
                        {recentSearches.length === 0 ? (
                            <p className="text-gray-700 text-xs font-medium italic">No recent activity.</p>
                        ) : (
                            recentSearches.map((movie) => (
                                <button
                                    key={movie.title}
                                    onClick={() => setData(movie)}
                                    className="w-full flex items-center gap-4 p-3 bg-white/[0.02] border border-white/5 rounded-2xl hover:bg-white/[0.05] hover:border-white/10 transition-all group"
                                >
                                    <div className="relative w-10 h-14 overflow-hidden rounded-lg">
                                        <Image
                                            src={movie.poster}
                                            fill
                                            className="object-cover grayscale group-hover:grayscale-0 transition-all"
                                            alt={movie.title}
                                            sizes="40px"
                                        />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-sm font-bold text-gray-300 group-hover:text-white transition-colors">{movie.title}</p>
                                        <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">{movie.year}</p>
                                    </div>
                                    <div className={`ml-auto px-2 py-0.5 rounded-full text-[8px] font-black uppercase border ${movie.aiInsights.sentiment === 'positive' ? 'border-emerald-500/20 text-emerald-500/60' :
                                        movie.aiInsights.sentiment === 'negative' ? 'border-rose-500/20 text-rose-500/60' :
                                            'border-amber-500/20 text-amber-500/60'
                                        }`}>
                                        {movie.aiInsights.sentiment}
                                    </div>
                                </button>
                            ))
                        )}
                    </div>
                </section>

                {/* Watchlist */}
                <section>
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-sm font-black uppercase tracking-[0.3em] flex items-center gap-2 text-gray-500">
                            <Bookmark className="h-4 w-4" />
                            My Watchlist
                        </h3>
                        {watchlist.length > 0 && (
                            <button
                                onClick={() => setWatchlist([])}
                                className="text-[10px] font-black uppercase text-gray-700 hover:text-rose-500 transition-colors flex items-center gap-2"
                            >
                                <Trash2 className="h-3 w-3" />
                                Clear
                            </button>
                        )}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        {watchlist.length === 0 ? (
                            <p className="text-gray-700 text-xs font-medium italic col-span-2">Your watchlist is empty.</p>
                        ) : (
                            watchlist.map((movie) => (
                                <button
                                    key={movie.title}
                                    onClick={() => setData(movie)}
                                    className="relative aspect-[2/3] group overflow-hidden rounded-2xl border border-white/5"
                                >
                                    <Image
                                        src={movie.poster}
                                        fill
                                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        alt={movie.title}
                                        sizes="(max-width: 768px) 50vw, 33vw"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                                        <p className="text-xs font-black text-white line-clamp-1">{movie.title}</p>
                                        <p className="text-[8px] font-bold text-blue-400 uppercase tracking-widest">{movie.aiInsights.sentiment} sentiment</p>
                                    </div>
                                </button>
                            ))
                        )}
                    </div>
                </section>
            </div>

            {/* Footer */}
            <footer className="text-center text-gray-800 text-[10px] font-black uppercase tracking-[0.5em] mt-32 mb-12 opacity-50 relative z-10">
                AI Movie Insight Builder • Powered by Google Gemini & OMDb
            </footer>
        </main>
    );
}
