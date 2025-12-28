import { Page } from '@playwright/test';

export class SweetsPage {
  constructor(private page: Page) {}
  async navigate() { await this.page.goto('https://sweetshop.netlify.app/sweets'); }
  async addToBasket(itemName: string) {
    // Finds the specific sweet and clicks its add button
    await this.page.locator(`.card:has-text("${itemName}") >> text=Add to Basket`).click();
  }
}