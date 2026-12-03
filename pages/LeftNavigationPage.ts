import {Page, Locator} from '@playwright/test';

export class LeftNavigationPage {
    readonly page: Page;
    readonly pimLink: Locator;
    readonly orangeHrmLogo: Locator;
    readonly sidebar: Locator;

    constructor(page: Page) {
        this.page = page;
        this.pimLink = page.getByRole('link', {name: 'PIM'});
        this.orangeHrmLogo = page.getByRole('link', { name: 'client brand banner' });
        this.sidebar = page.locator('div.oxd-sidepanel-body');
    }

    async clickPimLink() {
        await this.pimLink.click();
    }

 
}