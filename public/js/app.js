
// Coordenadas centrais de Brasília
const brasilia = [-15.7939, -47.8828];

// Criando o mapa
const mapa = L.map('mapa').setView(brasilia, 11);

// Adicionando o mapa do OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 19
}).addTo(mapa);
async function carregarPontos() {
    try {
        const resposta = await fetch('/api/pontos');
        const pontos = await resposta.json();

        pontos.forEach(ponto => {
            L.marker([ponto.lat, ponto.lng])
                .addTo(mapa)
                .bindPopup(
                    `<strong>${ponto.nome}</strong><br>
                     ${ponto.endereco}<br>
                     Aceita: ${ponto.tipos.join(', ')}`
                );
        });
    } catch (erro) {
        console.error('Erro ao carregar pontos:', erro);
    }
}

carregarPontos();
console.log('Mapa do Descarte Consciente carregado!');
