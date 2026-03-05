"use client";

import Image from "next/image";
import { Movie } from "@/types/movie";
import { motion } from "framer-motion";

interface MovieCardProps {
    movie: Movie;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white/5 backdrop-blur-xl rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 group"
        >
            <div className="relative aspect-[2/3] w-full overflow-hidden">
                <Image
                    src={movie.poster}
                    alt={movie.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-transparent to-transparent opacity-60" />
            </div>
            <div className="p-8">
                <div className="flex items-start justify-between gap-4 mb-4">
                    <h2 className="text-3xl font-black text-white leading-[0.9] tracking-tighter uppercase italic">
                        {movie.title}
                    </h2>
                    <div className="flex flex-col items-end">
                        <span className="bg-blue-500/20 text-blue-400 text-[10px] font-black px-3 py-1 rounded-full border border-blue-500/30 uppercase tracking-widest whitespace-nowrap">
                            IMDb {movie.rating}
                        </span>
                        <span className="text-[10px] font-bold text-gray-500 mt-2 uppercase tracking-tighter">{movie.year}</span>
                    </div>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed mb-8 line-clamp-3 font-medium italic">
                    {movie.plot}
                </p>

                <div className="space-y-4 pt-6 border-t border-white/5">
                    <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_#3b82f6]" />
                        <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.2em]">
                            Featured Cast
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-x-2 gap-y-1 text-xs font-bold text-gray-300">
                        {movie.cast.map((actor, idx) => (
                            <span key={idx} className="hover:text-blue-400 transition-colors cursor-default">
                                {actor}{idx !== movie.cast.length - 1 ? " • " : ""}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default MovieCard;
