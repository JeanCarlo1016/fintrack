import axios from "axios";
import { getCache, setCache } from "../config/cache.js";

const BASE_URL = "https://www.alphavantage.co/query";

export async function getQuote(symbol) {
    const cacheKey = `quote_${symbol}`;
    const cached = getCache(cacheKey);

    if (cached) return cached;

    const response = await axios.get(BASE_URL, {
        params: {
            function: "GLOBAL_QUOTE",
            symbol,
            apikey: process.env.ALPHA_API_KEY,
        },
    });

    const data = response.data["Global Quote"];
    setCache(cacheKey, data, 60); // 1 min

    return data;
}

export async function getDailyHistory(symbol, range = "30d") {
    const allowedRanges = {
        "7d": 7,
        "30d": 30,
        "90d": 90,
    };

    const days = allowedRanges[range] || 30;
    const cacheKey = `history_${symbol}_${days}`;
    const cached = getCache(cacheKey);

    if (cached) return cached;

    const response = await axios.get(BASE_URL, {
        params: {
            function: "TIME_SERIES_DAILY",
            symbol,
            apikey: process.env.ALPHA_API_KEY,
        },
    });

    const timeSeries = response.data["Time Series (Daily)"];
    if (!timeSeries) {
        throw new Error("No historical data found");
    }

    const normalized = Object.entries(timeSeries)
        .slice(0, days)
        .map(([date, values]) => ({
            date,
            close: Number(values["4. close"]),
        }))
        .reverse();

    setCache(cacheKey, normalized, 300);
    return normalized;
}