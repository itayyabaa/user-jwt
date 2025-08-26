/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { User } from './auth/user/user.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',      // Your DB username
      password: '12345',          // Your DB password
      database: 'user-jwt',       // Your DB name
      entities: [User],
      synchronize: true,         // Auto-create tables
    }),
    AuthModule,
  ],
})
export class AppModule {}
