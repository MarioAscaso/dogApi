document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('image-grid');
    const title = document.getElementById('breed-title');
    const totalImages = 16; 

    const urlParams = new URLSearchParams(window.location.search);
    const breedName = urlParams.get('breed'); 

    if (!breedName) {
        title.textContent = 'Error: Raza no especificada';
        return;
    }

    title.textContent = `Ejemplares de: ${breedName}`;
    title.style.textTransform = 'capitalize';

    fetch(`https://dog.ceo/api/breed/${breedName}/images/random/${totalImages}`)
        .then(response => response.json())
        .then(data => {
            if (data.status === 'success') {
                data.message.forEach(imageUrl => {
                    createImageCard(imageUrl, breedName);
                });
            } else {
                title.textContent = `Error al cargar imágenes de ${breedName}`;
            }
        })
        .catch(error => {
            console.error('Error fetching breed images:', error);
            title.textContent = 'Error de conexión';
        });

    function createImageCard(imageUrl, breedName) {
        const card = document.createElement('div');
        card.className = 'card'; 

        const img = document.createElement('img');
        img.src = imageUrl;
        img.alt = `Ejemplar de ${breedName}`;

        card.appendChild(img);
        grid.appendChild(card);
    }
});