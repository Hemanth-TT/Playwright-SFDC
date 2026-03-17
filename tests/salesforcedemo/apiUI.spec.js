const {test,expect, chromium} = require("@playwright/test");
const fs =require('fs');
const path =require('path');

test('SFDC-via API +  UI', async({request})=>{



    const loginUrl = 'https://login.salesforce.com/services/oauth2/token';
    
    const grantType = "password";
    const user_name = process.env.salesforce_username;
    const pass = process.env.salesforce_password;
    const clientId = process.env.consumer_key;
    const clientsecret = process.env.consumer_secret;

   const loginResponse = await request.post(loginUrl,{
       headers: {
    'Content-Type': 'application/x-www-form-urlencoded'
  },

  form: {
    grant_type: grantType,
    username: user_name,
    password: pass,
    client_id: clientId,
    client_secret: clientsecret
  } 

});

  
   
    console.log('Login response is: ', (await (loginResponse).body()).toString());
    


    const loginBody = await loginResponse.json();
    const accessToken = loginBody.access_token;
    const instanceUrl = loginBody.instance_url;

 
    console.log('Access token is: ', accessToken);

    console.log('Instance URL is: ', instanceUrl);
 
  //Step 2: Create account via api
  const accountUrl = instanceUrl+"/services/data/v66.0/sobjects/Account/";
  const accountname = "API Rock"+ Date.now();
  const accountPayload = 
  {
    Name:  `${accountname}`,
    Rating : "cold",
    BillingStreet : "20 base street"
  };

   const accountCreationResponse = await request.post(accountUrl, {

    headers :{
      "Content-Type" : "application/json",
      "Authorization" :  `Bearer ${accessToken}`
   },

    data : accountPayload

 });

  console.log("Account response:", accountCreationResponse.status().toString());

  const accountRecordId = await accountCreationResponse.json();
  console.log("Account created:", accountRecordId);

  const accountIdvalue = accountRecordId.id;
  console.log("acc id :", accountIdvalue)

// Ui Script starts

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
      await page.locator("#username").fill(user_name);
      await page.locator("#password").fill("Charlie@10");
      await page.locator("#Login").click();
  

    //Contacts Tab
    const ContactTab = page.locator("[data-id='Contact']");
    await ContactTab.click();

    //Contacts popup
    const newcontact =page.locator("[name='NewContact']");
    await newcontact.click();

    //Contact Name
    const firstname ="tens";
    const lastname = "Head2"+ Date.now();
    await page.locator("[name='firstName']").fill(firstname);
    await page.locator("[name='lastName']").fill(lastname);
   

     //AccountName
    const accountField = page.locator("input[placeholder='Search Accounts...']");
    await accountField.click();
    await accountField.pressSequentially(accountname);
    // wait for dropdown option
  
    const accountOption = page.locator(`//lightning-base-combobox-item[@data-value='${accountIdvalue}']`);
    await accountOption.waitFor();
    await accountOption.click();
    
    //mailing country
    const country = "Italy";
    const countryDropdown = page.getByRole('combobox', { name: 'Mailing Country' });
    await countryDropdown.click();

    const countryOption = page.getByRole('option', { name: country, exact: true });
    await expect(countryOption).toBeVisible();
    await countryOption.click();
   
    
    //Save
    const saveBtn = page.locator("[name='SaveEdit']");
    await saveBtn.click();

    //Assert the contact

    const successToast = page.locator("span.toastMessage");
    await expect(successToast).toContainText("was created");

    const contactHeader = page.locator(`//h1//lightning-formatted-name[contains(text(),'${firstname} ${lastname}')]`);
    await expect(contactHeader).toBeVisible();

    // const contactNameElement = page.locator(`//lightning-formatted-text[text()='${firstname} ${lastname}']`);
    // await contactNameElement.waitFor();
    // await expect(contactNameElement).toBeVisible();
    console.log("contacts saved and name is : ", await contactHeader.textContent());



});
