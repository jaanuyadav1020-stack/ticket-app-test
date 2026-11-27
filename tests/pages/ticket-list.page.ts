import { Page, Locator } from '@playwright/test';

export class TicketListPage {
  readonly page: Page;
  readonly table: Locator;

  constructor(page: Page) {
    this.page = page;
    this.table = page.getByRole('table');
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  get rows(): Locator {
    return this.table.locator('tr:has(td)');
  }

  rowAt(index: number): Locator {
    return this.rows.nth(index);
  }

  async headers(): Promise<string[]> {
    return this.table.getByRole('columnheader').allTextContents();
  }
}