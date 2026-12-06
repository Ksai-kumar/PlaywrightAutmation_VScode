import {test, expect} from "@playwright/test"

// test.skip("Alert with OK Button", async ({ page }) => {

//     await page.goto("https://testautomationpractice.blogspot.com/");

//     // Enabling dialog window handler
//     page.on('dialog', async dailog => {
//         expect(dialog.type()).toContain('alert')
//         expect(dialog.message()).toContain('I am an alert box!')
//         await dialog.accept();

//     })

//     await page.click("//button[text()='Simple Alert']");
//     await page.waitForTimeout(3000);
// })

// test.skip("Confirmation alert with OK and cancel Button", async ({ page }) => {

//     await page.goto("https://testautomationpractice.blogspot.com/");

//     // Enabling  dialog window handler
//     page.on('dialog', async dialog => {

//         expect(dialog.type()).toContain('confirm')
//         expect(dialog.message()).toContain('Press a button!')
//         console.log(dialog.message());
//         //await dialog.accept();   // close by using Ok button
//         await dialog.dismiss();  // close by using cancel button

//     })

//     await page.click("//button[text()='Confirmation Alert']");
//     await expect(page.locator('//p[@id="demo"]')).toHaveText('You pressed Cancel!');
//     await page.waitForTimeout(3000);
// })

test("Prompt alert with Input feild, OK and cancel Button", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    // Enabling  dialog window handler
    page.on('dialog', async dialog => {
        expect(dialog.type()).toContain('prompt');
        expect(dialog.message()).toContain('Please enter your name:');
        expect(dialog.defaultValue()).toContain('Harry Potter');
        await dialog.accept('Rapo');
        
    })

    await page.click("//button[@id='promptBtn']");
    await expect(page.locator('//p[@id="demo"]')).toHaveText('Hello Rapo! How are you today?');
    
    await page.waitForTimeout(3000);
})

