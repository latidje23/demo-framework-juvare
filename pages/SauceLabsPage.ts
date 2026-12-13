import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class SauceLabsPage extends BasePage {
  readonly openMenuButton: Locator;
  readonly aboutLink: Locator;
  readonly aiGeneratedCodeText: Locator;

  constructor(page: Page) {
    super(page);
    this.openMenuButton = page.getByRole("button", { name: "Open Menu" });
    this.aboutLink = page.getByRole("link", { name: "About" });
    this.aiGeneratedCodeText = page.getByText(
      "Verify AI-generated code at the pace it's written.",
      { exact: true },
    );
  }

  async openMenu(): Promise<void> {
    await this.openMenuButton.click();
  }

  async clickAbout(): Promise<void> {
    await this.aboutLink.click();
  }
} 