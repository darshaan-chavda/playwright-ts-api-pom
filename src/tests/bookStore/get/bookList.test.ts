import { test, expect } from '../../../fixtures/apiFixtures';
import { generateAccessToken } from '../../../accessToken';
import { BookListCommons } from './commons/bookListCommons';
import { SchemaValidation } from '../../../utils/schemaValidation';
import bookListSchema from './schema/bookListSchema.json';

test.describe('@Feature:BookStore | [GET] Validate books_list test scenarios', () => {
    let token_value: string;

    test.beforeAll(async () => {
        token_value = await generateAccessToken();
    });

    test('@P1 @Regression | [GET] Validate book_list endpoint with VALID credentials', async ({ api }) => {
        const bookListCommons = new BookListCommons(api);
        const schemaValidation = new SchemaValidation();

        // Making the API call to the endpoint
        const bookListResponse = await bookListCommons.bookListResponse(token_value);

        // Validating the response status code
        expect(bookListResponse.status()).toBe(200);

        // Validating the response body schema
        const bookListResponseBody = await bookListResponse.json();
        schemaValidation.assertSchema(bookListSchema, bookListResponseBody);
    });
});
