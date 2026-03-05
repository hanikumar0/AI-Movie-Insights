"use client";

import { motion } from "framer-motion";

const SkeletonLoader = () => {
    return (
        <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-pulse">
            {/* Poster Skeleton */}
            <div className="lg:col-span-4 aspect-[2/3] bg-white/5 rounded-[2.5rem] border border-white/10 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
            </div>

            {/* Content Skeleton */}
            <div className="lg:col-span-8 space-y-8">
                <div className="p-8 rounded-[2.5rem] bg-white/5 border border-white/10 space-y-6">
                    <div className="h-4 w-1/4 bg-white/10 rounded-full" />
                    <div className="space-y-3">
                        <div className="h-8 w-full bg-white/10 rounded-2xl" />
                        <div className="h-8 w-3/4 bg-white/10 rounded-2xl" />
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-8 border-t border-white/5">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="space-y-2">
                                <div className="h-2 w-1/2 bg-white/10 rounded-full" />
                                <div className="h-1 w-full bg-white/5 rounded-full" />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[1, 2].map((i) => (
                        <div key={i} className="h-32 bg-white/5 rounded-3xl border border-white/10" />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SkeletonLoader;
