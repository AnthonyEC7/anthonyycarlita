/* ================================================================
   👥 LISTA DE INVITADOS: aquí se hace dinámica la invitación
   ----------------------------------------------------------------
   Cada invitado (persona, pareja o familia) recibe SU PROPIO LINK:
        https://SU-USUARIO.github.io/?i=CODIGO
   Al abrirlo, la invitación muestra su nombre en el sobre, en el saludo,
   en el formulario y en la despedida, con sus pases reservados, y su
   confirmación llega con su nombre a Google Sheets.

   CAMPOS:
     codigo  → lo que va al final del link (único, sin espacios ni tildes)
     nombre  → cómo aparece en la invitación y en el Excel
     pases   → cuántas personas pueden asistir con esa invitación
     mensaje → (opcional) una dedicatoria especial solo para ese invitado

   CÓMO AGREGAR INVITADOS (2 formas):
     A) Copia una línea de abajo, pégala debajo, cambia los datos y guarda.
     B) Más fácil: abre links.html → "Agregar invitados". Escribes los
        nombres y te genera las líneas con códigos listos para pegar aquí.

   ⚠️ Cada línea termina en coma.  ⚠️ No repitas códigos.
   ⚠️ Este archivo es público: no pongas teléfonos ni datos privados.
   ================================================================ */

window.INVITADOS = [

  // ----- INVITADOS DE ANTHONY -----
  { codigo: "98e8j", nombre: "Papá, Mamá y Michael", pases: 3 },
  { codigo: "jkkc3", nombre: "Katy, Kevin y Thiago", pases: 3 },
  { codigo: "c4v5n", nombre: "Mónica Hernández", pases: 1 },
  { codigo: "83vsm", nombre: "Sr. Galo Cárdenas y Sra. Rosa Tuza", pases: 2 },
  { codigo: "ehcmq", nombre: "Sr. Wladimir Cárdenas y Sra.", pases: 2 },
  { codigo: "sbna4", nombre: "Sr. Darwin Cárdenas y Sra. Tania Cabezas", pases: 2 },
  { codigo: "tn9ez", nombre: "Josué Rodríguez y Valeria Heredia", pases: 2 },
  { codigo: "588vw", nombre: "Tomás Tulcán", pases: 1 },
  { codigo: "udv7k", nombre: "Mateo Brito", pases: 1 },
  { codigo: "dr572", nombre: "Sr. Ken Constante y Sra.", pases: 2 },
  { codigo: "zmx3w", nombre: "Johana Aldas", pases: 1 },
  { codigo: "7svvk", nombre: "Hilda Tusa", pases: 1 },
  { codigo: "pca6p", nombre: "Sr. Marcelo Rodríguez y Sra. Elena Granja", pases: 2 },
  { codigo: "dj7mx", nombre: "Fabián Garrido y Sra.", pases: 2 },
  { codigo: "c4sd9", nombre: "Melisa Vaca y esposo", pases: 2 },
  { codigo: "zgd2b", nombre: "Alison Pilozo y novio", pases: 2 },
  { codigo: "m9epx", nombre: "Sr. Patricio Jiménez y Sra.", pases: 2 },

  // ----- INVITADOS DE CARLITA -----
  { codigo: "ax4pz", nombre: "Familia Guamanzara Cabrera", pases: 4 },
  { codigo: "k5kak", nombre: "Familia Guamanzara Tupiza", pases: 4 },
  { codigo: "8p562", nombre: "Familia Tupiza Guaña", pases: 3 },
  { codigo: "whgbb", nombre: "Anita Rosales y esposo", pases: 2 },
  { codigo: "vwxpc", nombre: "Germán Rosales", pases: 1 },
  { codigo: "9h5fz", nombre: "Eliza Vera e hijos", pases: 3 },
  { codigo: "fshr8", nombre: "Piedad Rosales y familia", pases: 5 },
  { codigo: "d8m9k", nombre: "Alex Rosales y acompañante", pases: 2 },
  { codigo: "w3ng4", nombre: "Guadalupe Proaño y acompañantes", pases: 3 },
  { codigo: "6ptw6", nombre: "Daniel Cabrera y esposa", pases: 2 },
  { codigo: "vyup6", nombre: "Lezly Pilatuña y su novio", pases: 2 },
  { codigo: "9becg", nombre: "Sebastián Guandinango y su novia", pases: 2 },
  { codigo: "jtfzw", nombre: "Pastor Marlon y Pastora Verito", pases: 2 },

  // 👇 Agrega aquí más invitados (copia el formato de arriba)

];
