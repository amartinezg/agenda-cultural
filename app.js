// Agenda cultural · eventos ficticios (data.js) con filtro.
// La idea: ESTADO (datos y filtro) → render → INTERFAZ.
// Si cambian los datos o el filtro, volvemos a llamar render().

// 1. ¿Dónde vamos a pintar?
const list = document.querySelector('#event-list');
const count = document.querySelector('#event-count');
const typeSelect = document.querySelector('#event-type');
const areaSelect = document.querySelector('#event-area');

// 2. El estado del filtro. Lo cambia la persona con el formulario (paso 10).
let selectedType = 'all'; // 'all' | 'music' | 'sport' | 'workshop' | 'walk'
let selectedArea = 'all'; // 'all' | 'santa-elena' | 'san-antonio'

// 3. Nombres para mostrar (los datos usan códigos cortos).
const TYPE_NAMES = {
  music: 'Música',
  sport: 'Deporte',
  workshop: 'Taller',
  walk: 'Caminata',
};
const AREA_NAMES = {
  'santa-elena': 'Santa Elena',
  'san-antonio': 'San Antonio de Prado',
};

// 4. ¿Este evento pasa el filtro? (entrada: un evento · salida: true o false)
const matches = (event) =>
  (selectedType === 'all' || event.type === selectedType) &&
  (selectedArea === 'all' || event.area === selectedArea);

// 5. Agrega una fila "dato: valor" a la lista de detalles.
//    append() acepta texto o elementos, y nunca convierte el texto en HTML.
const addRow = (details, label, value) => {
  const dt = document.createElement('dt');
  dt.textContent = label;
  const dd = document.createElement('dd');
  dd.append(value);
  details.append(dt, dd);
};

// 6. Un evento (entrada) → una tarjeta (salida).
const createCard = ({ title, type, place, datetime, when, note }) => {
  const card = document.createElement('article');
  card.className = 'event-card';

  const tag = document.createElement('p');
  tag.className = 'event-card__tag';
  tag.textContent = TYPE_NAMES[type];

  const heading = document.createElement('h3');
  heading.className = 'event-card__title';
  heading.textContent = title;

  const time = document.createElement('time');
  time.dateTime = datetime;
  time.textContent = when;

  const details = document.createElement('dl');
  details.className = 'event-card__meta';
  addRow(details, 'Cuándo', time);
  addRow(details, 'Dónde', place);
  addRow(details, 'Costo', note ? `Gratis · ${note}` : 'Gratis');

  card.append(tag, heading, details);
  return card;
};

// 7. Un mensaje útil cuando no hay nada que mostrar: qué pasó y qué hacer.
const createEmptyState = () => {
  const what = selectedType === 'all'
    ? 'eventos'
    : `eventos de ${TYPE_NAMES[selectedType].toLowerCase()}`;
  const where = selectedArea === 'all' ? '' : ` en ${AREA_NAMES[selectedArea]}`;

  const box = document.createElement('p');
  box.className = 'empty-state';
  box.textContent = `No hay ${what}${where} por ahora. Prueba con "Todos" o con el otro corregimiento.`;
  return box;
};

// 8. render: borra lo que había y vuelve a pintar a partir de los datos.
const render = (items) => {
  list.replaceChildren();
  count.textContent = `Mostrando ${items.length} de ${events.length} eventos`;

  if (items.length === 0) {
    list.append(createEmptyState());
    return;
  }

  items.forEach((event) => list.append(createCard(event)));
};

// 9. Filtrar y pintar. Cada cambio de estado termina aquí.
const update = () => render(events.filter(matches));

update();

// 10. La persona cambia el estado: cada <select> filtra al cambiar,
//     y el botón también (preventDefault evita que el formulario recargue la página).
typeSelect.addEventListener('change', () => { selectedType = typeSelect.value; update(); });
areaSelect.addEventListener('change', () => { selectedArea = areaSelect.value; update(); });

const form = document.querySelector('.filter-form');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  selectedType = typeSelect.value;
  selectedArea = areaSelect.value;
  update();
});
