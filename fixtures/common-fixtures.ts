import {test as baseTest} from '../fixtures/pom-fixture'
import CommonUtils from '../utils/CommonUtils'

type CommonUtilsFixtures = {
    commonUtils: CommonUtils;
};

export const test = baseTest.extend<CommonUtilsFixtures>({
    commonUtils: async ({}, use) => {
        await use(new CommonUtils());
    },
});

export { expect } from '@playwright/test';