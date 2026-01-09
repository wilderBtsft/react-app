import { useEffect, useState } from "react";

interface Props {
  id: number;
}

interface Pokemon {
  id: number;
  name: string;
  imageUrl: string;
}

export const usePokemon = ({ id }: Props) => {
  const [pokemon, setPokemon] = useState<Pokemon | null>();
  useEffect(() => {
    const getPokemonById = async (idPokemon: number) => {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${idPokemon}`
      );
      const { id, name } = await response.json();
      setPokemon({
        id,
        name,
        imageUrl: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
      });
    };
    getPokemonById(id);
  }, [id]);

  return {
    pokemon,
    formattedId: id.toString().padStart(3,'0')
  };
};
