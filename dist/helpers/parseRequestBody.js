"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseRequestBody = void 0;
const parseRequestBody = (req) => {
    return new Promise((resolve, reject) => {
        let body = '';
        // adding chunk data to body
        req.on('data', (chunk) => {
            body = body + chunk.toString();
        });
        // return body and the end==>
        req.on('end', () => {
            try {
                const parsedBody = JSON.parse(body);
                resolve(parsedBody);
            }
            catch (error) {
                reject(error);
            }
        });
        // throw error if there is any error==>
        req.on('error', (error) => {
            reject(error);
        });
    });
};
exports.parseRequestBody = parseRequestBody;
