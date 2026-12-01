export const createPayloadCopy = (payload: any) => {
    return JSON.parse(JSON.stringify(payload));
};
