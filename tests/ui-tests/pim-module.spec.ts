import {test, expect} from '../../fixtures/common-fixtures';
import pimModuleData from '../../data/pim-module-data.json';


test('[PIM] Verify that user can add a new employee', async ({loginPage, leftNavigationPage, pimPage}) => {
    await loginPage.gotoOrangeHrm();
    await leftNavigationPage.clickPimLink();
    await pimPage.addEmployee(pimModuleData.firstName, pimModuleData.middleName, pimModuleData.lastName);
    await expect(pimPage.newEmployeeName).toHaveText(`${pimModuleData.firstName} ${pimModuleData.lastName}`);
});