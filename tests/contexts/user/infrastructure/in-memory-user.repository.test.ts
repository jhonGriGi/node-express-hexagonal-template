import { InMemoryUserRepository } from '@contexts/user/infrastructure/in-memory-user.repository';
import { beforeEach, describe, expect, it } from '@jest/globals';

describe('inmemoryuserrepository', () => {
    let repository: InMemoryUserRepository;

    beforeEach(() => {
        repository = new InMemoryUserRepository();
    });

    it('should create user', async () => {
        const user = await repository.create('John', 'john@example.com');

        expect(user.id).toBe('1');
        expect(user.name).toBe('John');
        expect(user.email).toBe('john@example.com');
    });

    it('should find user by id', async () => {
        const created = await repository.create('John', 'john@example.com');
        const found = await repository.findById(created.id);

        expect(found).toEqual(created);
    });

    it('should return null when user not found', async () => {
        const found = await repository.findById('999');

        expect(found).toBeNull();
    });

    it('should find all users', async () => {
        await repository.create('John', 'john@example.com');
        await repository.create('Jane', 'jane@example.com');

        const users = await repository.findAll();

        expect(users).toHaveLength(2);
    });

    it('should update user', async () => {
        const created = await repository.create('John', 'john@example.com');
        const updated = await repository.update(created.id, 'Jane', 'jane@example.com');

        expect(updated?.name).toBe('Jane');
        expect(updated?.email).toBe('jane@example.com');
    });

    it('should return null when updating non-existent user', async () => {
        const updated = await repository.update('999', 'Jane', 'jane@example.com');

        expect(updated).toBeNull();
    });

    it('should delete user', async () => {
        const created = await repository.create('John', 'john@example.com');
        const deleted = await repository.delete(created.id);

        expect(deleted).toBe(true);
        const found = await repository.findById(created.id);
        expect(found).toBeNull();
    });

    it('should return false when deleting non-existent user', async () => {
        const deleted = await repository.delete('999');

        expect(deleted).toBe(false);
    });
});
