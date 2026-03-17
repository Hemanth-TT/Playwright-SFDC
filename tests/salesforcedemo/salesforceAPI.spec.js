const  {test, expect} =  require("@playwright/test");
const { request } = require("node:http");

test('SFDC-AccountCreation via API', async({request})=>{


  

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

  const accountPayload = 
  {
    Name:"Create Api Account 2",
    Rating : "warm",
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

  //step 3 : contacts creation and linking to account
  const contactUrl= instanceUrl+"/services/data/v66.0/sobjects/Contact/";

  const contactPayload = 
  {
      FirstName : "Con Created",
      LastName : "Tes Playwright",

      AccountId : `${accountIdvalue}`
  };

   const contactCreationResponse = await request.post(contactUrl, {

    headers :{
      "Content-Type" : "application/json",
      "Authorization" :  `Bearer ${accessToken}`
   },

    data : contactPayload

 });

  console.log("Contact response:", contactCreationResponse.status().toString());

  const contactRecordId  = await contactCreationResponse.json();
  console.log("Contact created:", contactRecordId);

  const contactIdvalue = contactRecordId.id;
  console.log("Contact id :", contactIdvalue)
  



});