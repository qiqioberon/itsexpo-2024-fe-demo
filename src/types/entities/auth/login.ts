import { User, withToken } from '@/types/entities/user';

export type LoginFormRequest = {
  email: string;
  password: string;
};

export type LoginFormResponse = Pick<User, 'role'> & withToken;
