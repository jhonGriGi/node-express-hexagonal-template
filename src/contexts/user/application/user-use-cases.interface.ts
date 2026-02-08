import type { User } from '../domain/user.entity';

export interface ICreateUserUseCase {
    execute: (name: string, email: string) => Promise<User>;
}

export interface IGetUserUseCase {
    execute: (id: string) => Promise<User>;
}

export interface IGetAllUsersUseCase {
    execute: () => Promise<User[]>;
}

export interface IUpdateUserUseCase {
    execute: (id: string, name: string, email: string) => Promise<User>;
}

export interface IDeleteUserUseCase {
    execute: (id: string) => Promise<void>;
}
