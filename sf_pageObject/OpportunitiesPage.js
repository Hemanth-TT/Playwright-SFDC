const{expect} = require("@playwright/test");


class OpportunitiesPage{


    constructor(page){

        this.page=page;
        this.opportunitiesBtn = page.locator("a[title='Opportunities']");
        this.opplanding = page.locator("//h1[text()='Opportunities']");
        this.oppNew = page.locator("//div[@title='New']");
        this.newOppPopup = page.locator('h2').filter({ hasText: 'New Opportunity' });
        this.oppName = page.locator("//input[@name='Name']");
        this.oppAcclookup = page.getByPlaceholder('Search Accounts...');
        this.oppClosedate = page.locator("//input[@name='CloseDate']");
        this.oppStage = page.locator("//button[@aria-label='Stage']")                     
        this.oppSaveBtn = page.locator("button[name='SaveEdit']");
        this.oppToastMessage = page.locator('.toastMessage');                  
        

    }
    async assertOppPage(){
    await this.opportunitiesBtn.click();
    await expect(this.opplanding).toBeVisible();

    }

    async createOpp(oppName, accountName, Closedate, Stage ){

        //opp creation
        await this.oppNew.click();
        await expect(this.newOppPopup).toBeVisible();
        await this.oppName.fill(oppName);
        //account link
        await this.oppAcclookup.click();
        await this.oppAcclookup.fill(accountName);

        const accountOption = this.page.locator(`//lightning-base-combobox-formatted-text[@title='${accountName}']`);
        await expect(accountOption).toBeVisible()
        await accountOption.click();
        //opp closedate
        await this.oppClosedate.fill(Closedate);
        //opp stage
        await this.oppStage.click();
        const oppStageDropdown = this.page.locator(`//lightning-base-combobox-item[@data-value='${Stage}']`);
        await expect(oppStageDropdown).toBeVisible();
        await oppStageDropdown.click();
        //opp savebtn
        await this.oppSaveBtn.click();

    }

    async assertOppsCreation(){
    console.log("STEP: Validate Opportunity Creation");

    await expect(this.oppToastMessage).toBeVisible();
    await expect(this.oppToastMessage).toContainText("was created");

    console.log("STEP PASSED: Opportunity created");

    }






}

module.exports={ OpportunitiesPage }