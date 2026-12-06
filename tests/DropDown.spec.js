import {test, expect} from "@playwright/test"

test("Handle Dropdown test", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    //await page.waitForTimeout(2000);

    // Multiple way to select option from the dropdown
    //await page.locator("#country").selectOption({label: "India"});  // label /visisble
    //await page.locator("#country").selectOption("India"); // Visible ext
    //await page.locator("#country").selectOption({value:'uk'});  // by using value
    //await page.locator("#country").selectOption({index: 1});  // by using index
    //await page.selectOption("#country", 'India');  // by text

    // Assertions
    // 1) we can check number of option im dropdown
    //const options = await page.locator("#country option");
    //await expect(options).toHaveCount(10);

    // 2) validating options by using length
    //const options = await page.$$('#country option')
    //console.log("Number of options :", options.length)
    //await expect(options.length).toBe(10);

    // 3) check presence of value in the dropdown
    //const content =await page.locator('#country').textContent()
    //await expect(content.includes('india')).toBeTruthy();

    // 4) presense of checking value in the dropdown  -- using loop
    /*const options = await page.$$('#country option')
    let status = false;

    for (const option of options)
    {
        //console.log(await option.textContent())
        let value= await option.textContent();
        if(value?.includes('Japan')) {
            status=true;
            break;
        }
    }
    expect(status).toBeTruthy();
    */

    // 5) select option from dropdown using loop
    const options = await page.$$('#country option')
    for (const option of options)
    {
        let value= await option.textContent();
        if(value?.includes('Japan')) {
            
            await page.selectOption("#country", value)
            break;
        }
    }


    await page.waitForTimeout(4000);
})