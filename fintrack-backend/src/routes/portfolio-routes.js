import express from "express";
import Portfolio from "../models/Portfolio.js";
import { protect } from "../middleware/auth-middleware.js";
import { getQuote } from "../services/alphaVantage-service.js";
import { calculateAssetStats } from "../utils/portfolioCalculations.js";
import { calculatePortfolioSummary } from "../utils/portfolioSummary.js";


const router = express.Router();

router.post("/", protect, async (req, res) => {
  try {
    const { symbol, quantity, buyPrice, buyDate } = req.body;

    if (!symbol || !quantity || !buyPrice) {
      return res.status(400).json({ message: "Datos incompletos" });
    }

    const asset = await Portfolio.create({
      user: req.user._id,
      symbol,
      quantity,
      buyPrice,
      buyDate,
    });

    res.status(201).json(asset);
  } catch (error) {
    if (error.code === 11000) {
      return res
        .status(400)
        .json({ message: "Este activo ya existe en tu portafolio" });
    }

    res.status(500).json({ message: "Error al crear activo" });
  }
});

router.get("/", protect, async (req, res) => {
  try {
    const portfolio = await Portfolio.find({ user: req.user._id });

    const enriched = await Promise.all(
      portfolio.map(async (asset) => {
        const quote = await getQuote(asset.symbol);

        const currentPrice = Number(quote["05. price"]);
        if (!currentPrice) {
          throw new Error(`Precio inválido para ${asset.symbol}`);
        }

        const stats = calculateAssetStats({
          quantity: asset.quantity,
          buyPrice: asset.buyPrice,
          currentPrice,
        });

        return {
          ...asset.toObject(),
          currentPrice,
          ...stats,
        };
      })
    );

    res.json(enriched);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al calcular portafolio" });
  }
});

router.get("/summary", protect, async (req, res) => {
  try {
    const portfolio = await Portfolio.find({ user: req.user._id });

    const enrichedAssets = await Promise.all(
      portfolio.map(async (asset) => {
        const quote = await getQuote(asset.symbol);
        const currentPrice = Number(quote["05. price"]);

        if (!currentPrice) {
          throw new Error(`Precio inválido para ${asset.symbol}`);
        }

        return calculateAssetStats({
          quantity: asset.quantity,
          buyPrice: asset.buyPrice,
          currentPrice,
        });
      })
    );

    const summary = calculatePortfolioSummary(enrichedAssets);

    res.json(summary);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al calcular resumen del portafolio" });
  }
});




router.delete("/:id", protect, async (req, res) => {
  try {
    const asset = await Portfolio.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!asset) {
      return res.status(404).json({ message: "Activo no encontrado" });
    }

    await asset.deleteOne();
    res.json({ message: "Activo eliminado" });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar activo" });
  }
});

export default router;

