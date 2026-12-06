import {test, expect} from "@playwright/test"

test("Handle input box", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    // Input box
    await expect(await page.getByPlaceholder("Enter Name")).toBeVisible();
    await expect(await page.getByPlaceholder("Enter Name")).toBeEmpty();
    await expect(await page.getByPlaceholder("Enter Name")).toBeEditable();
    await expect(await page.getByPlaceholder("Enter Name")).toBeEnabled();

    //await page.getByPlaceholder("Enter Name").fill("Shradha");
    await page.fill("//input[@id='name']", "Keerthi");

    await page.waitForTimeout(6000);  // pausing code
})