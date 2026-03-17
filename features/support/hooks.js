const { Before, After, AfterStep, Status } = require('@cucumber/cucumber');
const playwright = require('playwright');
const { chromium } = require('playwright');



Before(async function () {

    this.browser = await chromium.launch({ headless: false });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();

});

After(async function () {

    await this.browser.close();
    console.log("Scenerio Finsihed")

});

AfterStep(async function ({result})  {

    //this hook will be executed after all steps, and take screenshoot on step failure

    if(result.status === Status.FAILED){
       return this.page.screenshot({path :`Screenshot-failed/screenshot-failed-step-${Date.now()}.png`});
       
    }
});