# 💍 Invitación Anthony & Carlita: guía rápida

## Qué hay en la carpeta

| Archivo | Para qué sirve | ¿Lo editan? |
|---|---|---|
| `config.js` | **Todo**: textos, fotos, colores, horarios, padres, música, WhatsApp de Karina, regalos | ✅ Sí |
| `invitados.js` | **Lista de invitados**: aquí se hace dinámica la invitación | ✅ Sí |
| `fotos/` | Sus fotos | ✅ Reemplacen las de ejemplo |
| `musica/cancion.mp3` | Música de fondo (Canon de Pachelbel en piano) | ✅ Si quieren otra canción |
| `links.html` | **Panel**: enviar links por WhatsApp, agregar invitados, probar Sheets | No |
| `apps-script.gs` | Código para Google Sheets | Solo copiar y pegar |
| `GUIA-GOOGLE-SHEETS.md` | Guía paso a paso del Excel en Google Drive | 📖 Leer |
| `index.html`, `app.js`, `estilos.css` | La invitación en sí | No hace falta |

En `config.js` lo marcado con ✏️ es un dato de ejemplo que deben reemplazar.

---

## 1. Cómo funciona lo dinámico por invitado

Hay **una sola invitación**, pero **cada invitado recibe su propio link**:

```
https://SU-USUARIO.github.io/?i=k7m2x     →  Familia Pérez (4 pases)
https://SU-USUARIO.github.io/?i=z8w3n     →  Gabriela Torres (1 pase)
```

Al abrir su link, el invitado ve:
- 💌 El sobre dice **"Para Familia Pérez"**
- 🎟️ **"Invitación especial para Familia Pérez · 4 lugares reservados para ustedes"**
- 💬 Una **dedicatoria solo para ellos** (si la escriben en `mensaje`)
- 📝 El formulario ya sabe quiénes son y no les deja elegir más personas que sus pases
- 👋 Al final: **"¡Los esperamos, Familia Pérez!"** (o "¡Te esperamos…!" si es 1 pase)
- 📊 Su respuesta llega a Google Sheets **con su nombre**
- 💬 Si le escriben a Karina, el mensaje ya dice de qué invitación son

Si alguien abre el link **sin código** (`.../`), ve la invitación general y debe escribir su nombre para confirmar.

👉 **Para verlo ya:** doble clic en `index.html` y agreguen `?i=k7m2x` al final de la dirección en el navegador, o abran `links.html` y toquen **"Ver su invitación"**.

## 2. Agregar invitados (`invitados.js`)

**Forma fácil:** abran `links.html` → pestaña **➕ Agregar invitados** → escriban un invitado por línea:
```
Familia Salazar, 4
Tía Rosa y Tío Pepe, 2
Daniel Ortiz
```
→ **Generar** → **Copiar todo** → péguenlo en `invitados.js` debajo de `👇 Agrega aquí tus invitados` y guarden.

**Forma manual:** copien una línea y cambien los datos:
```js
{ codigo: "k7m2x", nombre: "Familia Pérez", pases: 4, mensaje: "Dedicatoria opcional" },
```
⚠️ Códigos sin repetir · cada línea termina en coma · nada de teléfonos (el archivo es público).

## 3. Enviar las invitaciones

Abran `https://SU-USUARIO.github.io/links.html` → pestaña **📤 Enviar links**.
Cada invitado tiene un botón **Enviar por WhatsApp** que abre WhatsApp con el mensaje y su link personal listos; solo eligen el contacto.
El texto del mensaje se cambia en `config.js` → `mensajeEnvio`.

## 4. Música de fondo 🎵

Suena **automáticamente cuando el invitado abre el sobre**, y hay un botón ⏸ abajo a la derecha para pausarla.
Viene con el **Canon de Pachelbel** en piano, creado para esta invitación.
Para usar su canción: pongan el `.mp3` en la carpeta `musica` y en `config.js` cambien `musica: "musica/su-cancion.mp3"`. Que pese menos de 5 MB.

> Los navegadores no permiten música antes de que la persona toque la pantalla. Por eso arranca al tocar el sello.

## 5. WhatsApp de Karina (wedding planner)

En `config.js` → `planner` pongan su número: `whatsapp: "5939XXXXXXXX"` (593 + número sin el 0 inicial, sin espacios).
Aparece una **sección "¿Dudas?"** antes del final y un **botón fijo** abajo a la izquierda en toda la invitación.

## 6. Confirmaciones en Google Sheets

Sigan la guía **`GUIA-GOOGLE-SHEETS.md`** paso a paso.

## 7. Fotos

1. Copien sus fotos a `fotos/` con nombres simples: `portada.jpg`, `galeria1.jpg`…
2. En `config.js` cambien el nombre: `portada: "fotos/portada.jpg",`
3. **Portada**: vertical, la mejor foto de los dos · **Cierre**: con espacio abajo para texto · **Historia**: cuadradas · **Galería**: agreguen o quiten líneas libremente.
4. Que pesen **menos de 500 KB** cada una (redúzcanlas en **squoosh.app**).

## 8. Publicar en GitHub Pages (gratis)

Sigan la guía paso a paso que les compartí (crear la cuenta, subir los archivos, activar Pages y conectar todo).
Resumen: repositorio con el nombre **`SU-USUARIO.github.io`** → subir el contenido de esta carpeta → **Settings → Pages → Deploy from a branch → main / (root) → Save**.
Su invitación queda en **`https://SU-USUARIO.github.io/`**.

## 9. Cambios después

En GitHub: abran el archivo → lápiz ✏️ → editen → **Commit changes**. Se actualiza en ~1 minuto.

> ⚠️ Si la invitación queda en blanco después de editar, casi siempre falta una coma o una comilla en `config.js` o `invitados.js`.
