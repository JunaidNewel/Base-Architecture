import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UserJourney } from "./userJourney.entity";
import { UserJourneyService } from "./userJourney.service";
import { UserJourneyController } from "./userJourney.controller";

@Module({
  imports: [TypeOrmModule.forFeature([UserJourney])], // Add entities if needed
  providers: [UserJourneyService],
  controllers: [UserJourneyController],
  exports: [UserJourneyService],
})
export class UserJourneyModule {}