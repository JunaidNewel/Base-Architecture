import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Equal, Repository } from 'typeorm';
import { UserJourney } from './userJourney.entity';
import { CreateUserJourneyDto } from './dto/create-user-journey.dto';

@Injectable()
export class UserJourneyService {
    constructor(
        @InjectRepository(UserJourney)
        private readonly userJourneyRepository: Repository<UserJourney>
    ) { }

    async createUserJourney(dto: CreateUserJourneyDto): Promise<UserJourney> {
        const userJourney = this.userJourneyRepository.create(dto);
        return this.userJourneyRepository.save(userJourney);
    }
}