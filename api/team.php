<?php
require __DIR__ . '/../src/db.php';
require __DIR__ . '/../src/json.php';
require __DIR__ . '/../src/team.php';

session_start();

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    sendJson(['team' => getTeam()]);
}

$action = $_POST['action'] ?? '';
$id = (int) ($_POST['id'] ?? 0);

if ($action === 'add') {
    $result = addToTeam(getDb(), $id);
    sendJson(['ok' => $result['ok'], 'team' => getTeam(), 'message' => $result['message']], $result['ok'] ? 200 : 400);
}

if ($action === 'remove') {
    removeFromTeam($id);
    sendJson(['team' => getTeam()]);
}

sendJson(['message' => 'Action inconnue : utilisez add ou remove.'], 400);
