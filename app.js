/* Lógica de la invitación. No necesitas editar este archivo:
   todo se cambia en config.js e invitados.js */
(function () {
  "use strict";
  var C = window.CONFIG || {};
  var LISTA = window.INVITADOS || [];
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var ocultar = function (id) { var el = $(id); if (el) el.hidden = true; };
  var guardar = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };
  var leer = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var dos = function (n) { return n < 10 ? "0" + n : String(n); };
  var MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  var DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
  var cap = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };

  /* ---------- Íconos (línea fina, toman el color del texto) ---------- */
  var ICONOS = {
    anillos: '<circle cx="18" cy="30" r="10"/><circle cx="30" cy="30" r="10"/><path d="M18 20l-4.5-4.5 2.5-4h4l2.5 4z"/>',
    copas: '<path d="M9 6h10l-1.4 12a3.6 3.6 0 0 1-7.2 0z M14 21.6V39 M9.5 39h9"/><path d="M29 6h10l-1.4 12a3.6 3.6 0 0 1-7.2 0z M34 21.6V39 M29.5 39h9"/><path d="M24 3v5 M21.5 5.5h5"/>',
    camara: '<rect x="6" y="14" width="36" height="24" rx="4"/><circle cx="24" cy="26" r="7"/><path d="M17 14l3-5h8l3 5"/>',
    cubiertos: '<path d="M15 6v10 M19 6v36 M23 6v10 M15 16a4 4 0 0 0 8 0"/><path d="M33 42V6c4 3 6 8 6 15h-6"/>',
    musica: '<path d="M18 35V10l20-4v25"/><circle cx="13" cy="35" r="5"/><circle cx="33" cy="31" r="5"/>',
    corazon: '<path d="M24 40S7 29 7 18a8.5 8.5 0 0 1 17-3.5A8.5 8.5 0 0 1 41 18c0 11-17 22-17 22z"/>',
    iglesia: '<path d="M24 3v8 M21 6h6 M14 21l10-10 10 10v21H14z M7 42h34 M21 42v-7a3 3 0 0 1 6 0v7"/>',
    vestido: '<path d="M19 6l-2 8 3 4-8 24h24l-8-24 3-4-2-8 M19 6c2 3 8 3 10 0"/>',
    sobre: '<rect x="6" y="12" width="36" height="26" rx="2"/><path d="M6 14l18 13 18-13"/><path d="M24 34.5s-5-3-5-6a2.5 2.5 0 0 1 5-.8 2.5 2.5 0 0 1 5 .8c0 3-5 6-5 6z"/>',
    chat: '<path d="M24 6C14 6 6 13.2 6 22c0 4 1.6 7.6 4.3 10.4L8 42l9.4-3.6c2 .7 4.3 1.1 6.6 1.1 10 0 18-7.2 18-16S34 6 24 6z"/><path d="M17 19.5c0 4.5 6.5 10 10.5 10l2.5-2.5-3.5-2-1.5 1.5c-1.7-.6-3.9-2.8-4.5-4.5l1.5-1.5-2-3.5z" fill="currentColor" stroke="none"/>',
    play: '<path d="M14 8l26 16-26 16z" fill="currentColor"/>',
    pausa: '<path d="M13 8h7v32h-7z M28 8h7v32h-7z" fill="currentColor"/>',
  };
  var icono = function (n) {
    return '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + (ICONOS[n] || ICONOS.corazon) + "</svg>";
  };
  var CORAZON = '<svg viewBox="0 0 48 48"><path fill="currentColor" d="M24 42S5 30 5 17.5A9.5 9.5 0 0 1 24 13a9.5 9.5 0 0 1 19 4.5C43 30 24 42 24 42z"/></svg>';

  function ramita() {
    var h = '<svg viewBox="0 0 200 40" fill="currentColor"><path d="M8 20 Q100 13 192 20" stroke="currentColor" stroke-width="1" fill="none"/>';
    for (var i = 1; i <= 6; i++) {
      [-1, 1].forEach(function (lado) {
        var x = 100 + lado * (10 + i * 13), y = 16.5 + Math.abs(x - 100) / 60;
        var rot = lado * (i % 2 ? 28 : -28) + (lado < 0 ? 180 : 0);
        var dy = i % 2 ? -4 : 4;
        h += '<ellipse cx="' + x + '" cy="' + (y + dy) + '" rx="' + (7 - i * .5) + '" ry="2.6" transform="rotate(' + rot + " " + x + " " + (y + dy) + ')" opacity="' + (1 - i * .08) + '"/>';
      });
    }
    return h + '<path d="M100 22.5s-4-2.6-4-5a2 2 0 0 1 4-.6 2 2 0 0 1 4 .6c0 2.4-4 5-4 5z"/></svg>';
  }

  /* ---------- Colores y letras ---------- */
  var raiz = document.documentElement.style;
  var mapa = { vino: "--vino", vinoOscuro: "--vino-osc", rosa: "--rosa", blanco: "--blanco", marfil: "--marfil", texto: "--texto" };
  Object.keys(mapa).forEach(function (k) { if (C.colores && C.colores[k]) raiz.setProperty(mapa[k], C.colores[k]); });
  if (C.colores && C.colores.vino) document.querySelector('meta[name="theme-color"]').content = C.colores.vino;
  // Color del sello del sobre: "dorado", "marfil" o "vino"
  var SELLOS = {
    dorado: { claro: "#f6e3a8", base: "#c9a35a", oscuro: "#8a6a2c", texto: "#4a0f1e", linea: "rgba(74,15,30,.35)" },
    marfil: { claro: "#ffffff", base: "#f1e9df", oscuro: "#c9b9a6", texto: "#6e1b2e", linea: "rgba(110,27,46,.35)" },
    vino:   { claro: "#a23a52", base: "#6e1b2e", oscuro: "#4a0f1e", texto: "#f6e7ea", linea: "rgba(255,235,238,.45)" },
  };
  var sello = SELLOS[(C.colores && C.colores.sello) || "dorado"] || SELLOS.dorado;
  raiz.setProperty("--sello-claro", sello.claro);
  raiz.setProperty("--sello", sello.base);
  raiz.setProperty("--sello-osc", sello.oscuro);
  raiz.setProperty("--sello-texto", sello.texto);
  raiz.setProperty("--sello-linea", sello.linea);
  var F = C.fuentes || {};
  function cargarFuente(nombre, pesos) {
    if (!nombre) return;
    var base = "https://fonts.googleapis.com/css2?family=" + nombre.trim().replace(/\s+/g, "+");
    var l = document.createElement("link");
    l.rel = "stylesheet"; l.href = base + (pesos || "") + "&display=swap";
    l.onerror = function () { l.onerror = null; l.href = base + "&display=swap"; };
    document.head.appendChild(l);
  }
  cargarFuente(F.script);
  cargarFuente(F.serif, ":ital,wght@0,300;0,400;0,600;1,400");
  cargarFuente(F.sans, ":wght@400;500;600");
  if (F.script) raiz.setProperty("--f-script", "'" + F.script + "', cursive");
  if (F.serif) raiz.setProperty("--f-serif", "'" + F.serif + "', Georgia, serif");
  if (F.sans) raiz.setProperty("--f-sans", "'" + F.sans + "', 'Helvetica Neue', Arial, sans-serif");

  /* ---------- Datos base ---------- */
  var N = C.novios || {};
  var p1 = N.orden === "ella-el" ? N.ella : N.el;
  var p2 = N.orden === "ella-el" ? N.el : N.ella;
  var nombresHTML = esc(p1) + '<span class="y">&amp;</span>' + esc(p2);
  var nombresTxt = p1 + " & " + p2;
  document.title = nombresTxt + " · Nuestra boda";

  var meta = new Date(C.fecha);
  var hayFecha = !isNaN(meta);
  var fechaLarga = hayFecha ? cap(DIAS[meta.getDay()]) + ", " + meta.getDate() + " de " + MESES[meta.getMonth()] + " de " + meta.getFullYear() : "";
  var fechaPuntos = hayFecha ? dos(meta.getDate()) + " · " + dos(meta.getMonth() + 1) + " · " + meta.getFullYear() : "";

  var codigo = (new URLSearchParams(location.search).get("i") || "").trim().toLowerCase();
  var inv = codigo ? LISTA.find(function (g) { return String(g.codigo).toLowerCase() === codigo; }) : null;

  var plural = inv ? (Number(inv.pases) || 1) > 1 : false;
  if (inv) document.title = inv.nombre + " · Invitación de " + nombresTxt;

  document.querySelectorAll("[data-ramita]").forEach(function (el) { el.innerHTML = ramita(); });
  document.querySelectorAll("[data-icono]").forEach(function (el) { el.innerHTML = icono(el.getAttribute("data-icono")); });

  /* ---------- Sobre ---------- */
  var P = C.portada || {};
  $("sobreSubtitulo").textContent = P.subtitulo || "";
  $("sobreInstruccion").textContent = P.instruccion || "Toca para abrir";
  $("selloIniciales").textContent = N.iniciales || (p1 || "").charAt(0) + " & " + (p2 || "").charAt(0);
  $("cartaNombres").innerHTML = nombresHTML;
  $("cartaFecha").textContent = fechaPuntos;
  if (inv) $("sobrePara").innerHTML = "Para<strong>" + esc(inv.nombre) + "</strong>";

  var audio = $("audio"), btnM = $("musicaBtn");
  if (C.musica) { audio.src = C.musica; btnM.hidden = false; btnM.innerHTML = icono("play"); }
  function tocar(on) {
    if (!C.musica) return;
    if (on) {
      var pr = audio.play();
      if (pr && pr.then) pr.then(function () { btnM.classList.add("sonando"); btnM.innerHTML = icono("pausa"); }).catch(function () {});
    } else { audio.pause(); btnM.classList.remove("sonando"); btnM.innerHTML = icono("play"); }
  }
  btnM.addEventListener("click", function () { tocar(audio.paused); });

  var sobre = $("sobre"), abierto = false;
  function abrir() {
    if (abierto) return;
    abierto = true;
    tocar(true); // debe ir aquí: el navegador solo deja sonar música tras un toque
    sobre.classList.add("abriendo");
    setTimeout(function () {
      document.body.classList.add("abierta");
      document.body.classList.remove("cerrada");
      window.scrollTo(0, 0);
      petalos(28);
    }, 1700);
  }
  sobre.addEventListener("click", abrir);
  sobre.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrir(); } });

  function petalos(n) {
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var cont = $("petalos");
    for (var i = 0; i < n; i++) {
      var p = document.createElement("span");
      p.className = "petalo" + (i % 3 === 0 ? " claro" : "");
      var dur = 6 + Math.random() * 5;
      p.style.left = Math.random() * 100 + "vw";
      p.style.animationDuration = dur + "s";
      p.style.animationDelay = Math.random() * 2.5 + "s";
      p.style.setProperty("--dx", (Math.random() * 160 - 80) + "px");
      p.style.setProperty("--rot", (Math.random() * 720 - 360) + "deg");
      p.style.transform = "scale(" + (0.6 + Math.random() * 0.7) + ")";
      cont.appendChild(p);
      setTimeout(function (el) { el.remove(); }.bind(null, p), (dur + 3) * 1000);
    }
  }

  /* ---------- Hero ---------- */
  if (C.fotos && C.fotos.portada) $("fotoPortada").src = C.fotos.portada;
  $("heroNombres").innerHTML = nombresHTML;
  $("heroFecha").innerHTML = esc(fechaPuntos) + "<small>" + esc(fechaLarga) + "</small>";
  $("heroFrase").textContent = P.frase || "";

  /* ---------- Saludo personal ---------- */
  if (inv) {
    var np = Number(inv.pases) || 1;
    $("saludoNombre").textContent = inv.nombre;
    $("saludoPases").textContent = np;
    $("saludoPasesTxt").textContent = np === 1 ? "Lugar reservado para ti" : "Lugares reservados para ustedes";
    if (inv.mensaje) { $("saludoMensaje").textContent = "“" + inv.mensaje + "”"; $("saludoMensaje").hidden = false; }
    $("saludo").hidden = false;
  }

  /* ---------- Bendición ---------- */
  var B = C.bendicion || {};
  var lineas = function (arr) { return (arr || []).filter(Boolean).map(function (n) { return "<p>" + esc(n) + "</p>"; }).join(""); };
  if (B.mostrar !== false && ((B.padresNovia || []).length || (B.padresNovio || []).length)) {
    $("bendicionTexto").textContent = B.texto || "";
    $("padresNovia").innerHTML = lineas(B.padresNovia);
    $("padresNovio").innerHTML = lineas(B.padresNovio);
    if ((B.padrinos || []).length) {
      $("padrinosTitulo").textContent = B.padrinosTitulo || "Padrinos";
      $("padrinos").innerHTML = lineas(B.padrinos);
      $("padrinosBloque").hidden = false;
    }
  } else ocultar("bendicion");

  /* ---------- Cuenta regresiva ---------- */
  var timer;
  function cuenta() {
    var d = meta - new Date();
    if (!hayFecha) return;
    if (d <= 0) {
      var el = $("cuenta");
      el.classList.add("fin");
      el.textContent = d > -864e5 ? "¡Hoy es el gran día!" : "¡Gracias por acompañarnos!";
      clearInterval(timer); return;
    }
    $("cDias").textContent = Math.floor(d / 864e5);
    $("cHoras").textContent = dos(Math.floor(d / 36e5) % 24);
    $("cMin").textContent = dos(Math.floor(d / 6e4) % 60);
    $("cSeg").textContent = dos(Math.floor(d / 1e3) % 60);
  }
  timer = setInterval(cuenta, 1000); cuenta();

  /* ---------- Calendario ---------- */
  if (hayFecha) {
    var y = meta.getFullYear(), m = meta.getMonth();
    var inicio = (new Date(y, m, 1).getDay() + 6) % 7; // lunes primero
    var total = new Date(y, m + 1, 0).getDate();
    var g = '<p class="cal-mes">' + MESES[m] + " " + y + '</p><div class="cal-grid">';
    ["L", "M", "M", "J", "V", "S", "D"].forEach(function (d) { g += '<span class="dn">' + d + "</span>"; });
    for (var i = 0; i < inicio; i++) g += "<span></span>";
    for (var d = 1; d <= total; d++) {
      g += d === meta.getDate() ? '<span class="d hoy">' + CORAZON + d + "</span>" : '<span class="d">' + d + "</span>";
    }
    $("calendario").innerHTML = g + "</div>";

    var fmt = function (x) { return x.getFullYear() + dos(x.getMonth() + 1) + dos(x.getDate()) + "T" + dos(x.getHours()) + dos(x.getMinutes()) + "00"; };
    var fin = new Date(meta.getTime() + (C.duracionHoras || 6) * 36e5);
    var ev0 = (C.eventos || [])[0] || {};
    $("btnCalendario").href = "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      "&text=" + encodeURIComponent("Boda de " + nombresTxt) +
      "&dates=" + fmt(meta) + "/" + fmt(fin) +
      (C.zonaHoraria ? "&ctz=" + encodeURIComponent(C.zonaHoraria) : "") +
      "&details=" + encodeURIComponent("¡Te esperamos! " + location.href.split("#")[0]) +
      "&location=" + encodeURIComponent([ev0.lugar, ev0.direccion].filter(Boolean).join(", "));
  } else ocultar("fecha");

  /* ---------- Lugares ---------- */
  if ((C.eventos || []).length) {
    $("listaEventos").innerHTML = C.eventos.map(function (e) {
      var q = encodeURIComponent([e.lugar, e.direccion].filter(Boolean).join(", "));
      return '<div class="tarjeta reveal"><div class="icono">' + icono(e.icono || "corazon") + "</div>" +
        "<h3>" + esc(e.titulo) + "</h3>" +
        ((e.horarios || []).length
          ? '<div class="horarios">' + e.horarios.map(function (h) {
              return '<div><span class="mini">' + esc(h.nombre) + '</span><span class="hora">' + esc(h.hora) + "</span></div>";
            }).join("") + "</div>"
          : '<p class="hora">' + esc(e.hora) + "</p>") +
        '<p class="lugar">' + esc(e.lugar) + "</p>" +
        '<p class="direccion">' + esc(e.direccion) + '</p><div class="acciones">' +
        '<a class="boton boton-mini" target="_blank" rel="noopener" href="' + esc(e.mapa || "https://www.google.com/maps/search/?api=1&query=" + q) + '">Ver ubicación</a>' +
        '<a class="boton boton-linea boton-mini" target="_blank" rel="noopener" href="https://waze.com/ul?q=' + q + '&navigate=yes">Waze</a></div></div>';
    }).join("");
    if (C.mapaEmbed) {
      $("mapa").innerHTML = '<iframe loading="lazy" title="Mapa" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=' +
        encodeURIComponent(C.mapaEmbed) + '&z=15&output=embed"></iframe>';
      $("mapa").hidden = false;
    }
  } else ocultar("lugares");

  /* ---------- Historia ---------- */
  var H = C.historia || {};
  if (H.mostrar !== false && (H.hitos || []).length) {
    $("historiaTitulo").textContent = H.titulo || "Nuestra historia";
    $("hitos").innerHTML = H.hitos.map(function (h) {
      return '<div class="hito reveal"><div class="hito-texto"><span class="hito-fecha">' + esc(h.fecha) + "</span><h3>" + esc(h.titulo) + "</h3><p>" + esc(h.texto) + "</p></div>" +
        '<div class="hito-foto">' + (h.foto ? '<img loading="lazy" src="' + esc(h.foto) + '" alt="' + esc(h.titulo) + '">' : "") + "</div></div>";
    }).join("");
  } else ocultar("historia");

  /* ---------- Itinerario ---------- */
  if ((C.itinerario || []).length) {
    $("listaItinerario").innerHTML = C.itinerario.map(function (it) {
      return '<li class="reveal"><span class="icono">' + icono(it.icono) + '</span><div><span class="h">' + esc(it.hora) + '</span><span class="t">' + esc(it.texto) + "</span></div></li>";
    }).join("");
  } else ocultar("itinerario");

  /* ---------- Vestimenta ---------- */
  var V = C.vestimenta || {};
  if (V.mostrar !== false && V.tipo) {
    $("vestTipo").textContent = V.tipo;
    $("vestNota").textContent = V.nota || "";
    if ((V.reservados || []).length) {
      $("vestReservadosTxt").textContent = V.reservadosTexto || "";
      $("vestReservados").innerHTML = V.reservados.map(function (r) {
        return '<div class="muestra"><i style="background:' + esc(r.color) + '"></i><span>' + esc(r.nombre) + "</span></div>";
      }).join("");
    }
  } else ocultar("vestimenta");

  /* ---------- Galería ---------- */
  var G = C.galeria || {};
  var fotos = (G.fotos || []).filter(Boolean);
  if (G.mostrar !== false && (fotos.length || G.subirLink)) {
    $("galeriaTitulo").textContent = G.titulo || "Galería";
    $("mosaico").innerHTML = fotos.map(function (src, i) {
      return '<button class="reveal" data-foto="' + i + '" aria-label="Ver foto ' + (i + 1) + '"><img loading="lazy" src="' + esc(src) + '" alt=""></button>';
    }).join("");
    if (G.subirLink) {
      $("subirTexto").textContent = G.subirTexto || "";
      $("subirLink").href = G.subirLink;
      $("subirFotos").hidden = false;
    }
  } else ocultar("galeria");

  var visor = $("visor"), vImg = visor.querySelector("img"), actual = 0;
  function verFoto(i) { actual = (i + fotos.length) % fotos.length; vImg.src = fotos[actual]; visor.hidden = false; }
  $("mosaico").addEventListener("click", function (e) {
    var b = e.target.closest("[data-foto]"); if (b) verFoto(Number(b.getAttribute("data-foto")));
  });
  visor.addEventListener("click", function (e) {
    if (e.target.closest(".izq")) verFoto(actual - 1);
    else if (e.target.closest(".der")) verFoto(actual + 1);
    else if (e.target !== vImg) visor.hidden = true;
  });
  document.addEventListener("keydown", function (e) {
    if (visor.hidden) return;
    if (e.key === "Escape") visor.hidden = true;
    if (e.key === "ArrowLeft") verFoto(actual - 1);
    if (e.key === "ArrowRight") verFoto(actual + 1);
  });
  var x0 = null;
  visor.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  visor.addEventListener("touchend", function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) verFoto(actual + (dx < 0 ? 1 : -1));
    x0 = null;
  });

  /* ---------- Playlist ---------- */
  var PL = C.playlist || {};
  if (PL.mostrar !== false && PL.link) {
    $("playlistTexto").textContent = PL.texto || "";
    $("playlistLink").href = PL.link;
  } else ocultar("playlist");

  /* ---------- Regalos ---------- */
  var R = C.regalos || {};
  if (R.mostrar !== false && (R.texto || (R.cuentas || []).length)) {
    $("regalosTexto").textContent = R.texto || "";
    if ((R.cuentas || []).length) {
      $("listaCuentas").innerHTML = R.cuentas.map(function (c) {
        return '<div class="tarjeta"><p class="mini">' + esc(c.banco) + "</p>" +
          (c.tipo ? "<p>Cuenta de " + esc(c.tipo) + "</p>" : "") +
          '<p class="numero">' + esc(c.numero) + "</p>" +
          (c.titular ? "<p>" + esc(c.titular) + "</p>" : "") +
          (c.cedula ? "<p>C.I. " + esc(c.cedula) + "</p>" : "") +
          (c.correo ? "<p>" + esc(c.correo) + "</p>" : "") +
          '<button class="boton boton-linea boton-mini" style="margin-top:1.1rem" data-copiar="' + esc(c.numero) + '">Copiar número</button></div>';
      }).join("");
      $("verCuentas").onclick = function () {
        var l = $("listaCuentas"); l.hidden = !l.hidden;
        this.textContent = l.hidden ? "Ver datos bancarios" : "Ocultar datos";
      };
    } else ocultar("verCuentas");
  } else ocultar("regalos");

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-copiar]"); if (t) copiar(t.getAttribute("data-copiar"));
  });
  function copiar(txt) {
    var ok = function () { aviso("¡Copiado!"); };
    var viejo = function () {
      var ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta);
      ta.select(); try { document.execCommand("copy"); ok(); } catch (e) {} ta.remove();
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(ok, viejo); else viejo();
  }
  var tAviso;
  function aviso(txt) {
    var a = $("aviso"); a.textContent = txt; a.classList.add("ver");
    clearTimeout(tAviso); tAviso = setTimeout(function () { a.classList.remove("ver"); }, 2600);
  }

  /* ---------- Confirmación (RSVP) ---------- */
  var RS = C.confirmacion || {};
  var limite = RS.fechaLimite ? new Date(RS.fechaLimite + "T23:59:59") : null;
  if (limite && !isNaN(limite)) $("confirmarLimite").textContent = "Por favor, confírmanos antes del " + limite.getDate() + " de " + MESES[limite.getMonth()] + ".";
  if (RS.nota) { $("confirmarNota").textContent = RS.nota; $("confirmarNota").hidden = false; }
  var pases = inv ? (Number(inv.pases) || 1) : (Number(RS.pasesSinCodigo) || 1);
  var claveLS = "rsvp-" + (inv ? inv.codigo : "general");
  var rsvp = $("rsvp");

  function pintarFormulario() {
    if (limite && new Date() > limite) {
      rsvp.innerHTML = '<div class="mensaje-final"><p>El plazo para confirmar ya terminó. Si necesitas algo, escríbenos directamente. 🤍</p></div>';
      return;
    }
    var opts = "";
    for (var i = pases; i >= 1; i--) opts += '<option value="' + i + '">' + i + (i === 1 ? " persona" : " personas") + "</option>";
    rsvp.innerHTML =
      (inv ? '<p class="aviso-pases">' + esc(inv.nombre) + ", tienes <strong>" + pases + (pases === 1 ? " lugar reservado" : " lugares reservados") + "</strong>.</p>" : "") +
      '<form id="formRsvp" novalidate>' +
      (inv ? "" : '<div class="campo"><label for="fNombre">Tu nombre completo</label><input type="text" id="fNombre" name="nombre" autocomplete="name"></div>') +
      '<div class="campo"><span class="lbl">¿Nos acompañarás?</span><div class="opciones">' +
      '<label><input type="radio" name="asiste" value="Sí"><b>🥂</b>¡Sí, ahí estaré!</label>' +
      '<label><input type="radio" name="asiste" value="No"><b>🤍</b>No podré asistir</label></div></div>' +
      '<div class="solo-si" hidden>' +
      (pases > 1 ? '<div class="campo"><label for="fCantidad">¿Cuántos asistirán?</label><select id="fCantidad" name="cantidad">' + opts + "</select></div>" +
        '<div class="campo"><label for="fAsistentes">Nombres de quienes asistirán</label><textarea id="fAsistentes" name="asistentes" rows="2" placeholder="Opcional"></textarea></div>' : "") +
      (RS.preguntarAlimentacion ? '<div class="campo"><label for="fAlim">¿Alguna alergia o restricción alimentaria?</label><input type="text" id="fAlim" name="alimentacion" placeholder="Ej. vegetariano, sin mariscos… (opcional)"></div>' : "") +
      "</div>" +
      '<div class="campo"><label for="fMensaje">Un mensaje para los novios</label><textarea id="fMensaje" name="mensaje" rows="3" placeholder="Opcional"></textarea></div>' +
      '<button class="boton" type="submit">Enviar mi respuesta</button></form>';

    var form = $("formRsvp");
    form.addEventListener("change", function () {
      form.querySelector(".solo-si").hidden = form.asiste.value !== "Sí";
    });
    form.addEventListener("submit", enviar);
  }

  function gracias(asiste) {
    var si = asiste === "Sí";
    rsvp.innerHTML = '<div class="mensaje-final"><p class="script">' + (si ? "¡Gracias!" : "Te extrañaremos") + "</p><p>" +
      (si ? "Tu confirmación quedó registrada. ¡Nos vemos el " + (hayFecha ? meta.getDate() + " de " + MESES[meta.getMonth()] : "gran día") + "!" :
        "Gracias por avisarnos. Te llevaremos en el corazón ese día.") +
      '</p><button class="enlace-sutil" id="cambiar">Cambiar mi respuesta</button></div>';
    $("cambiar").onclick = pintarFormulario;
    if (si) petalos(18);
  }

  function enviar(e) {
    e.preventDefault();
    var form = e.target;
    var nombre = inv ? inv.nombre : (form.nombre.value || "").trim();
    var asiste = form.asiste.value;
    if (!inv && !nombre) { aviso("Escribe tu nombre, por favor"); form.nombre.focus(); return; }
    if (!asiste) { aviso("Cuéntanos si podrás acompañarnos"); return; }
    var si = asiste === "Sí";
    var datos = {
      codigo: inv ? inv.codigo : "",
      nombre: nombre,
      asiste: asiste,
      cantidad: si ? (form.cantidad ? form.cantidad.value : "1") : "0",
      pases: String(pases),
      asistentes: si && form.asistentes ? form.asistentes.value.trim() : "",
      alimentacion: si && form.alimentacion ? form.alimentacion.value.trim() : "",
      mensaje: form.mensaje.value.trim(),
    };

    if (RS.sheetsUrl) {
      var btn = form.querySelector("button[type=submit]");
      btn.disabled = true; btn.textContent = "Enviando…";
      fetch(RS.sheetsUrl, { method: "POST", mode: "no-cors", body: new URLSearchParams(datos) })
        .then(function () { guardar(claveLS, asiste); gracias(asiste); })
        .catch(function () {
          btn.disabled = false; btn.textContent = "Enviar mi respuesta";
          aviso("No se pudo enviar. Revisa tu conexión e intenta otra vez.");
        });
      return;
    }
    if (RS.whatsapp) {
      var txt = "Confirmación · Boda de " + nombresTxt + "\n\n👤 " + datos.nombre +
        "\n" + (si ? "✅ Asistiremos: " + datos.cantidad + " de " + pases : "❌ No podré asistir") +
        (datos.asistentes ? "\n👥 " + datos.asistentes : "") + (datos.alimentacion ? "\n🍽️ " + datos.alimentacion : "") +
        (datos.mensaje ? "\n💬 " + datos.mensaje : "");
      window.open("https://wa.me/" + String(RS.whatsapp).replace(/\D/g, "") + "?text=" + encodeURIComponent(txt), "_blank");
      guardar(claveLS, asiste); gracias(asiste);
      return;
    }
    aviso("Falta conectar Google Sheets en config.js (ver LEEME.md)");
  }

  var previa = leer(claveLS);
  if (previa) gracias(previa); else pintarFormulario();

  /* ---------- Cierre ---------- */
  var CI = C.cierre || {};
  if (C.fotos && C.fotos.cierre) $("cierreFoto").style.backgroundImage = "url('" + C.fotos.cierre + "')";
  $("cierreFrase").textContent = CI.frase || "";
  $("cierreDespedida").textContent = inv ? (plural ? "¡Los esperamos, " : "¡Te esperamos, ") + inv.nombre + "!" : (CI.despedida || "");

  /* ---------- Wedding planner (WhatsApp) ---------- */
  var PLN = C.planner || {};
  var numPlanner = String(PLN.whatsapp || "").replace(/\D/g, "");
  if (PLN.mostrar !== false && numPlanner) {
    var msgPlanner = (PLN.mensaje || "Hola") + (inv ? " (Invitación: " + inv.nombre + ")" : "");
    var linkPlanner = "https://wa.me/" + numPlanner + "?text=" + encodeURIComponent(msgPlanner);
    $("plannerInicial").textContent = (PLN.nombre || "?").charAt(0);
    $("plannerRol").textContent = PLN.rol || "";
    $("plannerNombre").textContent = PLN.nombre || "";
    $("plannerTexto").textContent = PLN.texto || "";
    $("plannerLink").href = linkPlanner;
    if (PLN.botonFlotante !== false) {
      $("waFlotante").href = linkPlanner;
      $("waFlotanteTxt").textContent = "¿Dudas? " + (PLN.nombre || "");
      $("waFlotante").hidden = false;
    }
  } else ocultar("planner");
  document.querySelectorAll("[data-icono]").forEach(function (el) { if (!el.innerHTML) el.innerHTML = icono(el.getAttribute("data-icono")); });
  $("cierreNombres").innerHTML = nombresHTML;
  $("cierreFecha").textContent = fechaPuntos;
  $("cierreHashtag").textContent = CI.hashtag || "";

  /* ---------- Fotos que no cargan ---------- */
  // Si una foto no se encuentra, se oculta con elegancia en vez de mostrar un cuadro vacío.
  function fotoRota(img) {
    var hito = img.closest(".hito-foto"), boton = img.closest("#mosaico button"), arco = img.closest(".arco");
    if (hito) hito.innerHTML = '<span class="foto-vacia">' + icono("corazon") + "</span>";
    else if (boton) boton.remove();
    else if (arco) { img.remove(); arco.classList.add("sin-foto"); arco.setAttribute("data-iniciales", N.iniciales || ""); }
  }
  document.querySelectorAll("#fotoPortada, .hito-foto img, #mosaico img").forEach(function (img) {
    if (img.complete && img.getAttribute("src") && img.naturalWidth === 0) fotoRota(img);
    img.addEventListener("error", function () { fotoRota(img); });
  });

  // Mientras la revisan en su computadora (o con ?revisar al final del link),
  // aparece un aviso con el nombre exacto de cada foto que no se encontró.
  var modoRevision = location.protocol === "file:" || /^(localhost|127\.)/.test(location.hostname) || /[?&]revisar/.test(location.search);
  if (modoRevision) {
    var rutas = [];
    if (C.fotos) { if (C.fotos.portada) rutas.push(C.fotos.portada); if (C.fotos.cierre) rutas.push(C.fotos.cierre); }
    ((C.historia || {}).hitos || []).forEach(function (h) { if (h.foto) rutas.push(h.foto); });
    ((C.galeria || {}).fotos || []).forEach(function (f) { if (f) rutas.push(f); });
    var faltan = [], pendientes = rutas.length;
    var revisar = function () {
      if (--pendientes > 0 || !faltan.length) return;
      var b = document.createElement("div");
      b.id = "avisoFotos";
      b.innerHTML = "<strong>⚠️ No se encontraron " + faltan.length + " foto(s):</strong><br>" +
        faltan.map(function (f) { return "<code>" + esc(f) + "</code>"; }).join("<br>") +
        "<br><small>Revisa que el archivo exista en la carpeta <b>fotos</b> con ese nombre exacto (mayúsculas, espacios y extensión incluidos). Este aviso solo lo ves tú.</small>" +
        '<button aria-label="Cerrar">×</button>';
      b.querySelector("button").onclick = function () { b.remove(); };
      document.body.appendChild(b);
    };
    rutas.forEach(function (r) {
      var t = new Image();
      t.onload = revisar;
      t.onerror = function () { faltan.push(r); revisar(); };
      t.src = r;
    });
  }

  /* ---------- Aparición al hacer scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
    reveals.forEach(function (r) { io.observe(r); });
  } else reveals.forEach(function (r) { r.classList.add("visible"); });
})();
