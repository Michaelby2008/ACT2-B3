import { Item, PurchaseSummary } from '../interfaces/product';

export class CalculadoraImpuesto {
    public static calculateSubtotal(items: Item[]): number {
        return items.reduce((acc, item) => acc + item.price, 0);
    }

    public static calculateTax(subtotal: number, impuesto: number = 12): number {
        return subtotal * (impuesto / 100);
    }

    public static calculateTotal(subtotal: number, impuesto: number): number {
        return subtotal + impuesto;
    }

    public static processPurchase(items: Item[], impuesto: number = 12): PurchaseSummary {
        const subtotal = this.calculateSubtotal(items);
        const montoImpuesto = this.calculateTax(subtotal, impuesto);
        const total = this.calculateTotal(subtotal, montoImpuesto);

        return { 
            subtotal, 
            impuesto: montoImpuesto, 
            total 
        };
    }
}