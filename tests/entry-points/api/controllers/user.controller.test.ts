import type {
    ICreateUserUseCase,
    IDeleteUserUseCase,
    IGetAllUsersUseCase,
    IGetUserUseCase,
    IUpdateUserUseCase,
} from '@contexts/user/application/user-use-cases.interface';
import type { Request, Response } from 'express';
import { UserController } from '@api/controllers/user.controller';
import { User } from '@contexts/user/domain/user.entity';
import { beforeEach, describe, expect, it, jest } from '@jest/globals';

describe('usercontroller', () => {
    let controller: UserController;
    let mockCreateUser: ICreateUserUseCase;
    let mockGetUser: IGetUserUseCase;
    let mockGetAllUsers: IGetAllUsersUseCase;
    let mockUpdateUser: IUpdateUserUseCase;
    let mockDeleteUser: IDeleteUserUseCase;

    beforeEach(() => {
        mockCreateUser = { execute: jest.fn() } as any;
        mockGetUser = { execute: jest.fn() } as any;
        mockGetAllUsers = { execute: jest.fn() } as any;
        mockUpdateUser = { execute: jest.fn() } as any;
        mockDeleteUser = { execute: jest.fn() } as any;

        controller = new UserController(
            mockCreateUser,
            mockGetUser,
            mockGetAllUsers,
            mockUpdateUser,
            mockDeleteUser,
        );
    });

    it('should have router configured', () => {
        expect(controller.router).toBeDefined();
    });

    it('should create user', async () => {
        const user = new User('1', 'John', 'john@example.com')
    ;(mockCreateUser.execute as any).mockResolvedValue(user);

        const req = { body: { name: 'John', email: 'john@example.com' } } as Request;
        const res = { status: jest.fn().mockReturnThis(), json: jest.fn() } as unknown as Response;

        await (controller as any).create(req, res);

        expect(mockCreateUser.execute).toHaveBeenCalledWith('John', 'john@example.com');
        expect(res.status).toHaveBeenCalledWith(201);
        expect(res.json).toHaveBeenCalledWith(user);
    });

    it('should get all users', async () => {
        const users = [new User('1', 'John', 'john@example.com')]
    ;(mockGetAllUsers.execute as any).mockResolvedValue(users);

        const req = {} as Request;
        const res = { json: jest.fn() } as unknown as Response;

        await (controller as any).getAll(req, res);

        expect(mockGetAllUsers.execute).toHaveBeenCalled();
        expect(res.json).toHaveBeenCalledWith(users);
    });

    it('should get user by id', async () => {
        const user = new User('1', 'John', 'john@example.com')
    ;(mockGetUser.execute as any).mockResolvedValue(user);

        const req = { params: { id: '1' } } as any;
        const res = { json: jest.fn() } as unknown as Response;

        await (controller as any).getById(req, res);

        expect(mockGetUser.execute).toHaveBeenCalledWith('1');
        expect(res.json).toHaveBeenCalledWith(user);
    });

    it('should update user', async () => {
        const user = new User('1', 'Jane', 'jane@example.com')
    ;(mockUpdateUser.execute as any).mockResolvedValue(user);

        const req = { params: { id: '1' }, body: { name: 'Jane', email: 'jane@example.com' } } as any;
        const res = { json: jest.fn() } as unknown as Response;

        await (controller as any).update(req, res);

        expect(mockUpdateUser.execute).toHaveBeenCalledWith('1', 'Jane', 'jane@example.com');
        expect(res.json).toHaveBeenCalledWith(user);
    });

    it('should delete user', async () => {
        ;(mockDeleteUser.execute as any).mockResolvedValue(undefined);

        const req = { params: { id: '1' } } as any;
        const res = { status: jest.fn().mockReturnThis(), send: jest.fn() } as unknown as Response;

        await (controller as any).delete(req, res);

        expect(mockDeleteUser.execute).toHaveBeenCalledWith('1');
        expect(res.status).toHaveBeenCalledWith(204);
        expect(res.send).toHaveBeenCalled();
    });
});
