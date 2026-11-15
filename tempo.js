/**
 * Errores de dominio.
 * No conocen HTTP ni bases de datos: la capa de interfaces los traduce
 * a códigos de estado y la infraestructura los lanza cuando una fuente falla.
 */

export class DominioError extends Error {
  constructor(mensaje, opciones) {
    super(mensaje, opciones);
    this.name = this.constructor.name;
  }
}

export class ValidacionError extends DominioError {}

export class ProductoNoEncontrado extends DominioError {
  constructor(sku) {
    super(`No existe un producto con SKU "${sku}"`);
    this.sku = sku;
  }
}

/** Una fuente de datos (catálogo, inventario...) no respondió. */
export class FuenteNoDisponible extends DominioError {
  constructor(fuente, opciones) {
    super(`La fuente de datos "${fuente}" no está disponible`, opciones);
    this.fuente = fuente;
  }
}