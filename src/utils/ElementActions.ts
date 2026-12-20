import { Locator, Page } from '@playwright/test';
import { Logger } from './Logger';

/**
 * Reusable, logged wrappers around common Playwright actions.
 * Page objects call these instead of raw locator methods so that
 * waiting, scrolling and logging behave consistently everywhere.
 */
export class ElementActions {
  constructor(private readonly page: Page) {}

  async click(locator: Locator, description: string, timeout = 15_000): Promise<void> {
    Logger.info(`Click -> ${description}`);
    await locator.waitFor({ state: 'visible', timeout });
    await locator.scrollIntoViewIfNeeded();
    await locator.click({ timeout });
  }

  async fill(locator: Locator, value: string, description: string, timeout = 15_000): Promise<void> {
    Logger.info(`Fill -> ${description} with "${value}"`);
    await locator.waitFor({ state: 'visible', timeout });
    await locator.fill(value, { timeout });
  }

  async getText(locator: Locator, description: string, timeout = 15_000): Promise<string> {
    await locator.waitFor({ state: 'visible', timeout });
    const text = (await locator.innerText()).trim();
    Logger.info(`Text of ${description}: "${text}"`);
    return text;
  }

  async isVisible(locator: Locator, timeout = 5_000): Promise<boolean> {
    try {
      await locator.waitFor({ state: 'visible', timeout });
      return true;
    } catch {
      return false;
    }
  }

  async pressKey(key: string, description: string): Promise<void> {
    Logger.info(`Press key -> ${key} (${description})`);
    await this.page.keyboard.press(key);
  }
}
