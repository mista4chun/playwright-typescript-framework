import { test, expect } from '../../fixtures/common-fixtures';
import loginModuleData from '../../data/login-module-data.json';

test.use({
  storageState: {
    cookies: [],
    origins: [],
  },
});

test('[Login] Verify that user cannot log in with an invalid password', async ({
  loginPage,
  commonUtils,
}) => {
  await loginPage.gotoOrangeHrm();
  const username = commonUtils.decryptData(process.env.USER_NAME!);
  await loginPage.loginOrangeHrm(username, loginModuleData.wrong_password);

  expect(await loginPage.errorMessage.textContent()).toBe(
    loginModuleData.invalid_credentials_text,
  );
  expect(loginPage.page.url()).toContain('/auth/login');
});

test('[Login] Verify that user cannot log in with an invalid username',{
    tag: ['@UI', '@UAT'],
    annotation: {
        type: 'Test case Link',
        description: 'https://example.com/test-case-link',
    }
}, async ({
  loginPage,
  commonUtils,
}) => {
  await loginPage.gotoOrangeHrm();
  const password = commonUtils.decryptData(process.env.PASSWORD!);
  await loginPage.loginOrangeHrm(loginModuleData.wrong_username, password);

  expect(await loginPage.errorMessage.textContent()).toBe(
    loginModuleData.invalid_credentials_text,
  );
  expect(loginPage.page.url()).toContain('/auth/login');
});

test('[Login] Verify that user cannot log in with an invalid username and invalid password', async ({
  loginPage,
}) => {
  await loginPage.gotoOrangeHrm();

  await loginPage.loginOrangeHrm(
    loginModuleData.wrong_username,
    loginModuleData.wrong_password,
  );

  expect(await loginPage.errorMessage.textContent()).toBe(
    loginModuleData.invalid_credentials_text,
  );
  expect(loginPage.page.url()).toContain('/auth/login');
});

test('[Login] Verify that user can log in with valid credentials',{
  tag: ['@VISUAL','@UAT'],
  annotation: {
    type: 'Test case Link',
    description: 'https://example.com/test-case-link',
  }
}, async ({
  loginPage,
  commonUtils,
leftNavigationPage}) => {
  await loginPage.gotoOrangeHrm();
  const username = commonUtils.decryptData(process.env.USER_NAME!);
  const password = commonUtils.decryptData(process.env.PASSWORD!);
  await loginPage.loginOrangeHrm(username, password);
  await expect(leftNavigationPage.orangeHrmLogo).toHaveScreenshot('orange-hrm-logo.png');
  await expect(leftNavigationPage.sidebar).toHaveScreenshot('sidebar.png');
});