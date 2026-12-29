import type { Page } from '@playwright/test';
import { MarketSelector } from '../components/MarketSelector';

export class LoginPage {
  readonly screen;
  readonly market;
  constructor(private readonly page: Page) {
    this.screen = page.getByTestId('screen-login');
    this.market = new MarketSelector(this.screen);
  }
  async open() { await this.page.goto('/', {waitUntil: 'domcontentloaded'}); }
  async submit(username: string, password: string) {
    await this.market.selectUS();
    await this.screen.getByTestId('username-desktop').fill(username);
    await this.screen.getByTestId('password-desktop').fill(password);
    await this.screen.getByTestId('login-button-desktop').click();
  }
}