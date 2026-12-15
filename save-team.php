<?php
require __DIR__ . '/src/db.php';
require __DIR__ . '/src/team.php';

session_start();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: index.html');
    exit;
}

$team = getTeam();

$name = trim($_POST['name'] ?? '');

if ($name === '' || mb_strlen($name) > 40 || count($team) === 0) {
    header('Location: my-teams.php?error=1');
    exit;
}

$db = getDb();
$statement = $db->prepare('INSERT INTO team (name) VALUES (:name)');
$statement->execute(['name' => $name]);
$teamId = (int) $db->lastInsertId();

$member = $db->prepare('INSERT INTO team_member (team_id, pokemon_id, position) VALUES (:team_id, :pokemon_id, :position)');
foreach (array_values($team) as $index => $pokemonId) {
    $member->execute(['team_id' => $teamId, 'pokemon_id' => $pokemonId, 'position' => $index + 1]);
}

header('Location: my-teams.php?saved=' . $teamId);
exit;
