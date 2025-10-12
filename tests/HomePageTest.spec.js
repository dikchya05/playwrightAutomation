const {test, expect} = require("@playwright/test")



test('Home Page',async ({page})=>{
    await page.goto('https://demoblaze.com/index.html');
    const pageTitle=page.title();
    console.log('page title:', pageTitle);
    
    await expect(page).toHaveTitle('STORE');
    page.close();
})