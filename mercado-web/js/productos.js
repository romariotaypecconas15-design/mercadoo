// Catálogo de productos de demostración (datos ficticios, fotos reales vía CDN de imágenes libres)
// Cada producto usa una palabra clave específica y un "lock" único para fijar siempre la misma foto real.
// Función para manejar imágenes
function img(ruta, seed = "") {

    // Si es una URL (https:// o http://)
    if (ruta.startsWith("https://") || ruta.startsWith("http://")) {
        return ruta;
    }

    // Si es una imagen local
    if (
        ruta.startsWith("img/") ||
        ruta.startsWith("./") ||
        ruta.startsWith("../")
    ) {
        return ruta;
    }

    // Si solo es una palabra (rice, banana, etc.), usa LoremFlickr
    return `https://loremflickr.com/400/400/${ruta}/all?lock=${seed}`;
}
const PRODUCTOS = {
  ofertas: [
    { id: "of1", nombre: "Arroz extra 5kg", marca: "Costa Dorada", precio: 18.90, antes: 23.50, imagen: img("https://surl.li/ghlixj"), etiqueta: "-20%" },
    { id: "of2", nombre: "Aceite vegetal 1L", marca: "Girasol", precio: 9.50, antes: 12.90, imagen: img("https://surl.li/uzyjbg"), etiqueta: "-26%" },
    { id: "of3", nombre: "Pack 6 papel higiénico", marca: "Suavelin", precio: 14.90, antes: 19.90, imagen: img("https://surl.li/jgsnhb"), etiqueta: "-25%" },
    { id: "of4", nombre: "Leche evaporada x6", marca: "Andina", precio: 16.50, antes: 21.00, imagen: img("https://surl.li/vnwmkm"), etiqueta: "-21%" },
    { id: "of5", nombre: "Detergente 3kg", marca: "Limpiluz", precio: 22.90, antes: 29.90, imagen: img("https://surl.li/hggfcm"), etiqueta: "-23%" },
    { id: "of6", nombre: "Pollo entero fresco", marca: "Granja Sol", precio: 13.90, antes: 17.90, imagen: img("https://surl.li/cgtbpz"), etiqueta: "-22%" }
  ],
  frescos: [
    { id: "fr1", nombre: "Palta fuerte kg", marca: "Valle Verde", precio: 6.90, imagen: img("https://surl.li/sjxzxp") },
    { id: "fr2", nombre: "Tomate italiano kg", marca: "Valle Verde", precio: 3.50, imagen: img("https://surl.li/bligsd") },
    { id: "fr3", nombre: "Plátano de seda kg", marca: "Selva Fruit", precio: 3.20, imagen: img("https://surl.li/kwgnxb") },
    { id: "fr4", nombre: "Zanahoria kg", marca: "Valle Verde", precio: 2.40, imagen: img("https://surl.li/odqyfj") },
    { id: "fr5", nombre: "Limón kg", marca: "Norte Cítrico", precio: 4.10, imagen: img("https://surl.li/uxnvlf") },
    { id: "fr6", nombre: "Lechuga", marca: "Hortiflor", precio: 3.90, imagen: img("https://surl.li/wfetuy") }
  ],
  abarrotes: [
    { id: "ab1", nombre: "Fideos spaghetti 500g", marca: "Molinero", precio: 3.60, imagen: img("https://goo.su/7SOpUA") },
    { id: "ab2", nombre: "Atún en aceite x3", marca: "Mar Azul", precio: 12.90, imagen: img("https://goo.su/77bMH6") },
    { id: "ab3", nombre: "Azúcar rubia 1kg", marca: "Cañaveral", precio: 4.30, imagen: img("https://goo.su/ZSYuyXM") },
    { id: "ab4", nombre: "Café molido 250g", marca: "Alto Andino", precio: 15.90, imagen: img("https://goo.su/ZCX2FK") },
    { id: "ab5", nombre: "Galletas soda x6", marca: "Trigal", precio: 6.50, imagen: img("https://goo.su/q6Gm4k") },
    { id: "ab6", nombre: "Menestra de frejol 500g", marca: "Cosecha Real", precio: 5.20, imagen: img("https://n9.cl/3wo8s") }
  ],
  bebidas: [
    { id: "be1", nombre: "Agua sin gas 2.5L", marca: "Fuente Clara", precio: 3.80, imagen: img("https://tinyurl.com/264jhou7") },
    { id: "be2", nombre: "Gaseosa cola 1.5L", marca: "Chispa", precio: 6.20, imagen: img("https://tinyurl.com/26rq8yof") },
    { id: "be3", nombre: "Jugo de naranja 1L", marca: "Selva Fruit", precio: 7.90, imagen: img("https://tinyurl.com/26y3jjz9") },
    { id: "be4", nombre: "Cerveza rubia x6", marca: "Dorada", precio: 24.90, imagen: img("https://tinyurl.com/225wzoqx") },
    { id: "be5", nombre: "Té de manzanilla x20", marca: "Herbario", precio: 5.40, imagen: img("https://tinyurl.com/28cs22xn") },
    { id: "be6", nombre: "Yogurt bebible 1L", marca: "Pradera", precio: 8.60, imagen: img("https://tinyurl.com/2xu8tb2r") }
  ],
  hogar: [
    { id: "ho1", nombre: "Lavavajilla 750ml", marca: "Limpiluz", precio: 7.20, imagen: img("https://tinyurl.com/28djxkye") },
    { id: "ho2", nombre: "Bolsas de basura x20", marca: "Ecopack", precio: 8.90, imagen: img("https://tinyurl.com/237ktsh3") },
    { id: "ho3", nombre: "Esponjas x4", marca: "Brillo Hogar", precio: 4.50, imagen: img("https://tinyurl.com/2yyphx4r") },
    { id: "ho4", nombre: "Ambientador spray", marca: "Frescor", precio: 9.90, imagen: img("https://tinyurl.com/2y9tdwnx") },
    { id: "ho5", nombre: "Toallas de cocina x2", marca: "Suavelin", precio: 6.80, imagen: img("https://tinyurl.com/27t65w3p") },
    { id: "ho6", nombre: "Foco LED 9W", marca: "Luztotal", precio: 5.90, imagen: img("https://tinyurl.com/24ab2pnw") }
  ],
  ropa: [
    { id: "ro1", nombre: "Polo básico algodón", marca: "Andes Wear", precio: 24.90, imagen: img("https://tinyurl.com/28knljgx") },
    { id: "ro2", nombre: "Jean corte recto", marca: "Andes Wear", precio: 59.90, imagen: img("https://tinyurl.com/2cwrmwex") },
    { id: "ro3", nombre: "Casaca impermeable", marca: "Cumbre", precio: 89.90, imagen: img("https://tinyurl.com/27d43lo3") },
    { id: "ro4", nombre: "Zapatillas urbanas", marca: "Cumbre", precio: 99.90, imagen: img("https://tinyurl.com/2ynyppbl") },
    { id: "ro5", nombre: "Vestido casual", marca: "Andes Wear", precio: 54.90, imagen: img("https://tinyurl.com/22krng4f") },
    { id: "ro6", nombre: "Gorra de algodón", marca: "Cumbre", precio: 19.90, imagen: img("https://tinyurl.com/25ps4553") }
  ]
};
