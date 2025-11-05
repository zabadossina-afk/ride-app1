import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { AuthController } from './controllers/auth.controller';
import { TripsController } from './controllers/trips.controller';
import { AuthService } from './services/auth.service';
import { TripsService } from './services/trips.service';
import { PrismaService } from './services/prisma.service';
import { JwtStrategy } from './strategies/jwt.strategy';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'supersecretkey123',
      signOptions: { expiresIn: '7d' },
    }),
  ],
  controllers: [AuthController, TripsController],
  providers: [AuthService, TripsService, PrismaService, JwtStrategy, JwtAuthGuard],
})
export class AppModule {}