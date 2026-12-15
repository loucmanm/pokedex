<?php
const TEAM_MAX = 6;

function getTeam(): array
{
    return $_SESSION['team'] ?? [];
}

function findPokemonName(PDO $db, int $id): ?string
{
    $statement = $db->prepare('SELECT name FROM pokemon WHERE id = :id');
    $statement->execute(['id' => $id]);
    $name = $statement->fetchColumn();
    return $name === false ? null : $name;
}

function addToTeam(PDO $db, int $id): array
{
    $name = findPokemonName($db, $id);
    if ($name === null) {
        return ['ok' => false, 'message' => "Ce Pokémon n'existe pas."];
    }
    $team = getTeam();
    if (in_array($id, $team, true)) {
        return ['ok' => false, 'message' => "$name est déjà dans votre équipe."];
    }
    if (count($team) >= TEAM_MAX) {
        return ['ok' => false, 'message' => 'Équipe complète (' . TEAM_MAX . '/' . TEAM_MAX . ') : retirez un Pokémon depuis Mon équipe.'];
    }
    $team[] = $id;
    $_SESSION['team'] = $team;
    return ['ok' => true, 'message' => "$name rejoint votre équipe !"];
}

function removeFromTeam(int $id): void
{
    $_SESSION['team'] = array_values(array_filter(getTeam(), fn (int $memberId) => $memberId !== $id));
}
