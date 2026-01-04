export enum ProductCategory {
    CLOTHING = 'Ropa',
    SHOES = 'Calzado',
    ACCESSORIES = 'Accesorios'
}

export interface Variant {
    id: string;
    size: string;
    color: string;
    stock: number;
}

export interface Product {
    id: string;
    name: string;
    category: ProductCategory;
    price: number;
    cost: number;
    imageUrl: string;
    variants: Variant[];
}

export interface CartItem extends Product {
    selectedVariant: Variant;
    quantity: number;
}

export interface Customer {
    id: string;
    name: string;
    phone: string;
    email: string;
    points: number;
}

export interface Sale {
    id: string;
    date: string;
    total: number;
    items: number;
    status: 'completed' | 'pending' | 'refunded' | 'layaway'; // Added layaway (apartado)
    customerId?: string;
}

export interface CashMovement {
    id: string;
    type: 'in' | 'out';
    amount: number;
    description: string;
    timestamp: string;
    category: 'sale' | 'expense' | 'withdrawal' | 'opening';
}

export interface KPI {
    label: string;
    value: string;
    trend: number;
    icon: string;
}