import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PartyActivity, TimeBankRecord } from './entities/party.entity';
import { PartyService } from './party.service';
import { PartyController } from './party.controller';

@Module({
  imports: [TypeOrmModule.forFeature([PartyActivity, TimeBankRecord])],
  controllers: [PartyController],
  providers: [PartyService],
})
export class PartyModule {}
