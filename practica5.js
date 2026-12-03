// Ejercicio 1
{
  const estructuraSistema = [
    { nombre: "Config", archivos: [{ nombre: "setup.ini", sizeKB: 10, fecha: "2024-03-01" }] },
    { nombre: "Logs", archivos: [{ nombre: "old_log_1.txt", sizeKB: 600, fecha: "2023-11-20" }, { nombre: "new_log_2.txt", sizeKB: 50, fecha: "2024-01-15" }] },
    { nombre: "Assets", archivos: [{ nombre: "bg_old.jpg", sizeKB: 750, fecha: "2023-05-10" }, { nombre: "icon.png", sizeKB: 20, fecha: "2024-06-01" }] }
  ];

  const archivosAntiguosGrandes = [];

  for (const carpeta of estructuraSistema) {
    for (const archivo of carpeta.archivos) {
      const anio = Number(archivo.fecha.split("-")[0]);
      if (anio < 2024 && archivo.sizeKB > 500) {
        archivosAntiguosGrandes.push(archivo.nombre);
      }
    }
  }

  console.log("Archivos anteriores a 2024 y > 500 KB:", archivosAntiguosGrandes);
}

// Ejercicio 2
{
  const cadenasConexion = [
    "dev-server-only",
    "https://prod-db-01",
    "prod-backup-server",
    "https://qa-server"
  ];

  const MAX_INTENTOS = 4;
  let cadenaValida = null;

  for (let i = 0; i < cadenasConexion.length && i < MAX_INTENTOS; i++) {
    const cadena = cadenasConexion[i];
    const noVacia = typeof cadena === "string" && cadena.trim().length > 0;
    const tieneEsquemaOEntorno = cadena.includes("https://") || cadena.includes("prod");

    if (noVacia && tieneEsquemaOEntorno) {
      cadenaValida = cadena;
      console.log(`Cadena valida encontrada en intento ${i + 1}:`, cadenaValida);
      break;
    }
  }

  if (!cadenaValida) {
    console.log("No se encontro ninguna cadena valida dentro del limite de intentos.");
  }
}

// Ejercicio 3
{
  const eventos = ["LOGIN_OK", "AUTH_FAIL", "RESOURCE_LOW", "DB_ERROR", "API_SUCCESS", "EVENT_X"];

    const agrupados = {
        Exito: [],
        Advertencia: [],
        Error: [],
        Desconocido: []
    };

  for (const evento of eventos) {
    switch (evento) {
      case "LOGIN_OK":
      case "API_SUCCESS":
        agrupados.Exito.push(evento);
        break;
      case "WARN_TIMEOUT":
      case "RESOURCE_LOW":
        agrupados.Advertencia.push(evento);
        break;
      case "AUTH_FAIL":
      case "DB_ERROR":
        agrupados.Error.push(evento);
        break;
      default:
        agrupados.Desconocido.push(evento);
        break;
    }
  }

  console.log("Eventos agrupados:", agrupados);
}

// Ejercicio 4
{
  const TOTAL_REGISTROS = 135;
  const REGISTROS_POR_PAGINA = 15;
  const MAX_PAGINAS = 10;

  let paginasGeneradas = 0;
  let registrosCubiertos = 0;
  let excedioLimite = false;

  while (registrosCubiertos < TOTAL_REGISTROS) {
    paginasGeneradas++;
    registrosCubiertos += REGISTROS_POR_PAGINA;

    if (paginasGeneradas > MAX_PAGINAS) {
      console.log(`Se excedio el limite de ${MAX_PAGINAS} paginas. Deteniendo calculo.`);
      excedioLimite = true;
      break;
    }

    console.log(`Pagina ${paginasGeneradas} calculada (${Math.min(registrosCubiertos, TOTAL_REGISTROS)}/${TOTAL_REGISTROS} registros)`);
  }

  if (!excedioLimite) {
    console.log(`Total de paginas generadas: ${paginasGeneradas}`);
  }
}

// Ejercicio 5
{
  const BLOQUE_MB = 15;
  const LIMITE_MB = 100;

  let bloquesProcesados = 0;
  let consumoMB = 0;

  while (consumoMB + BLOQUE_MB <= LIMITE_MB) {
    bloquesProcesados++;
    consumoMB += BLOQUE_MB;
    console.log(`Bloque ${bloquesProcesados} leido | Consumo actual: ${consumoMB} MB`);
  }

  console.log(`Bloques procesados antes de superar ${LIMITE_MB} MB: ${bloquesProcesados} (Consumo: ${consumoMB} MB)`);
}

// Ejercicio 6
{
  const pedidos = [
    { id: 1, estado: "PENDIENTE" },
    { id: 2, estado: "ENVIADO" },
    { id: 3, estado: "CANCELADO" },
    { id: 4, estado: "EN_PROCESO" }
  ];

  let puntosFidelidad = 0;

  for (const pedido of pedidos) {
    switch (pedido.estado) {
      case "PENDIENTE":
      case "EN_PROCESO":
        pedido.resultado = "INICIADO";
        console.log(`Pedido #${pedido.id}: ${pedido.resultado}`);
        break;
      case "ENVIADO":
        pedido.resultado = "COMPLETADO";
        puntosFidelidad += 10;
        console.log(`Pedido #${pedido.id}: ${pedido.resultado} (+10 pts fidelidad | Total: ${puntosFidelidad})`);
        break;
      case "CANCELADO":
        break;
      default:
        console.log(`Pedido #${pedido.id}: estado no reconocido (${pedido.estado})`);
        break;
    }
  }

  console.log("Estado final de pedidos:", pedidos);
}

// Ejercicio 7
{
  const usuarios = [
    { id: 1, activo: true, actividades: [{ lastMonth: false }, { lastMonth: false }] },
    { id: 2, activo: true, actividades: [{ lastMonth: true }, { lastMonth: false }] },
    { id: 3, activo: true, actividades: [{ lastMonth: false }, { lastMonth: false }] }
  ];

  bucleUsuarios: for (const usuario of usuarios) {
    for (const actividad of usuario.actividades) {
      if (actividad.lastMonth === true) {
        console.log(`Usuario #${usuario.id} tiene actividad reciente. Continua activo.`);
        continue bucleUsuarios;
      }
    }

    usuario.activo = false;
    console.log(`Usuario #${usuario.id} sin actividad en el ultimo mes -> desactivado (activo: ${usuario.activo}).`);
  }

  console.log("Lista final de usuarios:", usuarios);
}
