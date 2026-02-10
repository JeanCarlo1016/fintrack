import { Router } from "express";
import {
    getQuote,
    getDailyHistory,
} from "../services/alphaVantage-service.js";

const router = Router();

router.get("/quote/:symbol", async (req, res) => {
    try {
        const data = await getQuote(req.params.symbol);
        res.json(data);
    } catch {
        res.status(500).json({ error: "Error fetching quote" });
    }
});

router.get("/history/:symbol", async (req, res) => {
    const { range } = req.query;

    try {
        const data = await getDailyHistory(req.params.symbol, range);
        res.json({
            symbol: req.params.symbol,
            range: range || "30d",
            data,
        });
    } catch {
        res.status(500).json({ error: "Error fetching history" });
    }
});

export default router;
