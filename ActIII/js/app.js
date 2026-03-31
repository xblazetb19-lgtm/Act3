// Données pour la Tier List (Exemple de calcul)
async function getTierListData() {
    const { data: history } = await supabase.rpc('get_top_artists'); // Nécessite une fonction SQL
    
    const tiers = { S: [], A: [], B: [], C: [] };
    history.forEach((artist, index) => {
        if (index < 2) tiers.S.push(artist);
        else if (index < 5) tiers.A.push(artist);
        else if (index < 10) tiers.B.push(artist);
        else tiers.C.push(artist);
    });
    return tiers;
}

// Rendu de la Tier List
function renderTierList(tiers) {
    return `
    <div class="tier-list">
        ${['S', 'A', 'B', 'C'].map(rank => `
            <div class="tier-row rank-${rank}">
                <div class="rank-label">${rank}</div>
                <div class="rank-items">
                    ${tiers[rank].map(a => `<img src="${a.image_url}" title="${a.name}">`).join('')}
                </div>
            </div>
        `).join('')}
    </div>`;
}

// Graphique Chart.js
function initStatsChart(ctx, data) {
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.days,
            datasets: [{
                label: 'Minutes écoutées',
                data: data.minutes,
                borderColor: '#1db954',
                tension: 0.4,
                fill: true,
                backgroundColor: 'rgba(29, 185, 84, 0.1)'
            }]
        },
        options: { responsive: true, plugins: { legend: { display: false } } }
    });
}