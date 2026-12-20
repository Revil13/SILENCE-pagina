/* Catálogo: modifica aquí los nombres, precios de muestra y textos breves.
   Las fotografías se forman automáticamente a partir de categoria e id. */
const CATEGORIAS = [
  { id: 'tenis', nombre: 'TENIS' },
  { id: 'zapatos', nombre: 'ZAPATOS' },
  { id: 'sandalias', nombre: 'SANDALIAS' }
];

const PRODUCTOS = [
  { id: 'vector-run', categoria: 'tenis', nombre: 'VECTOR RUN', precio: 1099, descripcion: 'Tenis ligero de líneas limpias para moverte con comodidad del diario al fin de semana.', materiales: 'Malla textil transpirable / Suela de goma / Plantilla acolchada / Cierre con cordones' },
  { id: 'street-form', categoria: 'tenis', nombre: 'STREET FORM', precio: 899, descripcion: 'Una silueta urbana para acompañar tu día.' },
  { id: 'daily-move', categoria: 'tenis', nombre: 'DAILY MOVE', precio: 949, descripcion: 'Comodidad y estilo para el movimiento cotidiano.' },
  { id: 'pulse-train', categoria: 'tenis', nombre: 'PULSE TRAIN', precio: 1249, descripcion: 'Una silueta dinámica para seguir tu ritmo.' },
  { id: 'classic-derby', categoria: 'zapatos', nombre: 'CLASSIC DERBY', precio: 1299, descripcion: 'Una silueta clásica y versátil.' },
  { id: 'urban-loafer', categoria: 'zapatos', nombre: 'URBAN LOAFER', precio: 1099, descripcion: 'Un diseño urbano de líneas limpias.' },
  { id: 'daily-walk', categoria: 'zapatos', nombre: 'DAILY WALK', precio: 949, descripcion: 'Para recorrer la ciudad con comodidad.' },
  { id: 'school-base', categoria: 'zapatos', nombre: 'SCHOOL BASE', precio: 799, descripcion: 'Una forma sencilla de vestir todos los días.' },
  { id: 'soft-step', categoria: 'sandalias', nombre: 'SOFT STEP', precio: 449, descripcion: 'Una sandalia de líneas suaves para el día a día.' },
  { id: 'active-sand', categoria: 'sandalias', nombre: 'ACTIVE SAND', precio: 699, descripcion: 'Un diseño abierto para moverte a tu ritmo.' },
  { id: 'basic-flip', categoria: 'sandalias', nombre: 'BASIC FLIP', precio: 299, descripcion: 'Una silueta esencial, ligera y casual.' },
  { id: 'platform-line', categoria: 'sandalias', nombre: 'PLATFORM LINE', precio: 599, descripcion: 'Una plataforma de formas definidas.' }
];

const TALLAS = [22, 23, 24, 25, 26, 27, 28, 29];
const MATERIALES = {
  tenis: 'Corte textil / Suela de goma',
  zapatos: 'Corte sintético / Suela de goma',
  sandalias: 'Corte sintético / Suela ligera'
};

function precioMX(precio) {
  return '$' + new Intl.NumberFormat('es-MX').format(precio) + ' MXN';
}

function rutaFoto(producto, numero = 1) {
  return 'assets/images/' + producto.categoria + '/' + producto.id + '-' + String(numero).padStart(2, '0') + '.webp';
}

function urlProducto(producto) {
  return 'producto.html?id=' + encodeURIComponent(producto.id);
}

/* Una imagen que falta no rompe el diseño: el contenedor muestra su
   marcador automáticamente hasta que se añade el archivo definitivo. */
function cargarImagen(img, ruta, alt, alCargar) {
  const marco = img.closest('.media');
  if (marco) marco.classList.remove('has-image');
  img.onload = () => {
    if (marco) marco.classList.add('has-image');
    if (alCargar) alCargar();
  };
  img.onerror = () => {
    if (marco) marco.classList.remove('has-image');
  };
  if (alt !== undefined) img.alt = alt;
  img.src = ruta;
  if (img.complete && img.naturalWidth > 0) img.onload();
}

function crearTarjeta(producto, relacionada = false) {
  const enlace = document.createElement('a');
  enlace.className = relacionada ? 'related-card' : 'product-card';
  enlace.href = urlProducto(producto);
  enlace.setAttribute('aria-label', 'Ver ' + producto.nombre);

  const foto = document.createElement('div');
  foto.className = 'card-image media';
  const img = document.createElement('img');
  img.loading = 'lazy';
  foto.append(img);
  cargarImagen(img, rutaFoto(producto), producto.nombre);

  const datos = document.createElement('div');
  datos.className = 'card-info';
  const nombre = document.createElement('h3');
  nombre.textContent = producto.nombre;
  const precio = document.createElement('p');
  precio.textContent = precioMX(producto.precio);
  const flecha = document.createElement('span');
  flecha.className = 'card-arrow';
  flecha.textContent = '↗';
  flecha.setAttribute('aria-hidden', 'true');
  datos.append(nombre, precio, flecha);
  enlace.append(foto, datos);
  return enlace;
}

function iniciarComun() {
  document.querySelectorAll('[data-logo]').forEach(img => {
    img.onload = () => img.parentElement.classList.add('has-logo');
    img.onerror = () => img.parentElement.classList.remove('has-logo');
    img.src = 'assets/logo/logo.svg';
    if (img.complete && img.naturalWidth > 0) img.onload();
  });
  document.querySelectorAll('[data-image]').forEach(img => {
    // La imagen de Nosotros es opcional: sólo aparece cuando se añade.
    const opcional = img.closest('.about-image');
    cargarImagen(img, img.dataset.image, img.alt, () => {
      if (opcional) opcional.hidden = false;
    });
    img.addEventListener('error', () => { if (opcional) opcional.hidden = true; });
    if (opcional) img.loading = 'eager';
  });

  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  if (!menu || !nav) return;
  const cerrar = () => {
    menu.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  };
  menu.addEventListener('click', () => {
    const abierto = menu.getAttribute('aria-expanded') === 'true';
    menu.setAttribute('aria-expanded', String(!abierto));
    nav.classList.toggle('is-open', !abierto);
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', cerrar));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      cerrar();
      menu.focus();
    }
  });
}
