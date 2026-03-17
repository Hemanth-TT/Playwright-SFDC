const{test,chromium}=require("@playwright/test");

const fs =require('fs');
const path = require('path');
const { LoginPage } = require("../../sf_pageObject/loginPage");
const { OpportunitiesPage } = require("../../sf_pageObject/OpportunitiesPage");

test("SFDC Opps creations with POM", async()=> {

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
    const oppPage = new OpportunitiesPage(page);
    await oppPage.assertOppPage();
    await oppPage.createOpp("Raw 6","Boot Account","03/19/2026","Qualification");
    await oppPage.assertOppsCreation();


});

test("SFDC Opps creations with POM1", async()=> {

const userDataDirectory = path.resolve(__dirname,'../sf-profile');

  const context =await chromium.launchPersistentContext(userDataDirectory,{
      headless : false,
      args:['--start-maximized'],
  
     });


    const page =await context.newPage();

    const loginPage = new LoginPage(page);
    await loginPage.logintoSalesforce(process.env.salesforce_username,process.env.sales_password);
    //process.env.sales_password
    await loginPage.assertLoginSucess();
    const oppPage = new OpportunitiesPage(page);
    await oppPage.assertOppPage();
    await oppPage.createOpp("Raw 7","Boot Account","03/19/2026","Qualification");
    await oppPage.assertOppsCreation();


});
test("SFDC Opps creations with POM2", async()=> {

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
    const oppPage = new OpportunitiesPage(page);
    await oppPage.assertOppPage();
    await oppPage.createOpp("Raw 8","Boot Account","03/19/2026","Qualification");
    await oppPage.assertOppsCreation();


});
test("SFDC Opps creations with POM3", async()=> {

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
    const oppPage = new OpportunitiesPage(page);
    await oppPage.assertOppPage();
    await oppPage.createOpp("Raw 5","Boot Account","03/19/2026","Qualification");
    await oppPage.assertOppsCreation();


});