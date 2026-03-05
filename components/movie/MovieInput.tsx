"use client";

import { useState, useEffect, useRef } from "react";
import { Search, Loader2 } from "lucide-react";
import { MovieInputSchema } from "@/lib/utils/validation";
import { motion } from "framer-motion";

interface MovieInputProps {
    onSearch: (imdbId: string) => void;
    isLoading: boolean;
}

const MovieInput: React.FC<MovieInputProps> = ({ onSearch, isLoading }) => {
    const [imdbId, setImdbId] = useState("");
    const [error, setError] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        // Auto-focus on mount
        inputRef.current?.focus();

        // Keyboard shortcut: / to focus
        const handleKeyPress = (e: KeyboardEvent) => {
            if (e.key === "/" && document.activeElement !== inputRef.current) {
                e.preventDefault();
                inputRef.current?.focus();
            }
        };

        window.addEventListener("keydown", handleKeyPress);
        return () => window.removeEventListener("keydown", handleKeyPress);
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const result = MovieInputSchema.safeParse({ imdbId });
        if (!result.success) {
            setError(result.error.errors[0].message);
        } else {
            setError("");
            onSearch(imdbId);
        }
    };

    return (
        <motion.form
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleSubmit}
            className="w-full max-w-2xl mx-auto space-y-4"
        >
            <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-gray-500 transition-colors group-focus-within:text-white" />
                </div>
                <input
                    ref={inputRef}
                    type="text"
                    value={imdbId}
                    onChange={(e) => setImdbId(e.target.value)}
                    placeholder="Enter IMDb ID (e.g., tt0133093)"
                    className={`block w-full pl-12 pr-4 py-4 bg-movie-accent/30 rounded-2xl border-2 transition-all duration-300 focus:outline-none focus:ring-0 focus:ring-offset-0 text-white placeholder-gray-500 ${error
                        ? "border-sentiment-negative focus:border-sentiment-negative"
                        : "border-movie-accent focus:border-blue-500"
                        }`}
                    disabled={isLoading}
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden md:flex items-center gap-1.5 px-2 py-1 bg-white/5 rounded-md border border-white/10 pointer-events-none">
                    <span className="text-[10px] font-black text-gray-600">/</span>
                </div>
                <button
                    type="submit"
                    className="absolute right-12 top-1/2 -translate-y-1/2 px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl text-sm font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed group mr-2"
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <Loader2 className="animate-spin h-5 w-5" />
                    ) : (
                        "Generate Insights"
                    )}
                </button>
            </div>
            {error && (
                <p className="text-sentiment-negative text-xs animate-fade-in px-4">
                    ✕ {error}
                </p>
            )}
        </motion.form>
    );
};

export default MovieInput;
