import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}
  async navigate() { await this.page.goto('https://sweetshop.netlify.app/login'); }
  async login(email: string, pass: string) {
    await this.page.fill('#exampleInputEmail1', email);
    await this.page.fill('#exampleInputPassword1', pass);
    await this.page.click('button[type="submit"]');
  }
}