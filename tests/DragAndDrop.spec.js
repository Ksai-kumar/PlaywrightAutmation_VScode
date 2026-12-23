import {test, expect} from "@playwright/test"

test("Mouse double click action", async ({ page }) =>{
     
    await page.goto("https://testautomationpractice.blogspot.com/");

    const pick = await page.locator('#draggable')
    const release = await page.locator("//div[@id='droppable']");

    // 1) Approach 1
    // await pick.hover()
    // await page.mouse.down();

    // await release.hover()
    // await page.mouse.up();

    // await page.waitForTimeout(4000);

    // 2) Approach 2
    await pick.dragTo(release);

    await page.waitForTimeout(4000);
    

})