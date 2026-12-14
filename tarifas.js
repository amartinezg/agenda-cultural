// Tarifas de agua y gas de EPM · datos EN VIVO de datos.gov.co (no necesita clave).
// Cada servicio vive en un conjunto de datos distinto, y cada conjunto nombra sus campos a su manera.

const WATER_API = 'https://www.datos.gov.co/resource/nfrm-mmfe.json';
const GAS_API = 'https://www.datos.gov.co/resource/ekup-y869.json';

// 1. Qué pedir y cómo se llaman los campos en cada servicio.
//    Las explicaciones de cada cargo son las que publica EPM en la descripción del conjunto.
const SERVICES = {
  acueducto: {
    url: WATER_API,
    where: "municipio='Medellín' AND sector='Residencial' AND servicio='Acueducto'",
    fields: [['cargofijo', 'Cargo fijo'], ['cargoporconsumomenor', 'Cargo por consumo menor'], ['cargoporconsumomayor', 'Cargo por consumo mayor']],
  },
  alcantarillado: {
    url: WATER_API,
    where: "municipio='Medellín' AND sector='Residencial' AND servicio='Alcantarillado'",
    fields: [['cargofijo', 'Cargo fijo'], ['cargoporconsumomenor', 'Cargo por consumo menor'], ['cargoporconsumomayor', 'Cargo por consumo mayor']],
  },
  gas: {
    url: GAS_API,
    where: "sector='Residencial'",
    fields: [['cargo_fijo', 'Cargo fijo, por usuario'], ['cargo_por_consumo_menor', 'Por cada m³, de 0 a 20 m³'], ['cargo_por_consumo_mayor', 'Por cada m³, más de 20 m³']],
  },
};

// 2. El mes llega como TEXTO, y no siempre igual: "Octubre" en agua, "octubre" en gas.
//    toLowerCase() lo deja en minúscula antes de buscarlo. Mayúsculas: igual que en las rutas.
const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio',
  'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const monthNumber = (row) => MONTHS.indexOf(row.mes.toLowerCase());
const sortKey = (row) => Number(row.year) * 100 + monthNumber(row); // 2026 y octubre → 202609

const serviceSelect = document.querySelector('#rate-service');
const stratumSelect = document.querySelector('#rate-stratum');
const rateStatus = document.querySelector('#rate-status');
const rateResult = document.querySelector('#rate-result');

const pesos = (value) => Number(value).toLocaleString('es-CO', {
  style: 'currency', currency: 'COP', minimumFractionDigits: 2,
});

// 3. La fila más reciente (entrada) → una tarjeta con sus cargos (salida).
const createRateCard = (row, service) => {
  const card = document.createElement('article');
  card.className = 'event-card rate-card';

  const heading = document.createElement('h2');
  heading.className = 'event-card__title';
  heading.textContent = `${serviceSelect.selectedOptions[0].textContent} · estrato ${row.estrato}`;

  const details = document.createElement('dl');
  details.className = 'event-card__meta';
  service.fields.forEach(([field, label]) => {
    const dt = document.createElement('dt');
    dt.textContent = label;
    const dd = document.createElement('dd');
    dd.textContent = pesos(row[field]);
    details.append(dt, dd);
  });

  card.append(heading, details);
  return card;
};

// 4. Pedir las filas del estrato, quedarse con el mes más reciente y pintarlo.
const loadRates = async () => {
  const service = SERVICES[serviceSelect.value];
  const params = new URLSearchParams({
    $where: `${service.where} AND estrato='${stratumSelect.value}'`,
    $order: 'year DESC',
    $limit: 30, // un poco más de dos años de meses: alcanza para encontrar el último
  });

  rateResult.replaceChildren();
  rateStatus.className = 'event-count';
  rateStatus.textContent = 'Cargando tarifas desde datos.gov.co…';

  try {
    const response = await fetch(`${service.url}?${params}`, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error(`datos.gov.co respondió ${response.status}`);
    const rows = await response.json();

    if (rows.length === 0) {
      rateStatus.textContent = 'EPM no tiene tarifas publicadas para esta combinación. Prueba con otro estrato.';
      return;
    }
    const latest = rows.sort((a, b) => sortKey(b) - sortKey(a))[0];
    rateStatus.textContent = `Datos de ${latest.mes.toLowerCase()} de ${latest.year}, el mes más reciente que publicó EPM.`;
    rateResult.append(createRateCard(latest, service));
  } catch (error) {
    console.error('Tarifas:', error);
    rateStatus.className = 'event-count load-error';
    rateStatus.textContent = 'No pudimos traer las tarifas desde datos.gov.co. Revisa tu conexión y vuelve a elegir una opción.';
  }
};

serviceSelect.addEventListener('change', loadRates);
stratumSelect.addEventListener('change', loadRates);
loadRates();
