const test = require('node:test');
const assert = require('node:assert/strict');
const { roundMoney, calculateTotals } = require('./quote.js');

test('calcule les totaux HT, TVA et TTC', () => {
  const totals = calculateTotals([
    { quantity: 2, unitPrice: 100 },
    { quantity: 1, unitPrice: 50.5 }
  ], 0.2);

  assert.deepEqual(totals, {
    subtotal: 250.5,
    tax: 50.1,
    total: 300.6
  });
});

test('arrondit les montants au centime', () => {
  assert.equal(roundMoney(1.005), 1.01);
  assert.equal(roundMoney(10.999), 11);
});

test('gère un devis sans ligne', () => {
  assert.deepEqual(calculateTotals([], 0.2), {
    subtotal: 0,
    tax: 0,
    total: 0
  });
});
