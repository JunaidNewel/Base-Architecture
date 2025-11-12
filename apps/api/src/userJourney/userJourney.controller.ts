import {
  Controller,
  Get,
  Post,
  Body,
  Req,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { UserJourneyService } from './userJourney.service';
import { CreateUserJourneyDto } from './dto/create-user-journey.dto';
import { UserJourney } from './userJourney.entity';

@ApiTags('User Journey')
@ApiBearerAuth()
@Controller('user-journey')
export class UserJourneyController {
  constructor(
    private readonly userJourneyService: UserJourneyService
  ) { }

  @Post()
  async create(@Body() dto: CreateUserJourneyDto): Promise<UserJourney> {
    return this.userJourneyService.createUserJourney(dto);
  }

}
