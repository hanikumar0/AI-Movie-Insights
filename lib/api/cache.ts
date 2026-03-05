type CacheEntry<T> = {
    data: T;
    expiry: number;
};

class SimpleCache {
    private cache: Map<string, CacheEntry<any>> = new Map();
    private TTL = 1000 * 60 * 60 * 24; // 24 hours

    set(key: string, data: any) {
        this.cache.set(key, {
            data,
            expiry: Date.now() + this.TTL
        });
    }

    get(key: string): any | null {
        const entry = this.cache.get(key);
        if (!entry) return null;
        if (Date.now() > entry.expiry) {
            this.cache.delete(key);
            return null;
        }
        return entry.data;
    }

    clear() {
        this.cache.clear();
    }
}

export const insightCache = new SimpleCache();
