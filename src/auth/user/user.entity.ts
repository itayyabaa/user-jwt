/* eslint-disable prettier/prettier */
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

// This annotation tells TypeORM that this class is a database table
@Entity()
export class User {
    // The 'id' field will be the primary key and auto-incremented
    @PrimaryGeneratedColumn()
    id: number;

    // The 'email' field must be unique for each user
    @Column({ unique: true })
    email: string;

    // The 'password' field stores the user's password
    @Column()
    password: string;
}
