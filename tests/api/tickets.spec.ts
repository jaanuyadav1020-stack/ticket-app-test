import { test, expect } from '../fixtures';
import expectedTickets from '../data/api-tickets.json';

const categories = ['Hardware', 'Network', 'Access', 'Software'];
const priorities = ['Low', 'Medium', 'High'];
const statuses = ['Open', 'In Progress', 'Closed', 'Resolved'];
const requiredFields = ['id', 'title', 'description', 'category', 'priority', 'status', 'created'];

test('GET /tickets returns HTTP 200 @smoke', async ({ ticketsApi }) => {
  const response = await ticketsApi.getAll();
  expect(response.status()).toBe(200);
});

test('GET /tickets responds with JSON', async ({ ticketsApi }) => {
  const response = await ticketsApi.getAll();
  expect(response.headers()['content-type']).toContain('application/json');
});

test('GET /tickets returns an array', async ({ ticketsApi }) => {
  const response = await ticketsApi.getAll();
  expect(Array.isArray(await response.json())).toBe(true);
});

test('GET /tickets returns the five seeded tickets', async ({ ticketsApi }) => {
  const response = await ticketsApi.getAll();
  expect(await response.json()).toHaveLength(expectedTickets.length);
});

test('GET /tickets preserves the seeded ticket ID order', async ({ ticketsApi }) => {
  const response = await ticketsApi.getAll();
  const tickets = await response.json();
  expect(tickets.map((ticket: { id: number }) => ticket.id))
    .toEqual(expectedTickets.map(({ id }) => id));
});

test('GET /tickets returns unique IDs', async ({ ticketsApi }) => {
  const response = await ticketsApi.getAll();
  const tickets = await response.json();
  const ids = tickets.map((ticket: { id: number }) => ticket.id);
  expect(new Set(ids).size).toBe(ids.length);
});

test('GET /tickets returns all required ticket fields', async ({ ticketsApi }) => {
  const response = await ticketsApi.getAll();
  const tickets = await response.json();
  for (const ticket of tickets) {
    expect(Object.keys(ticket).sort()).toEqual([...requiredFields].sort());
  }
});

test('GET /tickets returns positive integer IDs', async ({ ticketsApi }) => {
  const response = await ticketsApi.getAll();
  const tickets = await response.json();
  expect(tickets.every((ticket: { id: number }) => Number.isInteger(ticket.id) && ticket.id > 0))
    .toBe(true);
});

test('GET /tickets returns non-empty and unique titles', async ({ ticketsApi }) => {
  const response = await ticketsApi.getAll();
  const tickets = await response.json();
  const titles = tickets.map((ticket: { title: string }) => ticket.title);
  expect(titles.every((title: string) => title.trim().length > 0)).toBe(true);
  expect(new Set(titles).size).toBe(titles.length);
});

test('GET /tickets uses supported categories', async ({ ticketsApi }) => {
  const response = await ticketsApi.getAll();
  const tickets = await response.json();
  expect(tickets.every((ticket: { category: string }) => categories.includes(ticket.category)))
    .toBe(true);
});

test('GET /tickets uses supported priorities', async ({ ticketsApi }) => {
  const response = await ticketsApi.getAll();
  const tickets = await response.json();
  expect(tickets.every((ticket: { priority: string }) => priorities.includes(ticket.priority)))
    .toBe(true);
});

test('GET /tickets uses supported statuses', async ({ ticketsApi }) => {
  const response = await ticketsApi.getAll();
  const tickets = await response.json();
  expect(tickets.every((ticket: { status: string }) => statuses.includes(ticket.status)))
    .toBe(true);
});

test('GET /tickets returns ISO calendar dates', async ({ ticketsApi }) => {
  const response = await ticketsApi.getAll();
  const tickets = await response.json();
  expect(tickets.every((ticket: { created: string }) =>
    /^\d{4}-\d{2}-\d{2}$/.test(ticket.created)
    && !Number.isNaN(Date.parse(`${ticket.created}T00:00:00Z`))))
    .toBe(true);
});

test('GET /tickets/1 matches its collection record', async ({ ticketsApi }) => {
  const response = await ticketsApi.getById(1);
  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual(expectedTickets[0]);
});

test('GET /tickets/999 returns HTTP 404', async ({ ticketsApi }) => {
  const response = await ticketsApi.getById(999);
  expect(response.status()).toBe(404);
});