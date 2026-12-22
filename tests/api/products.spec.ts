import {test, expect} from '@playwright/test';

interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
}

interface ProductsResponse {
    status: string;
    data: Product[];
}

interface Quantity {
    ProductId: number;
    quantity: number;
    limitPerUser: number | null;
}

interface QuantityResponse {
    status: string;
    data: Quantity[];
}

test.describe('Products & Inventory API', () => {
    test('should search products and return matching items', async ({request}) =>{
        const query = 'Apple Juice';
        const response = await request.get('/rest/products/search', {
            params: {q: query},
        });
        expect(response.status()).toBe(200);

        const body: ProductsResponse = await response.json();
        expect(body.status).toBe('success');
        expect(body.data.length).toBeGreaterThan(0);

        const hasItem = body.data.some((product) => product.name.includes(query));
        expect(hasItem).toBe(true);
    })

    test('should return empty list for non-existent product', async ({request}) =>{
        const response = await request.get('/rest/products/search',{
            params: {q: 'This Product does not exist'},
        });
        expect(response.status()).toBe(200);

        const body: ProductsResponse = await response.json();
        expect(body.status).toBe('success');
        expect(body.data).toHaveLength(0);
    })

    test('should return inventory quantities with valid structure', async ({request}) => {
        const response = await request.get('/api/Quantitys');
        expect(response.status()).toBe(200);
        const body: QuantityResponse = await response.json();
        expect(body.status).toBe('success');
        expect(body.data.length).toBeGreaterThan(0);

        const firstItem = body.data[0];
        expect(typeof firstItem.ProductId).toBe('number');
        expect(typeof firstItem.quantity).toBe('number');
    })

})