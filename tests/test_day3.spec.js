import {test, expect} from '@playwright/test';

test("Fill form and add assertions Day 3", async ({page}) => {
    await page.goto('https://demoqa.com/');
    await page.getByText('Forms').click();
    await page.getByText('Practice Form').click();
    await page.getByPlaceholder('First Name').fill('Pallavi');
    await page.getByPlaceholder('Last Name').fill('wagh');
    await page.getByLabel('Gender').getByText('Female').check();
    await page.getByLabel('Email').fill('pallavi.wagh@example.com');
    await page.getByLabel('Mobile(10 Digits)').fill('9876543210');
    await page.getByTestId('dateOfBirthInput').click();
    await page.getByRole('combobox', { name: 'Month' }).selectOption('5');
    await page.getByRole('combobox', { name: 'Year' }).selectOption('1995');
    await page.getByRole('option', { name: '15' }).click();
    await page.getByLabel('Current Address').fill('123, Main Street, City, Country');
    await page.getByLabel('Subjects').fill('Maths');
    await page.getByRole('checkbox', { name: 'Sports' }).check();
    await page.getByRole('checkbox', { name: 'Reading' }).check();
    await page.getByRole('checkbox', { name: 'Music' }).check();
    await page.getByLabel('State and City').getByText('Select State').selectOption('NCR');
    await page.getByText('Select City').selectOption('Delhi');
    await page.getByRole('button', { name: 'Submit' }).click(); 


});

test('Verify alerts Day 3', async ({page}) => {
    await page.goto('https://demoqa.com/');
    await page.getByText('Alerts, Frame & Windows').click();
    await page.getByText('Alerts').click();
    await Agent.getByText('Click Button to see alert').getByRole('button', { name: 'Click me' }).click();
});