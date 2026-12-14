const TEAM_MAX = 6;

let team = [];

function isInTeam(id) {
  return team.includes(id);
}

function removeFromTeam(id) {
  team = team.filter((memberId) => memberId !== id);
}

function addToTeam(id) {
  const pokemon = allPokemons.find((item) => item.id === id);
  if (isInTeam(id)) {
    return { ok: false, message: `${pokemon.name} est déjà dans votre équipe.` };
  }
  if (team.length >= TEAM_MAX) {
    return { ok: false, message: `Équipe complète (${TEAM_MAX}/${TEAM_MAX}) : retirez un Pokémon depuis Mon équipe.` };
  }
  team.push(id);
  return { ok: true, message: `${pokemon.name} rejoint votre équipe !` };
}

function showDetailMessage(text) {
  const message = document.querySelector('#detail-message');
  message.textContent = text;
  message.hidden = text === '';
}

function updateTeamButton(pokemon) {
  const button = document.querySelector('#team-toggle');
  button.classList.remove('button-outline');
  button.disabled = false;
  showDetailMessage('');
  if (isInTeam(pokemon.id)) {
    button.textContent = "Dans l'équipe · Retirer";
    button.classList.add('button-outline');
    return;
  }
  button.textContent = "Ajouter à l'équipe";
  if (team.length >= TEAM_MAX) {
    button.disabled = true;
    showDetailMessage(`Équipe complète (${TEAM_MAX}/${TEAM_MAX}) : retirez un Pokémon depuis Mon équipe.`);
  }
}

function renderTeam() {
  document.querySelector('#team-count').textContent = team.length;
  document.querySelector('#team-count-badge').textContent = team.length;
  document.querySelectorAll('.card').forEach((card) => {
    card.classList.toggle('card-in-team', isInTeam(Number(card.dataset.id)));
  });
  document.querySelector('#team-form button').disabled = team.length === 0;

  const members = team.map((id) => allPokemons.find((pokemon) => pokemon.id === id));
  const slots = members.map(createSlot);
  for (let i = members.length; i < TEAM_MAX; i++) {
    slots.push(createEmptySlot());
  }
  document.querySelector('#team-slots').replaceChildren(...slots);
  renderSummary(members);
}

function setupTeam() {
  document.querySelector('#team-toggle').addEventListener('click', () => {
    if (isInTeam(currentPokemon.id)) {
      removeFromTeam(currentPokemon.id);
      renderTeam();
      updateTeamButton(currentPokemon);
      return;
    }
    const result = addToTeam(currentPokemon.id);
    renderTeam();
    updateTeamButton(currentPokemon);
    showDetailMessage(result.message);
  });

  document.querySelector('#team-slots').addEventListener('click', (event) => {
    const remove = event.target.closest('.slot-remove');
    if (remove) {
      removeFromTeam(Number(remove.dataset.id));
      renderTeam();
    }
  });

  document.querySelector('#team-form').addEventListener('submit', (event) => {
    event.preventDefault();
  });

  renderTeam();
}

function createSlot(pokemon) {
  const image = document.createElement('img');
  image.className = 'slot-image';
  image.src = pokemon.image;
  image.alt = '';
  image.width = 40;
  image.height = 40;

  const number = document.createElement('span');
  number.className = 'slot-number';
  number.textContent = `#${pokemon.number}`;

  const name = document.createElement('span');
  name.className = 'slot-name';
  name.textContent = pokemon.name;

  const type = document.createElement('span');
  type.className = 'slot-type type-pill';
  type.textContent = pokemon.types[0].label;
  type.dataset.type = pokemon.types[0].key;

  const text = document.createElement('span');
  text.className = 'slot-text';
  text.append(number, name, type);

  const remove = document.createElement('button');
  remove.type = 'button';
  remove.className = 'slot-remove';
  remove.textContent = '×';
  remove.dataset.id = pokemon.id;
  remove.setAttribute('aria-label', `Retirer ${pokemon.name} de l'équipe`);

  const slot = document.createElement('li');
  slot.className = 'slot';
  slot.append(image, text, remove);
  return slot;
}

function createEmptySlot() {
  const slot = document.createElement('li');
  slot.className = 'slot slot-empty';
  slot.textContent = 'Emplacement libre';
  return slot;
}

function renderSummary(members) {
  const summary = document.querySelector('#team-summary');
  if (members.length === 0) {
    summary.innerHTML = '<p class="summary-empty">Ajoutez des Pokémon depuis leur fiche : le résumé apparaîtra ici.</p>';
    return;
  }
  const types = new Map();
  members.forEach((pokemon) => pokemon.types.forEach((type) => types.set(type.key, type.label)));
  const pills = document.createElement('ul');
  pills.className = 'summary-types';
  types.forEach((label, key) => pills.append(createTypePill({ key, label })));

  const total = members.reduce((sum, pokemon) => sum + pokemon.stats.reduce((acc, stat) => acc + stat.value, 0), 0);
  const average = document.createElement('strong');
  average.textContent = Math.round(total / members.length);
  const line = document.createElement('p');
  line.className = 'summary-empty';
  line.append('Moyenne du total des statistiques : ', average);
  summary.replaceChildren(pills, line);
}
