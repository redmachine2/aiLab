import {
    schemas
} from "../schemas/schema-registry.js";


export function validateSchema(
    schemaName: string,
    value: unknown
) {

    const schema =
        schemas[
            schemaName as keyof typeof schemas
        ];


    if (!schema) {

        throw new Error(
            `Unknown schema ${schemaName}`
        );

    }


    return schema.parse(value);
}