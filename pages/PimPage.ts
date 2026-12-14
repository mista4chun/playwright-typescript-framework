import {Page, Locator} from '@playwright/test';

export class PimPage {
    readonly page: Page;
    readonly addEmployeeButton: Locator;
    readonly firstNameInput: Locator;
    readonly middleNameInput: Locator;
    readonly lastNameInput: Locator;
    // readonly employeeIdInput: Locator;
    readonly saveButton: Locator;
    readonly newEmployeeName: Locator;
    

    constructor(page: Page) {
        this.page = page;
        this.addEmployeeButton = page.getByRole('button', { name: ' Add' });
        this.firstNameInput = page.getByRole('textbox', {name: 'First Name'});
        this.middleNameInput = page.getByRole('textbox', {name: 'Middle Name'});
        this.lastNameInput = page.getByRole('textbox', {name: 'Last Name'});
        //    this.employeeIdInput = page
        //     .locator('.oxd-input-group', { hasText: 'Employee Id' })
        //     .locator('input');
        this.saveButton = page.getByRole('button', {name: 'Save'});
        this.newEmployeeName = page.locator('.orangehrm-edit-employee-name')
    }

    async addEmployee(firstName: string, middleName: string, lastName: string) {
        await this.addEmployeeButton.click();
        await this.firstNameInput.fill(firstName);
        await this.middleNameInput.fill(middleName);
        await this.lastNameInput.fill(lastName);
        //   // replace the pre-filled ID with a unique one (max 10 characters)
        // await this.employeeIdInput.fill(Date.now().toString().slice(-8));
        await this.saveButton.click();
    }
}