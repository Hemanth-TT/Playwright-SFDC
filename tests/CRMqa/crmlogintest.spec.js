const { test,expect } = require("@playwright/test")


test.only('Login valid', async({page})=>{


    await page.goto("https://crmqa.ptw.com/")
    await page.locator("input#username").fill("hemanth.rajagopal@ptw.com");
   // await page.pause();
    await page.locator("input#loginButton").click();
    console.log(await page.getByText('Failed to authenticate.'));
    await page.locator("#password").fill("P@ssw0rd");
     await page.locator("#loginButton").click();
    await page.waitForURL("https://crmqa.ptw.com/dashboard", {timeout:120000});
    console.log(await page.getByTitle("CRM"));


    await page.getByText('Opportunities', { exact: true }).click();

    await page.getByText("Add Opportunity").click();
     
    





});