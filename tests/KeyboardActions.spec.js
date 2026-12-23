import { test, expect } from '@playwright/test'

test('Keyboard Actions test', async ({page}) => {
    
    await page.goto('https://gotranscript.com/text-compare');

    //await page.locator('name="text1"').fill('Welcome to automation')
    await page.fill('[name="text1"]','Welcome to automatiom')

    //CTRL + A  - select the text
    await page.keyboard.press('Control+A')
    //CTRL + C  - cpoy the text
    await page.keyboard.press('Control+C')
    //Tab
    await page.keyboard.down('Tab')
    await page.keyboard.up('Tab')
    //CTRL + V
    await page.keyboard.press('Control+V')

})