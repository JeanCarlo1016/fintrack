import { useEffect, useState } from "react";
import { getHistory } from "../../services/api";
import PriceChart from "../PriceChart/PriceChart";

const RANGES = ["7d", "30d", "90d"];

export default function Dashboard() {
  const [symbol, setSymbol] = useState("AAPL");
  const [range, setRange] = useState("30d");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:4000/api/portfolio/summary", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error("Unauthorized or server error");
      }

      const data = await res.json();
      console.log(data);
    };

    loadData();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>📈 FinTrack Dashboard</h1>

      <div style={{ marginBottom: 12 }}>
        <input
          value={symbol}
          onChange={(e) => setSymbol(e.target.value.toUpperCase())}
          placeholder="AAPL"
        />

        {RANGES.map((r) => (
          <button
            key={r}
            onClick={() => setRange(r)}
            style={{
              marginLeft: 8,
              fontWeight: range === r ? "bold" : "normal",
            }}
          >
            {r.toUpperCase()}
          </button>
        ))}
      </div>

      {loading ? <p>Cargando datos...</p> : <PriceChart data={data} />}
    </div>
  );
}
