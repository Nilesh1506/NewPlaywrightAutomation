import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class SearchResultsPage extends BasePage {
  private readonly results: Locator;

  constructor(page: Page) {
    super(page);
    this.results = page.locator('div[data-component-type="s-search-result"]');
  }

  async waitForResults(): Promise<void> {
    await this.results.first().waitFor({ state: 'visible', timeout: 20_000 });
  }

  async getResultCount(): Promise<number> {
    return this.results.count();
  }

  /** Titles of the first `limit` results. */
  async getResultTitles(limit = 10): Promise<string[]> {
    const titles = await this.results.locator('h2').allInnerTexts();
    return titles.slice(0, limit).map((t) => t.trim());
  }

  /** Clicks the first result whose title contains the keyword and returns that title. */
  async selectProductContaining(keyword: string): Promise<string> {
    const product = this.results
      .filter({ has: this.page.locator('h2', { hasText: new RegExp(keyword, 'i') }) })
      .first();
    const link = product.locator('h2 a').first();
    const title = (await product.locator('h2').first().innerText()).trim();
    await this.actions.click(link, `product "${title}"`);
    return title;
  }
}
