import { ServerResponse } from 'http';

interface IApiResponse<T> {
  success: boolean;
  statusCode: number;
  message: string;
  data?: T;
  error?: string;
}

export const sendResponse = <T>(res: ServerResponse, data: IApiResponse<T>) => {
  res.statusCode = data.statusCode;
  res.end(JSON.stringify(data));
};
