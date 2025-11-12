import { Module } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { DashboardController } from './dashboard.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserMaster } from 'src/usermaster/usermaster.entity';

@Module({
  imports: [ TypeOrmModule.forFeature([ UserMaster ]), ],
  controllers: [DashboardController],
  providers: [DashboardService],
  exports: [DashboardService]
})
export class DashboardModule {}
