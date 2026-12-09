
/* =========================
   DADOS DOS ARTISTAS
========================= */

const artistasTop = [
    { nome: "Three Days Grace", imagem: "artist1", detalhe: "Rock alternativo" },
    { nome: "Radiohead", imagem: "artist2", detalhe: "Rock alternativo" },
    { nome: "Jeff Buckley", imagem: "artist3", detalhe: "Indie rock" },
    { nome: "HIM", imagem: "artist4", detalhe: "Rock gótico" },
    { nome: "Pierce The Veil", imagem: "artist5", detalhe: "Post-hardcore" }
];


/* =========================
   DADOS DAS MÚSICAS
========================= */

const musicasTop = [
    { nome: "Reckless", imagem: "song1", artista: "Madison Beer" },
    { nome: "I Want Someone Badly", imagem: "song2", artista: "Jeff Buckley" },
    { nome: "Geyser", imagem: "song3", artista: "Mitski" },
    { nome: "Last Goodbye", imagem: "song4", artista: "Jeff Buckley" },
    { nome: "Something In The Way", imagem: "song5", artista: "Nirvana" }
];


/* =========================
   PLAYLISTS
========================= */

const playlists = [
    { nome: "Só Rock!", imagem: "playlist1" },
    { nome: "Só pop", imagem: "playlist2" },
    { nome: "Nostalgia", imagem: "playlist3" },
    { nome: "MPB", imagem: "playlist4" },
    { nome: "Pra dançar", imagem: "playlist5" },
    { nome: "Litorânea", imagem: "playlist6" },
    { nome: "Tentar tocar", imagem: "playlist7" },
    { nome: "Madrugada", imagem: "playlist8" },
    { nome: "Indie Vibes", imagem: "playlist9" },
    { nome: "Clássicos 2000", imagem: "playlist10" },
    { nome: "Acústico", imagem: "playlist11" },
    { nome: "Treino pesado", imagem: "playlist12" }
];


/* =========================
   ARTISTAS FAVORITOS
========================= */

const artistas = [
    { nome: "Pierce The Veil", imagem: "favartist1" },
    { nome: "Crystal Castles", imagem: "favartist2" },
    { nome: "Jeff Buckley", imagem: "favartist3" },
    { nome: "HIM", imagem: "favartist4" },
    { nome: "Evanescence", imagem: "favartist5" },
    { nome: "Radiohead", imagem: "favartist6" },
    { nome: "Deftones", imagem: "favartist7" },
    { nome: "Mitski", imagem: "favartist8" },
    { nome: "Nirvana", imagem: "favartist9" },
    { nome: "Linkin Park", imagem: "favartist10" },
    { nome: "Paramore", imagem: "favartist11" },
    { nome: "System of a Down", imagem: "favartist12" }
];


/* =========================
   ÁLBUNS FAVORITOS
========================= */

const albuns = [
    { nome: "Lush", artista: "Mitski", imagem: "album1" },
    { nome: "Planet Sessions", artista: "Jeff Buckley", imagem: "album2" },
    { nome: "Frances", artista: "Deftones", imagem: "album3" },
    { nome: "Cinemática", artista: "Artista favorito", imagem: "album4" },
    { nome: "Public History", artista: "Banda favorita", imagem: "album5" },
    { nome: "A Fever You", artista: "Panic!", imagem: "album6" },
    { nome: "Cobra Wet The Sky", artista: "Rock", imagem: "album7" },
    { nome: "Nevermind", artista: "Nirvana", imagem: "album8" },
{ nome: "Hybrid Theory", artista: "Linkin Park", imagem: "album9" },
{ nome: "Three Cheers", artista: "MCR", imagem: "album10" },
{ nome: "White Pony", artista: "Deftones", imagem: "album11" },
{ nome: "Fallen", artista: "Evanescence", imagem: "album12" }
];


/* =========================
   FUNÇÃO DE IMAGENS
========================= */

function imagem(seed, tamanho = 300) {
    return `https://picsum.photos/seed/${seed}/${tamanho}/${tamanho}`;
}


/* =========================
   RANKING DE ARTISTAS
========================= */

function gerarRankingArtistas() {

    const container = document.getElementById("topArtistas");

    container.innerHTML = artistasTop.map((artista, index) => `

        <div class="ranking-item">

            <span class="numero">${index + 1}</span>

            <img
                src="${imagem(artista.imagem, 150)}"
                alt="${artista.nome}"
                draggable="false"
            >

            <div>
                <strong>${artista.nome}</strong>
                <small>${artista.detalhe}</small>
            </div>

        </div>

    `).join("");

}


/* =========================
   RANKING DE MÚSICAS
========================= */

function gerarRankingMusicas() {

    const container = document.getElementById("topMusicas");

    container.innerHTML = musicasTop.map((musica, index) => `

        <div class="ranking-item">

            <span class="numero">${index + 1}</span>

            <img
                src="${imagem(musica.imagem, 150)}"
                alt="${musica.nome}"
                draggable="false"
            >

            <div>
                <strong>${musica.nome}</strong>
                <small>${musica.artista}</small>
            </div>

        </div>

    `).join("");

}


/* =========================
   GERAR PLAYLISTS
========================= */

function gerarPlaylists() {

    const container = document.getElementById("playlists");

    container.innerHTML = playlists.map(playlist => `

        <div class="item-card">

            <img
                src="${imagem(playlist.imagem, 300)}"
                alt="${playlist.nome}"
                draggable="false"
            >

            <p>${playlist.nome}</p>

        </div>

    `).join("");

}


/* =========================
   GERAR ARTISTAS
========================= */

function gerarArtistas() {

    const container = document.getElementById("artistas");

    container.innerHTML = artistas.map(artista => `

        <div class="item-card">

            <img
                src="${imagem(artista.imagem, 300)}"
                alt="${artista.nome}"
                draggable="false"
            >

            <p>${artista.nome}</p>

        </div>

    `).join("");

}


/* =========================
   GERAR ÁLBUNS
========================= */

function gerarAlbuns() {

    const container = document.getElementById("albuns");

    container.innerHTML = albuns.map(album => `

        <div class="item-card">

            <img
                src="${imagem(album.imagem, 400)}"
                alt="${album.nome}"
                draggable="false"
            >

            <p>${album.nome}</p>

            <small>${album.artista}</small>

        </div>

    `).join("");

}


/* =========================
   CARROSSEL COM MOUSE
========================= */



function configurarCarrosseis() {

    document.querySelectorAll(".carrossel").forEach(carrossel => {

        let pressionado = false;
        let inicioX = 0;
        let scrollInicial = 0;

        carrossel.addEventListener("mousedown", (e) => {
            if (e.button !== 0) return;

            pressionado = true;
            inicioX = e.pageX;
            scrollInicial = carrossel.scrollLeft;

            carrossel.classList.add("arrastando");
        });

        window.addEventListener("mouseup", () => {
            pressionado = false;
            carrossel.classList.remove("arrastando");
        });

        carrossel.addEventListener("mousemove", (e) => {
            if (!pressionado) return;

            e.preventDefault();

            const distancia = e.pageX - inicioX;
            carrossel.scrollLeft = scrollInicial - distancia;
        });

    });
}




/* =========================
   PESQUISA
========================= */

function configurarPesquisa() {

    const campo = document.querySelector(".pesquisa input");

    campo.addEventListener("input", () => {

        const termo = campo.value.toLowerCase().trim();

        document.querySelectorAll(".item-card").forEach(card => {

            const nome = card.innerText.toLowerCase();

            card.style.display = nome.includes(termo) ? "" : "none";

        });

        document.querySelectorAll(".ranking-item").forEach(item => {

            const nome = item.innerText.toLowerCase();

            item.style.display = nome.includes(termo) ? "" : "none";

        });

    });

}


/* =========================
   INICIALIZAÇÃO
========================= */

document.addEventListener("DOMContentLoaded", () => {

    gerarRankingArtistas();

    gerarRankingMusicas();

    gerarPlaylists();

    gerarArtistas();

    gerarAlbuns();

    configurarCarrosseis();

    configurarPesquisa();

});
