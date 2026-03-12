import {test, expect} from '@playwright/test';

test.skip('verify page title', async ({ page }) =>
{
    await page.goto('http://uitestingplayground.com/');

    await expect(page).toHaveTitle('UI Test Automation Playground');
});

test.skip('Click button with dynamic ID', async ({ page }) =>
{
    await page.goto('http://uitestingplayground.com/dynamicid');
    await page.getByRole('button', {name:'Button with Dynamic ID'}).click();
    await expect(page.getByRole('button', {name:'Button with Dynamic ID'})).toBeVisible();
});

test.skip('Text input test', async ({ page }) =>
{
    await page.goto('http://uitestingplayground.com/textinput');
    await page.fill('#newButtonName','Akshaya');
    await page.click('#updatingButton');
    await expect(page.locator('#updatingButton')).toHaveText('Akshaya');
});

test.skip('Visibility test', async ({page}) =>
{
    await page.goto('http://uitestingplayground.com/visibility');
    await page.click('#hideButton');
    await expect(page.locator('#removedButton')).toBeHidden();
});

test('AJAX data loading test', async ({page}) =>
{
    await page.goto('http://uitestingplayground.com/ajax');
    await page.click('#ajaxButton');
    await expect(page.locator('.bg-success')).toContainText('Data loaded with AJAX get request.', {timeout: 20000});

});