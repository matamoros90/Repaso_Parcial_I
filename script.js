// Utilidades simples
function limpiar() {
  var panel = document.getElementById("resultado");
  if (panel) { panel.innerHTML = ""; }
}
function titulo(txt) {
  var panel = document.getElementById("resultado");
  if (panel) { panel.innerHTML += "<h2>" + txt + "</h2>"; }
}
function linea(txt) {
  var panel = document.getElementById("resultado");
  if (panel) { panel.innerHTML += "<p>" + txt + "</p>"; }
}
function listar(arr) {
  var panel = document.getElementById("resultado");
  if (panel) {
    panel.innerHTML += "<ul>";
    for (var i = 0; i < arr.length; i++) {
      panel.innerHTML += "<li>" + arr[i] + "</li>";
    }
    panel.innerHTML += "</ul>";
  }
}

/* =========================
   1) Estación de Gasolina XYZ
   ========================= */
function ejGasolina() {
  limpiar();
  titulo("Estación de Gasolina XYZ");

  var tipo = prompt("Tipo de gasolina (A=Magna $7.00, B=Premium $7.50, C=Diésel $5.00):");
  if (tipo === null) { linea("Operación cancelada."); return; }
  tipo = tipo.trim().toUpperCase();

  var litrosTxt = prompt("Litros consumidos:");
  if (litrosTxt === null) { linea("Operación cancelada."); return; }
  var litros = parseFloat(litrosTxt);

  if (isNaN(litros) || litros <= 0) { linea("Litros inválidos."); return; }

  var precio = 0;
  if (tipo === "A") { precio = 7.00; }
  else if (tipo === "B") { precio = 7.50; }
  else if (tipo === "C") { precio = 5.00; }
  else { alert("Tipo inválido. Use A, B o C."); return; }

  var total = litros * precio;
  linea("Tipo: " + tipo);
  linea("Litros: " + litros);
  linea("Total a pagar: $" + total.toFixed(2) + " pesos");
}

/* =========================
   2) Mes / Año → nombre y días
   ========================= */
function ejMesAnio() {
  limpiar();
  titulo("Mes / Año / Días");

  var mes = parseInt(prompt("Ingresa el número del mes (1-12):"), 10);
  var anio = parseInt(prompt("Ingresa el año (ej: 2025):"), 10);

  if (isNaN(mes) || mes < 1 || mes > 12 || isNaN(anio) || anio <= 0) {
    linea("Datos inválidos.");
    return;
  }

  var nombresMeses = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  var diasPorMes = [31,28,31,30,31,30,31,31,30,31,30,31];

  // Bisiesto
  var esBisiesto = (anio % 4 === 0 && anio % 100 !== 0) || (anio % 400 === 0);
  if (mes === 2 && esBisiesto) { diasPorMes[1] = 29; }

  linea(nombresMeses[mes - 1] + " tiene " + diasPorMes[mes - 1] + " días.");
}

/* =========================
   3) Verificación para Votar
   ========================= */
function ejVotar() {
  limpiar();
  titulo("Verificación para Votar (escribe SALIR para terminar)");

  var cHue = 0, cQue = 0, cGua = 0;
  var mayHue = 0, mayQue = 0, mayGua = 0;
  var menHue = 0, menQue = 0, menGua = 0;
  var sumHue = 0, sumQue = 0, sumGua = 0;

  while (true) {
    var dep = prompt("Departamento (HUEHUETENANGO, QUETZALTENANGO, GUATEMALA) o SALIR:");
    if (dep === null) { alert("Fin del proceso."); break; }
    dep = dep.trim().toUpperCase();

    if (dep === "SALIR") { alert("Fin del proceso."); break; }

    if (dep !== "HUEHUETENANGO" && dep !== "QUETZALTENANGO" && dep !== "GUATEMALA") {
      alert("Departamento inválido.");
      continue;
    }

    var edadTxt = prompt("Edad (entero):");
    if (edadTxt === null) { continue; }
    var edad = parseInt(edadTxt, 10);
    if (isNaN(edad) || edad < 0) {
      alert("Edad inválida.");
      continue;
    }

    if (edad >= 18) { alert(dep + ": edad " + edad + " → Puede votar"); }
    else { alert(dep + ": edad " + edad + " → No puede votar"); }

    if (dep === "HUEHUETENANGO") {
      cHue++; sumHue += edad; if (edad >= 18) { mayHue++; } else { menHue++; }
    } else if (dep === "QUETZALTENANGO") {
      cQue++; sumQue += edad; if (edad >= 18) { mayQue++; } else { menQue++; }
    } else {
      cGua++; sumGua += edad; if (edad >= 18) { mayGua++; } else { menGua++; }
    }
  }

  function prom(sum, count) { return count > 0 ? (sum / count).toFixed(2) : "0.00"; }

  var promHue = prom(sumHue, cHue);
  var promQue = prom(sumQue, cQue);
  var promGua = prom(sumGua, cGua);
  var totalPersonas = cHue + cQue + cGua;
  var promGeneral = prom(sumHue + sumQue + sumGua, totalPersonas);

  var panel = document.getElementById("resultado");
  if (panel) {
    var html = "";
    html += "<ol>";
    html += "<li>Huehuetenango: " + cHue + "</li>";
    html += "<li>Quetzaltenango: " + cQue + "</li>";
    html += "<li>Guatemala: " + cGua + "</li>";
    html += "<li>Mayores en Huehuetenango: " + mayHue + "</li>";
    html += "<li>Mayores en Quetzaltenango: " + mayQue + "</li>";
    html += "<li>Mayores en Guatemala: " + mayGua + "</li>";
    html += "<li>Menores en Huehuetenango: " + menHue + "</li>";
    html += "<li>Menores en Quetzaltenango: " + menQue + "</li>";
    html += "<li>Menores en Guatemala: " + menGua + "</li>";
    html += "<li>Promedio edad Huehuetenango: " + promHue + "</li>";
    html += "<li>Promedio edad Quetzaltenango: " + promQue + "</li>";
    html += "<li>Promedio edad Guatemala: " + promGua + "</li>";
    html += "<li>Promedio general: " + promGeneral + "</li>";
    html += "</ol>";
    panel.innerHTML += html;
  }
}

/* =========================
   4) IMC
   ========================= */
function ejIMC() {
  limpiar();
  titulo("Calculadora de IMC");

  var peso = parseFloat(prompt("Peso en kg (ej: 65):"));
  var altura = parseFloat(prompt("Altura en metros (ej: 1.80):"));

  if (isNaN(peso) || peso <= 0 || isNaN(altura) || altura <= 0) {
    linea("Datos inválidos.");
    return;
  }

  var imc = peso / (altura * altura);
  var dx = "";
  if (imc < 16) { dx = "Criterio de ingreso en hospital"; }
  else if (imc >= 16 && imc < 17) { dx = "Bajo peso (infrapeso)"; }
  else if (imc >= 17 && imc < 18) { dx = "Bajo peso"; }
  else if (imc >= 18 && imc < 25) { dx = "Peso normal (saludable)"; }
  else if (imc >= 25 && imc < 30) { dx = "Sobrepeso (obesidad grado I)"; }
  else if (imc >= 30 && imc < 35) { dx = "Sobrepeso crónico (grado II)"; }
  else if (imc >= 35 && imc < 40) { dx = "Obesidad premórbida (grado III)"; }
  else { dx = "Obesidad mórbida (grado IV)"; }

  linea("IMC: " + imc.toFixed(2));
  linea("Diagnóstico: " + dx);
}

/* =========================
   5) Notas (15 cursos)
   ========================= */
function ejNotas() {
  limpiar();
  titulo("Notas de Cursos (15)");

  var c0_40 = 0, c41_70 = 0, c71_100 = 0;
  var s0_40 = 0, s41_70 = 0, s71_100 = 0;
  var totalNotas = 0, sumaTotal = 0;

  for (var i = 1; i <= 15; i++) {
    var curso = prompt("Nombre del curso #" + i + ":");
    if (curso === null) { i--; continue; }

    var notaTxt = prompt("Nota del curso (0 a 100):");
    if (notaTxt === null) { i--; continue; }
    var nota = parseFloat(notaTxt);

    if (isNaN(nota) || nota < 0 || nota > 100) {
      alert("Nota inválida. Debe ser 0 a 100.");
      i--;
      continue;
    }

    totalNotas++;
    sumaTotal += nota;

    if (nota <= 40) { c0_40++; s0_40 += nota; }
    else if (nota <= 70) { c41_70++; s41_70 += nota; }
    else { c71_100++; s71_100 += nota; }
  }

  var prom71_100 = c71_100 > 0 ? (s71_100 / c71_100).toFixed(2) : "0";
  var promTotal = totalNotas > 0 ? (sumaTotal / totalNotas).toFixed(2) : "0";

  var panel = document.getElementById("resultado");
  if (panel) {
    var html = "<ol>";
    html += "<li>Notas entre 0 y 40: " + c0_40 + "</li>";
    html += "<li>Notas entre 41 y 70: " + c41_70 + "</li>";
    html += "<li>Notas entre 71 y 100: " + c71_100 + "</li>";
    html += "<li>Suma 0-40: " + s0_40 + "</li>";
    html += "<li>Suma 41-70: " + s41_70 + "</li>";
    html += "<li>Suma 71-100: " + s71_100 + "</li>";
    html += "<li>Total de notas: " + totalNotas + "</li>";
    html += "<li>Suma total: " + sumaTotal + "</li>";
    html += "<li>Promedio 71-100: " + prom71_100 + "</li>";
    html += "<li>Promedio general: " + promTotal + "</li>";
    html += "</ol>";
    panel.innerHTML += html;
  }
}

/* =========================
   6) Vector Autos (for-in, for-of, for asc/desc)
   ========================= */
function ejVectorAutos() {
  limpiar();
  titulo("Vector estático de marcas (10)");

  var marcas = [
    "Toyota","Honda","Nissan","Mazda","Ford",
    "Chevrolet","Hyundai","Kia","Volkswagen","BMW"
  ];

  var panel = document.getElementById("resultado");

  // a) for...in
  panel.innerHTML += "<h3>a) for...in (índices y valores)</h3>";
  for (var indice in marcas) {
    panel.innerHTML += indice + " → " + marcas[indice] + "<br>";
  }

  // b) for...of
  panel.innerHTML += "<h3>b) for...of (valores)</h3>";
  for (var marca of marcas) {
    panel.innerHTML += marca + "<br>";
  }

  // c) for tradicional ascendente
  panel.innerHTML += "<h3>c) for tradicional (ascendente)</h3>";
  for (var i = 0; i < marcas.length; i++) {
    panel.innerHTML += i + " → " + marcas[i] + "<br>";
  }

  // d) for tradicional descendente
  panel.innerHTML += "<h3>d) for tradicional (descendente)</h3>";
  for (var j = marcas.length - 1; j >= 0; j--) {
    panel.innerHTML += j + " → " + marcas[j] + "<br>";
  }
}