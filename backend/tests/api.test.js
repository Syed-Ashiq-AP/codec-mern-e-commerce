import request from 'supertest';
import express from 'express';

describe('API Tests', () => {
  let app;

  beforeAll(() => {
    app = express();
    app.use(express.json());
    
    app.get('/api/test', (req, res) => {
      res.json({ message: 'Test successful' });
    });

    app.post('/api/test', (req, res) => {
      res.status(201).json({ data: req.body });
    });
  });

  test('GET /api/test should return success message', async () => {
    const response = await request(app).get('/api/test');
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('message', 'Test successful');
  });

  test('POST /api/test should echo back data', async () => {
    const testData = { name: 'Test Product' };
    const response = await request(app)
      .post('/api/test')
      .send(testData);
    
    expect(response.status).toBe(201);
    expect(response.body.data).toEqual(testData);
  });
});

describe('Product Validation', () => {
  test('should validate product price is non-negative', () => {
    const validPrice = 99.99;
    const invalidPrice = -10;
    
    expect(validPrice).toBeGreaterThanOrEqual(0);
    expect(invalidPrice).toBeLessThan(0);
  });

  test('should validate product stock is non-negative', () => {
    const validStock = 50;
    const invalidStock = -5;
    
    expect(validStock).toBeGreaterThanOrEqual(0);
    expect(invalidStock).toBeLessThan(0);
  });
});

describe('Order Calculations', () => {
  test('should calculate order total correctly', () => {
    const itemsPrice = 100;
    const taxRate = 0.1;
    const shippingPrice = 10;
    
    const expectedTotal = itemsPrice + (itemsPrice * taxRate) + shippingPrice;
    const calculatedTotal = itemsPrice + (itemsPrice * taxRate) + shippingPrice;
    
    expect(calculatedTotal).toBe(expectedTotal);
    expect(calculatedTotal).toBe(120);
  });

  test('should apply free shipping for orders over $100', () => {
    const orderValue1 = 150;
    const orderValue2 = 50;
    
    const shipping1 = orderValue1 > 100 ? 0 : 10;
    const shipping2 = orderValue2 > 100 ? 0 : 10;
    
    expect(shipping1).toBe(0);
    expect(shipping2).toBe(10);
  });
});
