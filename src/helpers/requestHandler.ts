import { IncomingMessage, ServerResponse } from 'http';
import url from 'url';
import { sendResponse } from './sendResponse';
import { getUsers, writeUsers } from './db';
import { parseRequestBody } from './parseRequestBody';
import { IUser, TCreateUserPayload } from '../types';
import { generateId } from './generateId';

/**
 *
 * @param req - Request Object
 * @param res - Response Object
 * @returns
 */

export const requestHandler = async (
  req: IncomingMessage,
  res: ServerResponse
) => {
  // if there is no url
  if (!req.url) {
    return sendResponse(res, {
      success: false,
      statusCode: 404,
      message: 'Bad Request',
    });
  }

  // parsed url
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname?.replace(/\/$/, '');
  const method = req.method;

  // User API: GET==>
  if (pathname === '/users' && method === 'GET') {
    const users = await getUsers();

    if (users) {
      return sendResponse(res, {
        success: true,
        statusCode: 200,
        message: 'Users data fetched successfully',
        data: users,
      });
    }
  }

  // User API: POST==>
  if (pathname === '/users' && method === 'POST') {
    const payload: TCreateUserPayload = await parseRequestBody(req);

    const users: IUser[] = await getUsers();

    const isExist = users?.find((item) => item?.email === payload.email);

    if (isExist) {
      return sendResponse(res, {
        success: false,
        statusCode: 409,
        message: 'User already exists with this email',
      });
    }

    const newId: number = generateId(users);
    const updatedUser: IUser = {
      id: newId,
      ...payload,
    };

    users.push(updatedUser);

    await writeUsers(users);

    return sendResponse(res, {
      success: true,
      statusCode: 201,
      message: 'User created successfully',
      data: users,
    });
  }

  // User API:DELETE==>
  if (pathname?.startsWith('/users/') && method === 'DELETE') {
    const pathnameArr = pathname.split('/');
    const id = Number(pathnameArr[pathnameArr.length - 1]);

    // If the provided id is invalid==>
    if (Number.isNaN(id)) {
      return sendResponse(res, {
        success: false,
        statusCode: 400,
        message: 'Invalid user id provided',
      });
    }

    try {
      const users: IUser[] = await getUsers();
      const userIndex = users.findIndex((user) => user?.id === id);

      // If user not found==>
      if (userIndex === -1) {
        return sendResponse(res, {
          success: false,
          statusCode: 400,
          message: 'User not found',
        });
      }

      users.splice(userIndex, 1);
      await writeUsers(users);
      return sendResponse(res, {
        success: true,
        statusCode: 200,
        message: 'User Deleted Successfully',
      });
    } catch (error) {
      return sendResponse(res, {
        success: false,
        statusCode: 400,
        message: 'Failed to delete user',
      });
    }
  }

  // User API:UPDATE==>
  if (pathname?.startsWith('/users/') && method === 'PATCH') {
    const pathnameArr = pathname.split('/');
    const id = Number(pathnameArr[pathnameArr.length - 1]);

    // If the id is invalid==>
    if (Number.isNaN(id)) {
      return sendResponse(res, {
        success: false,
        statusCode: 400,
        message: 'Invalid user id provided',
      });
    }

    try {
      const users: IUser[] = await getUsers();
      const userIndex = users?.findIndex((item) => item?.id === id);
      const payload = (await parseRequestBody(req)) as Partial<IUser>;

      // if user not found
      if (userIndex === -1) {
        return sendResponse(res, {
          success: false,
          statusCode: 404,
          message: 'User not found',
        });
      }

      users[userIndex] = {
        ...users[userIndex],
        ...payload,
        id: users[userIndex].id,
      };

      await writeUsers(users);
      return sendResponse(res, {
        success: true,
        statusCode: 200,
        message: 'User updated successfully',
        data: users,
      });
    } catch (error) {
      return sendResponse(res, {
        success: false,
        statusCode: 400,
        message: 'Failed to update user ',
      });
    }
  }

  // 404 not found
  return sendResponse(res, {
    success: false,
    statusCode: 404,
    message: 'Route not found',
  });
};
