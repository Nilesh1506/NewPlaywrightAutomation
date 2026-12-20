import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  private readonly searchBox: Locator;
  private readonly searchButton: Locator;
  private readonly logo: Locator;

  constructor(page: Page) {
    super(page);
    this.searchBox = page.locator('#twotabsearchtextbox');
    this.searchButton = page.locator('#nav-search-submit-button');
    this.logo = page.locator('#nav-logo-sprites');
  }

  async open(): Promise<void> {
    await this.navigateTo('/');
  }

  async isLoaded(): Promise<boolean> {
    return this.actions.isVisible(this.logo, 15_000);
  }

  async searchFor(product: string): Promise<void> {
    await this.actions.fill(this.searchBox, product, 'search box');
    await this.actions.click(this.searchButton, 'search button');
  }
}
