const checks = [...document.querySelectorAll('.service-check')];
const waterOptions = [...document.querySelectorAll('input[name="water"]')];
const quantities = {
    people: { count: 0, price: 20, label: 'Vstup do kúpeľov' },
    towels: { count: 0, price: 1, label: 'Uteráky' },
    'basic-shampoo': { count: 0, price: 1, label: 'Základný šampón' },
    'premium-shampoo': { count: 0, price: 5, label: 'Prémiový šampón' }
};

const euro = (amount) => `${amount.toFixed(2).replace(/\\.00$/, '')} €`;

function updateSummary() {
    const items = [];
    let total = 0;

    checks.filter(item => item.checked).forEach(item => {
        const price = Number(item.dataset.price);
        items.push(`${item.dataset.label} – ${euro(price)}`);
        total += price;
    });

    const selectedWater = waterOptions.find(item => item.checked);
    if (selectedWater) {
        const price = Number(selectedWater.value);
        items.push(`${selectedWater.dataset.label} – ${euro(price)}`);
        total += price;
    }

    Object.entries(quantities).forEach(([key, item]) => {
        if (item.count > 0) {
            const cost = item.count * item.price;
            items.push(`${item.label} (${item.count} ks) – ${euro(cost)}`);
            total += cost;
        }
        document.getElementById(`${key}-count`).textContent = item.count;
    });

    document.getElementById('selected-items').textContent =
        items.length ? items.join(' · ') : 'Zatiaľ nemáte vybrané žiadne služby.';
    document.getElementById('total-price').textContent = euro(total);
}

checks.forEach(item => item.addEventListener('change', updateSummary));
waterOptions.forEach(item => item.addEventListener('change', updateSummary));

document.querySelectorAll('.quantity-button').forEach(button => {
    button.addEventListener('click', () => {
        const item = quantities[button.dataset.target];
        item.count = Math.max(0, item.count + Number(button.dataset.step));
        updateSummary();
    });
});

updateSummary();
