const {test,expect, chromium} = require("@playwright/test");

const path =require('path');
const userDataDirectory = path.resolve(__dirname,'../sf-profile');
let page;
let context;
// //runs only once before all test in the file
// test.beforeAll()

// //runs only once after all test in the file
// test.afterAll()

// //runs before each test in the file
// test.beforeEach()

// //runs after each test in the file
// test.afterEach()

test.beforeAll(async() =>{

    context = await chromium.launchPersistentContext(userDataDirectory,{
          headless : false,
          args:['--start-maximized'],
         });
    page = await context.newPage();
    await page.goto("https://login.salesforce.com");
    await expect(page).toHaveTitle("Login | Salesforce");


    await page.locator("#username").fill(process.env.salesforce_username);
    await page.locator("#password").fill("Charlie@10");
    await page.locator("#Login").click();

    //for the first manually enter the token from your mail
    await page.waitForURL("**/lightning/**");
    await context.storageState({path : 'sf-profile/state.json'});

    });

test("Handle dropdown in SFDC", async() => {

    await page.goto("https://orgfarm-a281b21b90-dev-ed.develop.lightning.force.com/lightning/o/Account/list?filterName=__Recent");

    const newButton = page.locator("[title='New']").first();
    await newButton.waitFor();
    await newButton.click();

    const dropdownField = page.locator("//button[@aria-label='Rating']");
    await dropdownField.waitFor();
    await dropdownField.click();

    const dropdownValue = page.locator("//lightning-base-combobox-item[@data-value='Hot']");
    await dropdownValue.waitFor();
    await dropdownValue.click();

});

test("Login Test", async() => {

 //Accounts Tab
    const accountsTab = page.locator("[data-id='Account']");
    await accountsTab.click();

    //Accounts popup
    const newAccount =page.locator("a[title='New']");
    await newAccount.click();

    //Account Name
    const accName = "Bootstrap SFDC" + Date.now();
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

    const dropdownValue = page.locator
    ("//lightning-base-combobox-item[@data-value='Hot']");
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

test("Handle checkbox in SFDC", async() => {

    await page.goto("https://orgfarm-a281b21b90-dev-ed.develop.lightning.force.com/lightning/o/Case/list?filterName=__Recent");

    const newButton = page.locator("[title='New']").first();
    await newButton.waitFor();
    await newButton.click();

    const checkbox = page.locator("[class='slds-checkbox__label']");
    await checkbox.waitFor();
    await checkbox.click();     

});


test.afterAll(async () => {
    console.log("All tests are done - closing the browser");
    await context.close();
});