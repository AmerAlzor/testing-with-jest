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

describe('Clicking "Poppa stacken!" after pushing two values', () => {
    it('should show the new top value after popping', async () => {
        let push = await driver.findElement(By.id('push'));

        await push.click();
        let firstAlert = await driver.switchTo().alert();
        await firstAlert.sendKeys("Äpple");
        await firstAlert.accept();

        await push.click();
        let secondAlert = await driver.switchTo().alert();
        await secondAlert.sendKeys("Päron");
        await secondAlert.accept();

        let pop = await driver.findElement(By.id('pop'));
        await pop.click();

        let popAlert = await driver.switchTo().alert();
        await popAlert.accept();

        let stack = await driver.findElement(By.id('top_of_stack')).getText();
        expect(stack).toEqual("Äpple");
    });
});
