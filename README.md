# Agenda cultural gratuita · Santa Elena y San Antonio de Prado

> **¿Vienes del encuentro 9?** La práctica de hoy está en [PRACTICA.md](PRACTICA.md).

## Qué es

Una página para encontrar **eventos culturales gratuitos** en dos corregimientos de Medellín, Santa Elena y San Antonio de Prado. También muestra los **espacios culturales de Medellín** (museos, bibliotecas, escuelas de música…) y las **tarifas de agua y gas de EPM** por estrato.

Es un proyecto de práctica de EstudIA 2026 · Programación · Capa 2 · Básico.

## Cómo abrirla

- **En internet:** <https://amartinez.co/agenda-cultural/>
- **En tu computador:**
  1. Descarga el proyecto: `git clone https://github.com/amartinezg/agenda-cultural.git`, o en GitHub **Code → Download ZIP** y descomprime.
  2. Abre la carpeta en Visual Studio Code y presiona **Go Live** (extensión Live Server).
  3. Se abre en el navegador, en una dirección como `http://127.0.0.1:5500`.

No hay que instalar nada más ni crear cuentas.

## Cómo probarla

| # | Qué hago | Qué debe pasar |
|---|---|---|
| 1 | Abro la página | "Mostrando 7 de 7 eventos" y 7 tarjetas |
| 2 | Tipo **Caminatas** y corregimiento **San Antonio de Prado** | El mensaje "No hay eventos de caminata en San Antonio de Prado por ahora…" |
| 3 | En "Espacios culturales", elijo **Escuelas de danza** | Tarjetas con nombre y dirección traídas de datos.gov.co (el 14 de diciembre de 2026 eran 5) |
| 4 | En **Tarifas EPM**, elijo **Gas natural** y un estrato | Una tarjeta con los cargos y el mes de los datos |

## Capturas

| En el celular (390 px de ancho) | En el computador |
|---|---|
| ![La agenda en un celular: encabezado con montañas, filtros y la primera tarjeta](docs/captura-celular.png) | ![La agenda en un computador](docs/captura-computador.png) |

## De dónde vienen los datos

| Parte de la página | Datos | Fuente |
|---|---|---|
| Próximos eventos | **Ficticios**, escritos a mano en `data.js` | — |
| Espacios culturales | **Reales**, se piden en vivo | Ministerio de las Culturas (SINIC): [Espacios de las Artes, las Culturas y los Saberes](https://www.datos.gov.co/d/te39-v28f), datos.gov.co, licencia CC BY-SA 4.0 |
| Tarifas EPM | **Reales**, se piden en vivo | EPM: [Tarifas de acueducto y aguas residuales para hogares](https://www.datos.gov.co/d/nfrm-mmfe) y [Tarifas de gas natural para hogares](https://www.datos.gov.co/d/ekup-y869), datos.gov.co, licencia CC BY-SA 4.0 |

## Dependencias

- Los espacios culturales y las tarifas necesitan **internet** y que **datos.gov.co responda**. Si no responde en 8 segundos, la página muestra un aviso con qué hacer, y la agenda de eventos sigue funcionando.
- datos.gov.co no pide clave: en el código no hay contraseñas ni claves.

## Limitaciones

- El formulario **solo filtra** lo que ya está en la página: no envía ni guarda nada.
- GitHub Pages solo entrega archivos: no hay un servidor propio ni una base de datos.
- Espacios culturales: muestra hasta 12 por tipo. Algunos llegan sin dirección desde la fuente y se muestran así.
- Tarifas: se muestran tal como las publica EPM, del mes más reciente que haya publicado (puede tener semanas o meses de atraso). La página no calcula facturas.

## Archivos

| Archivo | Para qué |
|---|---|
| `index.html` | La agenda y los espacios culturales |
| `tarifas.html` | Las tarifas de EPM |
| `styles.css` | Todos los estilos |
| `data.js` · `app.js` | Los eventos ficticios y su filtro |
| `espacios.js` · `tarifas.js` | Piden los datos a datos.gov.co y los pintan |
| `img/` · `docs/` | El dibujo del encabezado y las capturas de este README |

## Estado de publicación

- Publicada con **GitHub Pages** desde la rama `main`: <https://amartinez.co/agenda-cultural/>
- Comprobada en el computador del autor con Live Server (Chrome, a 390 px y a 1280 px de ancho), con los 4 casos de arriba.
