const {test, expect} = require('@playwright/test')

test('AssertionsTest', async ({page})=>{

    //open URL
    await page.goto('https://demoblaze.com/index.html')

    //toHAve URL
    await expect(page).toHaveURL('https://demoblaze.com/index.html')

    //toHave Title
    await expect(page).toHaveTitle("STORE")


    //expect (locator).to be Visible
    const logoElement = page.locator('.navbar-brand')






    

    
    await expect(logoElement).toBeVisible()
    
})