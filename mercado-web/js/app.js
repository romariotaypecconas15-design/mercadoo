// ---------- Estado del carrito ----------
let carrito = JSON.parse(localStorage.getItem("carrito_mercado_chanin") || "[]");

function guardarCarrito(){
  localStorage.setItem("carrito_mercado_chanin", JSON.stringify(carrito));
  actualizarBadge();
  renderizarCarrito();
}

function agregarAlCarrito(producto){
  const existente = carrito.find(i => i.id === producto.id);
  if(existente){
    existente.cantidad += 1;
  }else{
    carrito.push({ ...producto, cantidad: 1 });
  }
  guardarCarrito();
  abrirCarrito();
  
}

function cambiarCantidad(id, delta){
  const item = carrito.find(i => i.id === id);
  if(!item) return;
  item.cantidad += delta;
  if(item.cantidad <= 0){
    carrito = carrito.filter(i => i.id !== id);
  }
  guardarCarrito();
}

function actualizarBadge(){
  const total = carrito.reduce((acc, i) => acc + i.cantidad, 0);
  document.getElementById("contador-carrito").textContent = total;
}

function formatearSoles(valor){
  return "S/ " + valor.toFixed(2);
}

function totalCarrito(){
  return carrito.reduce((acc, i) => acc + i.precio * i.cantidad, 0);
}

function renderizarCarrito(){
  const lista = document.getElementById("lista-carrito");
  const totalEl = document.getElementById("total-carrito");

  if(carrito.length === 0){
    lista.innerHTML = `<p class="carrito-vacio">Tu carrito está vacío.</p>`;
    totalEl.textContent = formatearSoles(0);
    return;
  }

  lista.innerHTML = carrito.map(item => `
    <div class="item-carrito">
      <div class="tarjeta-imagen"><img src="${item.imagen}" alt="${item.nombre}" loading="lazy"></div>
      <div class="item-carrito-info">
        <h4>${item.nombre}</h4>
        <span>${formatearSoles(item.precio)} c/u</span>
      </div>
      <div class="item-carrito-controles">
        <button onclick="cambiarCantidad('${item.id}', -1)">−</button>
        <span>${item.cantidad}</span>
        <button onclick="cambiarCantidad('${item.id}', 1)">+</button>
      </div>
    </div>
  `).join("");

  totalEl.textContent = formatearSoles(totalCarrito());
}

// ---------- Render de productos ----------
function tarjetaProducto(p){

    const esRopa = p.categoria === "ropa";

    if(esRopa){

        return `
        <div class="tarjeta-producto">

            <div class="tarjeta-imagen">
                <img src="${p.imagen}" alt="${p.nombre}">
            </div>

            <span class="marca">${p.marca}</span>

            <h3>${p.nombre}</h3>

            <div class="tarjeta-precio-fila">
                <span class="precio">${formatearSoles(p.precio)}</span>
            </div>

            <label>Talla</label>

            <select id="talla-${p.id}">
                <option>S</option>
                <option>M</option>
                <option>L</option>
                <option>XL</option>
            </select>

            <label>Color</label>

            <select id="color-${p.id}">
                <option>Negro</option>
                <option>Blanco</option>
                <option>Azul</option>
                <option>Rojo</option>
            </select>

            <label>Cantidad</label>

            <input
                type="number"
                id="cantidad-${p.id}"
                value="1"
                min="1"
            >

            <button
                class="btn-agregar"
                onclick="agregarRopa('${p.id}')">

                Agregar al carrito

            </button>

        </div>
        `;

    }

    return `
    <div class="tarjeta-producto">

        ${p.etiqueta ? `<span class="etiqueta">${p.etiqueta}</span>` : ""}

        <div class="tarjeta-imagen">
            <img src="${p.imagen}">
        </div>

        <span class="marca">${p.marca}</span>

        <h3>${p.nombre}</h3>

        <div class="tarjeta-precio-fila">
            <span class="precio">${formatearSoles(p.precio)}</span>
        </div>

        <button
            class="btn-agregar"
            data-id="${p.id}">

            Agregar

        </button>

    </div>
    `;
}


function renderizarSeccion(idGrid, lista){
  const grid = document.getElementById(idGrid);
  if(!grid) return;
  grid.innerHTML = lista.map(tarjetaProducto).join("");
}

function todosLosProductos(){
  return Object.values(PRODUCTOS).flat();
}

function inicializarProductos(){
  renderizarSeccion("grid-ofertas", PRODUCTOS.ofertas);
  renderizarSeccion("grid-frescos", PRODUCTOS.frescos);
  renderizarSeccion("grid-abarrotes", PRODUCTOS.abarrotes);
  renderizarSeccion("grid-bebidas", PRODUCTOS.bebidas);
  renderizarSeccion("grid-hogar", PRODUCTOS.hogar);
  renderizarSeccion("grid-ropa", PRODUCTOS.ropa);
  activarBotonesAgregar();
}

function activarBotonesAgregar(){
  document.querySelectorAll(".btn-agregar").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const producto = todosLosProductos().find(p => p.id === id);
      if(producto) agregarAlCarrito(producto);
    });
  });
}

// ---------- Buscador ----------
function buscarProductos(){
  const termino = document.getElementById("input-buscar").value.trim().toLowerCase();
  if(!termino){
    document.querySelectorAll(".tarjeta-producto").forEach(t => t.style.display = "flex");
    return;
  }
  document.querySelectorAll(".tarjeta-producto").forEach(t => {
    const coincide = t.dataset.nombre.includes(termino);
    t.style.display = coincide ? "flex" : "none";
  });
  const primera = document.querySelector(".tarjeta-producto[style*='flex']");
  if(primera) primera.closest("section")?.scrollIntoView({ behavior:"smooth", block:"start" });
}

// ---------- Panel carrito ----------
function abrirCarrito(){
  document.getElementById("panel-carrito").classList.add("abierto");
  document.getElementById("fondo-oscuro").classList.add("visible");
}
function cerrarCarrito(){
  document.getElementById("panel-carrito").classList.remove("abierto");
  document.getElementById("fondo-oscuro").classList.remove("visible");
}

// ---------- Slider de banners ----------
let slideActual = 0;
let intervaloSlider = null;

function inicializarSlider(){
  const pista = document.getElementById("slider-pista");
  const slides = pista.querySelectorAll(".slide");
  const puntosCont = document.getElementById("slider-puntos");

  puntosCont.innerHTML = "";
  slides.forEach((_, i) => {
    const punto = document.createElement("button");
    punto.className = "punto" + (i === 0 ? " activo" : "");
    punto.addEventListener("click", () => irASlide(i));
    puntosCont.appendChild(punto);
  });

  function actualizar(){
    pista.style.transform = `translateX(-${slideActual * 100}%)`;
    puntosCont.querySelectorAll(".punto").forEach((p, i) => {
      p.classList.toggle("activo", i === slideActual);
    });
  }

  window.irASlide = (i) => {
    slideActual = i;
    actualizar();
    reiniciarAutoplay();
  };

  function siguiente(){
    slideActual = (slideActual + 1) % slides.length;
    actualizar();
  }
  function anterior(){
    slideActual = (slideActual - 1 + slides.length) % slides.length;
    actualizar();
  }

  document.getElementById("slider-next").addEventListener("click", () => { siguiente(); reiniciarAutoplay(); });
  document.getElementById("slider-prev").addEventListener("click", () => { anterior(); reiniciarAutoplay(); });

  function reiniciarAutoplay(){
    clearInterval(intervaloSlider);
    intervaloSlider = setInterval(siguiente, 5000);
  }
  reiniciarAutoplay();
}

// ---------- Checkout / pago ----------
function abrirModalPago(){
  if(carrito.length === 0){
    alert("Tu carrito está vacío. Agrega productos antes de pagar.");
    return;
  }
  document.getElementById("modal-pago").classList.add("abierto");
  document.getElementById("fondo-oscuro").classList.add("visible");
  irAPaso(1);
  document.getElementById("monto-pagar").textContent = formatearSoles(totalCarrito());
}
function cerrarModalPago(){
  document.getElementById("modal-pago").classList.remove("abierto");
  document.getElementById("fondo-oscuro").classList.remove("visible");
}

function irAPaso(n){
  document.querySelectorAll(".paso").forEach(p => p.classList.toggle("activo", Number(p.dataset.paso) === n));
  document.querySelectorAll(".paso-contenido").forEach(p => p.classList.toggle("activo", Number(p.dataset.pasoForm) === n));
}

function formatearNumeroTarjeta(valor){
  return valor.replace(/\D/g,"").slice(0,16).replace(/(.{4})/g,"$1 ").trim();
}
function formatearVencimiento(valor){
  let limpio = valor.replace(/\D/g,"").slice(0,4);
  if(limpio.length >= 3) return limpio.slice(0,2) + "/" + limpio.slice(2);
  return limpio;
}

function generarNumeroPedido(){
  return "MC-" + Math.floor(100000 + Math.random()*900000);
}

document.addEventListener("DOMContentLoaded", () => {
  inicializarProductos();
  actualizarBadge();
  renderizarCarrito();
  inicializarSlider();

  document.getElementById("btn-carrito").addEventListener("click", abrirCarrito);
  document.getElementById("cerrar-carrito").addEventListener("click", cerrarCarrito);
  document.getElementById("fondo-oscuro").addEventListener("click", () => {
    cerrarCarrito();
    cerrarModalPago();
  });

  document.getElementById("btn-buscar").addEventListener("click", buscarProductos);
  document.getElementById("input-buscar").addEventListener("keyup", (e) => {
    if(e.key === "Enter") buscarProductos();
    if(e.target.value.trim() === "") buscarProductos();
  });

  // Checkout
  document.getElementById("btn-ir-pagar").addEventListener("click", () => {
    cerrarCarrito();
    abrirModalPago();
  });
  document.getElementById("cerrar-modal").addEventListener("click", cerrarModalPago);

  document.getElementById("form-entrega").addEventListener("submit", (e) => {
    e.preventDefault();
    irAPaso(2);
  });

  document.querySelectorAll("[data-volver]").forEach(btn => {
    btn.addEventListener("click", () => irAPaso(Number(btn.dataset.volver)));
  });

  document.getElementById("num-tarjeta").addEventListener("input", (e) => {
    e.target.value = formatearNumeroTarjeta(e.target.value);
  });
  document.getElementById("venc-tarjeta").addEventListener("input", (e) => {
    e.target.value = formatearVencimiento(e.target.value);
  });
  document.getElementById("cvv-tarjeta").addEventListener("input", (e) => {
    e.target.value = e.target.value.replace(/\D/g,"").slice(0,3);
  });

  document.querySelectorAll("input[name='metodo']").forEach(radio => {
    radio.addEventListener("change", (e) => {
      document.getElementById("campos-tarjeta").style.display =
        e.target.value === "tarjeta" ? "flex" : "none";
      document.getElementById("campos-tarjeta").style.flexDirection = "column";
      document.getElementById("campos-tarjeta").style.gap = "14px";
    });
  });

  document.getElementById("form-pago").addEventListener("submit", (e) => {
    e.preventDefault();
    const metodo = document.querySelector("input[name='metodo']:checked").value;
    if(metodo === "tarjeta"){
      const num = document.getElementById("num-tarjeta").value.replace(/\s/g,"");
      const venc = document.getElementById("venc-tarjeta").value;
      const cvv = document.getElementById("cvv-tarjeta").value;
      if(num.length < 16 || venc.length < 5 || cvv.length < 3){
        alert("Completa correctamente los datos de la tarjeta.");
        return;
      }
    }
    document.getElementById("num-pedido").textContent = generarNumeroPedido();
    irAPaso(3);
    carrito = [];
    guardarCarrito();
  });

  document.getElementById("btn-cerrar-confirmacion").addEventListener("click", () => {
    cerrarModalPago();
  });
});
