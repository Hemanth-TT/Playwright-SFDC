const {test, expect, chromium}= require("@playwright/test");
const { log } = require("console");


const fs =require('fs');
const path =require('path');

 test.only("Account Creation", async()=>{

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

    //waits
    await page.waitForURL("**/lightning/**");
 

    //Accounts Tab
    const accountsTab = page.locator("[data-id='Account']");
    await accountsTab.click();

    //Accounts popup
    const newAccount =page.locator("a[title='New']");
    await newAccount.click();

    //Account Name
    const accName = "Sarch"
    const accountName = page.locator("[name='Name']");
    await accountName.waitFor();
    await accountName.fill(accName);

    
    //Account Number
    const accountNumber = page.locator("[name='AccountNumber']");
    await accountNumber.waitFor();
    await accountNumber.fill("8541256");

    //Rating dropdown value
    const dropdownField = page.locator("//button[@aria-label='Rating']");
    await dropdownField.waitFor();
    await dropdownField.click();

    const dropdownValue = page.locator("//lightning-base-combobox-item[@data-value='Hot']");
    await dropdownValue.waitFor();
    await dropdownValue.click();

     //phone
    const phonevalue= page.locator("[name='Phone']");
    await phonevalue.fill("9876543210");

    //Address (Billing)

    const billingStreet = page.locator("[name='street']");
    await billingStreet.nth(1).waitFor();
    await billingStreet.first().fill("20 Gracechruch Street");

    const billingCity = page.locator("[name='city']");
    await billingCity.first().waitFor();
    await billingCity.nth(1).fill("London");

    //Save
    const saveBtn = page.locator("[name='SaveEdit']");
    await saveBtn.click();

    //Assert the account
    const accountNameElement = page.locator("//lightning-formatted-text[text()='"+accName+"']");
    await accountNameElement.waitFor();
    expect(await accountNameElement.isVisible());
    console.log("Account saved successfully and name is: ", await accountNameElement.textContent());

});




