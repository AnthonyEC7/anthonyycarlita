# 📊 Guía detallada: confirmaciones en Google Sheets

Al terminar esta guía, cada vez que un invitado responda en la invitación (**Sí o No**), su respuesta aparecerá sola en una hoja de Google Sheets en su Google Drive. Se puede abrir y descargar como Excel cuando quieran.

⏱️ Toma unos 10 minutos y se hace **una sola vez**.
💻 Háganlo desde una **computadora** (en el celular el editor de Apps Script no funciona bien).

---

## Lo que tendrán al final

Un archivo en Google Drive con 3 pestañas:

| Pestaña | Qué muestra |
|---|---|
| **Confirmaciones** | Una fila por cada respuesta: fecha, código, invitado, si asiste, cuántas personas, nombres, alergias y su mensaje. Fondo **verde** = Sí, **rosado** = No. |
| **Invitados** | Toda su lista con el estado de cada uno: **Sí**, **No** o **Pendiente**, y su link personal. Así saben a quién recordarle. |
| **Resumen** | Totales automáticos: cuántos van, cuántos no, total de personas y pendientes. |

---

## PARTE 1: Crear la hoja

1. Entren a **https://sheets.google.com** con la cuenta de Gmail donde quieren recibir todo (idealmente una que usen los dos).
2. Clic en **"+ Hoja de cálculo en blanco"**.
3. Arriba a la izquierda, donde dice **"Hoja de cálculo sin título"**, cámbienle el nombre a:
   **`Boda Anthony & Carlita – Confirmaciones`**
4. Dejen la hoja abierta en esa pestaña del navegador.

> 💡 Si quieren que Karina también la vea: botón verde **Compartir** (arriba a la derecha) → escriban su correo → elijan **Lector** (solo ver) o **Editor**.

---

## PARTE 2: Pegar el código

1. En el menú de arriba de la hoja: **Extensiones → Apps Script**.
   Se abre una pestaña nueva con un editor de código y un archivo llamado `Código.gs` que ya trae esto:
   ```
   function myFunction() {
   }
   ```
2. **Borren todo** lo que hay en el editor (Ctrl + A y luego Suprimir).
3. Abran el archivo **`apps-script.gs`** de esta carpeta (clic derecho → Abrir con → Bloc de notas), **copien todo** (Ctrl + A, Ctrl + C) y **péguenlo** en el editor (Ctrl + V).
4. Arriba del todo, en el código, completen estas dos líneas:
   ```js
   var URL_INVITACION = "https://SU-USUARIO.github.io/";
   var CORREO_AVISO = "anthony@gmail.com,carlita@gmail.com";
   ```
   - `URL_INVITACION`: el link de su invitación publicada en GitHub. Si todavía no la publican, déjenlo vacío `""` y lo completan después.
   - `CORREO_AVISO`: opcional. Si ponen sus correos, les llega un email cada vez que alguien responde. Déjenlo `""` si no quieren correos.
5. Arriba a la izquierda, donde dice **"Proyecto sin título"**, pónganle **`Confirmaciones boda`**.
6. Clic en el ícono 💾 **Guardar** (o Ctrl + S).

---

## PARTE 3: Publicarlo (para obtener la URL)

1. Arriba a la derecha, botón azul **Implementar → Nueva implementación**.
2. En la ventana que aparece, junto a "Seleccionar tipo", clic en el **engranaje ⚙️** → **Aplicación web**.
3. Completen así, **exactamente**:

   | Campo | Qué poner |
   |---|---|
   | Descripción | `Confirmaciones` |
   | Ejecutar como | **Yo (su correo)** |
   | Quién tiene acceso | **Cualquier usuario** ⚠️ *no* "Cualquier usuario con cuenta de Google" |

4. Clic en **Implementar**.
5. Aparece **"Autorizar acceso"** → clic → elijan su cuenta de Gmail.
6. Google mostrará la advertencia **"Google no verificó esta app"**. Es normal, porque la app es su propio código:
   - Clic en **Configuración avanzada** (abajo a la izquierda).
   - Clic en **Ir a Confirmaciones boda (no seguro)**.
   - Clic en **Permitir**.
7. Aparece **"Implementación nueva"** con una **URL de la aplicación web** que se ve así:
   `https://script.google.com/macros/s/AKfycbx........../exec`
   👉 Clic en **Copiar**. Esa es la URL importante.

---

## PARTE 4: Conectar la invitación

1. Abran **`config.js`** (en su computadora o en GitHub con el lápiz ✏️).
2. Busquen la sección `CONFIRMACIÓN` y peguen la URL entre las comillas:
   ```js
   sheetsUrl: "https://script.google.com/macros/s/AKfycbx........../exec",
   ```
3. Guarden. Si ya está en GitHub: **Commit changes** y esperen 1 minuto.

---

## PARTE 5: Probar que funciona ✅

**Prueba 1 (la conexión):** peguen la URL `/exec` en una pestaña nueva del navegador. Debe aparecer:
> ✅ Conectado. Las confirmaciones se guardarán en la hoja 'Confirmaciones'.

**Prueba 2 (una respuesta real):**
- Opción A: abran `links.html` → pestaña **🧪 Probar Google Sheets** → **Enviar respuesta de prueba**.
- Opción B: abran la invitación con un link de invitado (ej. `...?i=k7m2x`), respondan el formulario y envíen.

Vuelvan a la hoja: en la pestaña **Confirmaciones** aparece la fila. Pueden borrar las filas de prueba (clic derecho en el número de fila → Borrar fila).

> Si un invitado responde de nuevo, **se actualiza su misma fila**, sin duplicados. En el celular de cada invitado queda guardado que ya respondió, y puede tocar "Cambiar mi respuesta".

---

## PARTE 6: Lista de invitados con estado (Pendiente / Sí / No)

Cuando la invitación ya esté publicada en GitHub:

1. Verifiquen que `URL_INVITACION` (Parte 2, paso 4) tenga el link correcto. Si lo cambian, guarden 💾.
2. Vuelvan a la hoja de cálculo y **recárguenla** (F5). Aparece un menú nuevo arriba: **💍 Boda**.
3. **💍 Boda → Actualizar lista de invitados**. La primera vez pedirá autorización otra vez (mismos pasos de la Parte 3, punto 6).
4. Se crea la pestaña **Invitados** con toda su lista de `invitados.js`. La columna **Estado** se pone sola en Sí, No o Pendiente según las respuestas.

Cada vez que agreguen invitados en `invitados.js`, vuelvan a usar **💍 Boda → Actualizar lista de invitados**.

---

## Descargar como Excel

En la hoja: **Archivo → Descargar → Microsoft Excel (.xlsx)**.
Para el catering, filtren la columna "¿Asiste?" por **Sí**: ahí están el total de personas y las alergias.

---

## ¿Algo no funciona?

| Problema | Solución |
|---|---|
| La invitación dice "Falta conectar Google Sheets" | Falta la URL en `config.js` → `sheetsUrl`, o hay un error de comillas o coma en esa línea. |
| Se envía pero no aparece nada en la hoja | En la Parte 3 eligieron "Cualquier usuario **con cuenta de Google**". Debe ser **Cualquier usuario**. Corríjanlo en **Implementar → Gestionar implementaciones → ✏️**. |
| Abrir la URL /exec muestra "No se encontró la función doGet" | El código no se pegó completo. Péguenlo de nuevo, guarden y hagan una **nueva versión** (fila siguiente). |
| Cambiaron algo en el código del Apps Script | **Implementar → Gestionar implementaciones → ✏️ Editar → Versión: "Nueva versión" → Implementar**. Así la URL sigue siendo la misma y no hay que cambiar `config.js`. |
| No aparece el menú 💍 Boda | Recarguen la hoja (F5) y esperen unos segundos. |
| "Actualizar lista" dice "No encontré invitados" | `URL_INVITACION` debe ser el link de la invitación, por ejemplo `https://anthonyycarlita.github.io/`, y debe estar ya publicada. |
| No llegan los correos de aviso | Revisen `CORREO_AVISO`, guarden y hagan una **Nueva versión**. Miren también la carpeta Spam. |
| Quiero empezar de cero | Borren las filas de la pestaña Confirmaciones (dejen la fila de títulos). |
