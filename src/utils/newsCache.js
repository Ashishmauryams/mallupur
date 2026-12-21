const CACHE_TTL_MS = 5 * 60 * 1000; // 5 मिनट (ज़रूरत अनुसार बदलें)

const getKey = (scope = "default") => `news_cache_${scope}`;

export const getCachedNews = (scope = "default") => {
    try {
        const raw = sessionStorage.getItem(getKey(scope));
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed?.data)) return null;
        return parsed; // { data, timestamp }
    } catch {
        return null;
    }
};

export const setCachedNews = (scope = "default", data) => {
    try {
        sessionStorage.setItem(
            getKey(scope),
            JSON.stringify({ data, timestamp: Date.now() })
        );
    } catch {
        // sessionStorage quota exceed (अक्सर बड़े base64 images से) हो तो silently ignore करें
    }
};

export const isCacheFresh = (cached, ttl = CACHE_TTL_MS) => {
    if (!cached?.timestamp) return false;
    return Date.now() - cached.timestamp < ttl;
};

export const clearNewsCache = (scope = "default") => {
    try {
        sessionStorage.removeItem(getKey(scope));
    } catch { }
};