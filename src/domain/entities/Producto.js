
export class Producto{
  constructor ({sku, nombre, categoria = null, precio}){
    if(typeof sku !== 'string' || sku.trim() === ''){
      throw new ValidacionError('El SKU del producto es obligatorio');
    }
    if (typeof nombre !== 'string' || nombre.trim()=== ''){
      throw new ValidacionError('El nombre del producto es oblogaotrio');
    }
    if (typeof precio !== 'number' || Number.isNaN(precio) || precio <=0){
      throw new ValidacionError('El precio del debe ser mayor que 0')
    }
this.sku.trim();
this.nombre.trim();
this.categoria = categoria;
this.precio = precio;
Object.freeze(this);

  }
}



/** Producto del catálogo (vive en PostgreSQL). 
export class Producto {
  constructor({ sku, nombre, categoria = null, precio }) {
    if (typeof sku !== 'string' || sku.trim() === '') {
      throw new ValidacionError('El SKU del producto es obligatorio');
    }
    if (typeof nombre !== 'string' || nombre.trim() === '') {
      throw new ValidacionError('El nombre del producto es obligatorio');
    }
    if (typeof precio !== 'number' || Number.isNaN(precio) || precio < 0) {
      throw new ValidacionError('El precio debe ser un número mayor o igual a 0');
    }

    this.sku = sku.trim();
    this.nombre = nombre.trim();
    this.categoria = categoria;
    this.precio = precio;
    Object.freeze(this);
  }
}
*/