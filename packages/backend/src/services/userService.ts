import { User } from '../models/User';
import { UserInput, UserUpdate } from '../types';
import { hash, compare } from 'bcrypt';
import { sign } from 'jsonwebtoken';

export class UserService {
    private users: User[] = [];

    async register(userInput: UserInput): Promise<User> {
        const hashedPassword = await hash(userInput.password, 10);
        const newUser = new User({ ...userInput, password: hashedPassword });
        this.users.push(newUser);
        return newUser;
    }

    async login(email: string, password: string): Promise<string | null> {
        const user = this.users.find(user => user.email === email);
        if (user && await compare(password, user.password)) {
            return sign({ id: user.id, email: user.email }, process.env.JWT_SECRET || 'secret', { expiresIn: '1h' });
        }
        return null;
    }

    async updateUser(id: string, userUpdate: UserUpdate): Promise<User | null> {
        const userIndex = this.users.findIndex(user => user.id === id);
        if (userIndex !== -1) {
            const updatedUser = { ...this.users[userIndex], ...userUpdate };
            this.users[userIndex] = updatedUser;
            return updatedUser;
        }
        return null;
    }

    async getUserById(id: string): Promise<User | null> {
        return this.users.find(user => user.id === id) || null;
    }
}