-- Crear base de datos
CREATE DATABASE IF NOT EXISTS pokemon_db;
USE pokemon_db;

-- Tabla principal de Pokémon
CREATE TABLE pokemon (
    id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    generation INT NOT NULL,
    legendary BOOLEAN NOT NULL DEFAULT FALSE
);

-- Tabla de Tipos (solo nombres de tipos)
CREATE TABLE type (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL
);

-- Tabla relacional Pokémon ↔ Tipos
CREATE TABLE pokemon_types (
    id INT AUTO_INCREMENT PRIMARY KEY,
    pokemon_id INT NOT NULL,
    type_name VARCHAR(50) NOT NULL,
    slot INT NOT NULL,
    FOREIGN KEY (pokemon_id) REFERENCES pokemon(id)
);

-- Tabla de Estadísticas
CREATE TABLE stats (
    pokemon_id INT PRIMARY KEY,
    hp INT NOT NULL,
    attack INT NOT NULL,
    defense INT NOT NULL,
    special_attack INT NOT NULL,
    special_defense INT NOT NULL,
    speed INT NOT NULL,
    FOREIGN KEY (pokemon_id) REFERENCES pokemon(id) ON DELETE CASCADE
);

-- Insertar tipos base
INSERT INTO type (name) VALUES
('Planta'), ('Fuego'), ('Agua'), ('Tierra'), ('Roca'),
('Volador'), ('Bicho'), ('Veneno'), ('Normal'), ('Lucha'),
('Siniestro'), ('Psíquico'), ('Fantasma'), ('Dragón'),
('Acero'), ('Hada'), ('Hielo'), ('Eléctrico');

-- Insertar Pokémon de ejemplo
INSERT INTO pokemon (id, name, generation, legendary) VALUES
(1, 'Bulbasaur', 1, FALSE),
(4, 'Charmander', 1, FALSE),
(7, 'Squirtle', 1, FALSE),
(25, 'Pikachu', 1, FALSE);

-- Asignar tipos
INSERT INTO pokemon_types (pokemon_id, type_name, slot) VALUES
(1, 'Planta', 1),
(1, 'Veneno', 2),
(4, 'Fuego', 1),
(7, 'Agua', 1),
(25, 'Eléctrico', 1);

-- Estadísticas
INSERT INTO stats (pokemon_id, hp, attack, defense, special_attack, special_defense, speed) VALUES
(1, 45, 49, 49, 65, 65, 45),
(4, 39, 52, 43, 60, 50, 65),
(7, 44, 48, 65, 50, 64, 43),
(25, 35, 55, 40, 50, 50, 90);
