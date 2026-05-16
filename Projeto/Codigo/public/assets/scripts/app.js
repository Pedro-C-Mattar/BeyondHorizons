let dados = [];

async function carregarDadosDoJSON() {
    try {
        const response = await fetch('http://localhost:3000/dados');
        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }
        const db = await response.json();
        console.log('Dados recebidos:', db);
        dados = db.dados || db;
        return dados;
    } catch (error) {
        console.error('Erro ao carregar dados:', error);
        return [];
    }
}


async function carregarDados() {
    await carregarDadosDoJSON();

    const destaquesMundo = document.getElementById('Mundo');
    if (destaquesMundo) {
        destaquesMundo.innerHTML = '';
        for (let i = 0; i < dados.length; i++) {
            const lugar = dados[i];
            const destaque = document.createElement('a');
            destaque.className = 'destaqueM';
            destaque.href = `detalhes.html?id=${lugar.id}`;
            destaque.style.backgroundImage = `url('${lugar.imagem_lugar}')`;

            const article = document.createElement('article');
            const span = document.createElement('span');
            span.className = 'nomeLugar';
            span.textContent = lugar.nome;

            article.appendChild(span);
            destaque.appendChild(article);
            destaquesMundo.appendChild(destaque);
        }
    }

    const secCarrosel = document.getElementById('Carrosel');
    if (secCarrosel) {
        const lugarC1 = dados[4] || dados[0] || { id: '#', imagem_lugar: '', nome: '' };
        const lugarC2 = dados[1] || dados[0] || { id: '#', imagem_lugar: '', nome: '' };

        secCarrosel.innerHTML = `
        <div id="carouselExample" class="carousel slide carousel-fade">
            <div class="carousel-inner">
                <a href="detalhes.html?id=${lugarC1.id}">
                    <div class="carousel-item active">
                        <img src="${lugarC1.imagem_lugar}" class="imgSlider d-block w-100" height="800px">
                        <div class="carousel-caption">
                            <span class="tituloSlider">${lugarC1.nome}</span>
                            <p class="textoSlider">Conheça o lindo mar do caribe e relaxe em praias deslumbrantes.</p>
                        </div>        
                    </div>
                </a>
                <a href="detalhes.html?id=${lugarC2.id}">
                    <div class="carousel-item">
                        <img src="${lugarC2.imagem_lugar}" class="imgSlider d-block w-100" height="800px">
                        <div class="carousel-caption">
                            <span class="tituloSlider">${lugarC2.nome}</span>
                            <p class="textoSlider">Visite os famosos parques da disney e decubra a verdadeira magia.</p>
                        </div>        
                    </div>
                </a>
            </div>
            <button class="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
              <span class="carousel-control-prev-icon" aria-hidden="true"></span>
              <span class="visually-hidden">Previous</span>
            </button>
            <button class="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
              <span class="carousel-control-next-icon" aria-hidden="true"></span>
              <span class="visually-hidden">Next</span>
            </button>
          </div>
        `;
    }
}


async function carregarDetalhes() {
    await carregarDadosDoJSON();

    const params = new URLSearchParams(location.search);
    const id = params.get('id');

    if (!id) {
        alert('ID do item não especificado na URL');
        window.location.href = 'index.html';
        return;
    }

    const lugar = dados.find(elem => String(elem.id) === String(id));

    if (lugar) {
        const secDetalhes = document.getElementById('Detalhes');
        if (!secDetalhes) return;
        secDetalhes.innerHTML = `
        <span class="tituloDetalhes">${lugar.nome}</span>
        <div class="divDetalhes">
            <img src="${lugar.imagem_lugar}" width="400px" alt="${lugar.nome}">
        </div>
        <span class="tituloDetalhes">Detalhes</span>
        <div class="divDetalhes">
            <ul>
                <li>Localização: ${lugar.localizacao}</li>
                <li>Continente: ${lugar.continente}</li>
                <li>Idioma: ${lugar.idioma}</li>
                <li>Moeda: ${lugar.moeda}</li>
                <li>Categoria: ${lugar.categoria}</li>
                <li>Atrações: ${lugar.principais_atracoes}</li>
            </ul>
        </div>
        <span class="tituloDetalhes">Imagens</span>
        <div class="divDetalhes">
            ${lugar.imagem_complementar1 ? `<img src="${lugar.imagem_complementar1}" width="200px" height="200px" alt="Atração 1">` : ''}
            ${lugar.imagem_complementar2 ? `<img src="${lugar.imagem_complementar2}" width="200px" height="200px" alt="Atração 2">` : ''}
            ${lugar.imagem_complementar3 ? `<img src="${lugar.imagem_complementar3}" width="200px" height="200px" alt="Atração 3">` : ''}
            ${lugar.imagem_complementar4 ? `<img src="${lugar.imagem_complementar4}" width="200px" height="200px" alt="Atração 4">` : ''}
        </div>
        <span class="tituloDetalhes">Gerenciamento</span>
        <div class="divDetalhes">
            <a class="btEdit" href="update.html?id=${lugar.id}">Editar</a>
            <button class="btDelete" onclick="deleteItem()">Deletar</button>
        </div>
        <span class="tituloDetalhes">Marcação</span>
        <div class="divDetalhes">
            <button class="btFavorite" onclick="adicionarFavorito()">Favoritar</button>
        </div>
        `;
    } else {
        alert('Item não encontrado');
        window.location.href = 'index.html';
    }
}


const formPesquisa = document.getElementById('formPesquisa');
if (formPesquisa) {
    formPesquisa.addEventListener('submit', async (e) => {
        e.preventDefault();
        const nomeLugar = document.getElementById('inputLugar').value.trim();
        if (!nomeLugar) {
            alert('Digite um lugar válido!');
            return;
        }
        try {
            const response = await fetch('http://localhost:3000/dados');
            if (!response.ok) throw new Error(`Erro no servidor: ${response.status}`);
            const data = await response.json();
            const lugares = data.dados || data;
            if (!Array.isArray(lugares)) throw new Error('Formato de dados inválido');
            const lugarEncontrado = lugares.find(l => l.nome && l.nome.toLowerCase().includes(nomeLugar.toLowerCase()));
            if (lugarEncontrado) {
                window.location.href = `detalhes.html?id=${lugarEncontrado.id}`;
            } else {
                alert(`"${nomeLugar}" não encontrado!`);
            }
        } catch (err) {
            console.error('Erro completo:', err);
            alert(`Falha na pesquisa: ${err.message}`);
        }
    });
}


mapboxgl.accessToken = 'pk.eyJ1IjoicGVkcjBjYXJtYXQiLCJhIjoiY21iZHRjMGZkMWlxcTJrcHY1cWVubnRtaiJ9.E633obVcvVIBEtHemue_vw';

try {
    const map = new mapboxgl.Map({
        container: 'map',
        style: 'mapbox://styles/mapbox/streets-v11',
        center: [0, 20],
        zoom: 1.5
    });

    map.addControl(new mapboxgl.NavigationControl());

    map.on('load', async () => {
        try {
            const response = await fetch('http://localhost:3000/dados');
            if (!response.ok) throw new Error(`Falha na requisição: ${response.status}`);
            const data = await response.json();

            let lugares = [];
            if (Array.isArray(data)) lugares = data;
            else if (data.dados && Array.isArray(data.dados)) lugares = data.dados;
            else if (data.data && Array.isArray(data.data)) lugares = data.data;
            else if (data.results && Array.isArray(data.results)) lugares = data.results;
            else throw new Error('Estrutura de dados não reconhecida');

            for (const lugar of lugares) {
                try {
                    const localizacao = lugar.nome;
                    if (!localizacao) continue;
                    const geocodeResponse = await fetch(
                        `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(localizacao)}.json?access_token=${mapboxgl.accessToken}`
                    );
                    if (!geocodeResponse.ok) continue;
                    const geocodeData = await geocodeResponse.json();
                    if (geocodeData.features && geocodeData.features.length > 0) {
                        const [longitude, latitude] = geocodeData.features[0].center;
                        const el = document.createElement('div');
                        el.className = 'custom-marker';
                        const imagem = lugar.imagem_lugar || 'https://via.placeholder.com/50?text=' + encodeURIComponent((lugar.nome || '').substring(0,2));
                        el.style.backgroundImage = `url(${imagem})`;

                        new mapboxgl.Marker(el)
                            .setLngLat([longitude, latitude])
                            .setPopup(new mapboxgl.Popup({ offset: 25 }).setHTML(`
                                <div class="popup-content">
                                    <h3>${lugar.nome || 'Local sem nome'}</h3>
                                    ${imagem ? `<img src="${imagem}" alt="${lugar.nome}" class="popup-image">` : ''}
                                    <div class="popup-details">
                                        ${lugar.localizacao ? `<p><strong>Localização:</strong> ${lugar.localizacao}</p>` : ''}
                                        ${lugar.continente ? `<p><strong>Continente:</strong> ${lugar.continente}</p>` : ''}
                                        ${lugar.principais_atracoes ? `<p><strong>Atrações:</strong> ${lugar.principais_atracoes}</p>` : ''}
                                    </div>
                                    <button class="details-btn" data-id="${lugar.id}">Ver detalhes</button>
                                </div>
                            `))
                            .addTo(map);
                    }
                } catch (err) {
                    console.error(`Erro ao processar local ${lugar.id || lugar.nome}:`, err);
                }
            }
        } catch (err) {
            console.error('Erro ao carregar dados do mapa:', err);
        }
    });
} catch (err) {
    console.error('Erro ao inicializar o mapa:', err);
}


async function adicionarFavorito() {
    try {
        const url = window.location.href;
        let id;
        const match = url.match(/\/(\d+)(?:\/|$)/);
        if (match && match[1]) id = match[1];
        else {
            const urlObj = new URL(url);
            id = urlObj.searchParams.get('id');
        }

        if (!id) throw new Error('Nenhum ID encontrado na URL');
        if (!/^\d+$/.test(id)) throw new Error(`ID inválido: "${id}" - deve conter apenas números`);

        const numericId = parseInt(id, 10);

        const usuarioJSON = localStorage.getItem('usuarioCorrente');
        if (!usuarioJSON) {
            alert('Você precisa estar logado para favoritar itens.');
            window.location.href = 'login.html';
            return { success: false, message: 'Usuário não logado' };
        }
        const usuario = JSON.parse(usuarioJSON);
        const userId = usuario.id;

        const checkResponse = await fetch(`http://localhost:3000/favoritos?itemId=${numericId}&userId=${userId}`);
        if (!checkResponse.ok) throw new Error(`Servidor retornou status ${checkResponse.status}`);

        const existingFavs = await checkResponse.json();
        if (existingFavs.length > 0) {
            alert('Este item já está nos seus favoritos!');
            return { success: false, message: 'Este item já está nos seus favoritos', id: numericId };
        }

        const newFavorite = { itemId: numericId, userId: userId };

        const addResponse = await fetch('http://localhost:3000/favoritos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newFavorite)
        });

        if (!addResponse.ok) throw new Error(`Erro ao adicionar: status ${addResponse.status}`);

        alert('Item adicionado aos favoritos com sucesso!');
        return { success: true, message: 'Adicionado aos favoritos com sucesso!', id: numericId, data: await addResponse.json() };

    } catch (error) {
        console.error('Erro detalhado:', error);
        alert('Ocorreu um erro ao tentar favoritar: ' + error.message);
        return { success: false, message: `Falha: ${error.message}`, error: error };
    }
}


async function carregarFavoritos() {
    try {
        const usuarioJSON = localStorage.getItem('usuarioCorrente');
        if (!usuarioJSON) {
            const section = document.querySelector('#Favorito');
            if (section) section.innerHTML = '<p class="sem-favoritos">Faça login para ver favoritos</p>';
            return;
        }
        const usuario = JSON.parse(usuarioJSON);
        const userId = usuario.id;

        const [resDados, resFavoritos] = await Promise.all([
            fetch('http://localhost:3000/dados'),
            fetch(`http://localhost:3000/favoritos?userId=${userId}`)
        ]);

        const [dadosResp, favoritos] = await Promise.all([
            resDados.json(),
            resFavoritos.json()
        ]);

        const listaDados = dadosResp.dados || dadosResp;

        const favoritosItemIds = (favoritos || []).map(f => Number(f.itemId));

        const itensFavoritos = listaDados.filter(item => favoritosItemIds.includes(Number(item.id)));

        const section = document.querySelector('#Favorito');
        if (!section) return;
        section.innerHTML = '';

        if (itensFavoritos.length === 0) {
            section.innerHTML = '<p class="sem-favoritos">Nenhum favorito encontrado</p>';
            return;
        }

        itensFavoritos.forEach(lugar => {
            const favorito = favoritos.find(fav => Number(fav.itemId) === Number(lugar.id));
            if (!favorito) return;

            const destaque = document.createElement('a');
            destaque.className = 'destaqueM';
            destaque.href = `detalhes.html?id=${lugar.id}`;
            destaque.style.backgroundImage = `url('${lugar.imagem_lugar}')`;

            const article = document.createElement('article');
            const span = document.createElement('span');
            span.className = 'nomeLugar';
            span.textContent = lugar.nome;

            const btnRemover = document.createElement('button');
            btnRemover.className = 'btn-remover-favorito';
            btnRemover.innerHTML = '×';
            btnRemover.title = 'Remover dos favoritos';

            btnRemover.addEventListener('click', async (e) => {
                e.preventDefault();
                e.stopPropagation();
                btnRemover.disabled = true;
                btnRemover.innerHTML = '<span class="spinner">...</span>';
                try {
                    await removerFavorito(favorito.id);
                    destaque.remove();
                    alert('Item removido dos favoritos com sucesso!');
                } catch (err) {
                    console.error(err);
                    alert('Erro ao remover favorito');
                    btnRemover.disabled = false;
                    btnRemover.innerHTML = '×';
                }
            });

            article.appendChild(span);
            destaque.appendChild(article);
            destaque.appendChild(btnRemover);
            section.appendChild(destaque);
        });

    } catch (error) {
        console.error('Erro ao carregar favoritos:', error);
        const section = document.querySelector('#Favorito');
        if (section) section.innerHTML = '<p class="erro-favoritos">Erro ao carregar favoritos</p>';
    }
}

async function removerFavorito(id) {
    const response = await fetch(`http://localhost:3000/favoritos/${id}`, {
        method: 'DELETE'
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
}
