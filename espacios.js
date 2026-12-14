// Espacios culturales de Medellín · datos EN VIVO.
// GitHub Pages solo entrega archivos: no tiene base de datos.
// Por eso el navegador le pide los datos a una API pública, datos.gov.co (no necesita clave).
// Abre en el navegador la dirección que arma buildSpacesUrl(): verás el mismo JSON que recibe la página.

const SPACES_API = 'https://www.datos.gov.co/resource/te39-v28f.json';
const SPACES_LIMIT = 12;

const spaceSelect = document.querySelector('#space-type');
const spaceList = document.querySelector('#space-list');
const spaceStatus = document.querySelector('#space-status');

// 1. La consulta: espacios de Medellín de un tipo, en orden alfabético, máximo 12.
const buildSpacesUrl = (type) => {
  const params = new URLSearchParams({
    $where: `municipio='Medellín' AND tipo_lugar='${type}'`,
    $order: 'nombre_del_lugar',
    $limit: SPACES_LIMIT,
  });
  return `${SPACES_API}?${params}`;
};

// 2. Un espacio (entrada) → una tarjeta (salida).
//    Los nombres de los campos los pone la fuente, sin tildes: direcci_n_f_sica.
//    Datos reales = datos incompletos: algunas direcciones dicen "SIN REGISTRO".
const createSpaceCard = (space) => {
  const card = document.createElement('article');
  card.className = 'event-card';

  const heading = document.createElement('h3');
  heading.className = 'event-card__title';
  heading.textContent = space.nombre_del_lugar;

  const address = document.createElement('p');
  address.className = 'space-card__address';
  const hasAddress = space.direcci_n_f_sica && space.direcci_n_f_sica !== 'SIN REGISTRO';
  address.textContent = hasAddress ? space.direcci_n_f_sica : 'Sin dirección en la fuente';
  card.append(heading, address);

  // El mapa solo si hay dirección: sin ella, las coordenadas son las del centro de la ciudad.
  const lat = Number(space.latitud);
  const lon = Number(space.longitud);
  if (hasAddress && lat && lon) {
    const map = document.createElement('a');
    map.href = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=17/${lat}/${lon}`;
    map.textContent = 'Ver en el mapa';
    card.append(map);
  }
  return card;
};

// 3. Pedir, esperar y pintar. Siempre hay un mensaje: cargando, vacío o error.
const loadSpaces = async () => {
  spaceList.replaceChildren();
  spaceStatus.className = 'event-count';
  spaceStatus.textContent = 'Cargando espacios desde datos.gov.co…';

  try {
    // Si en 8 segundos no responde, nos rendimos (y lo decimos).
    const response = await fetch(buildSpacesUrl(spaceSelect.value), { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error(`datos.gov.co respondió ${response.status}`);
    const spaces = await response.json();

    if (spaces.length === 0) {
      spaceStatus.textContent = 'No hay espacios de este tipo en Medellín. Prueba con otro tipo.';
      return;
    }
    spaceStatus.textContent = spaces.length === SPACES_LIMIT
      ? `Los primeros ${SPACES_LIMIT}, en orden alfabético.`
      : `Se encontraron ${spaces.length}.`;
    spaces.forEach((space) => spaceList.append(createSpaceCard(space)));
  } catch (error) {
    console.error('Espacios culturales:', error);
    spaceStatus.className = 'event-count load-error';
    spaceStatus.textContent = 'No pudimos traer los espacios desde datos.gov.co. Revisa tu conexión y vuelve a elegir un tipo. La agenda de arriba sigue funcionando.';
  }
};

spaceSelect.addEventListener('change', loadSpaces);
loadSpaces();
