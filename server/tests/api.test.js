import request from 'supertest';
import { describe, test, expect } from '@jest/globals'; // if using Jest

const BASE_URL = 'http://localhost:5000';

describe('API Tests', () => {
  // Test 1: Positive - Get random dog image
  test('GET /api/dogs/random returns 200 with correct data', async () => {
    const response = await request(BASE_URL)
      .get('/api/dogs/random')
      .expect(200);

    expect(response.body).toHaveProperty('success', true);
    expect(response.body).toHaveProperty('data');
    expect(response.body.data).toHaveProperty('imageUrl');
    expect(typeof response.body.data.imageUrl).toBe('string');
  });

  // Test 2: Negative - Invalid route
  test('GET /api/dogs/invalid returns 404 with error message', async () => {
    const response = await request(BASE_URL)
      .get('/api/dogs/invalid')
      .expect(404);

    // Check the server code (index.ts or routes) for the exact error message.
    // Example: if it returns { error: 'Not found' } then:
    expect(response.body).toHaveProperty('error');
    expect(response.body.error).toBe('Not found'); // adjust as needed
  });
});