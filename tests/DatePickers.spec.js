import {test, expect} from "@playwright/test"

test("Handle Tables/Gettig Tables Data", async ({ page }) =>{
     
    await page.goto("https://testautomationpractice.blogspot.com/");

    //await page.fill("//input[@id='datepicker']","03/18/2025");

    //date picker
    const year="2025";
    const month="March"
    const date="30";

    await page.click("#datepicker");  // opens calender

    while(true)
    {
        const currentYear=await page.locator("//span[@class='ui-datepicker-year']").textContent();
        const currentMonth=await page.locator("//span[@class='ui-datepicker-month']").textContent();

        if(currentYear==year && currentMonth== month)
        {
           break;
        }
        //await page.locator('[title="Next"]').click()  //next buttton
        await page.locator('[title="Prev"]').click()

    }

    const dates= await page.$$("//a[@class='ui-state-default']");
    //date selection using loop
    // for(const dt of dates)
    // {
    //     if(await dt.textContent()==date)
    //     {
    //         await dt.click();
    //         break;
    //     }
    // }

    // date selection -with loop
    await page.locator(`//td[not(contains(@class,'ui-datepicker-other-month'))]/a[text()="${date}"]`).click();

    await page.waitForTimeout(5000);
})



