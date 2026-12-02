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
function showSupplementaryReadings(dates, dayStem) {
  const container = get('supplementary-readings');
  container.replaceChildren();
  get('supplementary-note').textContent = !dates
    ? '月柱・年柱は1900〜2100年の生年月日に対応しています。'
    : dates.term ? dates.term + 'の節入り前後にあたるため、生まれた時刻によって結果が分かれます。' : '';
  if (!dates) return;

  const candidates = [dates.before, dates.after].filter(Boolean)
    .map(date => supplementaryPillars(date, dayStem));
  for (const [key, label] of [['month', '月柱・活動の場で出やすい面'], ['year', '年柱・人に伝わりやすい印象']]) {
    const card = document.createElement('div');
    const heading = document.createElement('h4');
    heading.textContent = label;
    card.append(heading);
    const differs = candidates.length === 2 && candidates[0][key].pillar !== candidates[1][key].pillar;
    const readings = differs ? candidates : candidates.slice(0, 1);
    readings.forEach((candidate, index) => {
      const reading = candidate[key];
      const title = document.createElement('p');
      const text = document.createElement('p');
      const timing = differs ? (index === 0 ? '節入り前 ' : '節入り後 ') : '';
      title.className = 'pillar-value';
      title.textContent = timing + reading.pillar + ' ／ ' + reading.tenGod;
      text.textContent = reading.text;
      card.append(title, text);
    });
    container.append(card);
  }
}

const partnerBirth = get('partner-birth');
partnerBirth.max = birth.max;
let currentCharacter;

draw(ledger[0]);
get('form').addEventListener('submit', event => {
  event.preventDefault();
  const date = birth.value.split('-').map(Number);
  let character;
  try {
    character = ledger[dayType(...date)];
  } catch (error) {
    get('error').textContent = error.message;
    return;
  }
  get('error').textContent = '';
  currentCharacter = character;
  get('compatibility-result').hidden = true;
  get('compatibility-error').textContent = '';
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
  showSupplementaryReadings(solarPillarDates(...date), basis.stem);
  get('basis').open = false;
  get('result').hidden = false;
  get('result').focus();
});

partnerBirth.addEventListener('input', () => {
  get('compatibility-result').hidden = true;
  get('compatibility-error').textContent = '';
});

get('compatibility-form').addEventListener('submit', event => {
  event.preventDefault();
  if (!currentCharacter) return;
  let partner;
  try {
    partner = ledger[dayType(...partnerBirth.value.split('-').map(Number))];
  } catch (error) {
    get('compatibility-result').hidden = true;
    get('compatibility-error').textContent = error.message;
    return;
  }
  get('compatibility-error').textContent = '';
  const reading = readCompatibility(currentCharacter.kanshi, partner.kanshi);
  get('compatibility-pair').textContent = currentCharacter.nickname + '（' + currentCharacter.kanshi + '） × '
    + partner.nickname + '（' + partner.kanshi + '）';
  get('compatibility-strength').textContent = reading.strength;
  get('compatibility-advice').textContent = reading.advice;
  get('compatibility-elements').textContent = reading.elements;
  get('compatibility-branches').textContent = reading.branches;
  get('compatibility-basis').open = false;
  get('compatibility-result').hidden = false;
  get('compatibility-result').focus();
});
