import { User, UserRole } from '../types';

export const initialUserData: User[] = [
    {
        id: 1,
        username: 'A',
        password: '123',
        role: UserRole.SuperAdmin,
        isActive: true,
    },
    {
        id: 2,
        username: 'program_head_ict',
        password: 'password',
        role: UserRole.ProgramHead,
        isActive: true,
    },
    {
        id: 3,
        username: 'admin_asst_jane',
        password: 'password',
        role: UserRole.AdminAssistant,
        isActive: false,
    }
];
