const { test, expect } = require('@playwright/test');

test('Home Page',async ({page})=>{

    // Comman page ooperations
    await page.goto('https://www.demoblaze.com');  // navigate

    const pageTitle=page.title();     // get the page title
    console.log('Page title is:', pageTitle);

    await expect(page).toHaveTitle('STORE');

    const pageURL=page.url();     // get the page url
    console.log('Page URL is:', pageURL);

    await expect(page).toHaveURL('https://www.demoblaze.com');
    await page.goBack();  // back
    await page.goForward(); // forward
    await page.reload();  // reload
    await page.close();  // close current tab

    //close browser
    //await Context.close();
    //await browser.close();

})
