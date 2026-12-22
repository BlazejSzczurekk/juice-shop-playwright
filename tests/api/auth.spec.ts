import {test, expect} from '@playwright/test'

interface LoginResponse {
    authentication: {
        token: string;
        bid: number;
        umail: string;
    };
}

test.describe('Authentication API', () => {
    test('should login successfully with valid credentials', async({request}) =>{
        const email = process.env.TEST_USER_EMAIL;
        const password = process.env.TEST_USER_PASSWORD;

        if(!email || !password){
            throw new Error('TEST_USER_EMAIL and TEST_USER_PASSWORD must be set in env');
        }

        const response = await request.post('/rest/user/login', {
            data: {
                email,
                password,
            },
        });

        expect(response.status()).toBe(200);
        
        const body: LoginResponse = await response.json();
        expect(body.authentication.token).toBeTruthy();
        expect(typeof body.authentication.token).toBe('string');
        expect(body.authentication.umail).toBe(email);
        expect(typeof body.authentication.bid).toBe('number');
        
    })

    test('should return 401 forbidden using invalid credentials', async({request}) =>{
        const email = process.env.TEST_USER_EMAIL ?? 'nonexistent@email.com';
        const password = 'invalidpass';

        const response = await request.post('/rest/user/login',{
            data:{
                email,
                password,
            },
        });
        expect(response.status()).toBe(401);
    })

})