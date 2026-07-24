import promptSync from 'prompt-sync';
import { Item } from './interfaces/product';
import { CalculadoraImpuesto } from './services/Calculator';

const prompt = promptSync();
const items: Item[] = [];
const IVA = 12;

console.log('=== INGRESO DE PRODUCTOS ===');

while (true) {
    console.log("Al finalizar la lista de productos, se calculará el subtotal, el IVA y el total final.");
    const name = prompt('Nombre del producto (o escribe "salir" para terminar): ');
    
    if (name.toLowerCase() === 'salir' || name.trim() === '') {
        break;
    }

    const priceInput = prompt(`Precio de ${name}: Q`);
    const price = parseFloat(priceInput);

    if (isNaN(price) || price < 0) {
        console.log('Precio inválido, intenta de nuevo.');
        continue;
    }

    items.push({ name, price });
    console.log(`Producto "${name}" agregado correctamente.`);
}

if (items.length === 0) {
    console.log('No se ingresó ningún producto.');
} else {
    const summary = CalculadoraImpuesto.processPurchase(items, IVA);

    console.log('=============== RECIBO DE COMPRA ===============');
    items.forEach(item => {
        console.log(`- ${item.name}: Q${item.price.toFixed(2)}`);
    });
    console.log('------------------------------------------------');
    console.log(`Subtotal: Q${summary.subtotal.toFixed(2)}`);
    console.log(`IVA (${IVA}%): Q${summary.impuesto.toFixed(2)}`);
    console.log(`Total Final: Q${summary.total.toFixed(2)}`);
    console.log('================================================');
}