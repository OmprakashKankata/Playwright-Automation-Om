const { test, expect } = require('@playwright/test');

const HEROKU_HOME_URL = 'https://restful-booker.herokuapp.com/auth';
const POSTS_API_BASE_URL = 'https://jsonplaceholder.typicode.com';


test.describe('API smoke tests', () => {
  test('Post / returns the Heroku oath token @api @smoke', async ({ request }) => {
    const response = await request.post(HEROKU_HOME_URL, {
      data: {
        username: 'admin',
        password: 'password123'
      }
    });
    const html = await response.text();
    expect(response.status()).toBe(200);
    //expect(new URL(response.url()).pathname).toBe('/products/');
 
    
    const body = await response.json();
    const token = body.token;

       const headers={
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };

    //print the token to console
    console.log(`Token: ${token}`);
    console.log(`Headers: ${JSON.stringify(headers)}`);
    
  });

  test('POST /posts creates a new record @api @smoke', async ({ request }) => {
    const payload = {
      title: 'Playwright API Test',
      body: 'This request validates API creation flow using Playwright.',
      userId: 1,
    };

    const response = await request.post(`${POSTS_API_BASE_URL}/posts`, {
      data: payload,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body).toMatchObject(payload);
    expect(body).toHaveProperty('id');
    expect(typeof body.id).toBe('number');
  });
});
