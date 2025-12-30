export interface Book {
    id: number;
    title: string;
    author: string;
    price: number;
    image: string;
    category: string;
    rating: number;
    description: string;
}

export interface CartItem extends Book {
    quantity: number;
}

export interface User {
    username: string;
    email: string;
}
