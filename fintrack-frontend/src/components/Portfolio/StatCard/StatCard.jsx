import { Card, CardContent } from "../../Card/Card";
import "./StatCard.css";

export default function StatCard({ title, value, isPercent }) {
  return (
    <Card>
      <CardContent>
        <p className="stat-title">{title}</p>
        <p className="stat-value">
          {isPercent ? `${value.toFixed(2)}%` : value.toFixed(2)}
        </p>
      </CardContent>
    </Card>
  );
}
