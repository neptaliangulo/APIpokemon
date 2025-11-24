import * as pokemonModel from '../models/pokemonModel.js';

export const getAll = async (req, res) => {
  const pokemons = await pokemonModel.getAllPokemon();
  res.json({ count: pokemons.length, results: pokemons });
};

export const getById = async (req, res) => {
  const pokemon = await pokemonModel.getPokemonById(req.params.id);
  if (!pokemon) return res.status(404).json({ message: 'Pokémon no encontrado' });
  res.json(pokemon);
};

export const filter = async (req, res) => {
  const results = await pokemonModel.filterPokemon(req.query);
  res.json({ filters: req.query, count: results.length, results });
};
