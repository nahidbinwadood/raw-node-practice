export interface IUser {
  id: number;
  name: string;
  email: string;
  password?: string;
  createdAt?: string;
  updatedAt?: string;
  role: string;
}


export type TCreateUserPayload = Omit<IUser, 'id'>;