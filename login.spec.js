const {test,expect} = require("playwright/test")
test.describe('Craft Music Navigation Tests', () => {
    test ('Login page existance' , async ({page}) =>{
    await page.goto("https://craft-music.dev/");
     await page.getByRole('button', { name: "Login" }).click()
     const loginTitleByText = page.getByText('Login').first();
    await expect(loginTitleByText).toBeVisible(); 
    
    })

test ("Craft Music Login Test", async  function({page}){
    await page.goto("https://craft-music.dev/login")
    await page.waitForLoadState('networkidle');
    await page.locator('[name="email"]').fill('sklahmed91@gmail.com');
    await page.locator('input[name="password"]').type('Abcd@123');
    await page.waitForLoadState('networkidle');
    await page.locator('[data-cy="login-submit-button"]').click();
    await page.waitForLoadState('networkidle');
    //await expect(page.getByRole('button', {name: 'Logout'})).toBeVisible()
    await expect(page.getByText('Logout')).toBeVisible();

    })


});


