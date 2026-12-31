exports.DemoPage = class DemoPage {
  constructor(page) {
    this.page = page;
    this.demo = page.locator(
      "(//a[normalize-space()='Demo'])[1]"
    );
  }

  async navigate() {
    await this.page.goto('/', {
      waitUntil: 'domcontentloaded',
      timeout: 60000,
    });
  }

  async clickDemo() {
    await this.demo.click();
  }
};