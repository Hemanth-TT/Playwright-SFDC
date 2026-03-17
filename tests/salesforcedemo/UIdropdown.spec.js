    const{test, expect, chromium} = require('@playwright/test');
const { constants } = require('buffer');
    const path =require('path');


    test("test with Same browser", async() =>{ 

   const userDataDirectory = path.resolve(__dirname,'../sf-profile');

    // Launch persistent browser
   const context =await chromium.launchPersistentContext(userDataDirectory, { 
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

   await page.waitForLoadState('networkidle');
    await page.waitForURL("**/lightning/**", {timeout:120000});
    const elementText = page.locator('.slds-badge_lightest.slds-badge').nth(3);
    await expect(elementText).toContainText("1 In Progress");


    await page.goto("https://orgfarm-a281b21b90-dev-ed.develop.lightning.force.com/lightning/o/Account/list?filterName=__Recent");

    const newButton= page.locator("[title='New']").first();

    await newButton.waitFor();
    await newButton.click();

   const dropdownfield = page.locator("//button[@aria-label='Rating']");
   await dropdownfield.waitFor();
   await dropdownfield.click();

   const dropdownvalue = page.locator("//lightning-base-combobox-item[@data-value='Hot']");
   await dropdownvalue.waitFor();
   await dropdownvalue.click();

});

test("test with owner dropdown", async() =>{ 

   const userDataDirectory = path.resolve(__dirname,'../sf-profile');

    // Launch persistent browser
   const context =await chromium.launchPersistentContext(userDataDirectory, { 
    headless : false,
    args:['--start-maximized'],

   });

   test.setTimeout(180000);
     // IMPORTANT: Persistent context already has one page
    const page =await context.newPage();

    await page.goto("https://login.salesforce.com");

    await expect(page).toHaveTitle("Login | Salesforce")

    await page.locator("#username").fill("hemanthursales@agentforce.com");
    await page.locator("#password").fill("Charlie@10");
    await page.locator("#Login").click();

    await page.waitForLoadState('load');
    await page.waitForLoadState('networkidle');
    await page.waitForLoadState('domcontentloaded');
 




    await page.waitForURL("**/lightning/**", {timeout:120000});
    const elementText = page.locator('.slds-badge_lightest.slds-badge').nth(3);
    await expect(elementText).toContainText("1 In Progress");


    await page.goto("https://orgfarm-a281b21b90-dev-ed.develop.lightning.force.com/lightning/o/Account/list?");

    const newButton= page.locator("[title='New']").first();

    await newButton.waitFor();
    await newButton.click();
 

// Wait for modal to fully load (VERY IMPORTANT)
await page.waitForSelector("lightning-record-edit-form", {
    state: "visible",
    timeout: 60000
});

// Now click Ownership dropdown
const ownershipDropdown = page.locator("button[aria-label='Ownership']");

await ownershipDropdown.waitFor({
    state: "visible",
    timeout: 60000
});

await ownershipDropdown.click();

// Wait and select Subsidiary
await page.getByRole('option', { name: 'Subsidiary' }).waitFor({
    state: "visible",
    timeout: 60000
});

await page.getByRole('option', { name: 'Subsidiary' }).click();

   //const dropdownfield = page.locator("button[aria-label='Ownership']");
  //  await dropdownfield.waitFor();
  //  await dropdownfield.click();
    // await page.waitForSelector("lightning-record-edit-form");

    // await page.getByRole('button', { name: 'Ownership' }).click();

    // await page.getByRole('option', { name: 'Subsidiary' }).click();

   //const dropdownvalue = page.locator("lightning-base-combobox-item[data-value='Subsidiary']");
   //await dropdownvalue.waitFor();
   //await dropdownvalue.click();

  });




  test.only('radio button and Checkbox', async({page})=>{

    test.setTimeout(180000);
    await page.goto("https://www.techlistic.com/p/selenium-practice-form.html");

 


      const maleRadionButton = page.locator("#sex-0");
      const femaleRadionButton = page.locator("#sex-1");
      const yearOfExp =page.locator("#exp-5");


     await maleRadionButton.click();
     console.log(await maleRadionButton.isChecked())
     await expect(maleRadionButton).toBeChecked();



    await yearOfExp.click();
    console.log(await yearOfExp.isChecked())
    await expect(yearOfExp).toBeChecked();

    const proffesionalCheckbox= page.locator("#profession-0");

    await proffesionalCheckbox.click();
    console.log(await proffesionalCheckbox.isChecked());

    await expect(proffesionalCheckbox.isChecked()).toBeTruthy();

    await expect(proffesionalCheckbox.isChecked()).toBeFalsy();

  })