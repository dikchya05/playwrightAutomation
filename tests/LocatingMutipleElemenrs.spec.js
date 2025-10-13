const{test, expect} = require('@playwright/test');

test('LocateMultipleELements', async({page})=>{

    await page.goto('https://demoblaze.com/index.html')
})