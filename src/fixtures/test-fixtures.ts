import { test as base } from '@playwright/test';
import { HomePage } from '@pages/HomePage';
import { SearchResultsPage } from '@pages/SearchResultsPage';
import { ProductDetailPage } from '@pages/ProductDetailPage';

type PageFixtures = {
  homePage: HomePage;
  searchResultsPage: SearchResultsPage;
  productDetailPage: ProductDetailPage;
};

/** Custom test: page objects are injected, so specs never call `new` themselves. */
export const test = base.extend<PageFixtures>({
  homePage: async ({ page }, use) => use(new HomePage(page)),
  searchResultsPage: async ({ page }, use) => use(new SearchResultsPage(page)),
  productDetailPage: async ({ page }, use) => use(new ProductDetailPage(page)),
});

export { expect } from '@playwright/test';
