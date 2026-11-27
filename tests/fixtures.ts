import { test as base, expect } from '@playwright/test';
import { TicketListPage } from './pages/ticket-list.page';
import { TicketsApi } from './api/tickets.api';

type TestFixtures = {
  ticketListPage: TicketListPage;
  ticketsApi: TicketsApi;
};

export const test = base.extend<TestFixtures>({
  ticketListPage: async ({ page }, use) => {
    const ticketListPage = new TicketListPage(page);
    await ticketListPage.goto();
    await use(ticketListPage);
  },
  ticketsApi: async ({ request }, use) => {
    const appUrl = process.env.TICKET_APP_URL || 'http://127.0.0.1:5000';
    const apiUrl = (process.env.TICKET_API_URL || `${appUrl}/api`).replace(/\/+$/, '');
    await use(new TicketsApi(request, apiUrl));
  },
});

export { expect };