'use client';

import { useEffect, useState } from 'react';
import PokemonCard from './components/PokemonCard';

export default function Home() {
  const [pokemons, setPokemons] = useState([]);

  useEffect(() => {
    fetch('https://pokeapi.co/api/v2/pokemon?limit=100')
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.results.map((pokemon) => {
          const parts = pokemon.url.split('/');
          const id = parts[parts.length - 2];
          return {
            id,
            name: pokemon.name,
            image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
          };
        });
        setPokemons(formatted);
      });
  }, []);

  return (
    <div className="app">
      <header>
        <h1>Pokédex</h1>
        <p>by &quot;Roach Killjoy&quot;</p>
        <div className="grid">
          {pokemons.map((pokemon) => (
            <PokemonCard
              key={pokemon.id}
              id={pokemon.id}
              name={pokemon.name}
              image={pokemon.image}
            />
          ))}
        </div>
      </header>
    </div>
  );
}
