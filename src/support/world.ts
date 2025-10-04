import { setWorldConstructor, World, IWorldOptions } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page, chromium } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

export interface CustomWorldOptions extends IWorldOptions {
  debug?: boolean;
  screenshotPath?: string;
  defaultTimeout?: number;
  retryCount?: number;
}

export class CustomWorld extends World {
  private browser!: Browser;
  public context!: BrowserContext;
  public page!: Page;
  #defaultTimeout: number;
  #retryCount: number;

  constructor(options: CustomWorldOptions) {
    super(options);
    this.#defaultTimeout = 30000;
    this.#retryCount = 3;
    this.setupCustomOptions(options);
  }

  private setupCustomOptions(options: CustomWorldOptions) {
    if (options.defaultTimeout) {
      this.#defaultTimeout = options.defaultTimeout;
    }
    if (options.retryCount) {
      this.#retryCount = options.retryCount;
    }
  }

  async init(): Promise<void> {
    for (let attempt = 1; attempt <= this.#retryCount; attempt++) {
      try {
        this.browser = await chromium.launch({
          headless: false,
          args: [
            '--start-maximized',
            '--disable-extensions',
            '--disable-popup-blocking'
          ]
        });
        this.context = await this.browser.newContext({
          viewport: { width: 1920, height: 1080 },
          acceptDownloads: true
        });
        this.page = await this.context.newPage();
        await this.setupPageTimeouts();
        break;
      } catch (error) {
        if (attempt === this.#retryCount) {
          throw new Error(`Failed to initialize browser after ${this.#retryCount} attempts: ${error}`);
        }
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
    }
  }

  private async setupPageTimeouts() {
    await this.page.setDefaultTimeout(this.#defaultTimeout);
    await this.page.setDefaultNavigationTimeout(this.#defaultTimeout);
  }

  async cleanup(): Promise<void> {
    if (this.page) await this.page.close();
    if (this.context) await this.context.close();
    if (this.browser) await this.browser.close();
  }

  async screenshot(name: string): Promise<void> {
    const screenshotDir = path.join(process.cwd(), 'reports', 'screenshots');
    const datePrefix = new Date().toISOString().split('T')[0];
    const fullPath = path.join(screenshotDir, datePrefix);

    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true });
    }

    await this.page.screenshot({
      path: path.join(fullPath, `${name}.png`),
      fullPage: true
    });
  }
}

setWorldConstructor(CustomWorld);
