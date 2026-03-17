const{expect}=require("@playwright/test");

class ContactPage{

constructor(page){

    this.page = page;
    this.contactsPage= page.locator("//a[@title='Contacts']");
    this.contactslanding= page.locator("//h1[text()='Contacts']");
    this.newContactsBtn= page.locator("[name='NewContact']").last();
    this.newContactPopUp=page.locator("//h2[text()='New Contact']");
    this.salutationDropdown= page.locator("[name='salutation']");
    this.firstName=page.locator('input[name="firstName"]');
    this.lastName=page.locator('input[name="lastName"]');
    this.accountlookup=page.getByPlaceholder('Search Accounts...', { exact: true });
    this.countryDropdown = page.getByRole('combobox', { name: 'Mailing Country' });
    this.saveBtn = page.locator("[name='SaveEdit']");
    this.successToast = page.locator("span.toastMessage");
}
    async assertContactpage(){

        await this.contactsPage.click();
        await expect(this.contactslanding).toBeVisible();
    }

    async createContacts(salutation, firstName, lastName, accountName, country ){

        await this.newContactsBtn.click();
        await expect(this.newContactPopUp).toBeVisible();

        //select salutation
        await this.salutationDropdown.click();
        const salutationValue= this.page.locator(`lightning-base-combobox-item[data-value='${salutation}']`);
        await salutationValue.click()
     
        //fill Name
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);

        //select account(lookup field)
        await this.accountlookup.click();
        await this.accountlookup.fill(accountName);
        const accountOption = this.page.locator(`lightning-base-combobox-formatted-text[title='${accountName}']`);
        await expect(accountOption).toBeVisible();
        await accountOption.click();

        // Select Country
        await this.countryDropdown.click();
        const countryOption = this.page.getByRole('option', { name: country, exact: true });
        await expect(countryOption).toBeVisible();
        await countryOption.click();

        //Save
        await this.saveBtn.click();

    }

    async assertContactCreation(){

        const toast = this.successToast;
        await expect(toast).toBeVisible();
        await expect(toast).toContainText("was created");


    }





}

module.exports={ContactPage};