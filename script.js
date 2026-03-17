function calculateDiff() {
    // Değerleri al
    const w1 = parseFloat(document.getElementById('w1').value);
    const a1 = parseFloat(document.getElementById('a1').value);
    const r1 = parseFloat(document.getElementById('r1').value);

    const w2 = parseFloat(document.getElementById('w2').value);
    const a2 = parseFloat(document.getElementById('a2').value);
    const r2 = parseFloat(document.getElementById('r2').value);

    if (!w1 || !a1 || !r1 || !w2 || !a2 || !r2) {
        alert("Lütfen tüm alanları doldurun!");
        return;
    }

    // Çapları hesapla (mm cinsinden)
    const diameter1 = (w1 * a1 / 50) + (r1 * 25.4);
    const diameter2 = (w2 * a2 / 50) + (r2 * 25.4);

    // Fark yüzdesini hesapla
    const diff = ((diameter2 - diameter1) / diameter1) * 100;

    const resultBox = document.getElementById('result');
    const diffText = document.getElementById('diffText');
    const statusText = document.getElementById('statusText');

    resultBox.style.display = "block";
    diffText.innerHTML = `Çap Farkı: <strong>%${diff.toFixed(2)}</strong>`;

    // %3 tolerans kontrolü
    if (Math.abs(diff) <= 3) {
        statusText.innerText = "✅ Değişim Uygun: Fark %3 tolerans sınırları içinde.";
        statusText.style.color = "#2ecc71";
    } else {
        statusText.innerText = "❌ Değişim Riskli: Fark %3 sınırını aşıyor!";
        statusText.style.color = "#e74c3c";
    }
}