function calculateVAT() {
    const amount = parseFloat(document.getElementById('amount').value);
    const vatRate = 0.255;
    const vat = amount * vatRate;
    const total = amount + vat;

    document.getElementById('vat').textContent = vat.toFixed(2);
    document.getElementById('total').textContent = total.toFixed(2);
}

