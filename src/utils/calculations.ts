export interface BusinessMetrics {
  aov: number; // Average Order Value (₹)
  productCost: number; // Product Cost (₹)
  shippingCost: number; // Shipping Cost (₹)
  packagingCost: number; // Packaging Cost (₹)
  pgFee: number; // Payment Gateway Fee (%)
  monthlyOrders: number; // Expected Monthly Orders
  codOrderPercent: number; // Expected COD Order Percentage (%)
  rtoRate: number; // Estimated RTO Rate (%) for COD orders
  returnShippingCost: number; // Average Return Shipping Cost (₹)
  codCollectionFee: number; // COD Collection Fee (₹)
  grossMargin: number; // Gross Margin (%)
  repeatRate: number; // Repeat Purchase Rate (%)
  cac: number; // Customer Acquisition Cost
}

export interface ScenarioBreakdown {
  revenue: number;
  productCost: number;
  shippingCost: number;
  packagingCost: number;
  transactionFee: number;
  rtoLoss: number;
  returnShipping: number;
  netContribution: number;
  netContributionPerOrder: number;
  profitMarginPercent: number;
}

export interface CODAnalysisResults {
  prepaid: ScenarioBreakdown;
  cod: ScenarioBreakdown;
  blended: ScenarioBreakdown;
  profitabilityScore: number; // 0 - 100
  riskCategory: 'High' | 'Moderate' | 'Safe';
  monthlyLeakage: number; // Total leakage from RTO, return shipping, and COD fees
  potentialOptimizedBlended: ScenarioBreakdown; // Scenario with Magic Checkout (e.g. 70% prepaid, lower RTO)
  annualProfitIncrease: number;
  monthlyProfitIncrease: number;
}

export const DEFAULT_METRICS: BusinessMetrics = {
  aov: 1200,
  productCost: 360,
  shippingCost: 60,
  packagingCost: 15,
  pgFee: 2.0,
  monthlyOrders: 1000,
  codOrderPercent: 65,
  rtoRate: 22,
  returnShippingCost: 65,
  codCollectionFee: 40,
  grossMargin: 70,
  repeatRate: 15,
  cac: 250,
};

export function calculateEconomics(metrics: BusinessMetrics): CODAnalysisResults {
  const {
    aov,
    productCost,
    shippingCost,
    packagingCost,
    pgFee,
    monthlyOrders,
    codOrderPercent,
    rtoRate,
    returnShippingCost,
    codCollectionFee,
  } = metrics;

  // 1. PREPAID ORDER SCENARIO (Assuming 0% RTO for simplicity in prepaid)
  const prepaidRevenue = aov;
  const prepaidProdCost = productCost;
  const prepaidShipCost = shippingCost;
  const prepaidPackCost = packagingCost;
  const prepaidTxFee = aov * (pgFee / 100);
  const prepaidNet = prepaidRevenue - (prepaidProdCost + prepaidShipCost + prepaidPackCost + prepaidTxFee);

  const prepaidBreakdown: ScenarioBreakdown = {
    revenue: prepaidRevenue,
    productCost: prepaidProdCost,
    shippingCost: prepaidShipCost,
    packagingCost: prepaidPackCost,
    transactionFee: prepaidTxFee,
    rtoLoss: 0,
    returnShipping: 0,
    netContribution: prepaidNet,
    netContributionPerOrder: prepaidNet,
    profitMarginPercent: (prepaidNet / prepaidRevenue) * 100,
  };

  // 2. COD ORDER SCENARIO (RTO is applied here)
  // Delivered COD orders: (100% - rtoRate%)
  // RTO orders: rtoRate%
  const codDeliveredRate = (100 - rtoRate) / 100;
  const codRtoRate = rtoRate / 100;

  // Delivered logic: Full revenue, product cost, shipping cost, packaging cost, and collection fee
  // RTO logic: 0 revenue, lost product cost (or packaging/shipping), lost outgoing shipping, return shipping cost
  const codRevenue = aov * codDeliveredRate;
  
  // Product Cost: Fully lost on RTO orders, or sometimes restocked. 
  // Let's assume lost product cost is 100% of product cost on RTOs for conservative/realistic risk evaluation,
  // or that it's damaged. To be fair, let's say 50% of RTO product value is wasted/unsellable.
  const codProdCost = productCost * (codDeliveredRate + codRtoRate * 0.5); 
  const codShipCost = shippingCost; // Outward shipping is spent on all orders (delivered and RTO)
  const codPackCost = packagingCost; // Packaging is spent on all orders
  const codTxFee = codCollectionFee * codDeliveredRate; // Only paid on successful collection
  
  // Return Shipping: paid on RTO orders
  const codReturnShipping = returnShippingCost * codRtoRate;

  // For RTO orders, packaging + forward shipping is lost, plus return shipping, plus damaged products.
  const rtoLossValue = (packagingCost + shippingCost + (productCost * 0.5)) * codRtoRate;

  const codNet = codRevenue - (codProdCost + codShipCost + codPackCost + codTxFee + codReturnShipping);

  const codBreakdown: ScenarioBreakdown = {
    revenue: codRevenue,
    productCost: codProdCost,
    shippingCost: codShipCost,
    packagingCost: codPackCost,
    transactionFee: codTxFee,
    rtoLoss: rtoLossValue,
    returnShipping: codReturnShipping,
    netContribution: codNet,
    netContributionPerOrder: codNet,
    profitMarginPercent: (codNet / aov) * 100,
  };

  // 3. BLENDED SCENARIO
  const prepaidShare = (100 - codOrderPercent) / 100;
  const codShare = codOrderPercent / 100;

  const blendedRevenue = prepaidRevenue * prepaidShare + codRevenue * codShare;
  const blendedProdCost = prepaidProdCost * prepaidShare + codProdCost * codShare;
  const blendedShipCost = prepaidShipCost * prepaidShare + codShipCost * codShare;
  const blendedPackCost = prepaidPackCost * prepaidShare + codPackCost * codShare;
  const blendedTxFee = prepaidTxFee * prepaidShare + codTxFee * codShare;
  const blendedRtoLoss = 0 * prepaidShare + rtoLossValue * codShare;
  const blendedReturnShipping = 0 * prepaidShare + codReturnShipping * codShare;
  const blendedNet = blendedRevenue - (blendedProdCost + blendedShipCost + blendedPackCost + blendedTxFee + blendedReturnShipping);

  const blendedBreakdown: ScenarioBreakdown = {
    revenue: blendedRevenue,
    productCost: blendedProdCost,
    shippingCost: blendedShipCost,
    packagingCost: blendedPackCost,
    transactionFee: blendedTxFee,
    rtoLoss: blendedRtoLoss,
    returnShipping: blendedReturnShipping,
    netContribution: blendedNet,
    netContributionPerOrder: blendedNet,
    profitMarginPercent: (blendedNet / aov) * 100,
  };

  // 4. MONTHLY LEAKAGE
  // Leakage = (RTO losses + Return shipping + COD fees) * COD Order Count
  const codOrderCount = monthlyOrders * codShare;
  const monthlyLeakage = (rtoLossValue + codReturnShipping + codTxFee) * codOrderCount;

  // 5. PROFITABILITY SCORE (0 - 100)
  // Highly affected by RTO rate, COD Share, and Margin
  // A high score is safe (low RTO, low COD share, high margin)
  // Formula: start with 100, subtract points based on RTO, COD dependency, and cost impact
  let score = 100;
  score -= rtoRate * 2.2; // RTO penalty
  score -= (codOrderPercent - 30) * 0.4; // COD share penalty
  const codLeakageRatio = monthlyLeakage / (blendedNet * monthlyOrders || 1);
  score -= Math.min(codLeakageRatio * 50, 30); // Leakage penalty

  score = Math.max(0, Math.min(100, Math.round(score)));

  let riskCategory: 'High' | 'Moderate' | 'Safe' = 'Moderate';
  if (score <= 40) {
    riskCategory = 'High';
  } else if (score >= 71) {
    riskCategory = 'Safe';
  }

  // 6. POTENTIAL OPTIMIZED BLENDED (Magic Checkout improvements)
  // Magic Checkout decreases COD mix (prepaid goes up), improves conversion, and lowers RTO (with intelligence tools)
  const targetPrepaidPercent = 70; // 30% COD mix
  const targetCodPercent = 30;
  const reducedRtoRate = Math.max(8, rtoRate * 0.5); // RTO halved or capped at 8%
  
  const optPrepaidShare = targetPrepaidPercent / 100;
  const optCodShare = targetCodPercent / 100;
  const optCodDeliveredRate = (100 - reducedRtoRate) / 100;
  const optCodRtoRate = reducedRtoRate / 100;

  const optCodRevenue = aov * optCodDeliveredRate;
  const optCodProdCost = productCost * (optCodDeliveredRate + optCodRtoRate * 0.5);
  const optCodTxFee = codCollectionFee * optCodDeliveredRate;
  const optCodReturnShipping = returnShippingCost * optCodRtoRate;
  const optRtoLossValue = (packagingCost + shippingCost + (productCost * 0.5)) * optCodRtoRate;

  const optBlendedRevenue = prepaidRevenue * optPrepaidShare + optCodRevenue * optCodShare;
  const optBlendedProdCost = prepaidProdCost * optPrepaidShare + optCodProdCost * optCodShare;
  const optBlendedShipCost = shippingCost; // Outward shipping is the same
  const optBlendedPackCost = packagingCost;
  const optBlendedTxFee = prepaidTxFee * optPrepaidShare + optCodTxFee * optCodShare;
  const optBlendedRtoLoss = optRtoLossValue * optCodShare;
  const optBlendedReturnShipping = optCodReturnShipping * optCodShare;
  
  const optBlendedNet = optBlendedRevenue - (optBlendedProdCost + optBlendedShipCost + optBlendedPackCost + optBlendedTxFee + optBlendedReturnShipping);

  const potentialOptimizedBlended: ScenarioBreakdown = {
    revenue: optBlendedRevenue,
    productCost: optBlendedProdCost,
    shippingCost: optBlendedShipCost,
    packagingCost: optBlendedPackCost,
    transactionFee: optBlendedTxFee,
    rtoLoss: optBlendedRtoLoss,
    returnShipping: optBlendedReturnShipping,
    netContribution: optBlendedNet,
    netContributionPerOrder: optBlendedNet,
    profitMarginPercent: (optBlendedNet / aov) * 100,
  };

  const monthlyProfitIncrease = (optBlendedNet - blendedNet) * monthlyOrders;
  const annualProfitIncrease = monthlyProfitIncrease * 12;

  return {
    prepaid: prepaidBreakdown,
    cod: codBreakdown,
    blended: blendedBreakdown,
    profitabilityScore: score,
    riskCategory,
    monthlyLeakage,
    potentialOptimizedBlended,
    annualProfitIncrease,
    monthlyProfitIncrease,
  };
}
