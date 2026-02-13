export const calculateAssetStats = ({
  quantity,
  buyPrice,
  currentPrice,
}) => {
  const investedValue = quantity * buyPrice;
  const currentValue = quantity * currentPrice;
  const pnl = currentValue - investedValue;
  const pnlPercent = investedValue
    ? (pnl / investedValue) * 100
    : 0;

  return {
    investedValue,
    currentValue,
    pnl,
    pnlPercent,
  };
};
