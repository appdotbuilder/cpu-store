import { type Product } from '../schema';

export async function getProductById(productId: number): Promise<Product | null> {
    // This is a placeholder declaration! Real code should be implemented here.
    // The goal of this handler is fetching a single product by its ID
    // for detailed product view. Should return null if product not found.
    return Promise.resolve({
        id: productId,
        name: 'Sample CPU',
        price: 299.99,
        photo_url: 'https://example.com/cpu.jpg',
        description: 'High-performance CPU with advanced features',
        is_active: true,
        created_at: new Date()
    } as Product);
}