const scriptURL = 'https://script.google.com/macros/s/AKfycbxsysT1ja2HBQuHxZ10vV1EoF21ggBlaui5LWgMyh-4mKu8cLOBRgOWEVqA4sqUEfGBJg/exec';

// 1. Fotos
const galeria = document.getElementById('fotos-dinamicas');
for (let i = 1; i <= 10; i++) {
    const img = document.createElement('img');
    const num = i.toString().padStart(2, '0');
    img.src = `fotos/foto_nossa_${num}.jpg`; 
    img.className = 'foto-item';
    img.onerror = () => img.style.display = 'none';
    galeria.appendChild(img);
}

// 2. Lista de Itens
const itens = [
    { nome: "Jogo de Panelas Antiaderente", setor: "Cozinha" },
    { nome: "Faqueiro Completo", setor: "Cozinha" },
    { nome: "Conjunto de Potes", setor: "Cozinha" },
    { nome: "Assadeiras de Vidro (Marinex)", setor: "Cozinha" },
    { nome: "Escorredor de Louças", setor: "Cozinha" },
    { nome: "Kit de Utensílios de Silicone", setor: "Cozinha" },
    { nome: "Jogo de Facas de Corte", setor: "Cozinha" },
    { nome: "Fruteira de Mesa", setor: "Cozinha" },
    { nome: "Garrafa Térmica", setor: "Cozinha" },
    { nome: "Abridor de Latas", setor: "Cozinha" },
    { nome: "Tábua de Carne", setor: "Cozinha" },
    { nome: "Boleira", setor: "Cozinha" },
    { nome: "Conjunto de Sobremesa", setor: "Cozinha" },
    { nome: "Kit de Panos de Prato", setor: "Cozinha" },
    { nome: "Kit Tapete de Cozinha", setor: "Cozinha" },
    { nome: "Air Fryer", setor: "Eletro" },
    { nome: "Liquidificador", setor: "Eletro" },
    { nome: "Batedeira", setor: "Eletro" },
    { nome: "Sanduicheira / Grill", setor: "Eletro" },
    { nome: "Cafeteira Elétrica", setor: "Eletro" },
    { nome: "Mixer de Mão", setor: "Eletro" },
    { nome: "Micro-ondas", setor: "Eletro" },
    { nome: "Ferro de Passar", setor: "Eletro" },
    { nome: "Chaleira Elétrica", setor: "Eletro" },
    { nome: "Aspirador de Pó (Vertical)", setor: "Eletro" },
    { nome: "Balança Digital de Cozinha", setor: "Eletro" },
    { nome: "Quadros Decorativos", setor: "Sala" },
    { nome: "Almofadas Decorativas", setor: "Sala" },
    { nome: "Tapete para Sala", setor: "Sala" },
    { nome: "Vaso Decorativo", setor: "Sala" },
    { nome: "Relógio de Parede", setor: "Sala" },
    { nome: "Porta Retratos", setor: "Sala" },
    { nome: "Difusor de Ambientes / Velas", setor: "Sala" },
    { nome: "Manta para Sofá", setor: "Sala" },
    { nome: "Jogo de Toalhas de Banho (Gigante)", setor: "Banheiro" },
    { nome: "Tapetes para Banheiro (Antiderrapante)", setor: "Banheiro" },
    { nome: "Kit de Pia (Porta Sabonete/Escova)", setor: "Banheiro" },
    { nome: "Lixeira de Banheiro", setor: "Banheiro" },
    { nome: "Escova Sanitária com Suporte", setor: "Banheiro" },
    { nome: "Organizador de Maquiagem/Barba", setor: "Banheiro" },
    { nome: "Jogo de Cama Casal (Algodão)", setor: "Quarto" },
    { nome: "Travesseiros (Par)", setor: "Quarto" },
    { nome: "Protetor de Colchão", setor: "Quarto" },
    { nome: "Edredom / Manta", setor: "Quarto" },
    { nome: "Cabides (Kit com 30 unidades)", setor: "Quarto" },
    { nome: "Sapateira Organizadora", setor: "Quarto" },
    { nome: "Luminária de Cabeceira", setor: "Quarto" },
    { nome: "Cesto de Roupa Suja", setor: "Lavanderia" },
    { nome: "Varal de Chão", setor: "Lavanderia" },
    { nome: "Tábua de Passar Roupa", setor: "Lavanderia" },
    { nome: "Kit Limpeza (Balde/Vassoura/Mop)", setor: "Lavanderia" },
    { nome: "Caixas Organizadoras", setor: "Lavanderia" },
    { nome: "Maleta de Ferramentas Básica", setor: "Lavanderia" },
    { nome: "Escada Doméstica (3 degraus)", setor: "Lavanderia" },
    { nome: "Lixeira de Cozinha", setor: "Lavanderia" }
];

// 3. Gerar Lista Permanente
async function carregarEGerarLista() {
    const container = document.getElementById('lista-setores');
    container.innerHTML = '<p>Sincronizando presentes...</p>';
    
    let itensReservados = [];
    try {
        // Adicionamos um timestamp na URL para evitar cache do navegador
        const response = await fetch(`${scriptURL}?t=${new Date().getTime()}`);
        if (response.ok) {
            itensReservados = await response.json(); 
        }
    } catch (e) {
        console.warn("Erro na sincronização:", e);
    }

    container.innerHTML = '';
    const categorias = [...new Set(itens.map(i => i.setor))];

    categorias.forEach(cat => {
        const section = document.createElement('div');
        section.className = 'setor-container';
        
        const titulo = document.createElement('div');
        titulo.className = 'setor-nome';
        titulo.innerText = cat;
        section.appendChild(titulo);

        const grid = document.createElement('div');
        grid.className = 'grid-presentes';

        itens.filter(i => i.setor === cat).forEach(item => {
            // Se o nome do item estiver em QUALQUER linha da planilha, ele não aparece
            const jaReservado = itensReservados.some(r => r[0].trim().toLowerCase() === item.nome.trim().toLowerCase());

            if (!jaReservado) {
                const card = document.createElement('div');
                card.className = 'card-item';
                card.innerHTML = `
                    <h4>${item.nome}</h4>
                    <button onclick="avisarNoZap('${item.nome}')">Eu vou dar esse!</button>
                `;
                grid.appendChild(card);
            }
        });

        if (grid.children.length > 0) {
            section.appendChild(grid);
            container.appendChild(section);
        }
    });
}

// 4. Função avisarNoZap 
async function avisarNoZap(item) {
    const nomeConvidado = prompt(`Excelente escolha!\n\nPara confirmar o item "${item}", digite seu nome:`);
    
    if (!nomeConvidado || nomeConvidado.trim() === "") {
        alert("O nome é necessário para reservar o presente.");
        return;
    }

    const confirmacao = confirm(`${nomeConvidado}, confirmar a escolha do item "${item}"?`);
    if (!confirmacao) return;

    const numero = "5521970799370"; 
    const msg = encodeURIComponent(`Olá Northon e Maria Clara! Me chamo ${nomeConvidado} e escolhi o presente "${item}" para o chá de vocês.`);
    const urlZap = `https://wa.me/${numero}?text=${msg}`;

    // 1. Abre o Zap
    window.open(urlZap, '_blank');

    // 2. Envia para o Google
    fetch(scriptURL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
            item: item, 
            nome: nomeConvidado 
        })
    }).catch(e => console.log("Erro ao salvar:", e));

    // 3. Efeito visual imediato
    const cards = document.querySelectorAll('.card-item');
    cards.forEach(card => {
        if (card.querySelector('h4').innerText === item) {
            card.style.transition = "all 0.6s ease";
            card.style.opacity = "0";
            card.style.transform = "scale(0.8)";
            setTimeout(() => { card.style.display = 'none'; }, 600);
        }
    });
}

carregarEGerarLista();
