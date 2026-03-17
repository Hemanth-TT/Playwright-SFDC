const{ test, expect } = require("@playwright/test");

test("newtab naviagtion", async ({browser}) =>{

    const context= await browser.newContext();
    const page= await context.newPage();

    await page.goto("https://qaplayground.dev/apps/new-tab/");

    //for each line during execution--playwright gives three status----pending, rejected and fulfilled

    const newTablink= page.locator("#open");

    
    const [newPage] = await Promise.all([

        context.waitForEvent('page'),
        await newTablink.click(),

   ]);

   //new page
    const textNewPage = newPage.locator("h1");

    console.log(await textNewPage.textContent());
// coming back to orginal page

    console.log(await page.locator("h1").textContent());

});


test.only('test', async ({ page }) => 
    {
  await page.goto('https://qaplayground.dev/');
  await page.getByRole('link', { name: 'Mini Web Apps' }).click();
  await page.getByRole('link', { name: 'Pop-Up Window Open pop-up and' }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Open' }).click();
  const page1 = await page1Promise;
  await page1.getByRole('button', { name: 'Submit' }).click();
  const page2Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Open' }).click();
  const page2 = await page2Promise;
  await page2.getByRole('button', { name: 'Submit' }).click();
  await page.getByRole('link', { name: 'QA Playground' }).click();
  await page.getByRole('link', { name: 'Playwright logo View All Test' }).click();
});