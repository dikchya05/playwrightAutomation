// const { test, expect } = require('@playwright/test');

// test('LocateMultipleELements', async({page})=>{

//     await page.goto('https://demoblaze.com/index.html')

//     // const links = await page.$$('a');

//     // for(const link of links){
//     //     const linktext= await link.textContent();
//     //     console.log(linktext)
//     // }

//     const products = await page.$$("//div[@id='tbodyid]//div//h4/a")
//     for(const product of products){
//         const productName= await textContent()
//         console.log(productName)
//     }
// })


// tests/LocatingMultipleElements.spec.js
const { test, expect } = require('@playwright/test');

test('Locating_MultipleElements', async ({ page }) => {
  await page.goto('https://demoblaze.com/index.html');

  const links = page.locator('a');
  const count = await links.count();
  console.log(`Found ${count} links`);

  for (let i = 0; i < count; i++) {
    console.log(await links.nth(i).textContent());
  }

  await expect(links).toHaveCount(count);
});

