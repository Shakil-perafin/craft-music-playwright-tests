const { test, expect } = require('@playwright/test');
test.describe('Craft Music Navigation Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://craft-music.dev/');
  });

  test('Home page loads correctly', async ({ page }) => {
    await expect(page).toHaveTitle(/Craft Music/i);
    //await expect(page.getByRole('navigation')).toBeVisible();
  });

  test('Navigate to Blog page', async ({ page }) => {
    await page.getByRole('link', { name: /Blog/i }).click();
    await expect(page).toHaveURL(/blog/);
    //await expect(page.getByText(/Read More/i)).toBeVisible();
    //await expect(page.getByRole('heading', { name: /blog/i })).toBeVisible();
  });

  test('Open Become a Teacher form', async ({ page }) => {
  
  await expect(page.getByText('Become a teacher')).toBeVisible();
  await page.getByText('Become a teacher').click();
  //await expect(page.getByText(/Teacher Application Form/i)).toBeVisible();
});

test('naviigate Find Your Teacher Page', async ({ page }) => {
  const teacherListButton = page.getByRole('button' , {name: /Find your teacher/i}); 
  await expect(teacherListButton).toBeVisible()
  await teacherListButton.click();
  await page.waitForLoadState('networkidle');
  await expect(page).toHaveURL(/started/);


});

});
