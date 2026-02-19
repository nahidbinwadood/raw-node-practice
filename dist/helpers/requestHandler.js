"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.requestHandler = void 0;
const url_1 = __importDefault(require("url"));
const sendResponse_1 = require("./sendResponse");
const db_1 = require("./db");
const parseRequestBody_1 = require("./parseRequestBody");
const generateId_1 = require("./generateId");
/**
 *
 * @param req - Request Object
 * @param res - Response Object
 * @returns
 */
const requestHandler = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    // if there is no url
    if (!req.url) {
        return (0, sendResponse_1.sendResponse)(res, {
            success: false,
            statusCode: 404,
            message: 'Bad Request',
        });
    }
    // parsed url
    const parsedUrl = url_1.default.parse(req.url, true);
    const pathname = (_a = parsedUrl.pathname) === null || _a === void 0 ? void 0 : _a.replace(/\/$/, '');
    const method = req.method;
    // User API: GET==>
    if (pathname === '/users' && method === 'GET') {
        const users = yield (0, db_1.getUsers)();
        if (users) {
            return (0, sendResponse_1.sendResponse)(res, {
                success: true,
                statusCode: 200,
                message: 'Users data fetched successfully',
                data: users,
            });
        }
    }
    // User API: POST==>
    if (pathname === '/users' && method === 'POST') {
        const payload = yield (0, parseRequestBody_1.parseRequestBody)(req);
        const users = yield (0, db_1.getUsers)();
        const isExist = users === null || users === void 0 ? void 0 : users.find((item) => (item === null || item === void 0 ? void 0 : item.email) === payload.email);
        if (isExist) {
            return (0, sendResponse_1.sendResponse)(res, {
                success: false,
                statusCode: 409,
                message: 'User already exists with this email',
            });
        }
        const newId = (0, generateId_1.generateId)(users);
        const updatedUser = Object.assign({ id: newId }, payload);
        users.push(updatedUser);
        yield (0, db_1.writeUsers)(users);
        return (0, sendResponse_1.sendResponse)(res, {
            success: true,
            statusCode: 201,
            message: 'User created successfully',
            data: users,
        });
    }
    // User API:DELETE==>
    if ((pathname === null || pathname === void 0 ? void 0 : pathname.startsWith('/users/')) && method === 'DELETE') {
        const pathnameArr = pathname.split('/');
        const id = Number(pathnameArr[pathnameArr.length - 1]);
        // If the provided id is invalid==>
        if (Number.isNaN(id)) {
            return (0, sendResponse_1.sendResponse)(res, {
                success: false,
                statusCode: 400,
                message: 'Invalid user id provided',
            });
        }
        try {
            const users = yield (0, db_1.getUsers)();
            const userIndex = users.findIndex((user) => (user === null || user === void 0 ? void 0 : user.id) === id);
            // If user not found==>
            if (userIndex === -1) {
                return (0, sendResponse_1.sendResponse)(res, {
                    success: false,
                    statusCode: 400,
                    message: 'User not found',
                });
            }
            users.splice(userIndex, 1);
            yield (0, db_1.writeUsers)(users);
            return (0, sendResponse_1.sendResponse)(res, {
                success: true,
                statusCode: 200,
                message: 'User Deleted Successfully',
            });
        }
        catch (error) {
            return (0, sendResponse_1.sendResponse)(res, {
                success: false,
                statusCode: 400,
                message: 'Failed to delete user',
            });
        }
    }
    // User API:UPDATE==>
    if ((pathname === null || pathname === void 0 ? void 0 : pathname.startsWith('/users/')) && method === 'PATCH') {
        const pathnameArr = pathname.split('/');
        const id = Number(pathnameArr[pathnameArr.length - 1]);
        // If the id is invalid==>
        if (Number.isNaN(id)) {
            return (0, sendResponse_1.sendResponse)(res, {
                success: false,
                statusCode: 400,
                message: 'Invalid user id provided',
            });
        }
        try {
            const users = yield (0, db_1.getUsers)();
            const userIndex = users === null || users === void 0 ? void 0 : users.findIndex((item) => (item === null || item === void 0 ? void 0 : item.id) === id);
            const payload = (yield (0, parseRequestBody_1.parseRequestBody)(req));
            // if user not found
            if (userIndex === -1) {
                return (0, sendResponse_1.sendResponse)(res, {
                    success: false,
                    statusCode: 404,
                    message: 'User not found',
                });
            }
            users[userIndex] = Object.assign(Object.assign(Object.assign({}, users[userIndex]), payload), { id: users[userIndex].id });
            yield (0, db_1.writeUsers)(users);
            return (0, sendResponse_1.sendResponse)(res, {
                success: true,
                statusCode: 200,
                message: 'User updated successfully',
                data: users,
            });
        }
        catch (error) {
            return (0, sendResponse_1.sendResponse)(res, {
                success: false,
                statusCode: 400,
                message: 'Failed to update user ',
            });
        }
    }
    // 404 not found
    return (0, sendResponse_1.sendResponse)(res, {
        success: false,
        statusCode: 404,
        message: 'Route not found',
    });
});
exports.requestHandler = requestHandler;
