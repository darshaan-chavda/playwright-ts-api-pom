import { APIRequests } from '../../../../fixtures/apiRequests';

export class BookListCommons {
    constructor(private apiRequests: APIRequests) {}
    async bookListResponse(token: string) {
        const response = await this.apiRequests.getRequest('/BookStore/v1/Books', token, '');
        return response;
    }
}
