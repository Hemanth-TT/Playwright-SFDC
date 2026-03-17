const {page , expect} = require("@playwright/test")

class CheckoutPage{

    constructor(page){
        this.page = page;

        this.Name = page.getByLabel('Full Name') ;
        this.mail= page.getByLabel('Email');
        this.StreeAddress=page.getByLabel('Street Address')
        this.City =page.getByLabel('City');
        this.ZipCode=page.getByLabel('ZIP Code');
        this.ShippingMethod = page.locator("[name='shippingMethod']");
        this.CardNumber=page.getByLabel('Card Number')
        this.NameOnCard =page.getByLabel('Name on Card');
        this.ExpirationDate= page.getByLabel('Expiry Date');
        this.CVV= page.getByLabel('CVV');

        this.PlaceOrderButton = page.getByText('Place Order', { exact: true });
    }
    
    async assertCheckoutPage(){
      
      await expect(this.page).toHaveTitle("Checkout | QA Test Playground");          
    }

    async ShippingInformation(fullName, email, streetAddress,city,zipCode,shippingMethod){

        
        await this.Name.fill(fullName);
        await this.mail.fill(email);
        await this.StreeAddress.fill(streetAddress);
        await this.City.fill(city);
        await this.ZipCode.fill(zipCode);
        await this.ShippingMethod.selectOption(shippingMethod);
    }

    async choosePaymentMethod(method) {
        const paymentMethodRadio = this.page.locator(`//input[@name='paymentMethod' and @value='${method}']`);
        await paymentMethodRadio.check();
    }    

    async completePaymentInfo(cardNumber,nameOnCard,expireDate,cvv){

        await this.CardNumber.fill(cardNumber);
        await this.NameOnCard.fill(nameOnCard);
        await this.ExpirationDate.fill(expireDate);
        await this.CVV.fill(cvv);
    }

    async placeOrder(){

        await this.PlaceOrderButton.click();
    }

}
module.exports ={CheckoutPage};