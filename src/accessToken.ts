import { expect } from '@playwright/test';
import { APIRequests } from './fixtures/apiRequests';

export async function generateAccessToken(): Promise<string> {
    const apiRequests = new APIRequests();

    try {
        // Send POST request to generate token
        await apiRequests.init();
        const response = await apiRequests.postRequest('/Account/v1/GenerateToken', '', {
            userName: process.env.API_USERNAME!,
            password: process.env.API_PASSWORD!,
        });

        // Check the response status
        await expect(response.status()).toBe(200);

        // Validate the response body and extract the token
        const responseBody = await response.json();
        const tokenValue = responseBody?.token;
        await expect(tokenValue).not.toBeNull();

        // Extract the token from response and return it
        return `Bearer ${tokenValue}`;
    } catch (error: any) {
        throw error;
    } finally {
        // Dispose the API context to free resources
        await apiRequests.dispose();
    }
}
