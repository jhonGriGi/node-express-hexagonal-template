import { User } from '@contexts/user/domain/user.entity';
import { describe, expect, it } from '@jest/globals';

describe('user entity', () => {
    it('should create user with correct properties', () => {
        const user = new User('1', 'John Doe', 'john@example.com');

        expect(user.id).toBe('1');
        expect(user.name).toBe('John Doe');
        expect(user.email).toBe('john@example.com');
    });
});
