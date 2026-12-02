const get = id => document.getElementById(id);
const birth = get('birth');
const now = new Date(Date.now() + 9 * 3600000);
birth.max = now.toISOString().slice(0, 10);

function draw(character) {
  const name = character.nickname || character.kanshi + 'の' + character.animal;
  get('portrait').src = character.image;
  get('portrait').alt = name + 'の水彩イラスト';
  get('caption').textContent = name;
}
draw(ledger[0]);
get('form').addEventListener('submit', event => {
  event.preventDefault();
  let character;
  try {
    character = ledger[dayType(...birth.value.split('-').map(Number))];
  } catch (error) {
    get('error').textContent = error.message;
    return;
  }
  get('error').textContent = '';
  draw(character);
  get('kanshi').textContent = character.kanshi;
  get('nickname').textContent = character.nickname
    ? character.reading + ' · ' + character.nickname
    : character.reading + ' · ' + character.animal;
  get('description').textContent = character.personality || character.redesign_motif || '';
  const basis = dayPillarBasis(character.kanshi);
  get('day-stem').textContent = basis.stem + '（' + basis.polarity + 'の' + basis.element + '）';
  get('hidden-stem').textContent = basis.hiddenStem;
  get('ten-god').textContent = basis.tenGod;
  get('life-stage').textContent = basis.lifeStage;
  const reading = readDayPillar(basis);
  get('reading-strength').textContent = reading.strength;
  get('reading-conditions').textContent = reading.conditions;
  get('reading-stem-reason').textContent = reading.stemReason;
  get('reading-god-reason').textContent = reading.godReason;
  get('reading-stage-reason').textContent = reading.stageReason;
  get('basis').open = false;
  get('result').hidden = false;
  get('result').focus();
});
