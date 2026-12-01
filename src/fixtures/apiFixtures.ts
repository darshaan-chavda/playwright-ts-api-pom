import { test as base } from '@playwright/test';
import { APIRequests } from './apiRequests';

export const test = base.extend<{ api: APIRequests }>({
    api: async ({}, use: any) => {
        const api = new APIRequests();
        await api.init();
        await use(api);
        await api.dispose();
    },
});

export { expect } from '@playwright/test';
