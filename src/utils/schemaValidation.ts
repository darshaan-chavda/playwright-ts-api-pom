import Ajv, { ErrorObject } from 'ajv';
import addFormats from 'ajv-formats';

export class SchemaValidation {
    private static ajv = (() => {
        const ajv = new Ajv({ allErrors: true, strict: true });
        addFormats(ajv);
        return ajv;
    })();

    assertSchema(schema: Record<string, unknown>, response: unknown): void {
        const validate = SchemaValidation.ajv.compile(schema);
        const isValid = validate(response);

        if (!isValid) {
            throw new Error(`Schema validation failed:\n${this.formatErrors(validate.errors)}`);
        }
    }

    private formatErrors(errors?: ErrorObject[] | null): string {
        if (!errors?.length) {
            return 'Unknown schema validation error';
        }

        return errors.map((err, i) => [`Error ${i + 1}`, `Path: ${err.instancePath || '/'}`, `Message: ${err.message}`, `Keyword: ${err.keyword}`, `Params: ${JSON.stringify(err.params)}`, `Schema path: ${err.schemaPath}`].join('\n')).join('\n\n');
    }
}
