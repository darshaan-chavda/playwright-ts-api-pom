import { test, expect } from '../../../fixtures/apiFixtures';
import { generateAccessToken } from '../../../accessToken';
import * as data from './data/addBooksData.json';
import { createPayloadCopy } from '../../../fixtures/createPayloadCopy';
import addBooksPayload from './payload/addBooksPayload.json';
import { AddBooksCommons } from './commons/addBooksCommons';
import { SchemaValidation } from '../../../utils/schemaValidation';
import addaddBooksSchema from './schema/addBooksSchema.json';

test.describe('@Feature:BookStore | [POST] Validate add_books test scenarios', () => {
    let token_value: string;

    test.beforeAll(async () => {
        token_value = await generateAccessToken();
    });

    test('@P1 @Regression | [POST] Validate add_books endpoint with VALID credentials', async ({ api }) => {
        const addBooksCommons = new AddBooksCommons(api);
        type Environment = keyof typeof data;
        const env = (process.env.ENV || 'dev').toLowerCase() as Environment;
        const testData = data[env];

        const schemaValidation = new SchemaValidation();

        // Assigning valid value to the payload
        const payload = createPayloadCopy(addBooksPayload);
        payload.userId = process.env.USER_ID!;
        payload.collectionOfIsbns[0].isbn = testData.isbn;

        // Making the API call to the endpoint
        const addBooksResponse = await addBooksCommons.addBooksResponse(token_value, payload);

        // Validating the response status code
        expect(addBooksResponse.status()).toBe(201);

        // Validating the response body schema
        const addBooksResponseBody = await addBooksResponse.json();
        schemaValidation.assertSchema(addaddBooksSchema, addBooksResponseBody);
    });
});
