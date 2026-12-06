import {test, expect} from "@playwright/test"

test("Handle radio button", async ({ page }) =>{
     
    await page.goto("https://testautomationpractice.blogspot.com/");

    // Single checkbox
    await page.locator("//input[@id='sunday']").check();  // male
    //await page.check("//input[@id='sunday']");
    await expect(await page.locator("//input[@id='sunday']")).toBeChecked();
    await expect(await page.locator("//input[@id='sunday']").isChecked()).toBeTruthy();  //male - true

    await expect(await page.locator("//input[@id='monday']").isChecked()).toBeFalsy();  //female - False

    // handling multiple check boxes
    const checkboxLocators =[
                            "//input[@id='sunday']",
                            "//input[@id='monday']",
                            "//input[@id='thursday']"
                            ];
    for(const locators of checkboxLocators)   // select multiple checkboxes
    {
        await page.locator(locators).check();
    }


    for(const locators of checkboxLocators)   // unselect multiple checkboxes which already selected
    {
        if(await page.locator(locators).isChecked())
        {
        await page.locator(locators).uncheck();
        }
    }

    await page.waitForTimeout(3000);  // pausing code
})