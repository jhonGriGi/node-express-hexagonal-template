import type { User } from './user.entity';

export interface UserRepository {
    create: (name: string, email: string) => Promise<User>;
    findById: (id: string) => Promise<User | null>;
    findAll: () => Promise<User[]>;
    update: (id: string, name: string, email: string) => Promise<User | null>;
    delete: (id: string) => Promise<boolean>;
}
