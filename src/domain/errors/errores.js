/**
 * Excepciones de Dominio
 * Errores solo de dominio
 * no conocen HTTP ni bases de datos: la capa de interface los traduce
 * a codigos de estado y la infraestructura los lanza cuando una fuente falla 
 * Error
 *  DominioError
 *      Validacion Error
 *      ProductoNoEncontrado
 */

export class DominioError extends Error{
    constructor (mensaje, opciones){
        super(mensaje, opciones);
        this.name = this.constructor.name;
        }
}

export class ValidacionError extends DominioError{}

export class ProductoNoEncontrado extends DominioError{
    constructor(sku){
        super(`No existe un producto con SKU "${sku}"`);
        this.sku = sku;
    }
}

/** Una fuente de datos catalogo, inventario no respondio
 * interesante porque podria capturar mas error
 */

export class FuenteNoDisponible extends DominioError{
    constructor (fuente, opciones){
        super(`La fuente de datos "${fuente}" no esta disponible`, opciones);
        this.fuente =fuente;
    }
}