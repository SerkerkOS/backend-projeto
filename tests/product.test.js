const request = require('supertest');
const app = require('../src/app');
const database = require('../src/database');
const Product = require('../src/models/Product');

let token;
let categoryId;
let productId;

beforeAll(async () => {
  await database.connection.sync({ force: true });
  
  await request(app).post('/v1/user').send({
    firstname: 'Test',
    surname: 'Prod',
    email: 'admin.prod@example.com',
    password: 'password123',
    confirmPassword: 'password123',
  });

  const tokenRes = await request(app).post('/v1/user/token').send({
    email: 'admin.prod@example.com',
    password: 'password123',
  });
  token = tokenRes.body.token;

  await request(app)
    .post('/v1/category')
    .set('Authorization', `Bearer ${token}`)
    .send({ name: 'Shoes', slug: 'shoes' });
  
  const searchRes = await request(app).get('/v1/category/search?fields=id');
  categoryId = searchRes.body.data[0].id;
});

afterAll(async () => {
  await database.connection.close();
});

describe('Product API', () => {
  const testProduct = {
    name: "Running Shoes",
    slug: "running-shoes-01",
    description: "Great shoes for runners.",
    price: 299.90,
    price_with_discount: 249.90,
    stock: 50,
    enabled: true,
    category_ids: [],
    options: [
      { title: "Color", type: "color", values: ["#FFFFFF", "#000000"] },
      { title: "Size", type: "text", value: ["39", "40", "41", "42"] }
    ]
  };

  it('should create a new product with categories and options', async () => {
    testProduct.category_ids = [categoryId];

    const res = await request(app)
      .post('/v1/product')
      .set('Authorization', `Bearer ${token}`)
      .send(testProduct);
    
    expect(res.statusCode).toEqual(201);
    
    const createdProduct = await Product.findOne({ where: { slug: testProduct.slug } });
    expect(createdProduct).toBeDefined();
    productId = createdProduct.id;
  });
  
  it('should get the created product by ID', async () => {
    expect(productId).toBeDefined();

    const res = await request(app).get(`/v1/product/${productId}`);
    
    expect(res.statusCode).toEqual(200);
    expect(res.body.name).toBe(testProduct.name);
    expect(res.body.options.length).toBe(2);
    expect(res.body.category_ids).toContain(categoryId);
  });

  it('should update a product and its associations', async () => {
    expect(productId).toBeDefined();

    const currentProduct = await request(app).get(`/v1/product/${productId}`);
    const firstOptionId = currentProduct.body.options[0].id;

    const updatePayload = {
      price: 289.90,
      stock: 45,
      options: [
        { id: firstOptionId, deleted: true },
        { title: "Material", type: "text", values: ["Synthetic"] }
      ]
    };

    const res = await request(app)
      .put(`/v1/product/${productId}`)
      .set('Authorization', `Bearer ${token}`)
      .send(updatePayload);

    expect(res.statusCode).toEqual(204);

    const updatedProduct = await request(app).get(`/v1/product/${productId}`);
    expect(updatedProduct.body.price).toBe(289.90);
    expect(updatedProduct.body.options.length).toBe(2);
    expect(updatedProduct.body.options.find(opt => opt.title === 'Material')).toBeDefined();
  });
});
