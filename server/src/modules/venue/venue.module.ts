import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Venue, VenueTimeSlot } from './entities/venue.entity';
import { VenueService } from './venue.service';
import { VenueController } from './venue.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Venue, VenueTimeSlot])],
  controllers: [VenueController],
  providers: [VenueService],
})
export class VenueModule {}
