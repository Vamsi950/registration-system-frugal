const { Builder, By, until } = require('selenium-webdriver');
const path = require('path');
const fs = require('fs');

async function runAutomation() {
    let driver = await new Builder().forBrowser('chrome').build();
    const filePath = 'file://' + path.resolve(__dirname, 'index.html');

    try {
        console.log('--- STARTING AUTOMATION FLOWS ---');
        await driver.get(filePath);

        // --- Flow A: Negative Scenario ---
        console.log('\n- Flow A: Negative Scenario -');
        const url = await driver.getCurrentUrl();
        const title = await driver.getTitle();
        console.log(`Page URL: ${url}`);
        console.log(`Page Title: ${title}`);

        await driver.findElement(By.id('firstName')).sendKeys('John');
        // skip lastName
        await driver.findElement(By.id('email')).sendKeys('john@example.com');
        await driver.findElement(By.id('phone')).sendKeys('+911234567890');
        await driver.findElement(By.css('input[name="gender"][value="male"]')).click();
        await driver.findElement(By.id('age')).sendKeys('25');
        await driver.findElement(By.id('address')).sendKeys('123 Selenium Lane');
        await driver.findElement(By.id('country')).sendKeys('India');

        // Wait for state/city and select
        let state = await driver.findElement(By.id('state'));
        await driver.wait(until.elementIsEnabled(state), 2000);
        await state.sendKeys('Maharashtra');
        let city = await driver.findElement(By.id('city'));
        await driver.wait(until.elementIsEnabled(city), 2000);
        await city.sendKeys('Mumbai');

        await driver.findElement(By.id('password')).sendKeys('Test@1234');
        await driver.findElement(By.id('confirmPassword')).sendKeys('Test@1234');
        await driver.findElement(By.id('terms')).click();

        // Initially disabled? No, because lastName is missing. 
        // Submit button should be disabled, but let's try to click or just validate it's disabled.
        let submitBtn = await driver.findElement(By.id('submitBtn'));
        console.log('Is Submit Button Enabled (with missing Last Name)?', await submitBtn.isEnabled());

        // Fill something briefly to trigger validation then clear
        let lastName = await driver.findElement(By.id('lastName'));
        await lastName.sendKeys('D');
        await lastName.clear();
        await driver.findElement(By.id('firstName')).click(); // toggle focus

        const errorMsg = await driver.findElement(By.id('lastNameError')).getText();
        console.log(`Error Message for missing Last Name: ${errorMsg}`);

        // Capture Screenshot for Flow A
        let screenshotA = await driver.takeScreenshot();
        fs.writeFileSync('error-state.png', screenshotA, 'base64');
        console.log('Screenshot captured: error-state.png');


        // --- Flow C: Logic Validation (Mismatched Passwords) ---
        console.log('\n- Flow C: Logic Validation -');
        await driver.findElement(By.id('confirmPassword')).clear();
        await driver.findElement(By.id('confirmPassword')).sendKeys('WrongPass');
        const passError = await driver.findElement(By.id('confirmPasswordError')).getText();
        console.log(`Error for mismatched passwords: ${passError}`);


        // --- Flow B: Positive Scenario ---
        console.log('\n- Flow B: Positive Scenario -');
        await lastName.sendKeys('Doe');
        await driver.findElement(By.id('confirmPassword')).clear();
        await driver.findElement(By.id('confirmPassword')).sendKeys('Test@1234');

        console.log('Is Submit Button Enabled (all fields valid)?', await submitBtn.isEnabled());

        if (await submitBtn.isEnabled()) {
            await submitBtn.click();
            await driver.wait(until.alertIsPresent(), 5000);
            const alert = await driver.switchTo().alert();
            const alertText = await alert.getText();
            console.log(`Alert Message: ${alertText}`);
            await alert.accept();

            // Validate Reset
            const firstNameVal = await driver.findElement(By.id('firstName')).getAttribute('value');
            console.log(`Form reset check (First Name): ${firstNameVal === '' ? 'Reset successful' : 'Reset failed'}`);

            // Take success screenshot
            let screenshotB = await driver.takeScreenshot();
            fs.writeFileSync('success-state.png', screenshotB, 'base64');
            console.log('Screenshot captured: success-state.png');
        }

    } catch (err) {
        console.error('Automation encountered an error:', err);
    } finally {
        await driver.quit();
        console.log('\n--- AUTOMATION COMPLETED ---');
    }
}

runAutomation();
