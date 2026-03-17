const{test, expect, chromium}= require("@playwright/test");

const fs =require('fs');
const path = require('path');
const { LoginPage } = require("../../sf_pageObject/loginPage");
const { AccountPage } = require("../../sf_pageObject/AccountPage");
import { readExcelData } from "../../utils/excelReader";

test.only("Account Creation in SFDC using POM", async()=>{

  const userDataDirectory = path.resolve(__dirname,'../sf-profile');

  const context =await chromium.launchPersistentContext(userDataDirectory,{
      headless : false,
      args:['--start-maximized'],
  
     });

     const excelPath = path.resolve(__dirname, '../../orgtest.xlsx');
     const testData = await readExcelData(excelPath,' Accont')
     console.log(testData)
     

    const page =await context.newPage();

    const loginPage = new LoginPage(page);
    await loginPage.logintoSalesforce(process.env.salesforce_username,"Charlie@10");
    //process.env.sales_password
    await loginPage.assertLoginSucess();

    const accountPage = new AccountPage(page);
    await accountPage.assertAccountpage();

    //const Accname='Danny'+Date.now();
    //const rating='Warm';
    await accountPage.createAccount(testData[0]['AccountName'],testData[0]['Rating']);
    //await accountPage.linkParentaccount("Boathead");
    //await accountPage.addressinfo("Italy");
    await accountPage.saveAccount();

     

});