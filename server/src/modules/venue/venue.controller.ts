import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { VenueService } from './venue.service';

@Controller('venues')
@UseGuards(AuthGuard('jwt'))
export class VenueController {
  constructor(private service: VenueService) {}
  @Get() findAll(@Query() query: any) { return this.service.findAll(query); }
  @Get(':id') findOne(@Param('id') id: number) { return this.service.findOne(id); }
  @Post() create(@Body() body: any) { return this.service.create(body); }
  @Put(':id') update(@Param('id') id: number, @Body() body: any) { return this.service.update(id, body); }
  @Delete(':id') remove(@Param('id') id: number) { return this.service.remove(id); }
  @Get(':id/slots') getSlots(@Param('id') id: number, @Query('date') date: string) { return this.service.getTimeSlots(id, date); }
  @Post('book') book(@Body() body: any) { return this.service.book(body); }
}
