import {test, expect} from "@playwright/test"

test("Handle Tables/Gettig Tables Data", async ({ page }) =>{
     
    await page.goto("https://testautomationpractice.blogspot.com/");

    const table = await page.locator('#productTable')

    // 1) number of rows and columns
    const columns = await table.locator('thead tr th')
    console.log("Number of columns:", await columns.count());
    expect(await columns.count()).toBe(4);

    const rows = await table.locator('tbody tr')
    console.log("Number of rows:", await rows.count());
    expect(await rows.count()).toBe(5);

    // 2) select specific product

    // const machedRow =rows.filter({
    //     has: page.locator('td'),
    //     hasText: "Smartwatch"
    // })
    // await machedRow.locator('input').check();

    // 3) Select multiple producs by re-usable function
    // await selectProducts(rows, page, 'Smartphone')
    // await selectProducts(rows, page, 'Laptop')
    // await selectProducts(rows, page,'Smartwatch')

    //4) print all the product details in loop
    /*for(let i=0; i< await rows.count(); i++) 
    {
        const row = rows.nth(i)
        const tds= row.locator('td')

        for(let j=0; j< await tds.count()-1; j++)
        {
            console.log(await tds.nth(j).textContent());
        }
    }
        */
    
    //5) read data from all the pages in the table
    const pages = await page.locator('.pagination li a');
    console.log("Number of pages in table:", await pages.count());

    for(let p=0; p<await pages.count(); p++)
    {
        if(p>0)
        {
            await pages.nth(p).click();
        }
        for(let i=0; i< await rows.count(); i++) 
        {
        const row = rows.nth(i)
        const tds= row.locator('td')

        for(let j=0; j< await tds.count()-1; j++)
            {
            console.log(await tds.nth(j).textContent());
            }
        }

        await page.waitForTimeout(4000);
    }

    await page.waitForTimeout(4000);

})

async function selectProducts(rows, page, name){
    const machedRow =rows.filter({
        has: page.locator('td'),
        hasText: name
    })
    await machedRow.locator('input').check();  // await expressions only allowed in asysc fuction
}