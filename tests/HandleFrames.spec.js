import {test, expect} from "@playwright/test"

test('Handle Frames', async ({ page }) => {

    await page.goto("https://ui.vision/demo/webtest/frames/");

    // total frames
    const allframes=await page.frames()
    console.log("Number of frames:", allframes.length)

    // approach 1: using name or url
    //const frame1= await page.frame('name)  // if name is present
    const frame1=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'})
    await frame1.fill("[name='mytext1']",'Hello Bob');

    await page.waitForTimeout(4000);


})