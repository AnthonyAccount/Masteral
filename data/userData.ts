import { User } from '../types';

export const initialUserData: Omit<User, 'id'>[] = [
  { username: 'admin', password: 'password', role: 'admin' },
  { username: 'encoder', password: 'password', role: 'encoder' },
];
