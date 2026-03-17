const{test,expect, chromium} =require("@playwright/test");

const fs =require('fs');
const path =require('path');


 test("test with newtab", async()=>{

   const userDataDirectory = path.resolve(__dirname,'../sf-profile');

   const context =await chromium.launchPersistentContext(userDataDirectory,{
    headless : false,
    args:['--start-maximized'],

   });


    const page =await context.newPage();

    await page.goto("https://login.salesforce.com");

    await expect(page).toHaveTitle("Login | Salesforce")

    await page.locator("#username").fill("hemanthursales@agentforce.com");
    await page.locator("#password").fill("Charlie@10");
    await page.locator("#Login").click();
    await page.waitForURL("**/lightning/**", {timeout:120000});

    //const elementText = page.locator('.slds-badge_lightest.slds-badge').nth(3);
   // await expect(elementText).toContainText("1 In Progress");

  
   await page.locator("[data-key='question']").click();


   const [newPage]= await Promise.all([

    context.waitForEvent('page'),
    await page.locator("//span[text()='Go to Trailhead']").click()

   ]);  


    await newPage.waitForLoadState();
    console.log(await newPage.title());
    await expect(newPage).toHaveTitle("Trailhead | The fun way to learn");

    //coming for orginal page

    console.log(await page.locator("h1").textContent());



});