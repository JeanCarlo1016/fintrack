export const calculatePortfolioSummary = (assets) => {
  const totals = assets.reduce(
    (acc, asset) => {
      acc.totalInvested += asset.investedValue;
      acc.totalCurrentValue += asset.currentValue;
      acc.totalPnL += asset.pnl;
      return acc;
    },
    {
      totalInvested: 0,
      totalCurrentValue: 0,
      totalPnL: 0,
    }
  );

  const totalPnLPercent = totals.totalInvested
    ? (totals.totalPnL / totals.totalInvested) * 100
    : 0;

  return {
    ...totals,
    totalPnLPercent,
  };
};
