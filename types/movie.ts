export interface Movie {
    id?: string; // For persistence
    title: string;
    year: string;
    poster: string;
    rating: string;
    plot: string;
    cast: string[];
}

export interface GranularScore {
    score: number; // 0-100
    description: string;
}

export interface AIInsight {
    summary: string;
    sentiment: "positive" | "mixed" | "negative";
    confidence: number;
    breakdown: {
        visuals: GranularScore;
        acting: GranularScore;
        plot: GranularScore;
        pacing: GranularScore;
    };
    isSynthesis?: boolean;
    mood: string;
    moodColors: {
        primary: string; // Hex code
        secondary: string; // Hex code
    };
    idealViewer: {
        title: string;
        description: string;
    };
    cinematicDNA: {
        inheritedFrom: string;
        twist: string;
    };
}

export interface InsightResponse extends Movie {
    aiInsights: AIInsight;
}

export interface WatchlistItem extends InsightResponse {
    savedAt: number;
}
