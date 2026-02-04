document.addEventListener("DOMContentLoaded", () => {
    const artistsData = [
        { name: "Henrique & Juliano", image: "./img/artista-henrique-juliano.jpg" },
        { name: "Jorge & Mateus", image: "  ./img/artista-jorge-mateus.jpg" },
        { name: "Zé Neto & Cristiano", image: "./img/artista-ze-neto.jpg" },
        { name: "Gusttavo Lima", image: "  ./img/artista-gustavo-limma.jpg" },
        { name: "Luan Santana", image: "./img/artista-luan-santana.jpg" },
        { name: "Mateus & Kauan", image: "./img/artista-mateus-kauan.jpg" }
    ];

    const albumsData = [
        { album: "White Noise (Sleep & Relaxation Sounds)", artist: "Sleepy Jokn", image: "./img/album-white-noise.jpg" },
        { album: "O Céu Explica Tudo", artist: "Henrique & Juliano", image: "./img/album-ceu-explica.jpg" },
        { album: "Nada como um dia após outro", artist: "Racionais", image: "./img/album-racionais.jpg" },
        { album: "HIT ME HARD AND SOFT", artist: "Billie Eilish", image: "./img/album-hit-me.jpg" },
        { album: "CAJU", artist: "Liniker", image: "./img/album-caju.jpg" },
        { album: "Escândalo Íntimo", artist: "Luísa Sonza", image: "./img/album-escandalo.jpg" },
    ]

    const artistGrid = document.querySelector('.artist-grid');
    const albumsGrid = document.querySelector('.albuns-grid')

    artistsData.forEach(artist => {
        const artistCard = document.createElement('div')
        artistCard.classList.add('artist-card')

        artistCard.innerHTML = `
   <img src="${artist.image}" alt="${artist.name}">
   <div>
   <h3>${artist.name}</h3>
   <p>Artista</p>
   </div>
    `

        artistGrid.appendChild(artistCard)

    })

    albumsData.forEach(album => {
        const albumCard = document.createElement('div')
        albumCard.classList.add('albums-card')

        albumCard.innerHTML = `
<img src="${album.image}" alt="${album.album}">
    <div>
       <h3>${album.album}</h3>
       <p>${album.artist}</p>
    </div>
`
        albumsGrid.appendChild(albumCard)

    })

})



