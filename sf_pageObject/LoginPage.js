const { expect } = require("@playwright/test");

class LoginPage{


constructor(page){
    this.page = page;

    this.username=page.locator("#username");
    this.password=page.locator("#password");
    this.loginBtn=page.locator("#Login");
    this.landingpage = page.locator("//h1[contains(@class,'sellerHomeTitle')]");
}

async logintoSalesforce(username, password){

    await this.page.goto("https://login.salesforce.com");
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginBtn.click();
    await this.page.waitForURL("**/lightning/**", {timeou :60000});
}
async assertLoginSucess(){
    await this.landingpage.waitFor();
    await expect(this.landingpage).toBeVisible();
}


}

module.exports= { LoginPage }


