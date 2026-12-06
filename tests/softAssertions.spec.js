import {test, expect} from "@playwright/test"

test("Soft Assertions", async ({ page })=>{

    await page.goto("https://demoblaze.com/");

    //Hard Assertions - means immediately stops the execution of the current test when the assertion fails.
    await expect(page).toHaveTitle("STORE12");
    await expect(page).toHaveURL("https://demoblaze.com/");
    await expect(page.locator('.navbar-brand')).toBeVisible();

    // Soft assertions -
    // await expect.soft(page).toHaveTitle("STORE123");
    // await expect.soft(page).toHaveURL("https://demoblaze.com/");
    // await expect(page.locator('.navbar-brand')).toBeVisible();

})