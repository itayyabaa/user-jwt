/* eslint-disable prettier/prettier */
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from './user/user.entity';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User)
        private userRepo: Repository<User>,
        private jwtService: JwtService,
    ) {}

    // Register a new user
    async signup(email: string, password: string) {
        // Hash the password before saving
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = this.userRepo.create({ email, password: hashedPassword });
        return this.userRepo.save(newUser);
    }

    // Authenticate user and return JWT token
    async login(email: string, password: string) {
        // Find user by email
        const user = await this.userRepo.findOne({ where: { email } });
        if (!user) {
            throw new UnauthorizedException('Invalid email or password');
        }

        // Check if password matches
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid email or password');
        }

        // Generate JWT token
        const accessToken = this.jwtService.sign({ id: user.id, email: user.email });
        return { access_token: accessToken };
    }
}
