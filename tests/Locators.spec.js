const{test, expect} = require('@playwright/test')

test('Locators', async({page})=>{

    await page.goto('https://demoblaze.com/index.html');
    ///click on login.button

    await page.locator('id=login2').click 

    ///provide usernmae
    // await page.locator('#loginusername').fill('dikshya')

    ///provide password
    await page.fill("input[id='loginpassword']", 'test@123')

    ///xpath

    await page.click("//button[normalize-space()='log in']")


    ///verify logout link presence

    // await page.locator('//a[normalize-space('= 'Log out')

    //verify logout link presences
    const logoutlink= await page.locator("//a[normalize-space() ='Log out')")

    

})