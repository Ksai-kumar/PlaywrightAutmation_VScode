import { test, expect} from "@playwright/test"

test("Mouse Hover", async ({ page }) => {

    // await page.goto("https://demo.opencart.com/");

    // await page.waitForTimeout(7000);
    // const desktops = await page.locator("//a[normalize-space()='Desktops']");
    // const macbook = await page.locator("//a[normalize-space()='Mac (1)']");

    // // mouse hover
    // await desktops.hover();
    // await macbook.hover();

    await page.goto("https://testautomationpractice.blogspot.com/");

    const pointMe = await page.locator("//button[normalize-space()='Point Me']");
    const laptops = await page.locator("//a[normalize-space()='Laptops']");

    await pointMe.hover();
    await laptops.hover();

    await page.waitForTimeout(4000);

})