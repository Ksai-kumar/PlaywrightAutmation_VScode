import { test, expect} from '@playwright/test';


// test('Single file upload', async({ page }) => {
    
//     await page.goto("https://testautomationpractice.blogspot.com/");

//     //await page.locator('#singleFileInput').setInputFiles('tests\\UploadFiles\\textFile1.pdf');
//     await page.locator('#singleFileInput').setInputFiles('tests/UploadFiles/textFile1.pdf');
//     await page.getByText('Upload Single File').click();

//     await page.waitForTimeout(3000);

// })


import path from 'path';

test('Multiple files upload', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    const file1 = path.resolve('tests/UploadFiles/textFile1.pdf');
    const file2 = path.resolve('tests/UploadFiles/textFile2.pdf');

    await page.locator('#multipleFilesInput').setInputFiles([
        file1,
        file2
    ]);

    await page.getByRole('button', {
        name: 'Upload Multiple Files'
    }).click();

    await page.waitForTimeout(3000);
});
