document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.getElementById('startBtn');
    const mainContainer = document.getElementById('mainContainer');
    const music = document.getElementById('backgroundMusic');
    const musicButton = document.getElementById('musicButton');
    const playIcon = document.getElementById('playIcon');
    const pauseIcon = document.getElementById('pauseIcon');

    startBtn.addEventListener('click', () => {
        document.getElementById('startScreen').classList.add('hidden');
        mainContainer.classList.remove('animation-paused');
        document.body.style.overflowY = 'auto';
        toggleMusic(true);
        iniciarPetalos();
    });

    musicButton.addEventListener('click', () => toggleMusic());

    function toggleMusic(forcePlay = false) {
        if (forcePlay || music.paused) {
            music.play().catch(e => console.log("Error al reproducir audio:", e));
            playIcon.style.display = 'none';
            pauseIcon.style.display = 'block';
        } else {
            music.pause();
            playIcon.style.display = 'block';
            pauseIcon.style.display = 'none';
        }
    }

    function crearPetalo() {
        const contenedor = document.getElementById('flotantesContainer');
        const petalo = document.createElement('div');
        petalo.classList.add('petalo');
        petalo.innerHTML = '❁';

        petalo.style.left = `${Math.random() * 100}vw`;
        petalo.style.fontSize = `${Math.random() * 1.2 + 1}rem`;
        petalo.style.animationDuration = `${Math.random() * 5 + 8}s`;
        petalo.style.animationDelay = `${Math.random() * 5}s`;

        contenedor.appendChild(petalo);
    }

    function iniciarPetalos() {
        for (let i = 0; i < 28; i++) {
            crearPetalo();
        }
    }
});