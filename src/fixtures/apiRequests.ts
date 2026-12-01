import { APIRequestContext, APIResponse, request } from '@playwright/test';

export class APIRequests {
    private apiContext!: APIRequestContext;

    async init(): Promise<void> {
        this.apiContext = await request.newContext({
            timeout: 15_1000,
        });
    }

    private async sendRequest(
        method: 'GET' | 'POST' | 'PUT' | 'DELETE',
        endpoint: string,
        token: string,
        options?: {
            params?: undefined;
            data?: undefined;
        }
    ) {
        return await this.apiContext.fetch(endpoint, {
            method,
            headers: {
                'Content-Type': 'application/json',
                Authorization: token,
            },
            ...options,
        });
    }

    async getRequest(endpoint: string, token: string, params: any): Promise<APIResponse> {
        return await this.sendRequest('GET', endpoint, token, { params });
    }

    async postRequest(endpoint: string, token: string, requestBody: any): Promise<APIResponse> {
        return await this.sendRequest('POST', endpoint, token, {
            data: requestBody,
        });
    }

    async putRequest(endpoint: string, token: string, requestBody: any): Promise<APIResponse> {
        return await this.sendRequest('PUT', endpoint, token, {
            data: requestBody,
        });
    }

    async deleteRequest(endpoint: string, token: string, requestBody: any): Promise<APIResponse> {
        return await this.sendRequest('DELETE', endpoint, token, {
            data: requestBody,
        });
    }

    async dispose(): Promise<void> {
        await this.apiContext.dispose();
    }
}
