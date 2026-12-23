import {test, expect} from "@playwright/test"

test("Mouse double click action", async ({ page }) =>{
     
    await page.goto("https://testautomationpractice.blogspot.com/");

    const btnCopy = await page.locator("//button[normalize-space()='Copy Text']");

    //Double click
    await btnCopy.dblclick();

    const input2= await page.locator("//input[@id='field2']");
    await expect(input2).toBeVisible('Hello World!')

    await page.waitForTimeout(3000)

})