import {test, expect} from "@playwright/test"

test("Handle Dropdowns", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    // Select multipe options from the multi select dropdown
    //await page.selectOption('#colors',['Blue', 'Red', 'Yellow'])

    //Assertions
    // 1) check number of options in dropdown
    //const options=await page.locator('#colors option');
    //await expect(options).toHaveCount(7);

    // 2) check number of options in dropdown using Array
    //const options=await page.$$('#colors option');
    //console.log("Number of options :", options.length)
    //await expect(options.length).toBe(7);

    // 3) check presence of value in the dropdown
    const context =await page.locator('#colors').textContent();
    await expect(context.includes('Blue')).toBeTruthy();


    await page.waitForTimeout(4000);
})