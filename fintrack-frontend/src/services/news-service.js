export const fetchCryptoNews = async () => {
    const res = await fetch("https://api.coingecko.com/api/v3/news");

    if (!res.ok) {
        throw new Error("Error fetching crypto news");
    }

    const data = await res.json();
    return data.data;
};
