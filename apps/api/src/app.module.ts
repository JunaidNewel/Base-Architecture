import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { PassportModule } from '@nestjs/passport';
import { HealthCheckModule } from './healthCheck/healthCheck.module';
import { ErrorLogModule } from './errorLog/errorLog.module';
import { RoleMasterModule } from './rolemaster/rolemaster.module';
import { UsermasterModule } from './usermaster/usermaster.module';
import { MenuModule } from './menu/menu.module';
import { RolemenumappingModule } from './rolemenumapping/rolemenumapping.module';
import { UserJourneyModule } from './userJourney/userJourney.module';
import { UserRoleMappingModule } from './userrolemapping/userrolemapping.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { TypeOrmModuleOptions, TypeOrmModuleAsyncOptions } from '@nestjs/typeorm';
import { ApprovalEngineModule } from './approval-engine/approval.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('DB_HOST'),
        port: +configService.get('DB_PORT'),
        username: configService.get('DB_USERNAME'),
        password: configService.get('DB_PASSWORD'),
        database: configService.get('DB_DATABASE'),
        ssl: configService.get('DB_SSL') === 'true',
        autoLoadEntities: true,
        synchronize: configService.get('NODE_ENV') !== 'production',
        logging: configService.get('NODE_ENV') !== 'production',
      }),
      inject: [ConfigService],
    }),
    PassportModule.register({ defaultStrategy: 'jwt' }),
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'public', 'assets'),
      serveRoot: '/assets',
    }),
    AuthModule,
    HealthCheckModule,
    ErrorLogModule,
    UsermasterModule,
    RoleMasterModule,
    UserJourneyModule,
    RoleMasterModule,
    UserRoleMappingModule,
    RolemenumappingModule,
    MenuModule,
    UsermasterModule,
    DashboardModule,
    ApprovalEngineModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
