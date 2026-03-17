const {test, chromium, expect } = require("@playwright/test");

test('check login',async({page})=>{

    await page.goto("https://qahui.ptw.com/login")
    await expect(page).toHaveTitle("Dubs HUI")
    await page.locator("[placeholder='Username']").fill("Vahith.Shetty@side.inc");
    await page.locator("[placeholder='Password']").fill("vahith.shetty");
    await page.locator("[type='submit']").click();
    await page.pause();
});

    const fs =require('fs');
    const path =require('path');
    
test("test with Same w", async()=>{
    
        //relative----sf-profile
       // ABSOLUTE----C:\Users\Hemanth.Rajagopal\Playwright Automation\sf-profile
    
       const userDataDirectory = path.resolve(__dirname,'../wui-profile');
    
    
        // Launch persistent browser
       const context =await chromium.launchPersistentContext(userDataDirectory,{
        headless : false,
        args:['--start-maximized'],
    
       });
  // IMPORTANT: Persistent context already has one page

    const page = context.pages()[0] || await context.newPage();

    await page.goto("https://qahui.ptw.com/login");

    await expect(page).toHaveTitle("Dubs HUI")
    await page.locator("[placeholder='Username']").fill("Vahith.Shetty@side.inc");
    await page.locator("[placeholder='Password']").fill("vahith.shetty");
    await page.locator("[type='submit']").click();



    await page.waitForURL("**//.ptw//**", {timeout:120000});


  









});