const DATA_URL = 'https://mickaellambert-training.github.io/pokedex-data/';

const STAT_LABELS = {
  hp: 'PV',
  attack: 'ATQ',
  defense: 'DÉF',
  'special-attack': 'ATQ SPÉ',
  'special-defense': 'DÉF SPÉ',
  speed: 'VIT',
};

function formatNumber(id) {
  return String(id).padStart(3, '0');
}

function getFrenchName(names) {
  const french = names.find((entry) => entry.language === 'fr');
  return french ? french.name : '';
}

function getImage(sprites) {
  return sprites.other['official-artwork'].front_default;
}

function formatHeight(decimeters) {
  return `${(decimeters / 10).toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} m`;
}

function formatWeight(hectograms) {
  return `${(hectograms / 10).toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} kg`;
}

function getDescription(descriptions) {
  const french = descriptions.filter((entry) => entry.language === 'fr');
  const last = french[french.length - 1];
  if (!last) {
    return '';
  }
  return last.flavor_text.replace(/[\n\f]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function getTypes(rawTypes, typesList) {
  return rawTypes.map((rawType) => {
    const type = typesList.find((item) => item.name === rawType.type);
    return { key: rawType.type, label: type.names.fr };
  });
}

function getAbilities(rawAbilities, abilitiesList) {
  return rawAbilities.map((rawAbility) => {
    const ability = abilitiesList.find((item) => item.name === rawAbility.ability);
    return ability.names.fr;
  });
}

function getStats(rawStats) {
  return rawStats.map((rawStat) => ({
    key: rawStat.stat,
    label: STAT_LABELS[rawStat.stat],
    value: rawStat.base_stat,
  }));
}

function toPokemon(rawPokemon, typesList, abilitiesList) {
  return {
    id: rawPokemon.id,
    number: formatNumber(rawPokemon.id),
    name: getFrenchName(rawPokemon.names),
    types: getTypes(rawPokemon.types, typesList),
    height: formatHeight(rawPokemon.height),
    weight: formatWeight(rawPokemon.weight),
    abilities: getAbilities(rawPokemon.abilities, abilitiesList),
    description: getDescription(rawPokemon.flavor_text_entries),
    image: getImage(rawPokemon.sprites),
    stats: getStats(rawPokemon.stats),
  };
}

async function fetchJson(fileName) {
  const response = await fetch(DATA_URL + fileName);
  if (!response.ok) {
    throw new Error(`Impossible de charger ${fileName} (${response.status})`);
  }
  return await response.json();
}

async function loadPokedex() {
  const rawPokemons = await fetchJson('pokemons.json');
  const typesList = await fetchJson('types.json');
  const abilitiesList = await fetchJson('abilities.json');
  return rawPokemons.map((rawPokemon) => toPokemon(rawPokemon, typesList, abilitiesList));
}

