const { Builder, By } = require('selenium-webdriver');
require('geckodriver');

const fileUnderTest = 'file://' + __dirname.replaceAll(/ /g, '%20').replaceAll(/\\/g, '/') + '/../dist/index.html';
const defaultTimeout = 10000;
let driver;
jest.setTimeout(1000 * 60 * 5);

beforeAll(async () => {
    console.log(fileUnderTest);
    driver = await new Builder().forBrowser('firefox').build();
    await driver.get(fileUnderTest);
});

afterAll(async() => {
    await driver.quit();
}, defaultTimeout);

test('The stack should be empty in the beginning', async () => {
    let stack = await driver.findElement(By.id('top_of_stack')).getText();
    expect(stack).toEqual("n/a");
});

describe('Clicking "Pusha till stacken"', () => {
    it('should open a prompt box', async () => {
        let push = await driver.findElement(By.id('push'));
        await push.click();
        let alert = await driver.switchTo().alert();
        await alert.sendKeys("Bananer");
        await alert.accept();
    });
});
test('Popping after pushing should show the pushed value in an alert', async () => {
    let push = await driver.findElement(By.id('push'));
    await push.click();

    let prompt = await driver.switchTo().alert();
    await prompt.sendKeys("Kiwi från Selenium");
    await prompt.accept();

    let pop = await driver.findElement(By.id('pop'));
    await pop.click();

    let alert = await driver.switchTo().alert();
    let alertText = await alert.getText();

    expect(alertText).toEqual("Tog bort Kiwi från Selenium");
    await alert.accept();
});