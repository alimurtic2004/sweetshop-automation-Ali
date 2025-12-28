import { Page } from '@playwright/test';

export class BasketPage {
  constructor(private page: Page) {}
  async navigate() { await this.page.goto('https://sweetshop.netlify.app/basket'); }
  async getTotal() { return await this.page.locator('h4:has-text("Total")').innerText(); }
}