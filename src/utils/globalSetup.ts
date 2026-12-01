import { FullConfig } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

export default async function globalSetup(config: FullConfig) {
    if (process.env.TEST_ENV) {
        dotenv.config({
            path: path.resolve(config.rootDir, `.env.${process.env.TEST_ENV}`),
            override: true,
        });
    }
}
