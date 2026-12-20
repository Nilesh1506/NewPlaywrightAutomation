import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductDetailPage extends BasePage {
  private readonly productTitle: Locator;
  private readonly price: Locator;
  private readonly addToCart: Locator;

  constructor(page: Page) {
    super(page);
    this.productTitle = page.locator('#productTitle');
    this.price = page.locator('#corePrice_feature_div .a-price .a-offscreen').first();
    this.addToCart = page.locator('#add-to-cart-button');
  }

  async getProductTitle(): Promise<string> {
    return this.actions.getText(this.productTitle, 'product title');
  }

  async isPriceDisplayed(): Promise<boolean> {
    return this.actions.isVisible(this.price) || (await this.price.count()) > 0;
  }

  async isAddToCartAvailable(): Promise<boolean> {
    return this.actions.isVisible(this.addToCart);
  }
}
