import type { Locator } from '@playwright/test';

export class MarketSelector {
  constructor(private readonly scope: Locator) {}
  async selectUS() {
    await this.scope.getByTestId('market-US').click();
  }
}