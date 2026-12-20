import { Page } from '@playwright/test';
import { ElementActions } from '@utils/ElementActions';
import { Logger } from '@utils/Logger';

export abstract class BasePage {
  protected readonly actions: ElementActions;

  constructor(protected readonly page: Page) {
    this.actions = new ElementActions(page);
  }

  async navigateTo(path = '/'): Promise<void> {
    Logger.info(`Navigate -> ${path}`);
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  async getTitle(): Promise<string> {
    return this.page.title();
  }

  getUrl(): string {
    return this.page.url();
  }
}
