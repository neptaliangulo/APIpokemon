import { db } from '../config/db.js';

// Obtener todos los pokémon
export const getAllPokemon = async () => {
  const [rows] = await db.query(`
    SELECT p.id, p.name, p.generation, p.legendary,
           GROUP_CONCAT(pt.type_name ORDER BY pt.slot) AS types
    FROM pokemon p
    LEFT JOIN pokemon_types pt ON p.id = pt.pokemon_id
    GROUP BY p.id
  `);
  return rows.map(p => ({
    id: p.id,
    name: p.name,
    generation: p.generation,
    legendary: !!p.legendary,
    types: p.types ? p.types.split(',') : []
  }));
};

// Obtener pokémon por ID
export const getPokemonById = async (id) => {
  const [rows] = await db.query(`
    SELECT p.id, p.name, p.generation, p.legendary,
           s.hp, s.attack, s.defense, s.special_attack, s.special_defense, s.speed,
           GROUP_CONCAT(pt.type_name ORDER BY pt.slot) AS types
    FROM pokemon p
    LEFT JOIN pokemon_types pt ON p.id = pt.pokemon_id
    LEFT JOIN stats s ON p.id = s.pokemon_id
    WHERE p.id = ?
    GROUP BY p.id
  `, [id]);

  if (rows.length === 0) return null;
  const p = rows[0];
  return {
    id: p.id,
    name: p.name,
    generation: p.generation,
    legendary: !!p.legendary,
    types: p.types ? p.types.split(',') : [],
    stats: {
      hp: p.hp,
      attack: p.attack,
      defense: p.defense,
      special_attack: p.special_attack,
      special_defense: p.special_defense,
      speed: p.speed
    }
  };
};

// Filtrado dinámico
export const filterPokemon = async (filters) => {
  let query = `
    SELECT DISTINCT p.id, p.name, p.generation, p.legendary,
           GROUP_CONCAT(pt.type_name ORDER BY pt.slot) AS types
    FROM pokemon p
    LEFT JOIN pokemon_types pt ON p.id = pt.pokemon_id
    LEFT JOIN stats s ON p.id = s.pokemon_id
    WHERE 1=1
  `;
  const params = [];

  if (filters.name) {
    query += ' AND p.name LIKE ?';
    params.push(`%${filters.name}%`);
  }

  if (filters.type_1) {
    query += ' AND pt.type_name = ?';
    params.push(filters.type_1);
  }

  if (filters.legendary !== undefined) {
    query += ' AND p.legendary = ?';
    params.push(filters.legendary === 'true');
  }

  if (filters.generation) {
    query += ' AND p.generation = ?';
    params.push(filters.generation);
  }

  query += ' GROUP BY p.id';

  const [rows] = await db.query(query, params);

  return rows.map(p => ({
    id: p.id,
    name: p.name,
    generation: p.generation,
    legendary: !!p.legendary,
    types: p.types ? p.types.split(',') : []
  }));
};
