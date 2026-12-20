/* Index: genera los tres reels y sus controles desde productos.js. */
iniciarComun();
const catalogo = document.querySelector('#catalogo');
const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function guardarPosicion(id, valor) {
  try { sessionStorage.setItem('silence:reel:' + id, String(valor)); } catch (_) {}
}
function recuperarPosicion(id) {
  try { return Number(sessionStorage.getItem('silence:reel:' + id)) || 0; } catch (_) { return 0; }
}

CATEGORIAS.forEach(categoria => {
  const seccion = document.createElement('section');
  seccion.className = 'catalog-section section-padding';
  seccion.id = categoria.id;
  seccion.setAttribute('aria-labelledby', 'title-' + categoria.id);

  const cabecera = document.createElement('div');
  cabecera.className = 'section-heading reel-heading';
  const titulos = document.createElement('div');
  const etiqueta = document.createElement('p');
  etiqueta.className = 'eyebrow muted';
  etiqueta.textContent = 'CATÁLOGO / ' + categoria.nombre;
  const titulo = document.createElement('h2');
  titulo.id = 'title-' + categoria.id;
  titulo.textContent = categoria.nombre;
  titulos.append(etiqueta, titulo);

  const controles = document.createElement('div');
  controles.className = 'reel-controls';
  const indicacion = document.createElement('span');
  indicacion.className = 'reel-hint';
  indicacion.textContent = 'DESLIZA PARA VER MÁS';
  const anterior = document.createElement('button');
  const siguiente = document.createElement('button');
  anterior.type = siguiente.type = 'button';
  anterior.textContent = '←';
  siguiente.textContent = '→';
  anterior.setAttribute('aria-label', 'Producto anterior: ' + categoria.nombre);
  siguiente.setAttribute('aria-label', 'Producto siguiente: ' + categoria.nombre);
  controles.append(indicacion, anterior, siguiente);
  cabecera.append(titulos, controles);

  const reel = document.createElement('div');
  reel.className = 'reel';
  reel.setAttribute('aria-label', 'Productos de ' + categoria.nombre.toLowerCase());

  PRODUCTOS.filter(p => p.categoria === categoria.id).forEach(producto => {
    const tarjeta = crearTarjeta(producto);
    tarjeta.addEventListener('click', () => guardarPosicion(categoria.id, reel.scrollLeft));
    reel.append(tarjeta);
  });
  seccion.append(cabecera, reel);
  catalogo.append(seccion);

  const posicionGuardada = recuperarPosicion(categoria.id);
  function actualizarControles() {
    const maximo = reel.scrollWidth - reel.clientWidth;
    controles.hidden = maximo <= 2;
    anterior.disabled = reel.scrollLeft <= 2;
    siguiente.disabled = reel.scrollLeft >= maximo - 2;
  }
  function desplazar(direccion) {
    const tarjetas = reel.querySelectorAll('.product-card');
    if (tarjetas.length < 2) return;
    const paso = tarjetas[1].offsetLeft - tarjetas[0].offsetLeft;
    reel.scrollBy({ left: paso * direccion, behavior: reducirMovimiento ? 'instant' : 'smooth' });
  }
  anterior.addEventListener('click', () => desplazar(-1));
  siguiente.addEventListener('click', () => desplazar(1));
  reel.addEventListener('scroll', () => {
    guardarPosicion(categoria.id, reel.scrollLeft);
    actualizarControles();
  }, { passive: true });
  window.addEventListener('pagehide', () => guardarPosicion(categoria.id, reel.scrollLeft));
  window.addEventListener('resize', actualizarControles, { passive: true });
  requestAnimationFrame(() => {
    reel.scrollLeft = posicionGuardada;
    actualizarControles();
  });
});

// Si se llega desde una ficha, la sección se genera antes de desplazar.
if (location.hash) {
  requestAnimationFrame(() => {
    const destino = document.getElementById(location.hash.slice(1));
    if (destino) destino.scrollIntoView({ behavior: 'instant' });
  });
}
