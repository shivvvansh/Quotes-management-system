import request from 'supertest';
import app from '../src/app'; // Adjust the path as necessary to import your Express app
import { Quote } from '../src/models/Quote'; // Adjust the path as necessary to import your Quote model

describe('Quotes API', () => {
  beforeAll(async () => {
    // Setup code to run before all tests, e.g., connecting to the database
  });

  afterAll(async () => {
    // Cleanup code to run after all tests, e.g., disconnecting from the database
  });

  it('should create a new quote', async () => {
    const newQuote = {
      text: 'This is a test quote',
      author: 'Test Author',
    };

    const response = await request(app)
      .post('/api/quotes') // Adjust the endpoint as necessary
      .send(newQuote);

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
    expect(response.body.text).toBe(newQuote.text);
    expect(response.body.author).toBe(newQuote.author);
  });

  it('should fetch all quotes', async () => {
    const response = await request(app).get('/api/quotes'); // Adjust the endpoint as necessary

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  it('should update a quote', async () => {
    const quoteToUpdate = await Quote.findOne(); // Fetch a quote to update
    const updatedQuote = {
      text: 'This is an updated test quote',
      author: 'Updated Author',
    };

    const response = await request(app)
      .put(`/api/quotes/${quoteToUpdate.id}`) // Adjust the endpoint as necessary
      .send(updatedQuote);

    expect(response.status).toBe(200);
    expect(response.body.text).toBe(updatedQuote.text);
    expect(response.body.author).toBe(updatedQuote.author);
  });

  it('should delete a quote', async () => {
    const quoteToDelete = await Quote.findOne(); // Fetch a quote to delete

    const response = await request(app)
      .delete(`/api/quotes/${quoteToDelete.id}`) // Adjust the endpoint as necessary
      .send();

    expect(response.status).toBe(204);
  });
});