import { userLabel } from '../helpers/observations';
import type { Page } from '@playwright/test';

export class CatalogPage {
  readonly screen;
  readonly cards;
  readonly logout;
  constructor(private readonly page: Page) {
    this.screen = page.getByTestId('screen-catalog');
    this.cards = this.screen.getByTestId(/^pizza-card-/);
    this.logout = page.getByTestId('logout-btn');
  }
  signedInUser(username: string) {
    return this.page.locator('header').filter({has:this.logout}).getByRole('button').getByText(userLabel(username)).filter({visible: true});
  }
}