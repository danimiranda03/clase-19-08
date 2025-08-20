function fetchPokemon(){ //Es una función vacía que no da orden ()
    fetch('https://pokeapi.co/api/v2/pokemon/pikachu')
    .then(Response=>Response.json())
    .then(data =>displayPokemon(data)) 
    .catch(error => console.error('El error es: ',error))
}


function displayPokemon(pokemon){
    const pokemonInfo= document.getElementById('pokemon-info');
    pokemonInfo.innerHTML=`
    <p> <h1>${pokemon.name}</h1></p>
    <p><h2>Peso: ${pokemon.weight} KG</h2></p>
    <p><h2>Altura: ${pokemon.height} KG</h2></p>
    <p><img src="${pokemon.sprites.front_default}"></p>
    
    `;
}