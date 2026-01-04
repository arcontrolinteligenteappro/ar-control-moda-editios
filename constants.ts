import { Product, ProductCategory, Sale, KPI, Customer } from './types';

export const MOCK_PRODUCTS: Product[] = [
    {
        id: 'p1',
        name: 'Vestido Floral Verano',
        category: ProductCategory.CLOTHING,
        price: 850.00,
        cost: 400.00,
        imageUrl: 'https://picsum.photos/300/400?random=1',
        variants: [
            { id: 'v1', size: 'S', color: 'Rojo', stock: 5 },
            { id: 'v2', size: 'M', color: 'Rojo', stock: 8 },
            { id: 'v3', size: 'L', color: 'Rojo', stock: 3 },
        ]
    },
    {
        id: 'p2',
        name: 'Sneakers Urban Blancos',
        category: ProductCategory.SHOES,
        price: 1200.00,
        cost: 600.00,
        imageUrl: 'https://picsum.photos/300/400?random=2',
        variants: [
            { id: 'v4', size: '23', color: 'Blanco', stock: 2 },
            { id: 'v5', size: '24', color: 'Blanco', stock: 4 },
            { id: 'v6', size: '25', color: 'Blanco', stock: 1 },
        ]
    },
    {
        id: 'p3',
        name: 'Jeans Skinny High-Waist',
        category: ProductCategory.CLOTHING,
        price: 650.00,
        cost: 300.00,
        imageUrl: 'https://picsum.photos/300/400?random=3',
        variants: [
            { id: 'v7', size: '5', color: 'Azul', stock: 10 },
            { id: 'v8', size: '7', color: 'Azul', stock: 12 },
            { id: 'v9', size: '9', color: 'Azul', stock: 6 },
        ]
    },
    {
        id: 'p4',
        name: 'Bolso de Mano Piel',
        category: ProductCategory.ACCESSORIES,
        price: 950.00,
        cost: 450.00,
        imageUrl: 'https://picsum.photos/300/400?random=4',
        variants: [
            { id: 'v10', size: 'Unit', color: 'Negro', stock: 3 },
            { id: 'v11', size: 'Unit', color: 'Camel', stock: 2 },
        ]
    },
    {
        id: 'p5',
        name: 'Tacones Stiletto',
        category: ProductCategory.SHOES,
        price: 1400.00,
        cost: 700.00,
        imageUrl: 'https://picsum.photos/300/400?random=5',
        variants: [
            { id: 'v12', size: '23', color: 'Negro', stock: 4 },
            { id: 'v13', size: '24', color: 'Negro', stock: 5 },
        ]
    }
];

export const MOCK_CUSTOMERS: Customer[] = [
    { id: 'c1', name: 'Maria González', phone: '555-0101', email: 'maria@email.com', points: 120 },
    { id: 'c2', name: 'Laura Martinez', phone: '555-0202', email: 'laura@email.com', points: 450 },
    { id: 'c3', name: 'Ana Lopez', phone: '555-0303', email: 'ana@email.com', points: 0 },
];

export const MOCK_SALES: Sale[] = [
    { id: 's1', date: '2023-10-25', total: 2450.00, items: 3, status: 'completed', customerId: 'c1' },
    { id: 's2', date: '2023-10-25', total: 850.00, items: 1, status: 'completed' },
    { id: 's3', date: '2023-10-24', total: 3200.00, items: 4, status: 'completed', customerId: 'c2' },
    { id: 's4', date: '2023-10-24', total: 1200.00, items: 1, status: 'refunded' },
    { id: 's5', date: '2023-10-23', total: 1500.00, items: 2, status: 'layaway', customerId: 'c1' },
];

export const MOCK_KPIS: KPI[] = [
    { label: 'Ventas del Día', value: '$3,300.00', trend: 12, icon: 'DollarSign' },
    { label: 'Inventario Total', value: '345 un.', trend: -2, icon: 'Package' },
    { label: 'Nuevos Clientes', value: '5', trend: 5, icon: 'Users' },
];