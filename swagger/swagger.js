export const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'API Pokémon',
    version: '1.0.0',
    description: 'API de Pokémon con 800 registros y filtros personalizados'
  },
  paths: {
    '/pokemon': {
      get: {
        summary: 'Lista todos los Pokémon',
        responses: { 200: { description: 'Lista de Pokémon' } }
      }
    },
    '/pokemon/{id}': {
      get: {
        summary: 'Obtiene un Pokémon por ID',
        parameters: [{ name: 'id', in: 'path', required: true }],
        responses: { 200: { description: 'Pokémon encontrado' }, 404: { description: 'No encontrado' } }
      }
    },
    '/pokemon/filtrar': {
      get: {
        summary: 'Filtra Pokémon según parámetros',
        responses: { 200: { description: 'Pokémon filtrados' } }
      }
    }
  }
};
