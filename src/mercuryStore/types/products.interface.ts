export type BadgeType = 'New' | 'Offert' | 'Popular' | 'Sold Out' | null;
export type ProducType = 'Skin Care' | 'Paquete' | 'Merch' | null;

interface Price {
    lastPrice: number;
    newPrice: number;
}

export interface Product {
    title: string;
    price: number | Price;
    image: string;
    badge: BadgeType;
    type: ProducType;
}