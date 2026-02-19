import { IncomingMessage } from 'http';

export const parseRequestBody = <T>(req: IncomingMessage): Promise<T> => {
  return new Promise((resolve, reject) => {
    let body = '';

    // adding chunk data to body
    req.on('data', (chunk: Buffer) => {
      body = body + chunk.toString();
    });

    // return body and the end==>
    req.on('end', () => {
      try {
        const parsedBody = JSON.parse(body);
        resolve(parsedBody);
      } catch (error) {
        reject(error);
      }
    });

    // throw error if there is any error==>
    req.on('error', (error) => {
      reject(error);
    });
  });
};
