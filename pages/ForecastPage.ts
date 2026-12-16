import { Page, Locator, expect } from '@playwright/test';

export class ForecastPage {
  readonly page: Page;
  readonly searchTriggerButton: Locator;
  readonly searchInput: Locator;
  readonly sevenDaysTab: Locator;
  readonly extendedTab: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchTriggerButton = page.getByRole('button', { name: /Search for a location/i });
    this.searchInput = page.getByRole('combobox').or(page.getByPlaceholder(/Search/i)).first();
    // Exact sub-navigation items visible in your screenshot!
    this.sevenDaysTab = page.getByRole('link', { name: '7 Days', exact: true })
      .or(page.getByRole('button', { name: '7 Days', exact: true }))
      .first();
    this.extendedTab = page.getByRole('link', { name: 'Extended', exact: true })
      .or(page.getByRole('button', { name: 'Extended', exact: true }))
      .first();
  }

  async goto() {
    await this.page.goto('https://metservice.com');
  }

  async searchLocation(city: string, exactResultText: string) {
    await this.searchTriggerButton.click();
    await this.searchInput.fill(city);
    await this.page.getByText(exactResultText, { exact: true }).first().click();
  }

  async switchToSevenDaysForecast() {
    await this.sevenDaysTab.click();
    await expect(this.page).toHaveURL(/7-days/i, { timeout: 15000 });
  }
}
