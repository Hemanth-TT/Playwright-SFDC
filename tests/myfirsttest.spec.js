//const { default: test } = require("@playwright/test");


const{test, expect}=require("@playwright/test");
const { only } = require("node:test");


test('With browser contex',async({browser})=> {
    
    const context = await browser.newContext();
    const page = await context.newPage();          
    await page.goto("https://playwright.dev");
    console.log(await page.title());
    await expect(page).toHaveTitle("Fast and reliable end-to-end testing for modern web apps | Playwright");

});

test('with page context',async({page})=> {
        
    await page.goto("https://playwright.dev/docs/test-annotations");
    console.log(await page.title());
    await expect(page).toHaveTitle("Annotations | Playwright");
});



test('Web automation sauce lab',async({page})=> {

  
    await page.goto("https://www.saucedemo.com/");
        console.log(await page.title());
    await expect(page).toHaveTitle("Swag Labs");

    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("");
    await page.locator("#login-button").click();
    console.log(await page.locator("[data-test='error']").textContent());
    await expect(page.locator("[data-test='error']")).toContainText("is requred");


});

test('Web automation suce lab error', async({page})=>{

    await page.goto("https://www.saucedemo.com/");
    console.log(await page.title());
    await expect(page).toHaveTitle("Swag Labs");


   await page.locator("[class='input_error form_input']").first().fill("standard_user");
   // await page.locator("[class='input_error form_input']").nth(1).fill("standard_user");
   await page.locator("[class='input_error form_input']").last().fill("secret_sauce");
   await page.locator("#login-button").click();

   console.log(await page.locator("[class='inventory_item_name ']").nth(2).textContent());

   
   
});
test('Print all elements text', async({page})=>{
 await page.goto("https://www.saucedemo.com/");
    console.log(await page.title());
    await expect(page).toHaveTitle("Swag Labs");
   await page.locator("[class='input_error form_input']").first().fill("standard_user");
   await page.locator("[class='input_error form_input']").last().fill("secret_sauce");
   await page.locator("#login-button").click();
   console.log(await page.locator("[class='inventory_item_name ']").allTextContents());

});
