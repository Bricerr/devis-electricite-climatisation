const currencyFormatter = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR'
});
const linesBody = document.querySelector('#quote-lines');
const taxRateInput = document.querySelector('#tax-rate');

function formatDateInput(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function setDefaultDates() {
  const today = new Date();
  const validity = new Date(today);
  validity.setDate(validity.getDate() + 30);
  document.querySelector('#quote-number').value = `DE-${today.getFullYear()}-001`;
  document.querySelector('#quote-date').value = formatDateInput(today);
  document.querySelector('#quote-validity').value = formatDateInput(validity);
}

function createInput(className, type, value, label) {
  const input = document.createElement('input');
  input.type = type;
  input.className = className;
  input.value = value;
  input.setAttribute('aria-label', label);
  return input;
}

function addLine(line = {}) {
  const row = document.createElement('tr');
  const descriptionCell = document.createElement('td');
  const quantityCell = document.createElement('td');
  const priceCell = document.createElement('td');
  const totalCell = document.createElement('td');
  const actionCell = document.createElement('td');
  const descriptionInput = createInput('description', 'text', line.description || '', 'Désignation');
  const quantityInput = createInput('quantity', 'number', line.quantity ?? 1, 'Quantité');
  const priceInput = createInput('unit-price', 'number', line.unitPrice ?? 0, 'Prix unitaire HT');
  const removeButton = document.createElement('button');

  descriptionInput.placeholder = 'Ex. Pose d’une climatisation';
  quantityInput.min = '0';
  quantityInput.step = '0.01';
  quantityInput.inputMode = 'decimal';
  priceInput.min = '0';
  priceInput.step = '0.01';
  priceInput.inputMode = 'decimal';
  totalCell.className = 'line-total';
  totalCell.textContent = currencyFormatter.format(0);
  actionCell.className = 'no-print';
  removeButton.type = 'button';
  removeButton.className = 'button danger remove-line';
  removeButton.textContent = 'Supprimer';
  removeButton.setAttribute('aria-label', 'Supprimer la ligne');

  descriptionCell.append(descriptionInput);
  quantityCell.append(quantityInput);
  priceCell.append(priceInput);
  actionCell.append(removeButton);
  row.append(descriptionCell, quantityCell, priceCell, totalCell, actionCell);
  linesBody.append(row);
}

function readLines() {
  return Array.from(linesBody.querySelectorAll('tr')).map(row => ({
    description: row.querySelector('.description').value,
    quantity: Number(row.querySelector('.quantity').value) || 0,
    unitPrice: Number(row.querySelector('.unit-price').value) || 0
  }));
}

function updateTotals() {
  const rows = Array.from(linesBody.querySelectorAll('tr'));

  rows.forEach(row => {
    const quantity = Number(row.querySelector('.quantity').value) || 0;
    const unitPrice = Number(row.querySelector('.unit-price').value) || 0;
    row.querySelector('.line-total').textContent = currencyFormatter.format(roundMoney(quantity * unitPrice));
  });

  const totals = calculateTotals(readLines(), (Number(taxRateInput.value) || 0) / 100);
  document.querySelector('#subtotal').textContent = currencyFormatter.format(totals.subtotal);
  document.querySelector('#tax').textContent = currencyFormatter.format(totals.tax);
  document.querySelector('#total-ttc').textContent = currencyFormatter.format(totals.total);
}

document.querySelector('#add-line').addEventListener('click', () => {
  addLine();
  updateTotals();
});

document.querySelector('#print-quote').addEventListener('click', () => window.print());
document.querySelector('#quote-form').addEventListener('submit', event => event.preventDefault());
taxRateInput.addEventListener('input', updateTotals);
linesBody.addEventListener('input', updateTotals);
linesBody.addEventListener('click', event => {
  const button = event.target.closest('.remove-line');
  if (!button) return;
  button.closest('tr').remove();
  if (linesBody.children.length === 0) addLine();
  updateTotals();
});

setDefaultDates();
addLine();
updateTotals();
