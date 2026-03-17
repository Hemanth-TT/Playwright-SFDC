const{test,expect, chromium} =require("@playwright/test");

test("Salesforce UI interactions", async({page}) => {

    await page.goto("https://login.salesforce.com");
    await expect(page).toHaveTitle("Login | Salesforce");

    await page.locator("#username").fill("");
    await page.locator("#password").fill("");
    await page.locator("#Login").click();
    console.log(await page.locator("#error").textContent());

    await expect(page.locator("#error")).toContainText("Error: Please enter your username and password");

});

// test("SalesForce UI mutiple elemnt handle", async({page})=>{

//     await page.goto("https://login.salesforce.com");
//     await expect(page).toHaveTitle("Login | Salesforce")

//     await page.locator("#username").fill("hemanthur32.739af6e0c705@agentforce.com");
//     await page.locator("#password").fill("Charlie@10");
//     await page.locator("#Login").click();

//     //await page.pause();

//     const elementText = page.locator(".slds-badge_lightest.slds-badge");
//     await page.locator(elementText.nth(3).toContainText("1 In Progress"));


// });


const fs =require('fs');
const path =require('path');

test("test with Same browser", async()=>{

    //relative----sf-profile
   // ABSOLUTE----C:\Users\Hemanth.Rajagopal\Playwright Automation\sf-profile

   const userDataDirectory = path.resolve(__dirname,'../sf-profile');


    // Launch persistent browser
   const context =await chromium.launchPersistentContext(userDataDirectory,{
    headless : false,
    args:['--start-maximized'],

   });


     // IMPORTANT: Persistent context already has one page
    const page =await context.newPage();

    await page.goto("https://login.salesforce.com");

    await expect(page).toHaveTitle("Login | Salesforce")

    await page.locator("#username").fill("hemanthursales@agentforce.com");
    await page.locator("#password").fill("Charlie@10");
    await page.locator("#Login").click();

   //https://orgfarm-a281b21b90-dev-ed.develop.my.salesforce-setup.com/lightning/setup/SetupOneHome/home
   //for the first time manually enter the token from the mail


   await page.waitForURL("**/lightning/**", {timeout:120000});


    //const elementText = page.locator('.slds-badge_lightest.slds-badge').nth(3);
    //await expect(elementText).toContainText("1 In Progress");

});

        //


 test("test with cases checkbox", async()=>{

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
    //await page.pause();
    await page.locator("#Login").click();
    await page.waitForURL("**/lightning/**", {timeout:120000});

    //await page.waitForLoadState('networkidle');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForLoadState('load');

    const elementText = page.locator('.slds-badge_lightest.slds-badge').nth(3);
    await expect(elementText).toContainText("1 In Progress");

     await page.goto("https://orgfarm-a281b21b90-dev-ed.develop.lightning.force.com/lightning/o/Case/list?filterName=__Recent");

    const newButton= page.locator("[title='New']").first();

    await newButton.waitFor();
    await newButton.click();

   const checkbox = page.locator("[class='slds-checkbox__label']");

   await checkbox.waitFor();
   await checkbox.click();

});