import { APIRequests } from '../../../../fixtures/apiRequests';

export class AddBooksCommons {
    constructor(private apiRequests: APIRequests) {}
    async addBooksResponse(token: string, payload: any) {
        const response = await this.apiRequests.postRequest('/BookStore/v1/Books', token, payload);
        return response;
    }
}
