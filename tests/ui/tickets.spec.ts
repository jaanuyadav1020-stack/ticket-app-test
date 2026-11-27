import { test, expect } from '../fixtures';
import tickets from '../data/ui-tickets.json';

const categories = ['Hardware', 'Network', 'Access', 'Software'];
const priorities = ['Low', 'Medium', 'High'];
const statuses = ['Open', 'In Progress', 'Closed'];

test('shows the ticket page heading and table @smoke', async ({ ticketListPage }) => {
  await expect(ticketListPage.page.getByRole('heading', { name: 'Tickets' })).toBeVisible();
  await expect(ticketListPage.table).toBeVisible();
});

test('uses the Support Tickets document title', async ({ ticketListPage }) => {
  await expect(ticketListPage.page).toHaveTitle('Support Tickets');
});

test('shows all five ticket column headings', async ({ ticketListPage }) => {
  await expect(ticketListPage.table.getByRole('columnheader')).toHaveText([
    'ID', 'Title', 'Category', 'Priority', 'Status',
  ]);
});

test('renders the five seeded ticket rows', async ({ ticketListPage }) => {
  await expect(ticketListPage.rows).toHaveCount(tickets.length);
});

test('preserves the ticket ID order from the data file', async ({ ticketListPage }) => {
  const ids = await ticketListPage.rows.locator('td:first-child').allTextContents();
  expect(ids).toEqual(tickets.map(({ id }) => String(id)));
});

test('renders unique ticket IDs', async ({ ticketListPage }) => {
  const ids = await ticketListPage.rows.locator('td:first-child').allTextContents();
  expect(new Set(ids).size).toBe(ids.length);
});

test('renders five cells for every ticket row', async ({ ticketListPage }) => {
  for (let index = 0; index < tickets.length; index += 1) {
    await expect(ticketListPage.rowAt(index).getByRole('cell')).toHaveCount(5);
  }
});

test('does not render blank ticket cells', async ({ ticketListPage }) => {
  const cells = await ticketListPage.rows.getByRole('cell').allTextContents();
  expect(cells.every((cell) => cell.trim().length > 0)).toBe(true);
});

for (const [index, ticket] of tickets.entries()) {
  test(`renders ticket ${ticket.id} with its expected values`, async ({ ticketListPage }) => {
    await expect(ticketListPage.rowAt(index).getByRole('cell')).toHaveText([
      String(ticket.id),
      ticket.title,
      ticket.category,
      ticket.priority,
      ticket.status,
    ]);
  });
}

test('renders non-empty ticket titles', async ({ ticketListPage }) => {
  const titles = await ticketListPage.rows.locator('td:nth-child(2)').allTextContents();
  expect(titles.every((title) => title.trim().length > 0)).toBe(true);
});

test('renders a unique title for each ticket', async ({ ticketListPage }) => {
  const titles = await ticketListPage.rows.locator('td:nth-child(2)').allTextContents();
  expect(new Set(titles).size).toBe(titles.length);
});

test('renders a category for every ticket', async ({ ticketListPage }) => {
  const values = await ticketListPage.rows.locator('td:nth-child(3)').allTextContents();
  expect(values.every((value) => value.trim().length > 0)).toBe(true);
});

test('uses only supported ticket categories', async ({ ticketListPage }) => {
  const values = await ticketListPage.rows.locator('td:nth-child(3)').allTextContents();
  expect(values.every((value) => categories.includes(value))).toBe(true);
});

test('uses only supported priority values', async ({ ticketListPage }) => {
  const values = await ticketListPage.rows.locator('td:nth-child(4)').allTextContents();
  expect(values.every((value) => priorities.includes(value))).toBe(true);
});

test('renders a status badge for every ticket', async ({ ticketListPage }) => {
  await expect(ticketListPage.rows.locator('.badge')).toHaveCount(tickets.length);
});

test('uses only supported status values', async ({ ticketListPage }) => {
  const values = await ticketListPage.rows.locator('td:nth-child(5)').allTextContents();
  expect(values.every((value) => statuses.includes(value))).toBe(true);
});