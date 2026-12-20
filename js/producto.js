/* Cada dirección ?id=... reutiliza esta misma página de producto. */
iniciarComun();
const id = new URLSearchParams(location.search).get('id');
const producto = PRODUCTOS.find(p => p.id === id);

if (!producto) {
  document.querySelector('#not-found').hidden = false;
} else {
  document.title = producto.nombre + ' — SILENCE';
  document.querySelector('#product-content').hidden = false;
  document.querySelector('#materials').hidden = false;
  document.querySelector('#related-section').hidden = false;

  const cat = CATEGORIAS.find(c => c.id === producto.categoria);
  const regreso = 'index.html#' + cat.id;
  const breadcrumb = document.querySelector('#back-category');
  breadcrumb.href = regreso;
  breadcrumb.textContent = '← VOLVER A ' + cat.nombre;
  const regresoInferior = document.querySelector('#back-bottom');
  regresoInferior.href = regreso;
  regresoInferior.textContent = '← VOLVER A ' + cat.nombre;
  document.querySelector('#breadcrumb-name').textContent = producto.nombre;
  document.querySelector('#product-category').textContent = cat.nombre + ' / SILENCE';
  document.querySelector('#product-title').textContent = producto.nombre;
  document.querySelector('#product-price').textContent = precioMX(producto.precio);
  document.querySelector('#product-description').textContent = producto.descripcion;
  document.querySelector('#material-copy').textContent = producto.materiales || MATERIALES[cat.id];

  // La foto principal y las dos alternativas intercambian posiciones.
  const principal = document.querySelector('#main-photo');
  const miniaturas = document.querySelector('#gallery-thumbs');
  let fotoActiva = 1;
  const botonesGaleria = [2, 3].map(numero => {
    const boton = document.createElement('button');
    boton.className = 'gallery-thumb media';
    boton.type = 'button';
    boton.dataset.foto = numero;
    const img = document.createElement('img');
    boton.append(img);
    miniaturas.append(boton);
    boton.addEventListener('click', () => {
      const anterior = fotoActiva;
      fotoActiva = Number(boton.dataset.foto);
      boton.dataset.foto = anterior;
      renderizarGaleria();
      boton.focus({ preventScroll: true });
    });
    return boton;
  });
  function renderizarGaleria() {
    cargarImagen(principal, rutaFoto(producto, fotoActiva), producto.nombre + ': fotografía ' + fotoActiva);
    botonesGaleria.forEach(boton => {
      const numero = Number(boton.dataset.foto);
      boton.setAttribute('aria-label', 'Ver fotografía ' + numero + ' de ' + producto.nombre);
      cargarImagen(boton.querySelector('img'), rutaFoto(producto, numero), 'Vista ' + numero);
    });
  }
  renderizarGaleria();

  // Selección visual únicamente; no existe proceso de compra ni reserva.
  const tallas = document.querySelector('#sizes');
  TALLAS.forEach(talla => {
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.textContent = talla;
    boton.setAttribute('aria-pressed', String(talla === 25));
    boton.addEventListener('click', () => {
      tallas.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === boton)));
    });
    tallas.append(boton);
  });

  const relacionados = PRODUCTOS.filter(p => p.categoria === cat.id && p.id !== id);
  relacionados.forEach(p => document.querySelector('#related-grid').append(crearTarjeta(p, true)));
}
