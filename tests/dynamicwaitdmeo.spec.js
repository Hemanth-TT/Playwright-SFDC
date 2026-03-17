const { test, expect, chromium } = require("@playwright/test")

test('dynamic wait', async({page}) => {

    await page.goto("https://www.saucedemo.com/");
    await page.locator("[class='input_error form_input']").nth(0).fill("standard_user");;
    await page.locator("[class='input_error form_input']").last().fill("secret_sauce");
    await page.locator("#login-button").click();

    //dynamic wait
    await page.waitForLoadState('networkidle');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForLoadState('load');


    console.log(await page.locator("[class='inventory_item_name ']").allTextContents());


    console.log(await page.locator("[class='inventory_item_name ']").nth(2).textContent());

});

test.only('login & dropdown', async({page}) =>{

    await page.goto("https://www.saucedemo.com/");
    await page.locator("[class='input_error form_input']").nth(0).fill("standard_user");;
    await page.locator("[class='input_error form_input']").last().fill("secret_sauce");
    await page.locator("#login-button").click();

   const dropdown =  page.locator("select.product_sort_container");
    
    await dropdown.selectOption("lohi");




});
