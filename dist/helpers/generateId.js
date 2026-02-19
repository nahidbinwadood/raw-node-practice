"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateId = void 0;
const generateId = (users) => {
    const maxId = users === null || users === void 0 ? void 0 : users.reduce((acc, item) => {
        return acc < item.id ? item.id : acc;
    }, 0);
    return maxId + 1;
};
exports.generateId = generateId;
