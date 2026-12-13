import { test, expect } from "../fixtures/test";
import { users } from "./data/users";

test.describe("Sauce Labs About Page", () => {
  test("sauceLab", async ({ loginPage, sauceLabsPage }) => {
    // 1. Navigate to https://www.saucedemo.com/.
    await loginPage.goto();

    // 2. Use valid credentials to sign in as the standard user.
    await loginPage.login(users.standard.username, users.standard.password);

    // 3. Click Open Menu from the upper-left side.
    await sauceLabsPage.openMenu();

    // 4. Click About.
    await sauceLabsPage.clickAbout();

    // 5. Verify the text "Verify AI-generated code at the pace it's written." exists.
    await expect(sauceLabsPage.aiGeneratedCodeText).toBeVisible();
  });
});
