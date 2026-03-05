import { NextResponse } from "next/server";
import { fetchMovieMetadata } from "@/lib/api/omdb";
import { getAudienceReviews } from "@/lib/api/reviews";
import { generateSentimentInsights } from "@/lib/api/ai";
import { MovieInputSchema } from "@/lib/utils/validation";
import { insightCache } from "@/lib/api/cache";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const result = MovieInputSchema.safeParse(body);

        if (!result.success) {
            return NextResponse.json(
                { message: result.error.errors[0].message },
                { status: 400 }
            );
        }

        const { imdbId } = result.data;

        // 1. Check Server Cache for instantaneous response
        const cached = insightCache.get(imdbId);
        if (cached) {
            console.log(`Cache Hit for ${imdbId}`);
            return NextResponse.json(cached);
        }

        // 2. Parallel Orchestration: Fetch Metadata and Reviews simultaneously
        // This saves the network overhead of sequential requests.
        const [movie, reviews] = await Promise.all([
            fetchMovieMetadata(imdbId),
            getAudienceReviews(imdbId)
        ]);

        // 3. Generate AI Insights based on gathered reviews
        const aiInsights = await generateSentimentInsights(reviews);

        const finalResponse = {
            ...movie,
            aiInsights,
        };

        // 4. Update Cache
        insightCache.set(imdbId, finalResponse);

        return NextResponse.json(finalResponse);
    } catch (error: any) {
        console.error("Critical API Failure:", error.message);
        return NextResponse.json(
            { message: "The service is experiencing higher than normal latency, but you can retry in a few seconds." },
            { status: 500 }
        );
    }
}
