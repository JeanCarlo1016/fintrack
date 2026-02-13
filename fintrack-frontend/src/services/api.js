const API_URL = "http://localhost:5173/api";

export async function getHistory(symbol, range = "30d") {
    const res = await fetch(
        `${API_URL}/market/history/${symbol}?range=${range}`
    );

    if (!res.ok) {
        throw new Error("Error fetching history");
    }

    return res.json();
}
