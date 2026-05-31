// Movies data - You can easily add more movies here
const movies = [
    {
        id: 1,
        title: "Demon Slayer - Infinity Castle",
        description: "An epic anime movie adventure. Demon Slayer: Kimetsu no Yaiba - Infinity Castle Arc in stunning 1080p quality.",
        emoji: "⚔️",
        videoFile: "Demon.Slayer-Kimetsu.No.Yaiba.Infinity.Castle.2025.HQ.1080p.WEB-DL.Hindi.LiNE-ENG.JPN.ORG.HC-ESub.x264-HDHub4u.Ms.mkv",
        downloadFile: "Demon.Slayer-Kimetsu.No.Yaiba.Infinity.Castle.2025.HQ.1080p.WEB-DL.Hindi.LiNE-ENG.JPN.ORG.HC-ESub.x264-HDHub4u.Ms.mkv"
    }
];

// Load movies when page loads
document.addEventListener('DOMContentLoaded', () => {
    renderMovies(movies);
    
    // Setup search functionality
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filtered = movies.filter(movie => 
            movie.title.toLowerCase().includes(searchTerm) ||
            movie.description.toLowerCase().includes(searchTerm)
        );
        renderMovies(filtered);
    });
});

// Render movies to the page
function renderMovies(moviesToRender) {
    const container = document.getElementById('moviesContainer');
    
    if (moviesToRender.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <h2>No movies found</h2>
                <p>Try a different search or add more movies to your collection</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = moviesToRender.map(movie => `
        <div class="movie-card">
            <div class="movie-poster">${movie.emoji}</div>
            <div class="movie-details">
                <h3>${movie.title}</h3>
                <p>${movie.description}</p>
                <button class="play-btn" onclick="openModal(${movie.id})">▶️ Watch Now</button>
            </div>
        </div>
    `).join('');
}

// Open modal and load video
function openModal(movieId) {
    const movie = movies.find(m => m.id === movieId);
    if (!movie) return;
    
    const modal = document.getElementById('movieModal');
    const player = document.getElementById('moviePlayer');
    const title = document.getElementById('movieTitle');
    const description = document.getElementById('movieDescription');
    const downloadBtn = document.getElementById('downloadBtn');
    
    title.textContent = movie.title;
    description.textContent = movie.description;
    player.src = movie.videoFile;
    downloadBtn.href = movie.downloadFile;
    downloadBtn.download = `${movie.title}.mp4`;
    
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
    const modal = document.getElementById('movieModal');
    const player = document.getElementById('moviePlayer');
    
    modal.classList.remove('show');
    player.pause();
    player.currentTime = 0;
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    const modal = document.getElementById('movieModal');
    if (e.target === modal) {
        closeModal();
    }
});

// Keyboard support (ESC to close)
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});
