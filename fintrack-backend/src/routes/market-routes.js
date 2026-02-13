import { Router } from "express";
import {
  getQuote,
  getDailyHistory,
} from "../services/alphaVantage-service.js";
import { protect } from "../middleware/auth-middleware.js";
import MarketQuery from "../models/MarketQuery.js";
import { rateLimitByUser } from "../middleware/rateLimit-middleware.js";

const router = Router();

// todas protegidas
router.use(protect);
// 20 requests por minuto
router.use(rateLimitByUser(20, 60_000));

router.get("/quote/:symbol", rateLimitByUser(20, 60_000), async (req, res) => {
  try {
    const symbol = req.params.symbol.toUpperCase();

    //  guardar consulta
    await MarketQuery.create({
      user: req.user._id,
      symbol,
      type: "QUOTE",
    });

    const data = await getQuote(symbol);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Error fetching quote" });
  }
});

router.get("/history/:symbol", rateLimitByUser(10, 60_000), async (req, res) => {
  const { range } = req.query;

  try {
    const symbol = req.params.symbol.toUpperCase();

    await MarketQuery.create({
      user: req.user._id,
      symbol,
      type: "HISTORY",
      range: range || "30d",
    });

    const data = await getDailyHistory(symbol, range);

    res.json({
      symbol,
      range: range || "30d",
      data,
    });
  } catch (error) {
    res.status(500).json({ error: "Error fetching history" });
  }
});

router.get("/my-queries", async (req, res) => {
  const queries = await MarketQuery.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .limit(20);

  res.json(queries);
});


export default router;
