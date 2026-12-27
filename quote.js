function roundMoney(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function calculateTotals(lines, taxRate) {
  const subtotal = roundMoney(lines.reduce((sum, line) => {
    const quantity = Number(line.quantity) || 0;
    const unitPrice = Number(line.unitPrice) || 0;
    return sum + quantity * unitPrice;
  }, 0));
  const rate = Number(taxRate) || 0;
  const tax = roundMoney(subtotal * rate);

  return {
    subtotal,
    tax,
    total: roundMoney(subtotal + tax)
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { roundMoney, calculateTotals };
}
