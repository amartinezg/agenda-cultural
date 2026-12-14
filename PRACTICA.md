# Práctica · encuentro 9 · Detectives de publicación

Hoy eres la persona que llega por primera vez a este proyecto. **Solo tienes el README**: nadie te va a explicar nada más.

El autor lo comprobó en su computador y todo funcionaba. Pero en el sitio publicado **hay dos cosas que fallan**. Tu trabajo: encontrarlas y decir por qué.

## 📱 Desde el celular (15 minutos)

1. Abre el sitio publicado: **amartinez.co/agenda-cultural**
2. Haz los casos de la tabla "Cómo probarla" del [README](README.md). ¿Pasan todos?
3. Mira con calma el **encabezado** y toca los **tres botones** de arriba. ¿Qué no se ve o no abre?
4. ¿Por qué? Abre el código de la página en GitHub: [index.html](index.html). Busca el `src` de la imagen y el `href` de cada botón. Compáralos con los nombres de los archivos que ves en la [lista del repositorio](https://github.com/amartinezg/agenda-cultural).
5. Escribe en el chat de Zoom: **"Falla ___ porque ___"**.

<details>
<summary>Pista 1</summary>

Una ruta que empieza con `/` se lee desde el principio del dominio (`amartinez.co/`), no desde la carpeta del proyecto (`amartinez.co/agenda-cultural/`).
</details>

<details>
<summary>Pista 2</summary>

En el servidor de GitHub, `Tarifas.html` y `tarifas.html` son **dos archivos distintos**. Prueba: escribe a mano la dirección con la otra forma. ¿Abre?
</details>

## 💻 Si tienes computador (extensión)

1. Descarga el proyecto y ábrelo con Live Server (pasos en el README). ¿Fallan las mismas dos cosas?
2. En el sitio publicado: **F12 → Red** (*Network*) y recarga. ¿Qué solicitudes salen en rojo con **404**?
3. ¿Y si datos.gov.co no responde? En **Red**, clic derecho en una solicitud a `datos.gov.co` → **Bloquear URL de solicitud** (*Block request URL*) y recarga. ¿Qué muestra la sección de espacios? ¿El README lo avisa?
4. Con cuenta de GitHub: **Fork** → corrige las dos rutas en tu copia (lápiz ✏️ de GitHub) → **Settings → Pages → main · / (root) → Save** → espera 1 o 2 minutos y abre `tu-usuario.github.io/agenda-cultural/`.

La solución está en la rama [`solucion`](https://github.com/amartinezg/agenda-cultural/compare/main...solucion). Mírala después de intentarlo.
