import { test, expect } from "@playwright/test"

test('Handle Inner Frames', async ({ page }) => {

    // script is not working

    await page.goto("https://ui.vision/demo/webtest/frames/");

    const frame3 = await page.frame("https://ui.vision/demo/webtest/frames/frame_3.html");
    //frame3.locator("//input[@name='mytext3']").fill("Welcome")

    //nested frame
    const childFrames= await frame3.childFrames()
    console.log("All child frames:", childFrames);
    childFrames[0].locator("//div[@id='i6']/div[3]/div").check();

    await page.waitForTimeout(4000);


})