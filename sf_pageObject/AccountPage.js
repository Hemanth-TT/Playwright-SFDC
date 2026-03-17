const {expect} = require("@playwright/test");



class AccountPage{

constructor(page){

    this.page = page;
    this.accountbtn=page.locator("//a[@title='Accounts']");
    this.accountScreen=page.locator("//h1[text()='Accounts']");
    this.newAccountbtn=page.locator("//a[@title='New']");
    this.newAccountPopUp=page.locator("//h2[text()='New Account']");
    this.AccountName=this.page.getByLabel('*Account Name', { exact: true });
    this.ratingdropdown=page.locator("//button[@aria-label='Rating']");
    this.searchParentAccount=page.getByPlaceholder('Search Accounts...', { exact: true });
    this.savebtn = page.locator("[name='SaveEdit']");
    this.BillcountryDropdown = page.getByRole('combobox', { name: 'Billing Country' })
    this.successAccToast =page.locator('.toastMessage');
     
    
}

    async assertAccountpage(){

        await this.accountbtn.click()
        await this.accountScreen.waitFor();
        await expect(this.accountScreen).toBeVisible();


    }

   async createAccount(accountName,rating){

   
    await this.newAccountbtn.click();
    await this.AccountName.fill(accountName);
    await this.ratingdropdown.click();
    const ratingValue=this.page.locator(`//lightning-base-combobox-item[@data-value="${rating}"]`)
    await ratingValue.waitFor();
    await ratingValue.click();
   
}



    async linkParentaccount(parentaccount){
        await this.searchParentAccount.click();
        await this.searchParentAccount.pressSequentially(parentaccount);
        await this.page.getByPlaceholder(`${parentaccount}`)

    }

    async addressinfo(country){
   
    await this.BillcountryDropdown.click();
    const countryOption =page.getByRole('option', { name: country, exact: true });
    await expect(countryOption).toBeVisible();
    await countryOption.click();


    }

    async saveAccount(){

        await this.savebtn.click();
        await expect(this.successAccToast).toContainText("was created");

    }

}






module.exports={ AccountPage }

