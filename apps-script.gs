/* ================================================================
   📊 CONFIRMACIONES DE LA BODA → GOOGLE SHEETS
   Guarda TODAS las respuestas (Sí y No) y arma 3 pestañas:
     • Confirmaciones → cada respuesta, con fecha y detalle
     • Invitados      → toda la lista con su estado: Sí / No / Pendiente
     • Resumen        → totales automáticos
   Instrucciones completas: GUIA-GOOGLE-SHEETS.md
   ================================================================ */

// ✏️ 1) Link de su invitación publicada (para traer la lista de invitados)
//       Ejemplo: "https://anthonyycarlita.github.io/"
var URL_INVITACION = "";

// ✏️ 2) Opcional: correo para recibir un aviso con cada respuesta ("" = sin aviso)
//       Pueden poner dos separados por coma: "anthony@gmail.com,carlita@gmail.com"
var CORREO_AVISO = "";

/* ---------------- No es necesario cambiar nada debajo ---------------- */

var HOJA = "Confirmaciones";
var HOJA_INV = "Invitados";
var VINO = "#6e1b2e";
var ENCABEZADOS = ["Fecha de respuesta", "Código", "Invitado", "¿Asiste?", "Personas que asisten", "Pases asignados", "Nombres de asistentes", "Alimentación / alergias", "Mensaje para los novios"];

// Menú "💍 Boda" dentro de Google Sheets
function onOpen() {
  SpreadsheetApp.getUi().createMenu("💍 Boda")
    .addItem("Actualizar lista de invitados", "actualizarInvitados")
    .addItem("Preparar hojas", "prepararTodo")
    .addToUi();
}

function prepararTodo() {
  var libro = SpreadsheetApp.getActiveSpreadsheet();
  prepararHoja(libro);
  prepararResumen(libro);
  SpreadsheetApp.getActiveSpreadsheet().toast("Hojas listas ✅");
}

// Recibe cada confirmación desde la invitación
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var libro = SpreadsheetApp.getActiveSpreadsheet();
    var hoja = prepararHoja(libro);
    var p = (e && e.parameter) || {};
    var fila = [
      new Date(),
      limpiar(p.codigo),
      limpiar(p.nombre),
      limpiar(p.asiste),
      Number(p.cantidad) || 0,
      Number(p.pases) || "",
      limpiar(p.asistentes),
      limpiar(p.alimentacion),
      limpiar(p.mensaje),
    ];

    // Si el invitado ya respondió antes, se actualiza su misma fila
    var filaExistente = 0, ultima = hoja.getLastRow();
    if (p.codigo && ultima > 1) {
      var codigos = hoja.getRange(2, 2, ultima - 1, 1).getValues();
      for (var i = 0; i < codigos.length; i++) {
        if (String(codigos[i][0]).toLowerCase() === String(p.codigo).toLowerCase()) { filaExistente = i + 2; break; }
      }
    }
    if (filaExistente) hoja.getRange(filaExistente, 1, 1, fila.length).setValues([fila]);
    else hoja.appendRow(fila);
    var filaFinal = filaExistente || hoja.getLastRow();
    hoja.getRange(filaFinal, 1, 1, fila.length).setBackground(p.asiste === "Sí" ? "#eaf6ec" : "#fbecee");

    prepararResumen(libro);

    if (CORREO_AVISO) {
      MailApp.sendEmail(CORREO_AVISO,
        (p.asiste === "Sí" ? "✅ " : "❌ ") + p.nombre + " respondió a la invitación",
        p.nombre + (p.asiste === "Sí" ? " asistirá: " + p.cantidad + " de " + p.pases + " personas." : " no podrá asistir.") +
        (p.asistentes ? "\nAsistentes: " + p.asistentes : "") +
        (p.alimentacion ? "\nAlimentación: " + p.alimentacion : "") +
        (p.mensaje ? "\n\nMensaje: " + p.mensaje : "") +
        "\n\nVer la hoja: " + libro.getUrl());
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

// Abre la URL /exec en el navegador para comprobar la conexión
function doGet() {
  return ContentService.createTextOutput("✅ Conectado. Las confirmaciones se guardarán en la hoja '" + HOJA + "'.");
}

// Trae invitados.js de la invitación publicada y arma la pestaña "Invitados"
function actualizarInvitados() {
  var libro = SpreadsheetApp.getActiveSpreadsheet();
  if (!URL_INVITACION) {
    libro.toast("Primero escribe el link de la invitación en URL_INVITACION (arriba del todo en Apps Script).", "Falta el link", 8);
    return;
  }
  var url = URL_INVITACION.replace(/\/?(index\.html)?$/, "/") + "invitados.js?nocache=" + Date.now();
  var texto = UrlFetchApp.fetch(url, { muteHttpExceptions: true }).getContentText();
  var lista = [], re = /codigo\s*:\s*["']([^"']+)["'][^}]*?nombre\s*:\s*["']([^"']+)["'][^}]*?pases\s*:\s*(\d+)/g, m;
  while ((m = re.exec(texto))) lista.push([m[1], m[2], Number(m[3])]);
  if (!lista.length) {
    libro.toast("No encontré invitados. Revisa que URL_INVITACION sea el link correcto de la invitación.", "Sin invitados", 10);
    return;
  }
  prepararHoja(libro);
  var h = libro.getSheetByName(HOJA_INV) || libro.insertSheet(HOJA_INV, 1);
  h.clear();
  h.getRange(1, 1, 1, 6).setValues([["Código", "Invitado", "Pases", "Estado", "Personas confirmadas", "Link personal"]])
    .setFontWeight("bold").setBackground(VINO).setFontColor("#ffffff");
  h.setFrozenRows(1);
  h.getRange(2, 1, lista.length, 3).setValues(lista);
  var base = URL_INVITACION.replace(/\/?(index\.html)?$/, "/");
  var formulas = lista.map(function (x, i) {
    var r = i + 2, c = "'" + HOJA + "'!";
    return [
      '=IFERROR(VLOOKUP(A' + r + ', ' + c + 'B:D, 3, FALSE), "Pendiente")',
      '=IFERROR(VLOOKUP(A' + r + ', ' + c + 'B:E, 4, FALSE), "")',
      '="' + base + '?i="&A' + r,
    ];
  });
  h.getRange(2, 4, lista.length, 3).setFormulas(formulas);
  var rango = h.getRange(2, 4, lista.length, 1);
  h.setConditionalFormatRules([
    SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo("Sí").setBackground("#d6efdc").setFontColor("#1f6b3a").setRanges([rango]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo("No").setBackground("#f6d8dd").setFontColor(VINO).setRanges([rango]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo("Pendiente").setBackground("#f3f0e8").setFontColor("#7a6d55").setRanges([rango]).build(),
  ]);
  h.setColumnWidth(1, 90); h.setColumnWidth(2, 240); h.setColumnWidth(3, 70);
  h.setColumnWidth(4, 110); h.setColumnWidth(5, 160); h.setColumnWidth(6, 320);
  prepararResumen(libro);
  libro.toast(lista.length + " invitados cargados ✅");
}

function prepararHoja(libro) {
  var hoja = libro.getSheetByName(HOJA);
  if (!hoja) {
    var primera = libro.getSheets()[0];
    // Reutiliza la "Hoja 1" vacía del archivo nuevo
    if (libro.getSheets().length === 1 && primera.getLastRow() === 0) { hoja = primera; hoja.setName(HOJA); }
    else hoja = libro.insertSheet(HOJA, 0);
  }
  if (hoja.getLastRow() === 0) {
    hoja.appendRow(ENCABEZADOS);
    hoja.getRange(1, 1, 1, ENCABEZADOS.length).setFontWeight("bold").setBackground(VINO).setFontColor("#ffffff").setWrap(true);
    hoja.setFrozenRows(1);
    hoja.setColumnWidths(1, ENCABEZADOS.length, 150);
    hoja.setColumnWidth(3, 220); hoja.setColumnWidth(7, 240); hoja.setColumnWidth(9, 300);
    hoja.getRange("A:A").setNumberFormat("dd/MM/yyyy HH:mm");
  }
  return hoja;
}

function prepararResumen(libro) {
  var r = libro.getSheetByName("Resumen") || libro.insertSheet("Resumen");
  var c = "'" + HOJA + "'!", inv = "'" + HOJA_INV + "'!";
  var hayInv = !!libro.getSheetByName(HOJA_INV);
  var etiquetas = [
    ["💍 Resumen de confirmaciones"],
    ["Respuestas recibidas"],
    ["Invitaciones que SÍ asisten"],
    ["Invitaciones que NO asisten"],
    ["👥 Total de personas que asisten"],
    ["Invitaciones pendientes de responder"],
    ["Pases enviados en total"],
  ];
  // Las fórmulas en Apps Script siempre se escriben con comas
  var formulas = [
    ['=COUNTA(' + c + 'C2:C)'],
    ['=COUNTIF(' + c + 'D2:D, "Sí")'],
    ['=COUNTIF(' + c + 'D2:D, "No")'],
    ['=SUM(' + c + 'E2:E)'],
    [hayInv ? '=COUNTIF(' + inv + 'D2:D, "Pendiente")' : '="Usa el menú 💍 Boda → Actualizar lista de invitados"'],
    [hayInv ? '=SUM(' + inv + 'C2:C)' : '="—"'],
  ];
  r.getRange(1, 1, etiquetas.length, 1).setValues(etiquetas);
  r.getRange(2, 2, formulas.length, 1).setFormulas(formulas);
  r.getRange("A1").setFontWeight("bold").setFontSize(14).setFontColor(VINO);
  r.getRange("A2:A7").setFontWeight("bold");
  r.getRange("B2:B7").setFontSize(13).setHorizontalAlignment("center");
  r.getRange("A5:B5").setBackground("#f6e9eb");
  r.setColumnWidth(1, 300); r.setColumnWidth(2, 140);
}

// Evita que un texto que empiece con = + - @ se interprete como fórmula
function limpiar(v) {
  v = String(v == null ? "" : v).slice(0, 1000);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}
