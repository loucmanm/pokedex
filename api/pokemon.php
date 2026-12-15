<?php
require __DIR__ . '/../src/db.php';
require __DIR__ . '/../src/json.php';
require __DIR__ . '/../src/pokemon.php';

$id = filter_var($_GET['id'] ?? null, FILTER_VALIDATE_INT);
if ($id === false || $id === null) {
    sendJson(['error' => "L'id doit être un nombre entier."], 400);
}

$pokemon = findPokemon(getDb(), $id);
if ($pokemon === null) {
    sendJson(['error' => "Ce Pokémon n'existe pas."], 404);
}

sendJson($pokemon);
