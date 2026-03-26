const request = require('supertest');
const app = require('../src/app');
const database = require('../src/database');

let token;

beforeAll(async () => {
  await database.connection.sync({ force: true });
  
  await request(app)
    .post('/v1/user')
    .send({
      firstname: 'Test',
      surname: 'Admin',
      email: 'admin.cat@example.com',
      password: 'password123',
      confirmPassword: 'password123',
    });

  const res = await request(app)
    .post('/v1/user/token')
    .send({
      email: 'admin.cat@example.com',
      password: 'password123',
    });
  token = res.body.token;
});

afterAll(async () => {
  await database.connection.close();
});

describe('Category API', () => {
  let categoryId;
  const testCategory = {
    name: 'Electronics',
    slug: 'electronics',
    use_in_menu: true,
  };

  it('should create a new category and return 201', async () => {
    const res = await request(app)
      .post('/v1/category')
      .set('Authorization', `Bearer ${token}`)
      .send(testCategory);
    
    expect(res.statusCode).toEqual(201);
  });
  
  it('should return 400 when creating a category without a token', async () => {
    const res = await request(app)
      .post('/v1/category')
      .send(testCategory);
    
    expect(res.statusCode).toEqual(400);
  });
  
  it('should get a list of categories', async () => {
    const res = await request(app).get('/v1/category/search');
    
    expect(res.statusCode).toEqual(200);
    expect(res.body.data).toBeInstanceOf(Array);
    expect(res.body.data[0].name).toBe(testCategory.name);
    categoryId = res.body.data[0].id;
  });

  it('should get a category by ID', async () => {
    const res = await request(app).get(`/v1/category/${categoryId}`);

    expect(res.statusCode).toEqual(200);
    expect(res.body.slug).toBe(testCategory.slug);
  });

  it('should update a category and return 204', async () => {
    const res = await request(app)
      .put(`/v1/category/${categoryId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Electronics and Gadgets', slug: 'electronics-gadgets' });
    
    expect(res.statusCode).toEqual(204);
  });

  it('should delete a category and return 204', async () => {
    const res = await request(app)
      .delete(`/v1/category/${categoryId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toEqual(204);
  });
  
  it('should return 404 when getting a deleted category', async () => {
    const res = await request(app).get(`/v1/category/${categoryId}`);
    expect(res.statusCode).toEqual(404);
  });
});
