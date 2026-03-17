const{test, expect, chromium}= require("@playwright/test");

const fs =require('fs');
const path = require('path');
const { LoginPage } = require("../../sf_pageObject/loginPage");
const { ContactPage } = require("../../sf_pageObject/ContactPage");

test.only("Contacts Creation in SFDC using POM", async()=>{

  const userDataDirectory = path.resolve(__dirname,'../sf-profile');

  const context =await chromium.launchPersistentContext(userDataDirectory,{
      headless : false,
      args:['--start-maximized'],
  
     });


    const page =await context.newPage();

    const loginPage = new LoginPage(page);
    await loginPage.logintoSalesforce(process.env.salesforce_username,"Charlie@10");
    //process.env.sales_password
    await loginPage.assertLoginSucess();

    const contactPage = new ContactPage(page);

    await contactPage.assertContactpage();
    const salutation="Dr";
    const firstName="Bob";
    const lastName="Builder";
    const accountName="Boat Head";
    const country="Italy";
    await contactPage.createContacts(salutation, firstName, lastName, accountName, country);
    await contactPage.assertContactCreation();

     

});