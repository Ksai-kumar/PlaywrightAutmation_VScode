import {test, expect} from "@playwright/test"

test("Handle radio button", async ({ page }) =>{
     
    await page.goto("https://testautomationpractice.blogspot.com/");

    // Radio button
    await page.locator("//input[@id='male']").check();  // male
    //await page.check("//input[@id='male']");
    await expect(await page.locator("//input[@id='male']")).toBeChecked();
    await expect(await page.locator("//input[@id='male']").isChecked()).toBeTruthy();  //male - true

    await expect(await page.locator("//input[@id='female']").isChecked()).toBeFalsy();  //female - False

    await page.waitForTimeout(6000);  // pausing code
})