import { IUser } from '../types';

export const generateId = (users: IUser[]) => {
  const maxId = users?.reduce((acc: number, item: IUser) => {
    return acc < item.id ? item.id : acc;
  }, 0);
  return maxId + 1;
};
