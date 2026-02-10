const cache = new Map();

export function getCache(key) {
    const cached = cache.get(key);

    if (!cached) return null;

    const isExpired = Date.now() > cached.expiry;

    if (isExpired) {
        cache.delete(key);
        return null;
    }

    return cached.data;
}

export function setCache(key, data, ttlSeconds = 300) {
    cache.set(key, {
        data,
        expiry: Date.now() + ttlSeconds * 1000,
    });
}
