
import {ProductoNoEncontrado} from '../../src/domain/errors/errores.js';

const error = new ProductoNoEncontrado("ABC123");

console.log(error.name);
console.log(error.message);
console.log(error.sku);

console.log(error instanceof Error);
console.log(error instanceof ProductoNoEncontrado);
