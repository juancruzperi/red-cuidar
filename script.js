'use strict';
// Mejora progresiva: la estructura y los contenidos no dependen de JavaScript.
const respirar = document.querySelector('#respirar');
const modulo = document.querySelector('.pasos-respiracion');
const fase = document.querySelector('#fase');
let temporizador = null;
let ciclos = 0;
function detenerRespiracion(texto = 'Inhalá y exhalá suavemente') {
  clearTimeout(temporizador);
  temporizador = null;
  delete modulo.dataset.fase;
  fase.textContent = texto;
  respirar.textContent = 'Comenzar ejercicio ▷';
}
function guiar(etapa) {
  modulo.dataset.fase = etapa;
  fase.textContent = etapa === 'inhalar' ? 'Inhalá suavemente' : 'Exhalá suavemente';
  temporizador = setTimeout(() => {
    if (etapa === 'inhalar') guiar('exhalar');
    else if (++ciclos < 5) guiar('inhalar');
    else detenerRespiracion('Terminamos. Volvé a tu ritmo natural.');
  }, 4000);
}
respirar.hidden = false;
respirar.addEventListener('click', () => {
  if (temporizador !== null) { detenerRespiracion(); return; }
  ciclos = 0;
  respirar.textContent = 'Detener ejercicio ■';
  guiar('inhalar');
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && temporizador !== null) detenerRespiracion();
});
const controles = document.querySelector('#controles');
const buscar = document.querySelector('#buscar');
const filtros = [...document.querySelectorAll('[data-filtro]')];
const tarjetas = [...document.querySelectorAll('.tarjeta-recurso')];
const sinResultados = document.querySelector('#sin-resultados');
const resultados = document.querySelector('#resultados');
let categoria = 'todos';
const normalizar = texto => texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
function filtrar() {
  const consulta = normalizar(buscar.value);
  let cantidad = 0;
  tarjetas.forEach(tarjeta => {
    const coincide = (categoria === 'todos' || tarjeta.dataset.categoria === categoria) && normalizar(tarjeta.textContent).includes(consulta);
    tarjeta.hidden = !coincide;
    if (coincide) cantidad++;
  });
  sinResultados.hidden = cantidad !== 0;
  resultados.textContent = `${cantidad} ${cantidad === 1 ? 'recurso encontrado' : 'recursos encontrados'}`;
}
controles.hidden = false;
buscar.addEventListener('input', filtrar);
filtros.forEach(boton => boton.addEventListener('click', () => {
  categoria = boton.dataset.filtro;
  filtros.forEach(filtro => filtro.setAttribute('aria-pressed', String(filtro === boton)));
  filtrar();
}));
