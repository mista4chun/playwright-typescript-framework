
import {test } from '../fixtures/common-fixtures';


test('Temp test', async ({page, loginPage, commonUtils }) => {

    // console.log(process.env.BASE_URL);
    // console.log(process.env.USER_NAME);
    // console.log(process.env.PASSWORD); 
    
  
    // commonUtilsObj.encryptData('admin123');
//    console.log(commonUtils.decryptData(process.env.USER_NAME!))
//     console.log(commonUtils.decryptData(process.env.PASSWORD!))

    await loginPage.gotoOrangeHrm();
    console.log(await page.title())
    // await loginPage.loginOrangeHrm('Admin', 'admin123');
}); 