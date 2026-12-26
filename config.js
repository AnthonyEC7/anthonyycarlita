/* ================================================================
   💌 CONFIGURACIÓN DE LA INVITACIÓN: ANTHONY & CARLITA
   Aquí cambias TODO: textos, fotos, colores, horarios y secciones.
   Reglas de oro:
     • Cambia solo lo que está entre comillas "..."
     • Cada línea termina en coma ,
     • Para ocultar una sección pon  mostrar: false
   Lo marcado con  ✏️  son datos de ejemplo que debes reemplazar.
   ================================================================ */

window.CONFIG = {

  // ---------- LOS NOVIOS ----------
  novios: {
    ella: "Carlita",
    el: "Anthony",
    orden: "el-ella",        // "el-ella" = Anthony & Carlita  |  "ella-el" = Carlita & Anthony
    iniciales: "A & C",       // lo que va en el sello del sobre
  },

  // ---------- FECHA ----------
  // AAAA-MM-DDTHH:MM:SS  (hora en que empieza la ceremonia, 24 h)
  fecha: "2027-02-20T15:30:00",          // inicio de la ceremonia
  zonaHoraria: "America/Guayaquil",
  duracionHoras: 8,                       // para "Agregar al calendario"

  // ---------- COLORES ----------
  colores: {
    vino:       "#6e1b2e",   // conchevino principal
    vinoOscuro: "#4a0f1e",   // sombras, sello, detalles
    rosa:       "#ecd9dc",   // tono suave para fondos y líneas
    blanco:     "#ffffff",
    marfil:     "#fbf8f6",   // blanco cálido de fondo
    texto:      "#3a2a2e",
    sello:      "dorado",    // "dorado" | "marfil" | "vino"
  },

  // ---------- LETRAS (Google Fonts) ----------
  fuentes: {
    script: "Pinyon Script",       // nombres y títulos caligráficos
    serif:  "Cormorant Garamond",  // textos
    sans:   "Montserrat",          // etiquetas pequeñas modernas
  },

  // ---------- FOTOS ----------
  // Sube tus fotos a la carpeta /fotos y escribe aquí el nombre EXACTO.
  // ⚠️ Usa nombres simples: minúsculas, sin espacios ni tildes (ej. "foto-12.jpg").
  //    "Foto 3.jpeg", "foto-3.jpeg" y "Foto_3.JPG" son archivos DISTINTOS para la computadora.
  fotos: {
    portada: "fotos/portada.jpg",   // va dentro del arco principal
    cierre:  "fotos/cierre.jpg",    // foto final a pantalla completa
  },

  // ---------- MÚSICA ----------
  // Pon tu canción en /musica y escribe su nombre. Vacío "" = sin música.
  // Empieza a sonar cuando el invitado abre el sobre. Incluimos el Canon de Pachelbel en piano.
  // Para usar su canción: pongan el .mp3 en /musica y cambien el nombre aquí.
  musica: "musica/cancion.mp3",

  // ---------- PORTADA ----------
  portada: {
    subtitulo: "Una celebración de amor",
    instruccion: "Toca el sello para abrir",
    frase: "“Y en medio de todo, te elegí a ti. Hoy, mañana y siempre.”",
  },

  // ---------- CON LA BENDICIÓN DE... ----------
  bendicion: {
    mostrar: true,
    texto: "Con la bendición de Dios y de nuestros padres",
    padresNovia: ["Sr. Luis Guamanzara", "Sra. Mercedes Cabrera"],
    padresNovio: ["Sr. Angel Favian Cárdenas", "Sra. Victoria Tuza"],
    padrinosTitulo: "Nuestros padrinos",
    padrinos: [],   // ✏️ ej. ["Juan y María Pérez", "Luis y Ana Gómez"]  (vacío = no se muestra)
  },

  // ---------- CEREMONIA Y RECEPCIÓN ----------
  // icono: anillos | copas | iglesia | corazon
  eventos: [
    {
      titulo: "Ceremonia y Recepción",
      icono: "anillos",
      horarios: [
        { nombre: "Ceremonia", hora: "15:30" },
        { nombre: "Recepción", hora: "17:00" },
      ],
      lugar: "Quinta El Churrinchi",
      direccion: "Calle José Peralta y Simón Rodríguez (a dos cuadras del parque central de Guayllabamba), Guayllabamba – Quito",
      mapa: "https://www.google.com/maps/search/?api=1&query=Quinta+El+Churrinchi+Guayllabamba",
    },
  ],
  // Mapa interactivo dentro de la invitación (vacío "" = no se muestra)
  mapaEmbed: "Quinta El Churrinchi, Guayllabamba, Quito",

  // ---------- NUESTRA HISTORIA ----------
  historia: {
    mostrar: true,
    titulo: "Nuestra historia",
    hitos: [  // foto es opcional ("" = sin foto)
      { fecha: "2020", titulo: "Primera cita",          texto: "Una cita romántica que se convirtió en el inicio de todo.", foto: "fotos/historia-1.jpg" },
      { fecha: "2021", titulo: "Momento especial",      texto: "Entre risas y nervios supimos que esto era especial.",      foto: "fotos/historia-2.jpg" },
      { fecha: "2024", titulo: "Primer viaje a Baños",  texto: "Nuestro primer viaje a Baños de Agua Santa.",              foto: "fotos/historia-3.jpg" },
      { fecha: "2025", titulo: "Viaje a Cuenca",        texto: "Uno de nuestros mejores viajes.",                          foto: "fotos/historia-4.jpg" },
      { fecha: "2025", titulo: "Aruba",                 texto: "Se acercaba el tan anhelado sí.",                          foto: "fotos/historia-5.jpg" },
      { fecha: "2025", titulo: "¡Dijo que sí!",         texto: "Una pregunta, un anillo y el mejor día de nuestras vidas hasta ahora.", foto: "fotos/historia-6.jpg" },
      { fecha: "2026", titulo: "Viaje a Quilotoa",      texto: "Más viajes juntos.",                                       foto: "fotos/historia-7.jpg" },
      { fecha: "2026", titulo: "Nuestros amados padres", texto: "La unión de nuestras familias.",                          foto: "fotos/historia-8.jpg" },
    ],
  },

  // ---------- ITINERARIO ----------
  // icono: anillos | copas | camara | cubiertos | musica | corazon | iglesia
  itinerario: [
    { hora: "15:30", texto: "Ceremonia",           icono: "anillos" },
    { hora: "17:00", texto: "Sesión de fotos",     icono: "camara" },   // ✏️ confirmar
    { hora: "17:30", texto: "Recepción y brindis", icono: "copas" },
    { hora: "19:00", texto: "Cena",              icono: "cubiertos" },
    { hora: "20:30", texto: "¡A bailar!",        icono: "musica" },
  ],

  // ---------- CÓDIGO DE VESTIMENTA ----------
  vestimenta: {
    mostrar: true,
    tipo: "Formal",
    nota: "",              // texto opcional debajo ("" = nada)
    reservadosTexto: "",
    reservados: [],        // sin restricción de colores
  },

  // ---------- GALERÍA ----------
  galeria: {
    mostrar: true,
    titulo: "Nuestros momentos",
    fotos: [   // agrega o quita líneas libremente
      "fotos/galeria-11.jpg",
      "fotos/galeria-7.jpg",
      "fotos/galeria-9.jpg",
      "fotos/galeria-8.jpg",
      "fotos/galeria-3.jpg",
      "fotos/galeria-1.jpg",
      "fotos/galeria-4.jpg",
    ],
    subirTexto: "¿Tomaste fotos en la boda? ¡Compártelas con nosotros!",
    subirLink: "",   // ✏️ link de una carpeta de Google Drive compartida (vacío = sin botón)
  },

  // ---------- PLAYLIST ----------
  playlist: {
    mostrar: true,
    texto: "¿Qué canción no puede faltar en la pista?",
    link: "",   // ✏️ link de playlist de Spotify/YouTube (vacío = sin sección)
  },

  // ---------- REGALOS ----------
  regalos: {
    mostrar: true,
    texto: "Tu presencia es nuestro mejor regalo. Pero si deseas tener un detalle con nosotros, habrá lluvia de sobres el día de la boda o puedes hacerlo por transferencia.",
    cuentas: [
      { banco: "Banco de la Producción (Produbanco)", tipo: "Ahorros (Digital)", numero: "20060052773", titular: "Carla Valeria Guamanzara Cabrera", cedula: "1727065623", correo: "carlavaleria320@hotmail.com" },
    ],
  },

  // ---------- CONFIRMACIÓN (se guarda en Google Sheets) ----------
  confirmacion: {
    fechaLimite: "2027-02-01",   // AAAA-MM-DD
    sheetsUrl: "https://script.google.com/macros/s/AKfycbzE4s3CjSW5LVy4eOz-QfoZJSe15bt-qGgka1wHdTimCzJrp5TJYpgn6Daj6b0flaCLSg/exec",   // ⚠️ URL de Apps Script: Implementar → Gestionar implementaciones → Copiar
    whatsapp: "",                // respaldo opcional: número 5939XXXXXXXX
    pasesSinCodigo: 1,           // si alguien abre la invitación sin link personal
    preguntarAlimentacion: true, // pregunta por alergias o restricciones
    nota: "Celebración solo para adultos. ¡Gracias por comprender!",  // ✏️ "" = sin nota
  },

  // ---------- WEDDING PLANNER (botón de WhatsApp para dudas) ----------
  planner: {
    mostrar: true,
    nombre: "Karina",
    rol: "Nuestra wedding planner",
    whatsapp: "593983788844",   // número de Karina: código de país + número, sin + ni espacios
    texto: "¿Tienes alguna duda sobre la boda, cómo llegar o tu confirmación? Escríbele a Karina, ella te ayudará con todo.",
    mensaje: "¡Hola Karina! Tengo una consulta sobre la boda de Anthony y Carlita.",
    botonFlotante: true,        // botón de WhatsApp fijo en la esquina mientras navegan
  },

  // ---------- CIERRE ----------
  cierre: {
    frase: "Gracias por ser parte de nuestra historia",
    despedida: "¡Te esperamos!",
    hashtag: "#AnthonyYCarlita2027",
  },

  // ---------- MENSAJE PARA ENVIAR LOS LINKS (links.html) ----------
  // {nombre}, {pases} y {link} se reemplazan solos.
  mensajeEnvio: "¡Hola {nombre}! 💌 Anthony y Carlita tenemos el honor de invitarte a nuestra boda. Hemos reservado {pases} lugar(es) para ti. Abre tu invitación y confírmanos tu asistencia aquí: {link}",
};
