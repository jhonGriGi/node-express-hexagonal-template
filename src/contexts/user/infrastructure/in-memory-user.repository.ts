import type { UserRepository } from '@contexts/user/domain/user.repository';
import { User } from '@contexts/user/domain/user.entity';

export class InMemoryUserRepository implements UserRepository {
    private users: User[] = [];
    private idCounter = 1;

    async create(name: string, email: string): Promise<User> {
        const user = new User(String(this.idCounter++), name, email);
        this.users.push(user);
        return user;
    }

    async findById(id: string): Promise<User | null> {
        return this.users.find(u => u.id === id) || null;
    }

    async findAll(): Promise<User[]> {
        return [...this.users];
    }

    async update(id: string, name: string, email: string): Promise<User | null> {
        const index = this.users.findIndex(u => u.id === id);
        if (index === -1)
            return null;
        const user = new User(id, name, email);
        this.users[index] = user;
        return user;
    }

    async delete(id: string): Promise<boolean> {
        const index = this.users.findIndex(u => u.id === id);
        if (index === -1)
            return false;
        this.users.splice(index, 1);
        return true;
    }
}
