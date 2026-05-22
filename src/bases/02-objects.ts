
export const pokemonIds = [1,3,4,6,7,10];

// export const pokemon = {
//     id: 1, 
//     name: 'picachu',
//     age: 23
// }

interface Pokemon {
    id: number;
    name: string;
    age?: number;
}
export const bulba:Pokemon = {
    id: 1, 
    name: 'charmander',
    
}

export const charmander: Pokemon = {
    id: 3,
    name: 'Bulbasor'
}

export const pokemons:Pokemon[] = []; 

pokemons.push(charmander, bulba)
console.log(pokemons);
