import { expect, test, describe, vi } from 'vitest';
import { getAudienceReviews } from '../lib/api/reviews';

// Mocking axios to test the fallback logic without making real network calls
vi.mock('axios', () => ({
    default: {
        get: vi.fn(),
        request: vi.fn(),
    },
}));

describe('Audience Reviews Service', () => {
    test('should return Knowledge Synthesis marker if no API keys are provided', async () => {
        // Temporarily clear environment variables for the test
        const originalRapid = process.env.RAPIDAPI_KEY;
        const originalTmdb = process.env.TMDB_API_KEY;

        process.env.RAPIDAPI_KEY = '';
        process.env.TMDB_API_KEY = '';

        const results = await getAudienceReviews('tt0133093', 'The Matrix', '1999');

        expect(results[0]).toContain('PERSISTENT_KNOWLEDGE_REQUEST');

        // Restore
        process.env.RAPIDAPI_KEY = originalRapid;
        process.env.TMDB_API_KEY = originalTmdb;
    });

    test('should handle API errors gracefully and fallback to knowledge synthesis', async () => {
        // Force an error
        const axios = (await import('axios')).default;
        vi.mocked(axios.request).mockRejectedValueOnce(new Error('API Down'));

        const results = await getAudienceReviews('tt0133093', 'The Matrix', '1999');
        expect(results[0]).toContain('PERSISTENT_KNOWLEDGE_REQUEST');
    });
});
