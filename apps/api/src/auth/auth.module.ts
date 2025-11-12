import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsermasterModule } from '../usermaster/usermaster.module';
import { PassportModule } from '@nestjs/passport';
import { LocalStrategy } from './local.strategy';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './jwt.strategy';
import { ConfigService } from '@nestjs/config';
import { AuditModule } from 'src/auditLog/audit.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ErrorLogs } from 'src/errorLog/T_Error_Logs.entity';
import { ErrorLogModule } from 'src/errorLog/errorLog.module';
import { RoleMasterService } from 'src/rolemaster/rolemaster.service';
import { RoleMasterModule } from 'src/rolemaster/rolemaster.module';

@Module({
  imports: [
    AuditModule,
    UsermasterModule,
    PassportModule,
    TypeOrmModule.forFeature([ErrorLogs]),
    ErrorLogModule,
    // Using registerAsync to allow for dynamic configuration of JWT options  e.g., from environment variables
    JwtModule.registerAsync({
      useFactory: (configService: ConfigService) => ({
        secret:
          configService.get('JWT_SECRET') ||
          'your-super-secret-key-that-should-be-in-env',
        signOptions: { expiresIn: '30d' },
      }),
      inject: [ConfigService],
    }),
    RoleMasterModule
  ],
  providers: [AuthService, LocalStrategy, JwtStrategy, RoleMasterService],
  controllers: [AuthController],
  exports: [AuthService],
})
export class AuthModule {}
