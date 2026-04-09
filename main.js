document.addEventListener("DOMContentLoaded", () => {
    const pokedexContainer = document.getElementById("pokedex");
    const modal = document.getElementById("pokemon-modal");
    const closeButton = document.querySelector(".close-button");
    const detaljerContainer = document.getElementById("pokemon-detaljer");

    closeButton.onclick = () => modal.style.display = "none";

    window.onclick = (event) => {
        if (event.target == modal) modal.style.display = "none";
    };

    async function hentPokemon() {
        const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
        const data = await response.json();

        const allePromises = data.results.map(async (pokemon) => {
            const detaljResponse = await fetch(pokemon.url);
            return await detaljResponse.json();
        });

        const allePokemonData = await Promise.all(allePromises);

        allePokemonData.forEach(pokeData => {
            lagPokemonKort(pokeData);
        });
    }

    function lagPokemonKort(pokemon) {
        const kort = document.createElement("div");
        kort.classList.add("pokemon-kort");

        kort.innerHTML = `
        <p class="id">#${pokemon.id.toString().padStart(3, '0')}</p>
        <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
        <h3>${pokemon.name}</h3>
        `;

        kort.addEventListener("click", () => {
            visModal(pokemon);
        });

        pokedexContainer.appendChild(kort);
    }

    function visModal(pokemon) {
        if (pokemon.cries && pokemon.cries.legacy) {
            const lyd = new Audio(pokemon.cries.legacy);
            lyd.volume = 0.4;

            lyd.play().catch(error => {
                console.log("Kunne ikke spille av lyd automatisk.", error);
            });
        }
    

    detaljerContainer.innerHTML = `
    <img src="${pokemon.sprites.other[`official-artwork`].front_default}" style="width:200px">
    <h2 style="text-transform: capitalize;">${pokemon.name}</h2>
    <div style="text-align: left; background: #eee; padding: 10px; border-radius: 10px;">
    <p><strong>Høyde:</strong> ${pokemon.height / 10} m</p>
              <p><strong>Vekt:</strong> ${pokemon.weight / 10} kg</p>
              <p><strong>Stats:</strong> ${pokemon.stats.map(s => s.stat.name + ': ' + s.base_stat).join(', ')}</p>
    </div>
    `;

    modal.style.display = "flex";
}

hentPokemon();
});