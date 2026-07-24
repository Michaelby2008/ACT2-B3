export interface Item {
    name: string;
    price: number;
}

export interface PurchaseSummary {
    subtotal: number;
    impuesto: number;
    total: number;
}