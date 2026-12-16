import { test, expect } from '@playwright/test';
import { ForecastPage } from '../pages/ForecastPage';

test.describe('MetService Weather Forecast Suite', () => {
  
  test('should search for a NZ city and switch to 7-day forecast', async ({ page }) => {
    const forecastPage = new ForecastPage(page);
    
    await forecastPage.goto();
    await forecastPage.searchLocation('Auckland', 'Auckland Central, Auckland');
    
    // Verify Auckland Central loaded (search bar updates to 'Auckland Central - 48 Hours')
    await expect(page.getByRole('button', { name: /Auckland Central/i })).toBeVisible({ timeout: 15000 });

    // Switch to the '7 Days' forecast tab and verify URL updates
    await forecastPage.switchToSevenDaysForecast();
  });

  test('should gracefully handle API failure using network interception', async ({ page }) => {
    await page.route('**/publicData/**', (route) => {
      route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Simulated Server Error' }),
      });
    });

    const forecastPage = new ForecastPage(page);
    await forecastPage.goto();
    
    await expect(forecastPage.searchTriggerButton).toBeVisible();
  });
});
