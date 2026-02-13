import { useEffect, useState } from "react";
import { Card, CardContent } from "../Card/Card";
import StatCard from "../Portfolio/StatCard/StatCard";
import { PieChart, Pie, Tooltip, ResponsiveContainer } from "recharts";
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default function PortfolioPage() {
  const [assets, setAssets] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [assetsRes, summaryRes] = await Promise.all([
          api.get("/api/portfolio"),
          api.get("/api/portfolio/summary"),
        ]);
        setAssets(assetsRes.data);
        setSummary(summaryRes.data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) return <p className="p-6">Cargando portafolio…</p>;

  const pieData = assets.map((a) => ({
    name: a.symbol,
    value: a.currentValue,
  }));

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Mi Portafolio</h1>

      {summary && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatCard title="Invertido" value={summary.totalInvested} />
          <StatCard title="Valor actual" value={summary.totalCurrentValue} />
          <StatCard title="P&L" value={summary.totalPnL} />
          <StatCard title="%" value={summary.totalPnLPercent} isPercent />
        </div>
      )}

      <Card className="rounded-2xl">
        <CardContent className="h-[300px]">
          {assets.length === 0 ? (
            <p className="text-sm text-gray-500">Sin activos</p>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>

      <Card className="rounded-2xl">
        <CardContent>
          <table className="w-full text-sm">
            <thead className="border-b">
              <tr>
                <th className="text-left py-2">Activo</th>
                <th>Cant.</th>
                <th>Compra</th>
                <th>Actual</th>
                <th>P&L</th>
              </tr>
            </thead>
            <tbody>
              {assets.map((a) => (
                <tr key={a._id} className="border-b last:border-0">
                  <td className="py-2 font-medium">{a.symbol}</td>
                  <td className="text-center">{a.quantity}</td>
                  <td className="text-center">{a.buyPrice}</td>
                  <td className="text-center">{a.currentPrice}</td>
                  <td
                    className={`text-center ${a.pnl >= 0 ? "text-green-600" : "text-red-600"}`}
                  >
                    {a.pnl.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
