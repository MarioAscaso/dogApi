document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('breed-grid');
    const totalImages = 16; 

    fetch('https://dog.ceo/api/breeds/list/all')
        .then(response => response.json())
        .then(data => {
            const breeds = Object.keys(data.message);
            const randomBreeds = selectRandomItems(breeds, totalImages);
            randomBreeds.forEach(breed => {
                fetch(`https://dog.ceo/api/breed/${breed}/images/random`)
                    .then(response => response.json())
                    .then(imageData => {
                        createBreedCard(breed, imageData.message);
                    })
                    .catch(error => console.error('Error fetching image:', error));
            });
        })
        .catch(error => console.error('Error fetching breed list:', error));

        function selectRandomItems(array, n) {
        const shuffled = array.sort(() => 0.5 - Math.random());
        return shuffled.slice(0, n);
    }

    function createBreedCard(breedName, imageUrl) {
        const card = document.createElement('div');
        card.className = 'card breed-card'; 

        const img = document.createElement('img');
        img.src = imageUrl;
        img.alt = `Perro de raza ${breedName}`;

        const name = document.createElement('p');
        name.textContent = breedName;

        card.appendChild(img);
        card.appendChild(name);

        card.addEventListener('click', () => {
            window.location.href = `breed.html?breed=${encodeURIComponent(breedName)}`;
        });
        grid.appendChild(card);
    }
});