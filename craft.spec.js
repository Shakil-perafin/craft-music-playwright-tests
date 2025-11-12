const {test,expect} = require("playwright/test")

test("Craft Music Homepage Loads properly", async ({page}) => {
    await page.goto('https://craft-music.dev/');
    await page.waitForTimeout (2000)
    await expect(page).toHaveTitle(/Craft Music/);
    await page.waitForTimeout (2000)
    await expext(page.getByText(/Journey/)).toBeVisible;
    await page.screenshot({ path: 'homepage.png', fullpage: true}); await page.waitForTimeout (2000);

});





