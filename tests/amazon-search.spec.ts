import { test, expect } from '@fixtures/test-fixtures';
import { searchData } from '@data/testData';

test.describe('Amazon - iPhone search flow', () => {
  test('search iPhone, verify results, open product and verify details', async ({
    homePage,
    searchResultsPage,
    productDetailPage,
  }) => {
    await test.step('Launch Amazon', async () => {
      await homePage.open();
      expect(await homePage.isLoaded()).toBeTruthy();
      expect(await homePage.getTitle()).toMatch(/amazon/i);
    });

    await test.step(`Search for "${searchData.product}"`, async () => {
      await homePage.searchFor(searchData.product);
    });

    let selectedTitle = '';

    await test.step('Verify search results', async () => {
      await searchResultsPage.waitForResults();
      expect(await searchResultsPage.getResultCount()).toBeGreaterThan(0);

      const titles = await searchResultsPage.getResultTitles();
      const matches = titles.filter((t) => /iphone/i.test(t));
      expect(matches.length, 'At least one result should mention iPhone').toBeGreaterThan(0);
    });

    await test.step('Select an iPhone product', async () => {
      selectedTitle = await searchResultsPage.selectProductContaining(searchData.product);
    });

    await test.step('Verify product details', async () => {
      const detailTitle = await productDetailPage.getProductTitle();
      expect(detailTitle).toMatch(/iphone/i);
      expect(selectedTitle.length).toBeGreaterThan(0);
      expect(await productDetailPage.isPriceDisplayed()).toBeTruthy();
    });
  });
});
