export const formatCurrency = (amount, currency = 'USD') => {
  if (amount === undefined || amount === null || Number.isNaN(Number(amount))) {
    return '';
  }
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency || 'USD',
      maximumFractionDigits: 0,
    }).format(Number(amount));
  } catch {
    return `${currency || ''} ${amount}`.trim();
  }
};
